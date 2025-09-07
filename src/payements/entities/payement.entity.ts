import { Order } from 'src/orders/entities/order.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from 'typeorm';

@Entity('payements')
export class Payement {
    @PrimaryGeneratedColumn('uuid',{name: 'payement_ref'})
    payementRef: string;

    @Column({name: 'total_price'})
    totalPrice: number;

    @Column({name: 'payement_method'})
    payementMethod: 'paypal' | 'credit_card' | 'bank_transfer' | 'cash_on_delivery';

    @Column({name: 'payement_status'})
    payementStatus: 'pending' | 'completed' | 'failed' | 'refunded';

    @OneToOne(() => Order, order => order.payement)
    @JoinColumn({ name: 'order_id' })
    order: Order;
}
