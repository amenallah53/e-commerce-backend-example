import { IsString, Min } from "class-validator";

export class CreateProductDto {
    @IsString()
    nameProduct: string;
    @IsString()
    descriptionProduct: string;
    priceProduct: number;
    @Min(0)
    stockProduct: number;
}
