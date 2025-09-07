import { IsArray, ValidateNested, IsInt, Min } from "class-validator";
import { Type } from "class-transformer";

class ProductPurchase {
  @IsInt()
  productId: number;

  @IsInt()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  orderStatus?: 'pending' | 'shipped' | 'delivered' | 'canceled' = 'pending';

  orderDate?: Date = new Date();

  payementMethod: 'paypal' | 'credit_card' | 'bank_transfer' | 'cash_on_delivery';
  
  payementStatus?: 'pending' | 'completed' | 'failed' | 'refunded' = 'pending';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductPurchase)
  products: ProductPurchase[];
}
