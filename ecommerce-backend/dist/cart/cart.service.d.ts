import { PrismaService } from '../prisma/prisma.service';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    private getOrCreateCart;
    addItem(userId: number, productId: number, quantity?: number): Promise<{
        product: {
            id: number;
            name: string;
            price: number;
            imageUrl: string | null;
        };
    } & {
        id: number;
        price: number;
        productId: number;
        cartId: number;
        quantity: number;
    }>;
    findUserCart(userId: number): Promise<{
        total: number;
        items: ({
            product: {
                id: number;
                name: string;
                price: number;
                imageUrl: string | null;
                stockQuantity: number;
            };
        } & {
            id: number;
            price: number;
            productId: number;
            cartId: number;
            quantity: number;
        })[];
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
    }>;
    updateItemQuantity(userId: number, itemId: number, quantity: number): Promise<{
        product: {
            id: number;
            name: string;
            price: number;
            imageUrl: string | null;
        };
    } & {
        id: number;
        price: number;
        productId: number;
        cartId: number;
        quantity: number;
    }>;
    removeItem(userId: number, itemId: number): Promise<{
        id: number;
        price: number;
        productId: number;
        cartId: number;
        quantity: number;
    }>;
    clearCart(userId: number): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
