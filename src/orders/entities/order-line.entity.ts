import { Entity, Column, ManyToOne, PrimaryColumn, JoinColumn } from 'typeorm';
import { Order } from './order.entity';
import { Product } from 'src/products/entities/product.entity';

@Entity('order_lines')
export class OrderLine {

    @PrimaryColumn({name: 'order_id'})
    orderId: number;

    @PrimaryColumn({name: 'product_id'})
    productId: number;

    @ManyToOne(() => Order, (order) => order.orderLines, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @ManyToOne(() => Product, (product) => product.orderLines, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @Column({name: 'quantity'})
    quantity: number;
}
