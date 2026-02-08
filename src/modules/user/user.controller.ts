import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({
    summary: 'Criar novo usuário',
    description:
      'Registra um novo usuário no sistema com email e senha. A senha deve ter no mínimo 8 caracteres, uma letra maiúscula e um símbolo.',
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso',
  })
  @ApiResponse({
    status: 409,
    description: 'Email já existe',
  })
  @Post('create')
  async createUser(@Body() data: CreateUserDto) {
    return this.userService.create(data);
  }

  @ApiOperation({
    summary: 'Listar todos os usuários',
    description:
      'Retorna uma lista de todos os usuários cadastrados no sistema.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários',
    isArray: true,
  })
  @Get('all')
  async findAllUsers() {
    return this.userService.findAll();
  }

  @ApiOperation({
    summary: 'Promover usuário a parceiro',
    description:
      'Promove um usuário comum para o papel de SHOP_OWNER, permitindo que ele cadastre seu próprio pet shop.',
  })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Usuário promovido com sucesso',
  })
  @Patch('upgrade-partner')
  @UseGuards(AuthGuard('jwt'))
  async upgrade(@CurrentUser() user) {
    await this.userService.upgradeToPartner(user.id);
    return {
      message:
        'Parabéns! Agora você é um parceiro e pode cadastrar seu PetShop.',
    };
  }
}
