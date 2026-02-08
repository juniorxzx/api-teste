import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/infra/prisma/prisma.service';
import { HashService } from 'src/shared/crypto/hash.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async getTokens(userId: string, email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_SECRET'),
          expiresIn: '15m',
        },
      ),
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: '15d',
        },
      ),
    ]);

    return { accessToken, refreshToken };
  }

  async updateRefreshToken(userId: string, refreshToken: string) {
    const hash = await this.hashService.hash(refreshToken);
    await this.prisma.user.update({
      where: { id: userId },
      data: { hashedRefreshToken: hash },
    });
  }

  async create(data: CreateUserDto) {
    const userAlreadyExists = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (userAlreadyExists) {
      throw new ConflictException(
        'Já existe um usuário com este e-mail, se esse email pertencece a você, tente recuperar sua senha.',
      );
    }

    const hashedPassword = await this.hashService.hash(data.password);

    try {
      const user = await this.prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          pets: data.pets
            ? {
                create: data.pets.map((pet) => {
                  const { breed, ...rest } = pet;

                  return {
                    ...rest,
                    birthDate: new Date(pet.birthDate),
                    breed: breed
                      ? {
                          connect: {
                            name_species: {
                              name: breed,
                              species: pet.species,
                            },
                          },
                        }
                      : undefined,
                  };
                }),
              }
            : undefined,
        },
        include: {
          pets: true,
        },
      });

      const tokens = await this.getTokens(user.id, user.email);

      await this.updateRefreshToken(user.id, tokens.refreshToken);

      const { password, hashedRefreshToken, ...result } = user;

      return {
        message: 'Usuário criado com sucesso.',
        user: result,
        tokens: tokens,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'Erro ao criar usuário. Tente novamente mais tarde.',
      );
    }
  }

  async findAll() {
    return this.prisma.user.findMany({
      include: {
        pets: {
          select: {
            id: true,
            name: true,
            species: true,
            birthDate: true,
            breed: {
              select: {
                id: true,
                name: true,
                species: true,
              },
            },
            gender: true,
            weight: true,
            notes: true,
          },
        },
      },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async upgradeToPartner(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { role: 'SHOP_OWNER' },
    });
  }
}
