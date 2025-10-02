import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { UploadModule } from '../upload/upload.module'; // ← Adicionar

@Module({
  imports: [
    PrismaModule,
    UploadModule, // ← Adicionar
    JwtModule.register({
      secret: 'chaveSuperSecreta123',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}