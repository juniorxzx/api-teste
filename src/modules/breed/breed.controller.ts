import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { BreedService } from './breed.service';
import { CreateBreedDto } from './dto/create-breed.dto';
import { PetSpecies } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Breeds')
@Controller('breeds')
export class BreedController {
  constructor(private readonly breedService: BreedService) {}

  @ApiOperation({
    summary: 'Criar nova raça',
    description:
      'Adiciona uma nova raça de animal ao sistema. Se a raça já existe, apenas retorna os dados existentes.',
  })
  @ApiBody({
    type: CreateBreedDto,
    description: 'Informações da raça a ser criada',
  })
  @ApiResponse({
    status: 201,
    description: 'Raça criada com sucesso',
    schema: {
      example: {
        id: '123e4567-e89b-12d3-a456-426614174000',
        name: 'Labrador',
        species: 'DOG',
      },
    },
  })
  @Post()
  create(@Body() createBreedDto: CreateBreedDto) {
    return this.breedService.create(createBreedDto);
  }

  @ApiOperation({
    summary: 'Buscar raças por nome',
    description:
      'Realiza uma busca de raças por nome. Suporta filtro por espécie. Minimo 3 caracteres para a busca.',
  })
  @ApiQuery({
    name: 'q',
    required: true,
    description: 'Nome da raça a buscar (mínimo 3 caracteres)',
    type: 'string',
  })
  @ApiQuery({
    name: 'species',
    required: false,
    description: 'Filtrar por espécie (DOG, CAT, OTHER)',
    type: 'string',
    enum: ['DOG', 'CAT', 'OTHER'],
  })
  @ApiResponse({
    status: 200,
    description: 'Raças encontradas',
    isArray: true,
  })
  @ApiResponse({
    status: 400,
    description: 'Busca com menos de 3 caracteres',
  })
  @Get('search')
  search(@Query('q') query: string, @Query('species') species?: PetSpecies) {
    return this.breedService.searchByName(query, species);
  }

  @ApiOperation({
    summary: 'Listar todas as raças',
    description:
      'Retorna uma lista completa de todas as raças cadastradas no sistema.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de todas as raças',
    isArray: true,
  })
  @Get()
  findAll() {
    return this.breedService.findAll();
  }
}
