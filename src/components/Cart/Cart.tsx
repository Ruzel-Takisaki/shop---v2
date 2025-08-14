import { CartItem, Product } from '../../data/products';
import './Cart.css';

interface CartProps {
  items: CartItem[];
  onRemoveItem: (id: number) => void;
  onAddItem: (product: Product) => void;
  onContinueShopping: () => void;
}

export const Cart = ({ items, onRemoveItem, onAddItem, onContinueShopping }: CartProps) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart">
      <h2>Корзина</h2>
      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Ваша корзина пуста</p>
          <button onClick={onContinueShopping}>Вернуться в магазин</button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} width="60" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>{item.price.toLocaleString('ru-RU')} ₽</p>
                </div>
                <div className="quantity-controls">
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="quantity-btn minus"
                  >
                    -
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button 
                    onClick={() => onAddItem(item)}
                    className="quantity-btn plus"
                  >
                    +
                  </button>
                </div>
                <p className="item-total">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</p>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <p>Итого: <strong>{total.toLocaleString('ru-RU')} ₽</strong></p>
            <button className="checkout-btn">Оформить заказ</button>
          </div>
        </>
      )}
    </div>
  );
};