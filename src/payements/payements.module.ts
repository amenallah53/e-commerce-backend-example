import { Module } from '@nestjs/common';
import { PayementsService } from './payements.service';
import { PayementsController } from './payements.controller';
import { Order } from 'src/orders/entities/order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [PayementsController],
  providers: [PayementsService],
  imports: [TypeOrmModule.forFeature([Order])]
})
export class PayementsModule {}
