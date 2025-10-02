import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { RolesGuard } from '../roles/roles.guard';
import { Roles } from '../roles/roles.decorator';

@Controller('orders')
@UseGuards(RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Criar pedido a partir do carrinho
  @Post()
  create(@Req() request: any) {
    const userId = request.user.id;
    return this.ordersService.createOrder(userId);
  }

  // Listar pedidos do usuário logado
  @Get()
  findUserOrders(@Req() request: any) {
    const userId = request.user.id;
    return this.ordersService.findUserOrders(userId);
  }

  // Ver detalhes de um pedido específico do usuário
  @Get(':id')
  findUserOrder(@Req() request: any, @Param('id') id: string) {
    const userId = request.user.id;
    return this.ordersService.findUserOrder(userId, +id);
  }

  // Atualizar status do pedido (APENAS ADMIN)
  @Patch(':id/status')
  @Roles('ADMIN')
  updateStatus(@Param('id') id: string, @Body() updateStatusDto: { status: string }) {
    return this.ordersService.updateOrderStatus(+id, updateStatusDto.status);
  }

  // Listar todos os pedidos (APENAS ADMIN)
  @Get('admin/all')
  @Roles('ADMIN')
  findAllOrders() {
    return this.ordersService.findAllOrders();
  }
}