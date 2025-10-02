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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsController = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("./products.service");
const roles_guard_1 = require("../roles/roles.guard");
const roles_decorator_1 = require("../roles/roles.decorator");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const upload_service_1 = require("../upload/upload.service");
let ProductsController = class ProductsController {
    productsService;
    uploadService;
    constructor(productsService, uploadService) {
        this.productsService = productsService;
        this.uploadService = uploadService;
    }
    async search(searchTerm, page, limit) {
        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 10;
        if (!searchTerm) {
            throw new common_1.BadRequestException('Termo de busca é obrigatório');
        }
        return this.productsService.searchProducts(searchTerm, pageNumber, limitNumber);
    }
    async filter(categoryId, minPrice, maxPrice, inStock, sortBy, sortOrder, page = 1, limit = 10) {
        return this.productsService.filterProducts({
            categoryId: categoryId ? Number(categoryId) : undefined,
            minPrice: minPrice ? Number(minPrice) : undefined,
            maxPrice: maxPrice ? Number(maxPrice) : undefined,
            inStock: inStock !== undefined ? inStock === true : undefined,
            sortBy,
            sortOrder,
            page: Number(page) || 1,
            limit: Number(limit) || 10,
        });
    }
    async findAll(page, limit, sortBy = 'createdAt', sortOrder = 'desc') {
        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 10;
        return this.productsService.findAllPaginated(pageNumber, limitNumber, sortBy, sortOrder);
    }
    async findFeatured() {
        return this.productsService.findFeatured(8);
    }
    async findOne(id) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        return this.productsService.findOne(productId);
    }
    async getProductImages(id) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        return this.productsService.getProductImages(productId);
    }
    async create(createProductDto) {
        console.log("📦 Criando produto:", createProductDto);
        if (!createProductDto.name || !createProductDto.description) {
            throw new common_1.BadRequestException("Nome e descrição são obrigatórios");
        }
        if (isNaN(Number(createProductDto.price)) || Number(createProductDto.price) <= 0) {
            throw new common_1.BadRequestException("Preço inválido");
        }
        if (isNaN(Number(createProductDto.stockQuantity)) || Number(createProductDto.stockQuantity) < 0) {
            throw new common_1.BadRequestException("Estoque inválido");
        }
        return this.productsService.create({
            ...createProductDto,
            price: Number(createProductDto.price),
            stockQuantity: Number(createProductDto.stockQuantity),
            categoryId: createProductDto.categoryId ? Number(createProductDto.categoryId) : undefined,
        });
    }
    async update(id, updateProductDto) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        return this.productsService.update(productId, updateProductDto);
    }
    async remove(id) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        return this.productsService.remove(productId);
    }
    async uploadImage(id, file) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        if (!file)
            throw new common_1.BadRequestException('Nenhum arquivo enviado');
        const imageData = {
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
        };
        return this.productsService.addImage(productId, imageData);
    }
    async removeImage(id, imageId) {
        const productId = Number(id);
        const imgId = Number(imageId);
        if (isNaN(productId) || isNaN(imgId)) {
            throw new common_1.BadRequestException('IDs inválidos');
        }
        return this.productsService.removeImage(productId, imgId);
    }
    async addImageFromUrl(id, body) {
        const productId = Number(id);
        if (isNaN(productId))
            throw new common_1.BadRequestException('ID inválido');
        if (!body.imageUrl)
            throw new common_1.BadRequestException('URL da imagem é obrigatória');
        const urlParts = body.imageUrl.split('/');
        const filename = urlParts[urlParts.length - 1];
        const imageData = {
            filename,
            originalName: filename,
            path: body.imageUrl,
        };
        return this.productsService.addImage(productId, imageData);
    }
};
exports.ProductsController = ProductsController;
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('filter'),
    __param(0, (0, common_1.Query)('categoryId')),
    __param(1, (0, common_1.Query)('minPrice')),
    __param(2, (0, common_1.Query)('maxPrice')),
    __param(3, (0, common_1.Query)('inStock')),
    __param(4, (0, common_1.Query)('sortBy')),
    __param(5, (0, common_1.Query)('sortOrder')),
    __param(6, (0, common_1.Query)('page')),
    __param(7, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object, Boolean, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "filter", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('sortBy')),
    __param(3, (0, common_1.Query)('sortOrder')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('featured'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "findFeatured", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id/images'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "getProductImages", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/images'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads',
            filename: (req, file, cb) => {
                const randomName = Array(32).fill(null)
                    .map(() => (Math.round(Math.random() * 16)).toString(16))
                    .join('');
                return cb(null, `${randomName}${(0, path_1.extname)(file.originalname)}`);
            },
        }),
        fileFilter: (req, file, cb) => {
            if (file.mimetype.match(/\/(jpg|jpeg|png|gif|webp)$/)) {
                cb(null, true);
            }
            else {
                cb(new Error('Tipo de arquivo não suportado'), false);
            }
        },
        limits: { fileSize: 5 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "uploadImage", null);
__decorate([
    (0, common_1.Delete)(':id/images/:imageId'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('imageId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "removeImage", null);
__decorate([
    (0, common_1.Post)(':id/images/url'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "addImageFromUrl", null);
exports.ProductsController = ProductsController = __decorate([
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [products_service_1.ProductsService,
        upload_service_1.UploadService])
], ProductsController);
//# sourceMappingURL=products.controller.js.map