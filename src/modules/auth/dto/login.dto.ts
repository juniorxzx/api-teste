import { IsEmail, IsStrongPassword } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Email do usuário',
    example: 'usuario@example.com',
    type: 'string',
    format: 'email',
  })
  @IsEmail(undefined, {
    message: 'Deve ter um formato de email válido',
  })
  readonly email: string;

  @ApiProperty({
    description:
      'Senha deve ter mínimo 8 caracteres, uma letra maiúscula e um símbolo',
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
}
