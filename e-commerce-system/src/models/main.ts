import { fetchProducts } from "./services/apiService";
import { Product } from "./models/Product";
import { handleError } from "./utils/errorHandler";

async function main() {

    try {

        console.log("Fetching products...\n");

        const productsData = await fetchProducts();

        const products = productsData.slice(0, 5).map(
            (p: any) => new Product(p)
        );

        products.forEach(product => product.displayDetails());

    } catch (error) {

        handleError(error);
    }
}

main();
