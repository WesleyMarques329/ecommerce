import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: 'chaveSuperSecreta123',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [CartController],
  providers: [CartService],
  exports: [CartService], // ← ADICIONAR ESTA LINHA
})
export class CartModule {}