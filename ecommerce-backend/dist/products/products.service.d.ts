import { PrismaService } from '../prisma/prisma.service';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name: string;
        description: string;
        price: number;
        imageUrl?: string;
        stockQuantity: number;
        categoryId?: number;
    }): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    }>;
    findOne(id: number): Promise<{
        related: any[];
        category: {
            id: number;
            name: string;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            productId: number;
            filename: string;
            originalName: string;
            path: string;
        }[];
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    }>;
    update(id: number, data: {
        name?: string;
        description?: string;
        price?: number;
        imageUrl?: string;
        stockQuantity?: number;
        categoryId?: number;
        isActive?: boolean;
        isFeatured?: boolean;
    }): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    }>;
    addImage(productId: number, imageData: {
        filename: string;
        originalName: string;
        path: string;
    }): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }>;
    getProductImages(productId: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }[]>;
    removeImage(productId: number, imageId: number): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }>;
    searchProducts(searchTerm: string, page?: number, limit?: number): Promise<{
        products: ({
            category: {
                id: number;
                name: string;
            } | null;
        } & {
            id: number;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            price: number;
            imageUrl: string | null;
            stockQuantity: number;
            isActive: boolean;
            isFeatured: boolean;
            categoryId: number | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    filterProducts(filters: {
        categoryId?: number;
        minPrice?: number;
        maxPrice?: number;
        inStock?: boolean;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
        page?: number;
        limit?: number;
    }): Promise<{
        products: ({
            category: {
                id: number;
                name: string;
            } | null;
        } & {
            id: number;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            price: number;
            imageUrl: string | null;
            stockQuantity: number;
            isActive: boolean;
            isFeatured: boolean;
            categoryId: number | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    findFeatured(limit?: number): Promise<({
        category: {
            id: number;
            name: string;
        } | null;
        images: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            productId: number;
            filename: string;
            originalName: string;
            path: string;
        }[];
    } & {
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    })[]>;
    toggleFeatured(id: number, isFeatured: boolean): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        stockQuantity: number;
        isActive: boolean;
        isFeatured: boolean;
        categoryId: number | null;
    }>;
    findAllPaginated(page?: number, limit?: number, sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{
        products: ({
            category: {
                id: number;
                name: string;
            } | null;
        } & {
            id: number;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            price: number;
            imageUrl: string | null;
            stockQuantity: number;
            isActive: boolean;
            isFeatured: boolean;
            categoryId: number | null;
        })[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
}
