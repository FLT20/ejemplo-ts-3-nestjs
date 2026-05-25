"use client";

import { useState, useMemo, useEffect } from "react";
import { CartProvider, useCart } from "@/frontend/context/CartContext";
import { AuthProvider, useAuth } from "@/frontend/context/AuthContext";
import Header from "@/frontend/components/Header";
import HeroBanner from "@/frontend/components/HeroBanner";
import SearchBar from "@/frontend/components/SearchBar";
import CategoryFilter from "@/frontend/components/CategoryFilter";
import ProductCard from "@/frontend/components/ProductCard";
import CartModal from "@/frontend/components/CartModal";
import CheckoutModal from "@/frontend/components/CheckoutModal";
import Footer from "@/frontend/components/Footer";
import LoginModal from "@/frontend/components/LoginModal";

function CatalogSection() {
  const { state, dispatch } = useCart();
  const { token, logout } = useAuth();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch('/api/products', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (res.status === 401) {
          logout();
          return;
        }
        
        const data = await res.json();
        dispatch({ type: 'SET_PRODUCTS', products: data });
      } catch (err) {
        setError("Error cargando productos. Verifica la conexión.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token, dispatch, logout]);

  const filteredProducts = useMemo(() => {
    return state.products.filter((product) => {
      const matchesSearch =
        search === "" ||
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        category === "Todos" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [state.products, search, category]);

  if (!token) {
    return null; // LoginModal is covering the screen anyway
  }

  return (
    <section className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-2">
            Nuestro Catálogo
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Explora nuestra amplia variedad de productos con los mejores precios
            del mercado
          </p>
        </div>

        <div className="mb-6">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-8">
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Mostrando{" "}
            <span className="font-semibold text-slate-700">
              {filteredProducts.length}
            </span>{" "}
            producto(s)
          </p>
        </div>

        {error && (
          <div className="text-center text-red-500 p-4 bg-red-50 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-20 text-center">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-500">Cargando productos...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-600 mb-2">
              No se encontraron productos
            </h3>
            <p className="text-slate-400 text-sm">
              Intenta con otra búsqueda o categoría
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function MainContent() {
  const { token } = useAuth();

  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroBanner />
        <CatalogSection />
      </main>
      <Footer />
      {token && <CartModal />}
      {token && <CheckoutModal />}
      {!token && <LoginModal />}
    </>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="flex flex-col min-h-screen bg-slate-50">
          <MainContent />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
