import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { CartService } from './cart.service';
import { RolesGuard } from '../roles/roles.guard';

@Controller('cart')
@UseGuards(RolesGuard) // ← Proteger todo o controller (precisa estar logado)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // Adicionar item ao carrinho
  @Post('items')
  addItem(
    @Req() request: any,
    @Body() addItemDto: { productId: number; quantity?: number }
  ) {
    const userId = request.user.id; // ← Pegar ID do usuário do token
    return this.cartService.addItem(userId, addItemDto.productId, addItemDto.quantity || 1);
  }

  // Ver carrinho do usuário
  @Get()
  findUserCart(@Req() request: any) {
    const userId = request.user.id;
    return this.cartService.findUserCart(userId);
  }

  // Atualizar quantidade do item
  @Patch('items/:id')
  updateItemQuantity(
    @Req() request: any,
    @Param('id') id: string,
    @Body() updateQuantityDto: { quantity: number }
  ) {
    const userId = request.user.id;
    return this.cartService.updateItemQuantity(userId, +id, updateQuantityDto.quantity);
  }

  // Remover item do carrinho
  @Delete('items/:id')
  removeItem(@Req() request: any, @Param('id') id: string) {
    const userId = request.user.id;
    return this.cartService.removeItem(userId, +id);
  }

  // Limpar carrinho
  @Delete()
  clearCart(@Req() request: any) {
    const userId = request.user.id;
    return this.cartService.clearCart(userId);
  }
}