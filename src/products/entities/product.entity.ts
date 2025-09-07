import { OrderLine } from 'src/orders/entities/order-line.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn({name: 'product_id'})
    productId: number;

    @Column({name: 'name_product'})
    nameProduct: string;

    @Column({name: 'description_product'})
    descriptionProduct: string;

    @Column({name: 'price_product'})
    priceProduct: number;

    @Column({name: 'stock_product'})
    stockProduct: number;

    @OneToMany(() => OrderLine, (orderLine) => orderLine.product , { cascade: true })
    orderLines: OrderLine[];
}