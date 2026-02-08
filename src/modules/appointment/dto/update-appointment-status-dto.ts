import { IsEnum, IsNotEmpty } from 'class-validator';
import { AppointmentStatus } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAppointmentStatusDto {
  @ApiProperty({
    description: 'Novo status do agendamento',
    example: 'CONFIRMED',
    enum: ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELED'],
  })
  @IsNotEmpty()
  @IsEnum(AppointmentStatus, {
    message: 'Status inválido. Use: PENDING, CONFIRMED, COMPLETED ou CANCELED',
  })
  status: AppointmentStatus;
}
