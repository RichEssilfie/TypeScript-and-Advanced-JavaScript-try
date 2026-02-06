import { calculateDiscount } from "../utils/discountCalculator";
import { calculateTax } from "../utils/taxCalculator";

export interface ProductData {
    id: number;
    title: string;
    price: number;
    discountPercentage: number;
    category: string;
}

export class Product {
    constructor(private data: ProductData) {}

    displayDetails(): void {
        console.log(`
Product: ${this.data.title}
Category: ${this.data.category}
Price: $${this.data.price.toFixed(2)}
Discount: ${this.data.discountPercentage}%
Final Price: $${this.getPriceWithDiscount().toFixed(2)}
        `);
    }

    getPriceWithDiscount(): number {
        const discount = calculateDiscount(
            this.data.price,
            this.data.discountPercentage
        );

        const discountedPrice = this.data.price - discount;

        const tax = calculateTax(discountedPrice, this.data.category);

        return discountedPrice + tax;
    }
}
