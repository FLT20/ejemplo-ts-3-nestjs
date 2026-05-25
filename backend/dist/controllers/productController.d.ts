import { Product } from '@/frontend/types';
export declare class ProductController {
    static getAllProducts(): Promise<Product[]>;
    static getCategories(): Promise<string[]>;
}
