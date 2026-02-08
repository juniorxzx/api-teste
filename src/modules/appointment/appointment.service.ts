import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentStatus, Role } from '@prisma/client';

@Injectable()
export class AppointmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: CreateAppointmentDto) {
    const appointmentStart = new Date(data.date);

    // 0. Validação Básica: Passado
    if (appointmentStart < new Date()) {
      throw new BadRequestException(
        'Não é possível realizar agendamentos no passado.',
      );
    }

    // --- VALIDAÇÕES DE POSSE E EXISTÊNCIA ---
    const pet = await this.prisma.pet.findUnique({ where: { id: data.petId } });
    if (!pet) throw new NotFoundException('Pet não encontrado.');

    // Aqui usamos ownerId pois no seu model PET o campo é ownerId mesmo
    if (pet.ownerId !== userId)
      throw new ForbiddenException('Pet não pertence a você.');

    const service = await this.prisma.service.findUnique({
      where: { id: data.serviceId },
    });
    if (!service) throw new NotFoundException('Serviço não encontrado.');
    if (service.petShopId !== data.petShopId)
      throw new BadRequestException('Serviço não pertence à loja.');

    // Calculamos o horário de término previsto
    const appointmentEnd = new Date(
      appointmentStart.getTime() + service.duration * 60000,
    );

    // --- 1. VALIDAÇÃO DE HORÁRIO DE FUNCIONAMENTO ---
    const dayOfWeek = appointmentStart.getDay();

    const businessHour = await this.prisma.businessHour.findFirst({
      where: {
        petShopId: data.petShopId,
        dayOfWeek: dayOfWeek,
      },
    });

    if (!businessHour) {
      throw new BadRequestException(
        'O PetShop está fechado neste dia da semana.',
      );
    }

    const parseTime = (timeStr: string, baseDate: Date) => {
      const [hours, minutes] = timeStr.split(':').map(Number);
      const date = new Date(baseDate);
      date.setHours(hours, minutes, 0, 0);
      return date;
    };

    const openTime = parseTime(businessHour.openTime, appointmentStart);
    const closeTime = parseTime(businessHour.closeTime, appointmentStart);

    if (appointmentStart < openTime || appointmentEnd > closeTime) {
      throw new BadRequestException(
        `Horário inválido. O PetShop funciona das ${businessHour.openTime} às ${businessHour.closeTime} neste dia.`,
      );
    }

    // --- 2. VALIDAÇÃO DE CONFLITO ---
    const conflictingAppointment = await this.prisma.appointment.findFirst({
      where: {
        petShopId: data.petShopId,
        status: { in: ['PENDING', 'CONFIRMED'] },
        AND: [
          { date: { lt: appointmentEnd } },
          { date: { gte: new Date(appointmentStart.setHours(0, 0, 0, 0)) } },
        ],
      },
      include: { service: true },
    });

    if (conflictingAppointment) {
      const dayAppointments = await this.prisma.appointment.findMany({
        where: {
          petShopId: data.petShopId,
          status: { in: ['PENDING', 'CONFIRMED'] },
          date: {
            gte: new Date(new Date(data.date).setHours(0, 0, 0, 0)),
            lt: new Date(new Date(data.date).setHours(23, 59, 59, 999)),
          },
        },
        include: { service: true },
      });

      const hasOverlap = dayAppointments.some((existing) => {
        const existingStart = new Date(existing.date).getTime();
        const existingEnd = existingStart + existing.service.duration * 60000;
        const newStart = appointmentStart.getTime();
        const newEnd = appointmentEnd.getTime();
        return existingStart < newEnd && existingEnd > newStart;
      });

      if (hasOverlap) {
        throw new ConflictException(
          'Já existe um agendamento neste horário. Por favor, escolha outro.',
        );
      }
    }

    // --- CRIAÇÃO ---
    return this.prisma.appointment.create({
      data: {
        date: appointmentStart,
        notes: data.notes,
        userId: userId,
        petId: data.petId,
        petShopId: data.petShopId,
        serviceId: data.serviceId,
        status: 'PENDING',
      },
      include: {
        petShop: { select: { name: true } },
        service: { select: { name: true, duration: true } },
        pet: { select: { name: true } },
      },
    });
  }

  async updateStatus(
    userId: string,
    userRole: Role,
    appointmentId: string,
    newStatus: AppointmentStatus,
  ) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: { petShop: true },
    });

    if (!appointment)
      throw new NotFoundException('Agendamento não encontrado.');

    // CENÁRIO A: Dono da Loja
    if (userRole === Role.SHOP_OWNER) {
      // --- CORREÇÃO AQUI ---
      // No seu schema PetShop, o campo é 'userId', não 'ownerId'
      if (appointment.petShop.userId !== userId) {
        throw new ForbiddenException(
          'Você não tem permissão para gerenciar agendamentos desta loja.',
        );
      }
    }
    // CENÁRIO B: Cliente
    else if (appointment.userId === userId) {
      if (newStatus !== 'CANCELED') {
        throw new ForbiddenException(
          'Você só pode cancelar seus agendamentos.',
        );
      }
      if (appointment.status === 'COMPLETED') {
        throw new BadRequestException(
          'Não é possível cancelar um serviço já finalizado.',
        );
      }
    } else {
      throw new ForbiddenException('Acesso negado.');
    }

    return this.prisma.appointment.update({
      where: { id: appointmentId },
      data: { status: newStatus },
    });
  }

  async findAll(userId: string, userRole: Role) {
    // Se for DONO DE LOJA
    if (userRole === Role.SHOP_OWNER) {
      // 1. Acha as lojas dele
      const myShops = await this.prisma.petShop.findMany({
        // --- CORREÇÃO AQUI ---
        // Usando userId conforme seu schema PetShop
        where: { userId: userId },
        select: { id: true },
      });

      const myShopIds = myShops.map((shop) => shop.id);

      // 2. Retorna agendamentos dessas lojas
      return this.prisma.appointment.findMany({
        where: { petShopId: { in: myShopIds } },
        include: {
          user: { select: { name: true, email: true } }, // Dados do Cliente
          pet: { select: { name: true, breed: true } }, // Dados do Pet
          service: true,
          petShop: { select: { name: true } },
        },
        orderBy: { date: 'asc' },
      });
    }

    // Se for CLIENTE COMUM
    return this.prisma.appointment.findMany({
      where: { userId: userId },
      include: {
        petShop: { select: { name: true, phone: true } },
        service: true,
        pet: { select: { name: true } },
      },
      orderBy: { date: 'desc' },
    });
  }
}
