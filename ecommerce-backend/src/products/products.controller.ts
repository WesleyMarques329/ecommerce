import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  UseInterceptors, 
  UploadedFile,
  BadRequestException,
  Query 
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { RolesGuard } from '../roles/roles.guard';
import { Roles } from '../roles/roles.decorator';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UploadService } from '../upload/upload.service';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly uploadService: UploadService,
  ) {}

  // 🔎 Busca textual
  @Get('search')
  async search(
    @Query('q') searchTerm: string,
    @Query('page') page: any,
    @Query('limit') limit: any,
  ) {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    if (!searchTerm) {
      throw new BadRequestException('Termo de busca é obrigatório');
    }
    return this.productsService.searchProducts(searchTerm, pageNumber, limitNumber);
  }

  // 🔎 Filtros avançados
  @Get('filter')
  async filter(
    @Query('categoryId') categoryId?: any,
    @Query('minPrice') minPrice?: any,
    @Query('maxPrice') maxPrice?: any,
    @Query('inStock') inStock?: boolean,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
    @Query('page') page: any = 1,
    @Query('limit') limit: any = 10,
  ) {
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

  // 🔎 Listagem paginada
  @Get()
  async findAll(
    @Query('page') page: any,
    @Query('limit') limit: any,
    @Query('sortBy') sortBy: string = 'createdAt',
    @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
  ) {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    return this.productsService.findAllPaginated(pageNumber, limitNumber, sortBy, sortOrder);
  }

  // 🔎 Produtos em destaque
  @Get('featured')
  async findFeatured() {
    return this.productsService.findFeatured(8);
  }

  // 🔎 Get por ID
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    return this.productsService.findOne(productId);
  }

  // 🔎 Imagens de um produto
  @Get(':id/images')
  async getProductImages(@Param('id') id: string) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    return this.productsService.getProductImages(productId);
  }

  // ✅ Criar produto
  @Post()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async create(@Body() createProductDto: {
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    stockQuantity: number;
    categoryId?: number;
  }) {
    console.log("📦 Criando produto:", createProductDto);

    if (!createProductDto.name || !createProductDto.description) {
      throw new BadRequestException("Nome e descrição são obrigatórios");
    }
    if (isNaN(Number(createProductDto.price)) || Number(createProductDto.price) <= 0) {
      throw new BadRequestException("Preço inválido");
    }
    if (isNaN(Number(createProductDto.stockQuantity)) || Number(createProductDto.stockQuantity) < 0) {
      throw new BadRequestException("Estoque inválido");
    }

    return this.productsService.create({
      ...createProductDto,
      price: Number(createProductDto.price),
      stockQuantity: Number(createProductDto.stockQuantity),
      categoryId: createProductDto.categoryId ? Number(createProductDto.categoryId) : undefined,
    });
  }

  // ✅ Atualizar produto
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: {
      name?: string;
      description?: string;
      price?: number;
      imageUrl?: string;
      stockQuantity?: number;
      categoryId?: number;
      isActive?: boolean;
      isFeatured?: boolean;
    },
  ) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    return this.productsService.update(productId, updateProductDto);
  }

  // ✅ Remover produto (soft delete)
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async remove(@Param('id') id: string) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    return this.productsService.remove(productId);
  }

  // ✅ Upload de imagem (arquivo)
  @Post(':id/images')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @UseInterceptors(FileInterceptor('image', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const randomName = Array(32).fill(null)
          .map(() => (Math.round(Math.random() * 16)).toString(16))
          .join('');
        return cb(null, `${randomName}${extname(file.originalname)}`);
      },
    }),
    fileFilter: (req, file, cb) => {
      if (file.mimetype.match(/\/(jpg|jpeg|png|gif|webp)$/)) {
        cb(null, true);
      } else {
        cb(new Error('Tipo de arquivo não suportado'), false);
      }
    },
    limits: { fileSize: 5 * 1024 * 1024 },
  }))
  async uploadImage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    if (!file) throw new BadRequestException('Nenhum arquivo enviado');

    const imageData = {
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
    };
    return this.productsService.addImage(productId, imageData);
  }

  // ✅ Remover imagem
  @Delete(':id/images/:imageId')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async removeImage(
    @Param('id') id: string,
    @Param('imageId') imageId: string,
  ) {
    const productId = Number(id);
    const imgId = Number(imageId);
    if (isNaN(productId) || isNaN(imgId)) {
      throw new BadRequestException('IDs inválidos');
    }
    return this.productsService.removeImage(productId, imgId);
  }

  // ✅ Adicionar imagem por URL
  @Post(':id/images/url')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  async addImageFromUrl(
    @Param('id') id: string,
    @Body() body: { imageUrl: string },
  ) {
    const productId = Number(id);
    if (isNaN(productId)) throw new BadRequestException('ID inválido');
    if (!body.imageUrl) throw new BadRequestException('URL da imagem é obrigatória');

    const urlParts = body.imageUrl.split('/');
    const filename = urlParts[urlParts.length - 1];
    
    const imageData = {
      filename,
      originalName: filename,
      path: body.imageUrl,
    };
    return this.productsService.addImage(productId, imageData);
  }
}
