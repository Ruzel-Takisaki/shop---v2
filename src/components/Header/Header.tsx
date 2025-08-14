import './Header.css';

interface HeaderProps {
  onNavigate: (page: 'home' | 'catalog' | 'cart') => void;
  cartItemsCount: number;
}

export const Header = ({ onNavigate, cartItemsCount }: HeaderProps) => {
  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate('home')}>Мебельный магазин</div>
      <nav>
        <button className="nav-btn" onClick={() => onNavigate('catalog')}>Каталог</button>
        <button className="nav-btn" onClick={() => onNavigate('cart')}>
          Корзина {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
        </button>
      </nav>
    </header>
  );
};