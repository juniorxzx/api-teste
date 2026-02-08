import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Patch,
  Param,
  Query,
} from '@nestjs/common';
import { PetShopService } from './pet-shop.service';
import { CreatePetShopDto } from './dto/create-pet-shop.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Role } from '@prisma/client';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

@ApiTags('PetShops')
@Controller('petshops')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
export class PetShopController {
  constructor(private readonly petShopService: PetShopService) {}

  @ApiOperation({
    summary: 'Criar novo pet shop',
    description:
      'Cria um novo pet shop para o usuário SHOP_OWNER autenticado. Requer endereço válido para geolocalização automática.',
  })
  @ApiResponse({
    status: 201,
    description: 'Pet shop criado com sucesso',
    schema: {
      example: {
        message: 'PetShop cadastrado com sucesso!',
        data: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'Pet Shop Feliz',
          description: 'Pet shop com melhor atendimento',
          address: 'Rua 1, São Paulo, SP',
          latitude: -23.5505,
          longitude: -46.6333,
          phone: '(11) 9999-9999',
          imageUrl: 'https://example.com/image.jpg',
        },
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Usuário não tem permissão (não é SHOP_OWNER)',
  })
  @Post()
  @Roles(Role.SHOP_OWNER)
  async create(@CurrentUser() user, @Body() data: CreatePetShopDto) {
    const petShop = await this.petShopService.create(user.id, data);

    return {
      message: 'PetShop cadastrado com sucesso!',
      data: petShop,
    };
  }

  @ApiOperation({
    summary: 'Atualizar pet shop',
    description:
      'Atualiza informações de um pet shop existente. Apenas o proprietário pode atualizar seu pet shop.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do pet shop a ser atualizado',
    type: 'string',
  })
  @ApiResponse({
    status: 200,
    description: 'Pet shop atualizado com sucesso',
  })
  @ApiResponse({
    status: 403,
    description: 'Você não tem permissão para alterar este pet shop',
  })
  @Patch(':id')
  @Roles(Role.SHOP_OWNER)
  async update(
    @CurrentUser() user,
    @Param('id') id: string,
    @Body() data: any,
  ) {
    const updatedPetShop = await this.petShopService.update(user.id, id, data);

    return {
      message: 'PetShop atualizado com sucesso!',
      data: updatedPetShop,
    };
  }

  @ApiOperation({
    summary: 'Listar todos os pet shops',
    description:
      'Retorna uma lista de todos os pet shops cadastrados no sistema com suas informações de localização e serviços.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pet shops',
    isArray: true,
  })
  @Get()
  async findAll() {
    return this.petShopService.findAll();
  }

  @ApiOperation({
    summary: 'Verificar disponibilidade do pet shop',
    description:
      'Retorna a disponibilidade de agendamento para um pet shop em uma data específica, incluindo horários livres, horários ocupados e informações de funcionamento.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do pet shop',
    type: 'string',
  })
  @ApiQuery({
    name: 'date',
    description:
      'Data no formato ISO8601 (ex: 2026-02-07 ou 2026-02-07T00:00:00Z)',
    type: 'string',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Disponibilidade retornada com sucesso',
    schema: {
      example: {
        petShopId: '123e4567-e89b-12d3-a456-426614174000',
        petShopName: 'Pet Shop Feliz',
        selectedDate: '2026-02-07',
        dayOfWeek: 'Sábado',
        isOpen: true,
        businessHours: {
          openTime: '09:00',
          closeTime: '14:00',
        },
        services: [
          {
            id: '123e4567-e89b-12d3-a456-426614174001',
            name: 'Banho e Tosa',
            description: 'Banho completo com tosa de raça',
            price: 150.5,
            duration: 60,
          },
        ],
        occupiedHours: [
          {
            startTime: '2026-02-07T10:00:00Z',
            endTime: '2026-02-07T11:00:00Z',
            service: 'Banho e Tosa',
            duration: 60,
          },
        ],
        availableHours: [
          {
            startTime: '2026-02-07T09:00:00Z',
            endTime: '2026-02-07T09:30:00Z',
            hour: '09:00',
            available: true,
          },
          {
            startTime: '2026-02-07T09:30:00Z',
            endTime: '2026-02-07T10:00:00Z',
            hour: '09:30',
            available: true,
          },
        ],
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Data inválida ou no passado',
  })
  @ApiResponse({
    status: 404,
    description: 'Pet shop não encontrado',
  })
  @Get(':id/availability')
  async getAvailability(
    @Param('id') petShopId: string,
    @Query('date') date: string,
  ) {
    return this.petShopService.getAvailability(petShopId, date);
  }
}
