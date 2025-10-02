import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  UseGuards, 
  Request 
} from '@nestjs/common';
import { UsersService } from './users.service';
import { RolesGuard } from '../roles/roles.guard';
import { Roles } from '../roles/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 🚀 Cadastro público
  @Post()
  async create(@Body() createUserDto: { email: string; password: string; name?: string }) {
    return this.usersService.create(
      createUserDto.email,
      createUserDto.password,
      createUserDto.name,
    );
  }

  // 🔒 Apenas ADMIN pode listar todos
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  findAll() {
    return this.usersService.findAll();
  }

  // 🔒 Qualquer usuário logado pode buscar seu perfil
  // ou admin pode buscar qualquer id
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string, @Request() req: any) {
    // Se não for admin, só pode acessar o próprio perfil
    if (req.user.role !== 'ADMIN' && req.user.id !== +id) {
      return { message: 'Acesso negado' };
    }
    return this.usersService.findOne(+id);
  }
}
