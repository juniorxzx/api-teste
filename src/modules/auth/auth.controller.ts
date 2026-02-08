import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @ApiOperation({
    summary: 'Realizar login',
    description:
      'Autentica um usuário com email e senha, retornando access token e refresh token.',
  })
  @ApiResponse({
    status: 200,
    description: 'Login realizado com sucesso',
    schema: {
      example: {
        user: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          name: 'João Silva',
          email: 'joao@example.com',
          role: 'USER',
          createdAt: '2026-02-08T12:00:00Z',
          updatedAt: '2026-02-08T12:00:00Z',
        },
        tokens: {
          accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Credenciais inválidas',
  })
  @Post('login')
  login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }

  @ApiOperation({
    summary: 'Renovar tokens',
    description:
      'Utiliza o refresh token para gerar novos tokens (access e refresh).',
  })
  @ApiResponse({
    status: 200,
    description: 'Tokens renovados com sucesso',
    schema: {
      example: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Refresh token inválido ou expirado',
  })
  @Post('refresh')
  async refreshTokens(@Body() body: { refreshToken: string }) {
    const payload = this.jwtService.verify(body.refreshToken, {
      secret: process.env.JWT_REFRESH_SECRET,
    });
    return this.authService.refreshTokens(payload.sub, body.refreshToken);
  }

  @ApiOperation({
    summary: 'Fazer logout',
    description:
      'Simula logout do usuário. JWT é stateless, então apenas informativo.',
  })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Logout realizado com sucesso',
    schema: {
      example: {
        message: 'Logout bem-sucedido (simulado, pois JWT é stateless)',
      },
    },
  })
  @UseGuards(AuthGuard('jwt'))
  @Post('logout')
  logout() {
    return {
      message: 'Logout bem-sucedido (simulado, pois JWT é stateless)',
    };
  }
}
