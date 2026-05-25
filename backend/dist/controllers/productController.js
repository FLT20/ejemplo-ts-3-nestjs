"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const productModel_1 = require("../models/productModel");
class ProductController {
    static async getAllProducts() {
        return productModel_1.products;
    }
    static async getCategories() {
        return productModel_1.categories;
    }
}
exports.ProductController = ProductController;
//# sourceMappingURL=productController.js.map