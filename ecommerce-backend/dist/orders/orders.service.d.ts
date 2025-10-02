import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';
export declare class OrdersService {
    private prisma;
    private cartService;
    constructor(prisma: PrismaService, cartService: CartService);
    createOrder(userId: number): Promise<({
        items: ({
            product: {
                id: number;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    }) | null>;
    findUserOrders(userId: number): Promise<({
        items: ({
            product: {
                id: number;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    })[]>;
    findUserOrder(userId: number, orderId: number): Promise<{
        items: ({
            product: {
                id: number;
                name: string;
                description: string;
                imageUrl: string | null;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    }>;
    updateOrderStatus(orderId: number, status: string): Promise<{
        items: ({
            product: {
                id: number;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    }>;
    findAllOrders(): Promise<({
        user: {
            id: number;
            email: string;
            name: string | null;
        };
        items: ({
            product: {
                id: number;
                name: string;
                imageUrl: string | null;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unitPrice: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalAmount: number;
        status: string;
    })[]>;
}
