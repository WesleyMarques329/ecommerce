import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  // ✅ Criar produto
  async create(data: {
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    stockQuantity: number;
    categoryId?: number;
  }) {
    console.log("📥 [ProductsService.create] Dados recebidos:", data);

    const product = await this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        imageUrl: data.imageUrl,
        stockQuantity: data.stockQuantity,
        categoryId: data.categoryId,
        isActive: true,
        isFeatured: false,
      },
    });

    console.log("✅ Produto criado com sucesso:", product);
    return product;
  }

  // ✅ Buscar produto por ID + relacionados
  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        category: { select: { id: true, name: true } },
        images: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!product || !product.isActive) {
      throw new NotFoundException('Produto não encontrado');
    }

    // Buscar relacionados
    let related: any[] = [];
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

  // ✅ Atualizar produto
  async update(id: number, data: {
    name?: string;
    description?: string;
    price?: number;
    imageUrl?: string;
    stockQuantity?: number;
    categoryId?: number;
    isActive?: boolean;
    isFeatured?: boolean;
  }) {
    await this.findOne(id);

    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  // ✅ Soft delete
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // ✅ Adicionar imagem
  async addImage(productId: number, imageData: { filename: string; originalName: string; path: string }) {
    await this.findOne(productId);

    return this.prisma.productImage.create({
      data: {
        productId,
        filename: imageData.filename,
        originalName: imageData.originalName,
        path: imageData.path,
      },
    });
  }

  // ✅ Buscar imagens
  async getProductImages(productId: number) {
    return this.prisma.productImage.findMany({
      where: { productId },
      orderBy: { createdAt: 'asc' },
    });
  }

  // ✅ Remover imagem
  async removeImage(productId: number, imageId: number) {
    const image = await this.prisma.productImage.findFirst({
      where: { id: imageId, productId },
    });

    if (!image) throw new NotFoundException('Imagem não encontrada');

    return this.prisma.productImage.delete({ where: { id: imageId } });
  }

  // 🔍 Busca textual
  async searchProducts(searchTerm: string, page: number = 1, limit: number = 10) {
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
        include: { category: { select: { id: true, name: true } } },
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

  // 🔍 Filtros avançados
  async filterProducts(filters: {
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const whereCondition: any = { isActive: true };

    if (filters.categoryId) whereCondition.categoryId = filters.categoryId;
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      whereCondition.price = {};
      if (filters.minPrice !== undefined) whereCondition.price.gte = filters.minPrice;
      if (filters.maxPrice !== undefined) whereCondition.price.lte = filters.maxPrice;
    }
    if (filters.inStock !== undefined) {
      whereCondition.stockQuantity = filters.inStock ? { gt: 0 } : { equals: 0 };
    }

    let orderBy: any = { createdAt: 'desc' };
    if (filters.sortBy) {
      orderBy = { [filters.sortBy]: filters.sortOrder || 'asc' };
    }

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where: whereCondition,
        include: { category: { select: { id: true, name: true } } },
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

  // ⭐ Produtos em destaque
  async findFeatured(limit: number = 8) {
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

  // 📃 Paginação geral
  async findAllPaginated(page: number = 1, limit: number = 10, sortBy: string = 'createdAt', sortOrder: 'asc' | 'desc' = 'desc') {
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where: { isActive: true },
        include: { category: { select: { id: true, name: true } } },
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
}
