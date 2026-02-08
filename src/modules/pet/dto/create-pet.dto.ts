import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsNumber,
  IsISO8601,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum PetSpecies {
  DOG = 'DOG',
  CAT = 'CAT',
  OTHER = 'OTHER',
}

export enum PetGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export class CreatePetDto {
  @ApiProperty({
    description: 'Nome do pet',
    example: 'Fido',
    type: 'string',
  })
  @IsString({ message: 'O nome deve ser uma string' })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  name: string;

  @ApiProperty({
    description: 'Data de nascimento do pet (formato ISO8601)',
    example: '2020-01-15',
    type: 'string',
  })
  @IsISO8601(
    {},
    {
      message:
        'A data de nascimento deve estar no formato ISO8601 (AAAA-MM-DD)',
    },
  )
  birthDate: string;

  @ApiProperty({
    description: 'Espécie do pet',
    example: 'DOG',
    enum: ['DOG', 'CAT', 'OTHER'],
  })
  @IsEnum(PetSpecies, { message: 'Espécie inválida. Use DOG, CAT ou OTHER' })
  species: PetSpecies;

  @ApiPropertyOptional({
    description: 'Raça do pet',
    example: 'Labrador',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  breed?: string;

  @ApiPropertyOptional({
    description: 'Gênero do pet',
    example: 'MALE',
    enum: ['MALE', 'FEMALE'],
  })
  @IsOptional()
  @IsEnum(PetGender, { message: 'Gênero inválido. Use MALE ou FEMALE' })
  gender?: PetGender;

  @ApiPropertyOptional({
    description: 'Peso do pet em kg',
    example: 30,
    type: 'number',
  })
  @IsOptional()
  @IsNumber({}, { message: 'O peso deve ser um número' })
  @Min(0, { message: 'O peso não pode ser negativo' })
  weight?: number;

  @ApiPropertyOptional({
    description: 'Notas adicionais sobre o pet',
    example: 'Pet alérgico a X',
    type: 'string',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
