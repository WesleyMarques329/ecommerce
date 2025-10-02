import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    
    // SEMPRE tentar extrair e validar o token se existir
    const authHeader = request.headers.authorization;

    if (authHeader) {
      try {
        const token = authHeader.split(' ')[1];
        const payload = this.jwtService.verify(token);
        
        const user = await this.prisma.user.findUnique({
          where: { id: payload.sub },
        });

        if (user) {
          // Adicionar usuário à request mesmo se não for requiredRole
          request.user = user;
        }
      } catch (error) {
        // Se token for inválido, não adiciona user mas não bloqueia se não for rota protegida
      }
    }

    // Verificar se a rota requer uma role específica
    const requiredRole = this.reflector.get<string>('role', context.getHandler());
    
    // Se não requer role, permite acesso (já pode ter o user na request)
    if (!requiredRole) {
      return true;
    }

    // Se requer role, verifica se tem user e se tem permissão
    if (!request.user) {
      throw new ForbiddenException('Token não fornecido');
    }

    if (request.user.role !== requiredRole && request.user.role !== 'ADMIN') {
      throw new ForbiddenException('Acesso negado. Permissão insuficiente.');
    }

    return true;
  }
}