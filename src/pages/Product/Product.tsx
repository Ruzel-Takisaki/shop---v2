import { Product as ProductType, products } from '../../data/products';
import './Product.css';

interface ProductPageProps {
  productId: number;
  onAddToCart: (product: ProductType) => void;
  onBackToCatalog: () => void;
}

export const ProductPage = ({ productId, onAddToCart, onBackToCatalog }: ProductPageProps) => {
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="not-found">
        <p>Товар не найден</p>
        <button onClick={onBackToCatalog}>Вернуться в каталог</button>
      </div>
    );
  }

  return (
    <div className="product-page">
      <button onClick={onBackToCatalog} className="back-btn">← Назад</button>
      <div className="product-details">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price">{product.price.toLocaleString('ru-RU')} ₽</p>
          <p className="description">{product.description}</p>
          <button 
            onClick={() => onAddToCart(product)}
            className="add-to-cart-btn"
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
};