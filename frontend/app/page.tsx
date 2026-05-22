'use client';

import React, { useState, useEffect } from 'react';

const ALL_PRODUCTS = [
  { id: 1, name: 'Televisor Smart TV 55"', category: 'Electrónica', description: 'Televisor inteligente 4K UHD con HDR, WiFi integrado y apps de streaming. Pantalla LED de 55 pulgadas.', price: 450, image: 'https://images.pexels.com/photos/6487954/pexels-photo-6487954.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 2, name: 'Laptop Profesional 15"', category: 'Electrónica', description: 'Laptop con procesador de última generación, 16GB RAM, 512GB SSD. Ideal para trabajo y diseño.', price: 780, image: 'https://images.pexels.com/photos/265144/pexels-photo-265144.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 3, name: 'Audífonos Inalámbricos Premium', category: 'Electrónica', description: 'Audífonos bluetooth con cancelación de ruido activa, 30 horas de batería y sonido Hi-Fi.', price: 125, image: 'https://images.pexels.com/photos/815494/pexels-photo-815494.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 4, name: 'Smartphone Ultra 6.7"', category: 'Electrónica', description: 'Smartphone con cámara de 108MP, pantalla AMOLED, 256GB de almacenamiento y carga rápida.', price: 650, image: 'https://images.pexels.com/photos/11494897/pexels-photo-11494897.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 5, name: 'Refrigerador Inverter 18 pies', category: 'Electrodomésticos', description: 'Refrigerador con tecnología inverter, dispensador de agua, congelador amplio y bajo consumo energético.', price: 750, image: 'https://images.pexels.com/photos/6593607/pexels-photo-6593607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 6, name: 'Lavadora Automática 20kg', category: 'Electrodomésticos', description: 'Lavadora de carga superior con múltiples ciclos de lavado, centrifugado potente y ahorro de agua.', price: 480, image: 'https://images.pexels.com/photos/11213210/pexels-photo-11213210.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 7, name: 'Horno de Microondas Digital', category: 'Electrodomésticos', description: 'Microondas con panel digital, función grill, 1.4 pies cúbicos y 10 niveles de potencia.', price: 145, image: 'https://images.pexels.com/photos/6636288/pexels-photo-6636288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 8, name: 'Vestido Elegante de Noche', category: 'Ropa', description: 'Vestido largo de gala con tela satinada, corte A-line, disponible en varios colores.', price: 95, image: 'https://images.pexels.com/photos/26615816/pexels-photo-26615816.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 9, name: 'Conjunto Casual Urbano', category: 'Ropa', description: 'Set de ropa casual que incluye camiseta premium y pantalón jogger. Tela suave y cómoda.', price: 65, image: 'https://images.pexels.com/photos/8311880/pexels-photo-8311880.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 10, name: 'Tenis Deportivos Running', category: 'Calzado', description: 'Zapatillas para correr con amortiguación responsive, suela antiderrapante y diseño aerodinámico.', price: 110, image: 'https://images.pexels.com/photos/1456733/pexels-photo-1456733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 11, name: 'Set de Bloques Educativos', category: 'Juguetes', description: 'Juego de 100 bloques de madera coloridos con números y letras. Educativo para niños de 3+.', price: 28, image: 'https://images.pexels.com/photos/311269/pexels-photo-311269.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' },
  { id: 12, name: 'Peluche Oso Gigante', category: 'Juguetes', description: 'Oso de peluche de 1.2 metros, suave al tacto, hipoalergénico y perfecto para regalo.', price: 40, image: 'https://images.pexels.com/photos/20692469/pexels-photo-20692469.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200' }
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const categories = ['Todos', 'Electrónica', 'Electrodomésticos', 'Ropa', 'Juguetes', 'Calzado'];

  const filteredProducts = activeCategory === 'Todos' 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <p style={{ color: '#2563eb', fontWeight: 'bold', marginBottom: '0.5rem' }}>Mi Tienda FLT - Tu Tienda de Confianza</p>
          <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: '800' }}>Encuentra todo lo que necesitas</h1>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', maxWidth: '800px', margin: '0 auto 2rem' }}>
            Electrónica, electrodomésticos, ropa, calzado y juguetes en Venezuela. La mejor calidad a los mejores precios con envío seguro.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>🚚 Envío gratis +$100</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>🛡️ Garantía incluida</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>🔒 Pago seguro</span>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1.5rem' }}>Nuestro Catálogo</h2>
        
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              className="btn-category"
              onClick={() => setActiveCategory(cat)}
              style={activeCategory === cat ? { background: '#2563eb', color: 'white' } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Mostrando {filteredProducts.length} producto(s)</p>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <span className="badge-category">{product.category}</span>
                <h3 style={{ margin: '1rem 0 0.5rem', fontSize: '1.1rem', fontWeight: '700' }}>{product.name}</h3>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', height: '3.5rem', overflow: 'hidden', marginBottom: '1rem' }}>
                  {product.description}
                </p>
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>${product.price}.00</span>
                  <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>+ IVA 16% (${(product.price * 0.16).toFixed(2)})</div>
                  <div style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.25rem' }}>Disponibles: ✅ En Stock</div>
                </div>
                <button className="btn-primary">Agregar al carrito</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
