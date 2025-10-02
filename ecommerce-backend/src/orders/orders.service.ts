import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private cartService: CartService,
  ) {}

  // Criar pedido a partir do carrinho
  async createOrder(userId: number) {
  // Buscar carrinho do usuário
  const cart = await this.cartService.findUserCart(userId);
  
  if (!cart.items || cart.items.length === 0) {
    throw new ConflictException('Carrinho vazio');
  }

  // Verificar estoque de todos os itens
  for (const item of cart.items) {
    if (item.product.stockQuantity < item.quantity) {
      throw new ConflictException(
        `Produto "${item.product.name}" não tem estoque suficiente. Disponível: ${item.product.stockQuantity}`
      );
    }
  }

    // Usar transação para garantir consistência
  return this.prisma.$transaction(async (tx) => {
    // Criar pedido
    const order = await tx.order.create({
      data: {
        userId,
        totalAmount: cart.total,
        status: 'PENDING',
      },
    });

    // Criar itens do pedido
    for (const cartItem of cart.items) {
      // Criar item do pedido
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId: cartItem.productId,
          quantity: cartItem.quantity,
          unitPrice: cartItem.price,
        },
      });

      // Atualizar estoque do produto
      await tx.product.update({
        where: { id: cartItem.productId },
        data: {
          stockQuantity: {
            decrement: cartItem.quantity,
          },
        },
      });
    }

    // Limpar carrinho
    await tx.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    // Buscar pedido completo para retornar
    return tx.order.findUnique({
      where: { id: order.id },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
    });
  });
}

  // Listar pedidos do usuário
  async findUserOrders(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Buscar pedido específico do usuário
  async findUserOrder(userId: number, orderId: number) {
    const order = await this.prisma.order.findFirst({
      where: {
        id: orderId,
        userId,
      },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                description: true,
                imageUrl: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return order;
  }

  // Atualizar status do pedido (apenas ADMIN)
  async updateOrderStatus(orderId: number, status: string) {
    const validStatuses = ['PENDING', 'PAID', 'PREPARING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
    
    if (!validStatuses.includes(status)) {
      throw new ConflictException('Status inválido');
    }

    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
    });
  }

  // Listar todos os pedidos (apenas ADMIN)
  async findAllOrders() {
    return this.prisma.order.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                imageUrl: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}