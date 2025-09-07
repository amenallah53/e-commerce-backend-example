// order-line.subscriber.ts
import { EventSubscriber, EntitySubscriberInterface, InsertEvent } from 'typeorm';
import { OrderLine } from '../entities/order-line.entity';
import { Product } from 'src/products/entities/product.entity';

@EventSubscriber()
export class OrderLineSubscriber implements EntitySubscriberInterface<OrderLine> {
  listenTo() {
    return OrderLine;
  }

  async afterInsert(event: InsertEvent<OrderLine>) {
    const { productId, quantity } = event.entity;

    await event.manager.decrement(
      Product,
      { productId },
      "stockProduct",
      quantity
    );
  }
}
