import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { StoreModule } from './store/store.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { BrandModule } from './brand/brand.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    StoreModule,
    ProductModule,
    CategoryModule,
    BrandModule,
  ],
})
export class AppModule {}
