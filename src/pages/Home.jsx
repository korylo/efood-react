// src/pages/Home.jsx (mantenha igual)
import { useState } from 'react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Sabores que Encantam</h1>
          <p>Delivery rápido e comida de qualidade</p>
          <button className="order-now-btn">Fazer Pedido Agora</button>
        </div>
      </div>

      {/* Categories */}
      <section className="categories-section">
        <CategoryFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <h2 className="section-title">
          {activeCategory === 'Todos' ? 'Nosso Cardápio' : activeCategory}
        </h2>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner - COMBO FAMÍLIA */}
      <section className="promo-banner">
        <div className="promo-content">
          <h3>Combo Família</h3>
          <p>2 Pizzas Grandes + Refri 2L + Sobremesa</p>
          <span className="promo-price">R$ 79,90</span>
          <button className="promo-btn">Aproveitar Oferta</button>
        </div>
      </section>
    </div>
  );
};

export default Home;