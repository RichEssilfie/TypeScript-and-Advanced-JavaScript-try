"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiService_1 = require("./services/apiService");
const Product_1 = require("./models/Product");
const errorHandler_1 = require("./utils/errorHandler");
async function main() {
    try {
        console.log("Fetching products...\n");
        const productsData = await (0, apiService_1.fetchProducts)();
        const products = productsData.slice(0, 5).map((p) => new Product_1.Product(p));
        products.forEach(product => product.displayDetails());
    }
    catch (error) {
        (0, errorHandler_1.handleError)(error);
    }
}
main();
