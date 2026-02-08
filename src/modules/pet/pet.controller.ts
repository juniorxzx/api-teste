import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CreatePetDto } from './dto/create-pet.dto';
import { AuthGuard } from '@nestjs/passport';
import { PetService } from './pet.service';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { UpdatePetDto } from './dto/update-pet.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Pets')
@Controller('pets')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class PetController {
  constructor(private readonly petService: PetService) {}

  @ApiOperation({
    summary: 'Criar novo pet',
    description:
      'Adiciona um novo pet para o usuário autenticado. O pet pertencerá ao usuário que fez a requisição.',
  })
  @ApiResponse({
    status: 201,
    description: 'Pet criado com sucesso',
    schema: {
      example: {
        message: 'Pet adicionado com sucesso!',
        data: [
          {
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'Fido',
            species: 'DOG',
            gender: 'MALE',
            birthDate: '2020-01-15',
            breed: 'Labrador',
            weight: 30,
            ownerId: 'user-123',
          },
        ],
      },
    },
  })
  @Post()
  async create(@CurrentUser() user, @Body() data: CreatePetDto) {
    await this.petService.create(user.id, data);
    const pets = await this.petService.findAllByOwner(user.id);

    return {
      message: 'Pet adicionado com sucesso!',
      data: pets,
    };
  }

  @ApiOperation({
    summary: 'Listar pets do usuário',
    description:
      'Retrieves all pets belonging to the authenticated user. Returns complete pet information including breed and health details.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pets do usuário',
  })
  @Get()
  async findAll(@CurrentUser() user) {
    const pets = await this.petService.findAllByOwner(user.id);
    return {
      message: 'Lista de pets recuperada com sucesso.',
      data: pets,
    };
  }

  @ApiOperation({
    summary: 'Atualizar pet',
    description:
      'Atualiza as informações de um pet específico. Apenas o proprietário pode atualizar seus pets.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do pet a ser atualizado',
    type: 'string',
  })
  @ApiResponse({
    status: 200,
    description: 'Pet atualizado com sucesso',
  })
  @ApiResponse({
    status: 403,
    description: 'Você não tem permissão para atualizar este pet',
  })
  @Patch(':id')
  async update(
    @CurrentUser() user,
    @Param('id') id: string,
    @Body() data: UpdatePetDto,
  ) {
    await this.petService.update(user.id, id, data);

    const pets = await this.petService.findAllByOwner(user.id);

    return {
      message: 'Dados do pet atualizados com sucesso!',
      data: pets,
    };
  }

  @ApiOperation({
    summary: 'Deletar pet',
    description:
      'Remove um pet do sistema. Apenas o proprietário pode deletar seus pets. Agendamentos associados também serão removidos.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do pet a ser deletado',
    type: 'string',
  })
  @ApiResponse({
    status: 200,
    description: 'Pet removido com sucesso',
  })
  @ApiResponse({
    status: 403,
    description: 'Você não tem permissão para deletar este pet',
  })
  @Delete(':id')
  async remove(@CurrentUser() user, @Param('id') id: string) {
    await this.petService.remove(user.id, id);

    const pets = await this.petService.findAllByOwner(user.id);

    return {
      message: 'Pet removido com sucesso!',
      data: pets,
    };
  }
}
