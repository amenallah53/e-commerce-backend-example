export class CreatePayementDto {
    payementMethod: 'paypal' | 'credit_card' | 'bank_transfer' | 'cash_on_delivery';
    payementStatus?: 'pending' | 'completed' | 'failed' | 'refunded';
}
