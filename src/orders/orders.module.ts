import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { OrderLine } from './entities/order-line.entity';
import { Order } from './entities/order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderLineSubscriber } from './subscribers/order-line.subscriber';
import { ProductsService } from 'src/products/products.service';
import { Product } from 'src/products/entities/product.entity';
import { Payement } from 'src/payements/entities/payement.entity';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderLineSubscriber,ProductsService],
  imports: [TypeOrmModule.forFeature([Order, OrderLine, Product, Payement])],
})
export class OrdersModule {}
