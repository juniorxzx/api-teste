import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Patch,
  Param,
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
}
