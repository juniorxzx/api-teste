import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBreedDto } from './dto/create-breed.dto';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { PetSpecies, Prisma } from '@prisma/client';

@Injectable()
export class BreedService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateBreedDto) {
    return this.prisma.breed.upsert({
      where: {
        name_species: {
          name: data.name,
          species: data.species,
        },
      },
      update: {},
      create: {
        name: data.name,
        species: data.species,
      },
    });
  }
  async searchByName(query: string, species?: PetSpecies) {
    if (!query || query.trim().length < 3) {
      throw new BadRequestException(
        'A busca deve conter pelo menos 3 caracteres.',
      );
    }

    const whereCondition: Prisma.BreedWhereInput = {
      name: {
        contains: query.trim(),
        mode: 'insensitive',
      },
    };

    if (species) {
      whereCondition.species = species.toUpperCase() as PetSpecies;
    }

    return this.prisma.breed.findMany({
      where: whereCondition,
      take: 20,
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findAll() {
    return this.prisma.breed.findMany({
      orderBy: { name: 'asc' },
    });
  }
}
