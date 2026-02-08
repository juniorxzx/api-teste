import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({
    description: 'Nome do serviço',
    example: 'Banho e Tosa',
    type: 'string',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Descrição detalhada do serviço',
    example: 'Banho completo com tosa e hidratação',
    type: 'string',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    description: 'Preço do serviço em reais',
    example: 150.50,
    type: 'number',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    description: 'Duração do serviço em minutos',
    example: 60,
    type: 'number',
    minimum: 10,
  })
  @IsNumber()
  @Min(10)
  duration: number;
}
