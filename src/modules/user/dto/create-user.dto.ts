import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
} from 'class-validator';
import { CreatePetDto } from 'src/modules/pet/dto/create-pet.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'João Silva',
    type: 'string',
  })
  @IsString({
    message: 'Nome precisa ser um texto',
  })
  readonly name: string;

  @ApiProperty({
    description: 'Email único do usuário',
    example: 'joao@example.com',
    type: 'string',
    format: 'email',
  })
  @IsEmail(undefined, {
    message: 'Deve ter um formato de email válido',
  })
  readonly email: string;

  @ApiProperty({
    description:
      'Senha (mín. 8 caracteres, 1 letra maiúscula, 1 símbolo)',
    example: 'Senha@123',
    type: 'string',
    minLength: 8,
  })
  @IsStrongPassword(
    {
      minLength: 8,
      minUppercase: 1,
      minSymbols: 1,
    },
    {
      message:
        'Deve ter no minimo 8 caracteres, uma letra maiúscula e um símbolo',
    },
  )
  readonly password: string;

  @ApiProperty({
    description: 'Lista opcional de pets iniciais',
    type: [CreatePetDto],
    isArray: true,
    required: false,
  })
  @IsNotEmpty({
    message: 'O campo de pets não pode estar vazio',
  })
  readonly pets?: CreatePetDto[];
}
