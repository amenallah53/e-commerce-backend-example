import { Order } from 'src/orders/entities/order.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, BeforeInsert } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn({name: 'id'})
    id: number;

    @Column({ name: 'username', unique: true })
    username: string;

    @Column({ name: 'first_name' })
    firstName: string;

    @Column({ name: 'last_name' })
    lastName: string;

    @Column({ name: 'email', unique: true })
    email: string;

    @Column({ name: 'hash_password' })
    password: string;

    @Column({ name: 'is_admin', default: false })
    isAdmin: boolean;

    @OneToMany(() => Order, (order) => order.user, { cascade: true })
    orders: Order[];

    @BeforeInsert()
    async hashUserPassword() {
        // Logic to hash the password before saving to the database
        // For example, using bcrypt:
        this.password = bcrypt.hashSync(this.password, 10);
    }
    
}
