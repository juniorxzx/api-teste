import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { PetSpecies } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBreedDto {
  @ApiProperty({
    description: 'Nome da raça',
    example: 'Labrador',
    type: 'string',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Espécie do animal',
    example: 'DOG',
    enum: ['DOG', 'CAT', 'OTHER'],
  })
  @IsEnum(PetSpecies)
  species: PetSpecies;
}
