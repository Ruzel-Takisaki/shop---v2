import { Product as ProductType } from '../../data/products';
import './ProductCard.css';

interface ProductCardProps {
  product: ProductType;
  onAddToCart: (product: ProductType) => void;
  onViewDetails: (id: number) => void;
}

export const ProductCard = ({ product, onAddToCart, onViewDetails }: ProductCardProps) => {
  return (
    <div className="product-card">
      <img 
        src={product.image} 
        alt={product.name} 
        onClick={() => onViewDetails(product.id)}
        className="product-image"
      />
      <h3>{product.name}</h3>
      <p>{product.price.toLocaleString('ru-RU')} ₽</p>
      <button 
        onClick={() => onAddToCart(product)}
        className="add-to-cart-btn"
      >
        Добавить в корзину
      </button>
    </div>
  );
};