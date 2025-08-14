import { useState } from 'react';
import { Product as ProductType, products } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './Catalog.css';

interface CatalogProps {
  onAddToCart: (product: ProductType) => void;
  onViewProduct: (id: number) => void;
}

export const Catalog = ({ onAddToCart, onViewProduct }: CatalogProps) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'Все товары' },
    { id: 'chairs', name: 'Стулья' },
    { id: 'tables', name: 'Столы' },
    { id: 'sofas', name: 'Диваны' },
    { id: 'lighting', name: 'Освещение' },
    { id: 'storage', name: 'Хранение' }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="catalog">
      <h1>Каталог товаров</h1>
      
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetails={onViewProduct}
          />
        ))}
      </div>
    </div>
  );
};