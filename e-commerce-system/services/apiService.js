"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchProducts = fetchProducts;
const errorHandler_1 = require("../utils/errorHandler");
const BASE_URL = "https://dummyjson.com/products";
async function fetchProducts() {
    try {
        const response = await fetch(BASE_URL);
        if (!response.ok) {
            throw new errorHandler_1.ApiError("Failed to fetch products.");
        }
        const data = await response.json();
        return data.products;
    }
    catch (error) {
        throw new errorHandler_1.ApiError("Network error while fetching products.");
    }
}
