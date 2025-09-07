import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { PayementsModule } from './payements/payements.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Product } from './products/entities/product.entity';
import { Order } from './orders/entities/order.entity';
import { OrderLine } from './orders/entities/order-line.entity';
import { Payement } from './payements/entities/payement.entity';
import { AuthModule } from './auth/auth.module';
import { OrderLineSubscriber } from './orders/subscribers/order-line.subscriber';

@Module({
  imports: [
    // Loads .env file and makes it available app-wide
    ConfigModule.forRoot({
      isGlobal: true, // no need to import in every module
      expandVariables: true, // allows nested variables
    }),
    // Connects to the database using TypeORM
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: process.env.DB_NAME,
      entities: [User,Product,Order,OrderLine,Payement],
      subscribers: [OrderLineSubscriber],
      synchronize: true,
    }),
    UsersModule,
    ProductsModule, 
    OrdersModule, 
    PayementsModule, AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
