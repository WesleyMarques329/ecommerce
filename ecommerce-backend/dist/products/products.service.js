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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        console.log("📥 [ProductsService.create] Dados recebidos:", data);
        try {
            const product = await this.prisma.product.create({
                data: {
                    name: data.name,
                    description: data.description,
                    price: Number(data.price),
                    imageUrl: data.imageUrl || null,
                    stockQuantity: Number(data.stockQuantity),
                    categoryId: data.categoryId ? Number(data.categoryId) : null,
                    isActive: true,
                    isFeatured: false,
                },
            });
            console.log("✅ Produto criado com sucesso:", product);
            return product;
        }
        catch (error) {
            console.error("❌ Erro ao criar produto:", error);
            if (error.code === 'P2002') {
                throw new common_1.BadRequestException("Produto com este nome já existe");
            }
            throw new common_1.InternalServerErrorException("Erro ao criar produto. Verifique os logs do servidor.");
        }
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                category: {
                    select: { id: true, name: true },
                },
                images: { orderBy: { createdAt: 'asc' } },
            },
        });
        if (!product || !product.isActive) {
            throw new common_1.NotFoundException('Produto não encontrado');
        }
        let related = [];
        if (product.categoryId) {
            related = await this.prisma.product.findMany({
                where: {
                    isActive: true,
                    categoryId: product.categoryId,
                    id: { not: product.id },
                },
                take: 4,
                orderBy: { createdAt: 'desc' },
            });
        }
        return { ...product, related };
    }
    async update(id, data) {
        await this.findOne(id);
        return this.prisma.product.update({
            where: { id },
            data,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.product.update({
            where: { id },
            data: { isActive: false },
        });
    }
    async addImage(productId, imageData) {
        await this.findOne(productId);
        const imageUrl = `http://localhost:4000/uploads/${imageData.filename}`;
        return this.prisma.productImage.create({
            data: {
                productId,
                filename: imageData.filename,
                originalName: imageData.originalName,
                path: imageUrl,
            },
        });
    }
    async getProductImages(productId) {
        return this.prisma.productImage.findMany({
            where: { productId },
            orderBy: { createdAt: 'asc' },
        });
    }
    async removeImage(productId, imageId) {
        const image = await this.prisma.productImage.findFirst({
            where: { id: imageId, productId },
        });
        if (!image) {
            throw new common_1.NotFoundException('Imagem não encontrada');
        }
        return this.prisma.productImage.delete({
            where: { id: imageId },
        });
    }
    async searchProducts(searchTerm, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const whereCondition = {
            isActive: true,
            OR: [
                { name: { contains: searchTerm } },
                { description: { contains: searchTerm } },
            ],
        };
        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where: whereCondition,
                include: {
                    category: { select: { id: true, name: true } },
                },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.product.count({ where: whereCondition }),
        ]);
        return {
            products,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1,
            },
        };
    }
    async filterProducts(filters) {
        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const skip = (page - 1) * limit;
        const whereCondition = { isActive: true };
        if (filters.categoryId) {
            whereCondition.categoryId = filters.categoryId;
        }
        if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
            whereCondition.price = {};
            if (filters.minPrice !== undefined) {
                whereCondition.price.gte = filters.minPrice;
            }
            if (filters.maxPrice !== undefined) {
                whereCondition.price.lte = filters.maxPrice;
            }
        }
        if (filters.inStock !== undefined) {
            whereCondition.stockQuantity = filters.inStock
                ? { gt: 0 }
                : { equals: 0 };
        }
        let orderBy = { createdAt: 'desc' };
        if (filters.sortBy) {
            orderBy = { [filters.sortBy]: filters.sortOrder || 'asc' };
        }
        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where: whereCondition,
                include: {
                    category: { select: { id: true, name: true } },
                },
                skip,
                take: limit,
                orderBy,
            }),
            this.prisma.product.count({ where: whereCondition }),
        ]);
        return {
            products,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1,
            },
        };
    }
    async findFeatured(limit = 8) {
        return this.prisma.product.findMany({
            where: { isActive: true, isFeatured: true },
            take: limit,
            orderBy: { createdAt: 'desc' },
            include: {
                category: { select: { id: true, name: true } },
                images: { take: 1, orderBy: { createdAt: 'asc' } },
            },
        });
    }
    async toggleFeatured(id, isFeatured) {
        await this.findOne(id);
        return this.prisma.product.update({
            where: { id },
            data: { isFeatured },
        });
    }
    async findAllPaginated(page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
        const skip = (page - 1) * limit;
        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where: { isActive: true },
                include: {
                    category: { select: { id: true, name: true } },
                },
                skip,
                take: limit,
                orderBy: { [sortBy]: sortOrder },
            }),
            this.prisma.product.count({ where: { isActive: true } }),
        ]);
        return {
            products,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1,
            },
        };
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map