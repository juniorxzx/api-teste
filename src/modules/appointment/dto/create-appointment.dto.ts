import {
  IsString,
  IsNotEmpty,
  IsISO8601,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Data e hora do agendamento em formato ISO8601',
    example: '2026-02-15T14:30:00Z',
    type: 'string',
    format: 'date-time',
  })
  @IsISO8601(
    {},
    {
      message:
        'A data deve estar no formato ISO8601 (ex: 2026-02-08T14:30:00Z)',
    },
  )
  @IsNotEmpty({ message: 'A data e hora do agendamento são obrigatórias' })
  date: string;

  @ApiProperty({
    description: 'ID do Pet Shop',
    example: '123e4567-e89b-12d3-a456-426614174000',
    type: 'string',
    format: 'uuid',
  })
  @IsString()
  @IsNotEmpty({ message: 'O ID do PetShop é obrigatório' })
  @IsUUID('4', { message: 'O ID do PetShop deve ser um UUID válido' })
  petShopId: string;

  @ApiProperty({
    description: 'ID do Serviço a ser realizado',
    example: '123e4567-e89b-12d3-a456-426614174001',
    type: 'string',
    format: 'uuid',
  })
  @IsString()
  @IsNotEmpty({ message: 'O ID do Serviço é obrigatório' })
  @IsUUID('4', { message: 'O ID do Serviço deve ser um UUID válido' })
  serviceId: string;

  @ApiProperty({
    description: 'ID do Pet',
    example: '123e4567-e89b-12d3-a456-426614174002',
    type: 'string',
    format: 'uuid',
  })
  @IsString()
  @IsNotEmpty({ message: 'O ID do Pet é obrigatório' })
  @IsUUID('4', { message: 'O ID do Pet deve ser um UUID válido' })
  petId: string;

  @ApiPropertyOptional({
    description: 'Notas adicionais sobre o agendamento',
    example: 'Meu cachorro é bravo',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
