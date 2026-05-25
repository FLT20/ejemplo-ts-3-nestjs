import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): {
        id: number;
        name: string;
        category: string;
        price: number;
        image: string;
    }[];
}
