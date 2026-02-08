import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { HashService } from 'src/shared/crypto/hash.service';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.hashedRefreshToken) {
      throw new ForbiddenException('Acesso negado');
    }

    const refreshTokenMatches = await this.hashService.compare(
      refreshToken,
      user.hashedRefreshToken,
    );

    if (!refreshTokenMatches) {
      throw new ForbiddenException('Acesso negado');
    }

    const tokens = await this.userService.getTokens(user.id, user.email);

    await this.userService.updateRefreshToken(user.id, tokens.refreshToken);

    return tokens;
  }

  async login(data: LoginDto) {
    const { email } = data;

    const user = await this.userService.findByEmail(email);
    if (
      !user ||
      !(await this.hashService.compare(data.password, user.password))
    ) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const tokens = await this.userService.getTokens(user.id, user.email);
    await this.userService.updateRefreshToken(user.id, tokens.refreshToken);

    const { password, hashedRefreshToken, ...result } = user;

    return {
      user: result,
      tokens: tokens,
    };
  }
}
