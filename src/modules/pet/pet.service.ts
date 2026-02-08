import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { CreatePetDto } from './dto/create-pet.dto';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { UpdatePetDto } from './dto/update-pet.dto';

@Injectable()
export class PetService {
  constructor(private readonly prisma: PrismaService) {}

  private normalizeString(str: string): string {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  async create(userId: string, data: CreatePetDto) {
    const { breed, ...petData } = data;

    const existingPets = await this.prisma.pet.findMany({
      where: { ownerId: userId },
      include: { breed: true },
    });

    const isDuplicate = existingPets.some((pet) => {
      const dbName = this.normalizeString(pet.name);
      const inputName = this.normalizeString(petData.name);

      const dbDate = new Date(pet.birthDate).toISOString().split('T')[0];
      const inputDate = new Date(petData.birthDate).toISOString().split('T')[0];

      const dbBreed = pet.breed?.name || null;
      const inputBreed = breed || null;

      return (
        dbName === inputName &&
        dbDate === inputDate &&
        pet.species === petData.species &&
        dbBreed === inputBreed
      );
    });

    if (isDuplicate) {
      throw new ConflictException(
        'Você já possui um pet cadastrado com este nome, data de nascimento e raça.',
      );
    }

    if (breed) {
      const breedExists = await this.prisma.breed.findUnique({
        where: {
          name_species: {
            name: breed,
            species: petData.species,
          },
        },
      });

      if (!breedExists) {
        throw new BadRequestException(
          `Raça '${breed}' não encontrada para a espécie '${petData.species}'.`,
        );
      }
    }

    return this.prisma.pet.create({
      data: {
        ...petData,
        birthDate: new Date(petData.birthDate),
        owner: { connect: { id: userId } },
        breed: breed
          ? {
              connect: {
                name_species: { name: breed, species: petData.species },
              },
            }
          : undefined,
      },
    });
  }

  async findAllByOwner(userId: string) {
    return this.prisma.pet.findMany({
      where: { ownerId: userId },
      include: { breed: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(userId: string, petId: string, data: UpdatePetDto) {
    const pet = await this.prisma.pet.findUnique({
      where: { id: petId },
    });

    if (!pet) throw new NotFoundException('Pet não encontrado');
    if (pet.ownerId !== userId)
      throw new ForbiddenException('Este pet não é seu');

    const { breed, ...updateData } = data;

    return this.prisma.pet.update({
      where: { id: petId },
      data: {
        ...updateData,
        birthDate: updateData.birthDate
          ? new Date(updateData.birthDate)
          : undefined,
      },
    });
  }

  async remove(userId: string, petId: string) {
    const pet = await this.prisma.pet.findUnique({ where: { id: petId } });

    if (!pet) throw new NotFoundException('Pet não encontrado');
    if (pet.ownerId !== userId) throw new ForbiddenException('Não autorizado');

    return this.prisma.pet.delete({ where: { id: petId } });
  }
}
