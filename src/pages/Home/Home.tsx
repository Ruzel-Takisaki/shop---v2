import { products, Product } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import './Home.css';

interface HomeProps {
  onNavigateToCatalog: () => void;
  onAddToCart: (product: Product) => void;
}

export const Home = ({ onNavigateToCatalog, onAddToCart }: HomeProps) => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home">
      <h1>FUTURE FURNITURE</h1>
      <p>Инновационная мебель для цифровой эпохи</p>
      
      <div className="featured-products">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => onAddToCart(product)}
              onViewDetails={() => {}}
            />
          ))}
        </div>
      </div>

      <button 
        onClick={onNavigateToCatalog}
        className="catalog-btn"
      >
        Весь каталог
      </button>
    </div>
  );
};