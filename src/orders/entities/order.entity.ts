import { Payement } from 'src/payements/entities/payement.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne, OneToOne } from 'typeorm';
import { OrderLine } from './order-line.entity';

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn({name: 'order_id'})
    orderId: number;

    @Column({name: 'order_status'})
    orderStatus: 'pending' | 'shipped' | 'delivered' | 'canceled';

    @Column({name: 'order_date'})
    orderDate: Date;

    @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
    user: User;

    @OneToMany(() => OrderLine, (orderLine) => orderLine.order, { cascade: true })
    orderLines: OrderLine[];

    @OneToOne(() => Payement, (payement) => payement.order)
    payement: Payement;
}