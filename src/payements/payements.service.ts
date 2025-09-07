import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from 'src/orders/entities/order.entity';

@Injectable()
export class PayementsService {

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ){}

  findAll(userId: number) {
    return this.orderRepository.find({
      where: { user: { id: userId } },
      relations: ['payement'],
    });
  }
}
