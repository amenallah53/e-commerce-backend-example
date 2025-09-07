// pipes/validate-stock.pipe.ts
import { Injectable, PipeTransform, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';
import { CreateOrderDto } from 'src/orders/dto/create-order.dto';

@Injectable()
export class ValidateStockPipe implements PipeTransform {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async transform(value: CreateOrderDto) {
    for (const item of value.products) {
      const product = await this.productRepository.findOne({
        where: { productId: item.productId },
      });

      if (!product) {
        throw new BadRequestException(`Product with id ${item.productId} not found`);
      }

      if (item.quantity > product.stockProduct) {
        throw new BadRequestException(
          `Not enough stock for product ${product.nameProduct}. Requested ${item.quantity}, available ${product.stockProduct}`,
        );
      }
    }

    return value;
  }
}
