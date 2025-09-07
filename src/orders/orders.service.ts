import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderLine } from './entities/order-line.entity';
import { Order } from './entities/order.entity';
import { ProductsService } from 'src/products/products.service';
import { Payement } from 'src/payements/entities/payement.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderLine)
    private readonly orderLineRepository: Repository<OrderLine>,
    @InjectRepository(Payement)
    private readonly payementRepository: Repository<Payement>,
    private readonly productService: ProductsService
  ) {}
  
  async create(createOrderDto: CreateOrderDto, userId: number) {

    let orderTotalPrice: number = 0;

    const order = this.orderRepository.create({
      orderStatus: createOrderDto.orderStatus ?? 'pending',
      orderDate: createOrderDto.orderDate ?? new Date(),
      user: { id: userId }, // sets FK user_id
    });

    const savedOrder = await this.orderRepository.save(order);

    createOrderDto.products.forEach(async (product) => {
      const priceProduct = (await this.productService.findPriceTag(product.productId)) ?? 0
      orderTotalPrice += product.quantity * priceProduct
    })

    const orderLines = createOrderDto.products.map((product) =>
      // create orderLine entity instance
      this.orderLineRepository.create({
        order: { orderId: savedOrder.orderId }, // sets FK order_id
        product: { productId: product.productId }, // sets FK product_id
        quantity: product.quantity,
      }),
    );
    await this.orderLineRepository.save(orderLines);
    
    const orderPayement = this.payementRepository.create(
      {
        totalPrice: orderTotalPrice,
        payementMethod: createOrderDto.payementMethod,
        payementStatus: createOrderDto.payementStatus ?? 'pending',
        order: {orderId: savedOrder.orderId}
      }
    )
    await this.payementRepository.save(orderPayement);

    return {
      message: 'Order created successfully',
      orderId: savedOrder.orderId,
    }
  }

  findAll(userId: number) {
    return this.orderRepository.find({
      where: { user: { id: userId } },
      relations: ['orderLines', 'orderLines.product', 'payement'],
    });
  }

  findOne(id: number) {
    return this.orderRepository.findOne({
      where: { orderId: id },
      relations: ['orderLines', 'orderLines.product', 'payement'],
    });
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return this.orderRepository.update(id, updateOrderDto);
  }

  remove(id: number) {
    return this.orderRepository.delete(id);
  }
}
