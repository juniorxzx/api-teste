import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBusinessHourDto {
  @ApiProperty({
    description: 'Dia da semana (0=Domingo até 6=Sábado)',
    example: 1,
    type: 'number',
    minimum: 0,
    maximum: 6,
  })
  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek: number;

  @ApiProperty({
    description: 'Horário de abertura (HH:MM)',
    example: '08:00',
    type: 'string',
    pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
  })
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Horário deve ser HH:MM (ex: 08:00)',
  })
  openTime: string;

  @ApiProperty({
    description: 'Horário de fechamento (HH:MM)',
    example: '18:00',
    type: 'string',
    pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
  })
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Horário deve ser HH:MM (ex: 18:00)',
  })
  closeTime: string;
}
