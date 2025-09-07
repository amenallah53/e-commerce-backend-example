import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  // constructor to inject the repository for Product entity
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    return this.productRepository.save(createProductDto); // saves a new product to the database
  }

  findAll(): Promise<Product[]> {
    return this.productRepository.find(); // fetches all products from the database
  }

  findOne(id: number) {
    return this.productRepository.findOneBy({ productId: id }); // fetches a single product by its ID
  }

  async findPriceTag(id: number) {
    const product = await this.productRepository.findOne({
      where: {productId: id},
      select: ['priceProduct']
    })
    return product?.priceProduct
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return this.productRepository.update(id, updateProductDto); // updates a product by its ID
  }

  updateStock(id: number, newStock: number) {
    return this.productRepository.update(id, { stockProduct: newStock }); // updates the stock of a product
  }

  remove(id: number) {
    return this.productRepository.delete(id); // deletes a product by its ID
  }
}
