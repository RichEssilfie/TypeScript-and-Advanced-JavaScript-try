import { ApiError } from "../utils/errorHandler";

const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts() {

    try {

        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new ApiError("Failed to fetch products.");
        }

        const data = await response.json();

        return data.products;

    } catch (error) {
        throw new ApiError("Network error while fetching products.");
    }
}
