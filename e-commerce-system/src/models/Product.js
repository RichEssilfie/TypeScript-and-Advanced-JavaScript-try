"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const discountCalculator_1 = require("../utils/discountCalculator");
const taxCalculator_1 = require("../utils/taxCalculator");
class Product {
    constructor(data) {
        this.data = data;
    }
    displayDetails() {
        console.log(`
Product: ${this.data.title}
Category: ${this.data.category}
Price: $${this.data.price.toFixed(2)}
Discount: ${this.data.discountPercentage}%
Final Price: $${this.getPriceWithDiscount().toFixed(2)}
        `);
    }
    getPriceWithDiscount() {
        const discount = (0, discountCalculator_1.calculateDiscount)(this.data.price, this.data.discountPercentage);
        const discountedPrice = this.data.price - discount;
        const tax = (0, taxCalculator_1.calculateTax)(discountedPrice, this.data.category);
        return discountedPrice + tax;
    }
}
exports.Product = Product;
