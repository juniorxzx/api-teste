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
}
