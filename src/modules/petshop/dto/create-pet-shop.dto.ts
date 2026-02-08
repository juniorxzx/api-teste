import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsUrl,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateServiceDto } from './create-service.dto';
import { CreateBusinessHourDto } from './create-business-hour.dto';
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreatePetShopDto {
  @ApiProperty({
    description: 'Nome do Pet Shop',
    example: 'Pet Shop Feliz',
    type: 'string',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    description: 'Descrição do Pet Shop',
    example: 'Pet shop com melhor atendimento da cidade',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'URL da imagem do Pet Shop',
    example: 'https://example.com/image.jpg',
    type: 'string',
    format: 'uri',
  })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiProperty({
    description: 'Endereço completo do Pet Shop',
    example: 'Rua das Flores, 123, São Paulo, SP',
    type: 'string',
  })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiPropertyOptional({
    description: 'Telefone do Pet Shop (formato BR)',
    example: '(11) 99999-9999',
    type: 'string',
  })
  @IsOptional()
  @IsPhoneNumber('BR')
  phone?: string;

  @ApiPropertyOptional({
    description: 'Lista de serviços oferecidos',
    type: [CreateServiceDto],
    isArray: true,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateServiceDto)
  services?: CreateServiceDto[];

  @ApiPropertyOptional({
    description: 'Horários de funcionamento por dia da semana',
    type: [CreateBusinessHourDto],
    isArray: true,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBusinessHourDto)
  businessHours?: CreateBusinessHourDto[];
}
