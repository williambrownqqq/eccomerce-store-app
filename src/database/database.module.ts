import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // Debug logging
        console.log('=== DATABASE CONNECTION CONFIG ===');
        console.log('DATABASE_HOST:', configService.get('DATABASE_HOST'));
        console.log('DATABASE_PORT:', configService.get('DATABASE_PORT'));
        console.log('DATABASE_USER:', configService.get('DATABASE_USER'));
        console.log('DATABASE_NAME:', configService.get('DATABASE_NAME'));
        console.log('NODE_ENV:', configService.get('NODE_ENV'));
        console.log('================================');

        return {
          type: 'postgres',
          host: configService.getOrThrow('DATABASE_HOST'),
          port: configService.getOrThrow('DATABASE_PORT'),
          username: configService.getOrThrow('DATABASE_USER'),
          password: configService.getOrThrow('DATABASE_PASSWORD'),
          database: configService.getOrThrow('DATABASE_NAME'),

          autoLoadEntities: true, // automatically load entities, no need to specify them here
          synchronize: configService.getOrThrow('DATABASE_SYNCHRONIZE'), // true or false, true creates tables automatically each time after app starts, never true in production
          logging: true,

          retryAttempts: 10,
          retryDelay: 3000,
        };
      },
    }),
    // UserModule,
    // ProductsModule,
    // OrdersModule,
    // CartItemModule,
    // CategoryModule,
    // CouponModule,
  ],
})
export class DatabaseModule {}
