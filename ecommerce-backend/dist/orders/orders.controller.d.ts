import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(request: any): Promise<({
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
    findUserOrders(request: any): Promise<({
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
    findUserOrder(request: any, id: string): Promise<{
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
    updateStatus(id: string, updateStatusDto: {
        status: string;
    }): Promise<{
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
