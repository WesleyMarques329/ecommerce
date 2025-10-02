"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getOrCreateCart(userId) {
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
    async addItem(userId, productId, quantity = 1) {
        const product = await this.prisma.product.findUnique({
            where: { id: productId, isActive: true },
        });
        if (!product) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        if (product.stockQuantity < quantity) {
            throw new common_1.ConflictException('Quantidade indisponível em estoque');
        }
        const cart = await this.getOrCreateCart(userId);
        const existingItem = await this.prisma.cartItem.findFirst({
            where: {
                cartId: cart.id,
                productId,
            },
        });
        if (existingItem) {
            return this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: {
                    quantity: existingItem.quantity + quantity,
                    price: product.price,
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
        return this.prisma.cartItem.create({
            data: {
                cartId: cart.id,
                productId,
                quantity,
                price: product.price,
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
    async findUserCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        const total = cart.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
        return {
            ...cart,
            total,
        };
    }
    async updateItemQuantity(userId, itemId, quantity) {
        if (quantity < 1) {
            throw new common_1.ConflictException('Quantidade deve ser pelo menos 1');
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
            throw new common_1.NotFoundException('Item não encontrado no carrinho');
        }
        if (item.product.stockQuantity < quantity) {
            throw new common_1.ConflictException('Quantidade indisponível em estoque');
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
    async removeItem(userId, itemId) {
        const cart = await this.getOrCreateCart(userId);
        const item = await this.prisma.cartItem.findFirst({
            where: {
                id: itemId,
                cartId: cart.id,
            },
        });
        if (!item) {
            throw new common_1.NotFoundException('Item não encontrado no carrinho');
        }
        return this.prisma.cartItem.delete({
            where: { id: itemId },
        });
    }
    async clearCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        return this.prisma.cartItem.deleteMany({
            where: { cartId: cart.id },
        });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map