import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  // Buscar ou criar carrinho para o usuário
  private async getOrCreateCart(userId: number) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                price: true,
                imageUrl: true,
                stockQuantity: true,
              },
            },
          },
        },
      },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: {
          userId,
        },
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                  imageUrl: true,
                  stockQuantity: true,
                },
              },
            },
          },
        },
      });
    }

    return cart;
  }

  // Adicionar item ao carrinho
  async addItem(userId: number, productId: number, quantity: number = 1) {
    // Verificar se produto existe e tem estoque
    const product = await this.prisma.product.findUnique({
      where: { id: productId, isActive: true },
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    if (product.stockQuantity < quantity) {
      throw new ConflictException('Quantidade indisponível em estoque');
    }

    const cart = await this.getOrCreateCart(userId);

    // Verificar se item já existe no carrinho
    const existingItem = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    if (existingItem) {
      // Atualizar quantidade se já existir
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
          price: product.price, // Atualizar preço atual
        },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              price: true,
              imageUrl: true,
            },
          },
        },
      });
    }

    // Criar novo item
    return this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity,
        price: product.price, // Snapshot do preço atual
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            imageUrl: true,
          },
        },
      },
    });
  }

  // Ver carrinho do usuário
  async findUserCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);
    
    // Calcular total
    const total = cart.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    return {
      ...cart,
      total,
    };
  }

  // Atualizar quantidade do item
  async updateItemQuantity(userId: number, itemId: number, quantity: number) {
    if (quantity < 1) {
      throw new ConflictException('Quantidade deve ser pelo menos 1');
    }

    const cart = await this.getOrCreateCart(userId);
    
    const item = await this.prisma.cartItem.findFirst({
      where: {
        id: itemId,
        cartId: cart.id,
      },
      include: {
        product: true,
      },
    });

    if (!item) {
      throw new NotFoundException('Item não encontrado no carrinho');
    }

    if (item.product.stockQuantity < quantity) {
      throw new ConflictException('Quantidade indisponível em estoque');
    }

    return this.prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            imageUrl: true,
          },
        },
      },
    });
  }

  // Remover item do carrinho
  async removeItem(userId: number, itemId: number) {
    const cart = await this.getOrCreateCart(userId);
    
    const item = await this.prisma.cartItem.findFirst({
      where: {
        id: itemId,
        cartId: cart.id,
      },
    });

    if (!item) {
      throw new NotFoundException('Item não encontrado no carrinho');
    }

    return this.prisma.cartItem.delete({
      where: { id: itemId },
    });
  }

  // Limpar carrinho
  async clearCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);
    
    return this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });
  }
}