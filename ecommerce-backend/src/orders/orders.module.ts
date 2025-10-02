import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { CartModule } from '../cart/cart.module';

@Module({
  imports: [
    PrismaModule,
    CartModule, // ← Importar CartModule para usar o CartService
    JwtModule.register({
      secret: 'chaveSuperSecreta123',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}