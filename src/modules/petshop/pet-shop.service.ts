import {
  Injectable,
  InternalServerErrorException,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { CreatePetShopDto } from './dto/create-pet-shop.dto';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PetShopService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly httpService: HttpService,
  ) {}

  async create(ownerId: string, data: CreatePetShopDto) {
    const coords = await this.getCoordinates(data.address);
    const { services, businessHours, ...petShopData } = data;
    try {
      return await this.prisma.petShop.create({
        data: {
          ...petShopData,
          latitude: coords.lat,
          longitude: coords.lon,
          userId: ownerId,
          services: services?.length
            ? {
                create: services.map((s) => ({
                  name: s.name,
                  description: s.description,
                  price: s.price,
                  duration: s.duration,
                })),
              }
            : undefined,
          businessHours: businessHours?.length
            ? {
                create: businessHours.map((h) => ({
                  dayOfWeek: h.dayOfWeek,
                  openTime: h.openTime,
                  closeTime: h.closeTime,
                })),
              }
            : undefined,
        },
        include: {
          services: true,
          businessHours: true,
        },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Erro ao criar PetShop');
    }
  }

  private async getCoordinates(address: string) {
    try {
      const url = 'https://nominatim.openstreetmap.org/search';
      const response = await firstValueFrom(
        this.httpService.get(url, {
          params: { q: address, format: 'json', limit: 1 },
          headers: { 'User-Agent': 'SchedulePetApp/1.0' },
        }),
      );

      if (!response.data?.[0]) {
        throw new BadRequestException(
          'Endereço não encontrado. Verifique a escrita.',
        );
      }

      return {
        lat: parseFloat(response.data[0].lat),
        lon: parseFloat(response.data[0].lon),
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Erro no serviço de mapas.');
    }
  }

  async update(ownerId: string, shopId: string, data: any) {
    const shop = await this.prisma.petShop.findUnique({
      where: { id: shopId },
    });

    if (!shop) throw new NotFoundException('Loja não encontrada');

    if (shop.userId !== ownerId) {
      throw new ForbiddenException(
        'Você não tem permissão para alterar esta loja.',
      );
    }

    return this.prisma.petShop.update({
      where: { id: shopId },
      data: { ...data },
    });
  }

  async findAll() {
    return this.prisma.petShop.findMany({
      include: { services: true, businessHours: true },
    });
  }

  async getAvailability(shopId: string, date: string) {
    const selectedDate = new Date(date);

    if (selectedDate < new Date()) {
      throw new BadRequestException('A data não pode ser no passado.');
    }

    const shop = await this.prisma.petShop.findUnique({
      where: { id: shopId },
      include: { businessHours: true, services: true },
    });

    if (!shop) {
      throw new NotFoundException('Pet shop não encontrado.');
    }

    const dayOfWeek = selectedDate.getDay();
    const businessHour = shop.businessHours.find(
      (h) => h.dayOfWeek === dayOfWeek,
    );

    if (!businessHour) {
      return {
        petShopId: shop.id,
        petShopName: shop.name,
        selectedDate: selectedDate.toISOString().split('T')[0],
        dayOfWeek: this.getDayName(dayOfWeek),
        isOpen: false,
        message: `O pet shop ${shop.name} está fechado neste dia.`,
        services: [],
        availableHours: [],
      };
    }

    const appointments = await this.prisma.appointment.findMany({
      where: {
        petShopId: shopId,
        status: { in: ['PENDING', 'CONFIRMED'] },
        date: {
          gte: new Date(selectedDate.setHours(0, 0, 0, 0)),
          lt: new Date(selectedDate.setHours(23, 59, 59, 999)),
        },
      },
      include: { service: true },
    });

    const [openHour, openMinute] = businessHour.openTime.split(':').map(Number);
    const [closeHour, closeMinute] = businessHour.closeTime
      .split(':')
      .map(Number);

    const openTime = new Date(selectedDate);
    openTime.setHours(openHour, openMinute, 0, 0);

    const closeTime = new Date(selectedDate);
    closeTime.setHours(closeHour, closeMinute, 0, 0);

    const availableHours = this.generateTimeSlots(
      openTime,
      closeTime,
      appointments,
      shop.services,
    );

    return {
      petShopId: shop.id,
      petShopName: shop.name,
      selectedDate: date,
      dayOfWeek: this.getDayName(dayOfWeek),
      isOpen: true,
      businessHours: {
        openTime: businessHour.openTime,
        closeTime: businessHour.closeTime,
      },
      services: shop.services.map((s) => ({
        id: s.id,
        name: s.name,
        description: s.description,
        price: s.price,
        duration: s.duration,
      })),
      occupiedHours: appointments.map((a) => ({
        startTime: new Date(a.date).toISOString(),
        endTime: new Date(
          a.date.getTime() + a.service.duration * 60000,
        ).toISOString(),
        service: a.service.name,
        duration: a.service.duration,
      })),
      availableHours,
    };
  }

  private getDayName(dayOfWeek: number): string {
    const days = [
      'Domingo',
      'Segunda',
      'Terça',
      'Quarta',
      'Quinta',
      'Sexta',
      'Sábado',
    ];
    return days[dayOfWeek];
  }

  private generateTimeSlots(
    openTime: Date,
    closeTime: Date,
    appointments: any[],
    services: any[],
  ): any[] {
    const slots: Array<{
      startTime: string;
      endTime: string;
      hour: string;
      available: boolean;
    }> = [];
    const minServiceDuration = Math.min(...services.map((s) => s.duration), 30);

    let currentTime = new Date(openTime);

    while (currentTime < closeTime) {
      const slotEnd = new Date(
        currentTime.getTime() + minServiceDuration * 60000,
      );

      const hasConflict = appointments.some((apt) => {
        const aptStart = new Date(apt.date);
        const aptEnd = new Date(
          aptStart.getTime() + apt.service.duration * 60000,
        );
        return currentTime < aptEnd && slotEnd > aptStart;
      });

      slots.push({
        startTime: currentTime.toISOString(),
        endTime: slotEnd.toISOString(),
        hour: `${String(currentTime.getHours()).padStart(2, '0')}:${String(
          currentTime.getMinutes(),
        ).padStart(2, '0')}`,
        available: !hasConflict,
      });

      currentTime = new Date(
        currentTime.getTime() + minServiceDuration * 60000,
      );
    }

    return slots;
  }
}
