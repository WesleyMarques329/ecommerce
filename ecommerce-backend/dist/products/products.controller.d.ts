import { ProductsService } from './products.service';
import { UploadService } from '../upload/upload.service';
export declare class ProductsController {
    private readonly productsService;
    private readonly uploadService;
    constructor(productsService: ProductsService, uploadService: UploadService);
    search(searchTerm: string, page: any, limit: any): Promise<{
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
    filter(categoryId?: any, minPrice?: any, maxPrice?: any, inStock?: boolean, sortBy?: string, sortOrder?: 'asc' | 'desc', page?: any, limit?: any): Promise<{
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
    findAll(page: any, limit: any, sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{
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
    findFeatured(): Promise<({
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
    findOne(id: string): Promise<{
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
    getProductImages(id: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }[]>;
    create(createProductDto: {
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
    update(id: string, updateProductDto: {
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
    remove(id: string): Promise<{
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
    uploadImage(id: string, file: Express.Multer.File): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }>;
    removeImage(id: string, imageId: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }>;
    addImageFromUrl(id: string, body: {
        imageUrl: string;
    }): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        filename: string;
        originalName: string;
        path: string;
    }>;
}
