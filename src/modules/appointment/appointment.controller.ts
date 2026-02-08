import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Patch,
  Param,
} from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { UpdateAppointmentStatusDto } from './dto/update-appointment-status-dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Appointments')
@Controller('appointments')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @ApiOperation({
    summary: 'Criar novo agendamento',
    description:
      'Cria um novo agendamento no pet shop. Valida disponibilidade do horário, conflitos de agendamento e pertencimento do pet.',
  })
  @ApiResponse({
    status: 201,
    description: 'Agendamento criado com sucesso',
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos ou agendamento no passado',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflito de horário',
  })
  @Post()
  create(@CurrentUser() user, @Body() data: CreateAppointmentDto) {
    return this.appointmentService.create(user.id, data);
  }

  @ApiOperation({
    summary: 'Listar agendamentos',
    description:
      'Se for SHOP_OWNER: retorna todos os agendamentos de seus pet shops. Se for USER: retorna seus agendamentos.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de agendamentos',
    isArray: true,
  })
  @Get()
  findAll(@CurrentUser() user) {
    return this.appointmentService.findAll(user.id, user.role);
  }

  @ApiOperation({
    summary: 'Atualizar status do agendamento',
    description:
      'SHOP_OWNER pode confirmar, cancelar ou marcar como completo. USER pode apenas cancelar seus agendamentos.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do agendamento a ser atualizado',
    type: 'string',
  })
  @ApiResponse({
    status: 200,
    description: 'Status atualizado com sucesso',
  })
  @ApiResponse({
    status: 403,
    description: 'Você não tem permissão para atualizar este agendamento',
  })
  @ApiResponse({
    status: 404,
    description: 'Agendamento não encontrado',
  })
  @Patch(':id/status')
  updateStatus(
    @CurrentUser() user,
    @Param('id') id: string,
    @Body() data: UpdateAppointmentStatusDto,
  ) {
    return this.appointmentService.updateStatus(
      user.id,
      user.role,
      id,
      data.status,
    );
  }
}
