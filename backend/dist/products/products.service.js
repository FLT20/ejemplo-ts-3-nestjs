"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
let ProductsService = class ProductsService {
    constructor() {
        this.products = [
            { id: 1, name: 'Televisor Smart TV 55"', category: 'Electrónica', price: 450, image: 'https://images.pexels.com/photos/6487954/pexels-photo-6487954.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 2, name: 'Laptop Profesional 15"', category: 'Electrónica', price: 780, image: 'https://images.pexels.com/photos/265144/pexels-photo-265144.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 3, name: 'Audífonos Inalámbricos Premium', category: 'Electrónica', price: 125, image: 'https://images.pexels.com/photos/815494/pexels-photo-815494.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 4, name: 'Smartphone Ultra 6.7"', category: 'Electrónica', price: 650, image: 'https://images.pexels.com/photos/11494897/pexels-photo-11494897.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 5, name: 'Refrigerador Inverter 18 pies', category: 'Electrodomésticos', price: 750, image: 'https://images.pexels.com/photos/6593607/pexels-photo-6593607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 6, name: 'Lavadora Automática 20kg', category: 'Electrodomésticos', price: 480, image: 'https://images.pexels.com/photos/11213210/pexels-photo-11213210.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 7, name: 'Horno de Microondas Digital', category: 'Electrodomésticos', price: 145, image: 'https://images.pexels.com/photos/6636288/pexels-photo-6636288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 8, name: 'Vestido Elegante de Noche', category: 'Ropa', price: 95, image: 'https://images.pexels.com/photos/26615816/pexels-photo-26615816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 9, name: 'Conjunto Casual Urbano', category: 'Ropa', price: 65, image: 'https://images.pexels.com/photos/8311880/pexels-photo-8311880.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 10, name: 'Tenis Deportivos Running', category: 'Calzado', price: 110, image: 'https://images.pexels.com/photos/1456733/pexels-photo-1456733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 11, name: 'Set de Bloques Educativos', category: 'Juguetes', price: 28, image: 'https://images.pexels.com/photos/311269/pexels-photo-311269.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
            { id: 12, name: 'Peluche Oso Gigante', category: 'Juguetes', price: 40, image: 'https://images.pexels.com/photos/20692469/pexels-photo-20692469.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' }
        ];
    }
    findAll() {
        return this.products;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
//# sourceMappingURL=products.service.js.map