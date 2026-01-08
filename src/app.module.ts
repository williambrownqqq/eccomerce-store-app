import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { OrderModule } from './order/order.module';
import { OrderItemModule } from './order-item/order-item.module';
import { UserModule } from './user/user.module';
import { CartItemModule } from './cart-item/cart-item.module';
import { CategoryModule } from './category/category.module';
import { CouponModule } from './coupon/coupon.module';
import { ProductModule } from './product/product.module';
import { ConfigModule } from '@nestjs/config/dist/config.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    OrderModule,
    OrderItemModule,
    UserModule,
    CartItemModule,
    CategoryModule,
    CouponModule,
    ProductModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
