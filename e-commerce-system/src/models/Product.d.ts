export interface ProductData {
    id: number;
    title: string;
    price: number;
    discountPercentage: number;
    category: string;
}
export declare class Product {
    private data;
    constructor(data: ProductData);
    displayDetails(): void;
    getPriceWithDiscount(): number;
}
//# sourceMappingURL=Product.d.ts.map