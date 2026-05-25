import { products, categories } from '../models/productModel';
import { Product } from '@/frontend/types';

export class ProductController {
  static async getAllProducts(): Promise<Product[]> {
    return products;
  }

  static async getCategories(): Promise<string[]> {
    return categories;
  }
}
