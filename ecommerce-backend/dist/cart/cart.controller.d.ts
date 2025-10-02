import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    addItem(request: any, addItemDto: {
        productId: number;
        quantity?: number;
    }): Promise<{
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
    findUserCart(request: any): Promise<{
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
    updateItemQuantity(request: any, id: string, updateQuantityDto: {
        quantity: number;
    }): Promise<{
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
    removeItem(request: any, id: string): Promise<{
        id: number;
        price: number;
        productId: number;
        cartId: number;
        quantity: number;
    }>;
    clearCart(request: any): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
