import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home/Home';
import { Catalog } from './pages/Catalog/Catalog';
import { ProductPage } from './pages/Product/Product';
import { Cart } from './components/Cart/Cart';
import { Product, CartItem } from './data/products';
import './App.css';

type Page = 'home' | 'catalog' | 'product' | 'cart';

export const App = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === id);
      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map(item =>
          item.id === id 
            ? { ...item, quantity: item.quantity - 1 } 
            : item
        );
      }
      return prevItems.filter(item => item.id !== id);
    });
  };

  return (
    <div className="app">
      <Header 
        onNavigate={(page) => {
          setCurrentPage(page);
          setSelectedProductId(null);
        }}
        cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
      />
      
      <main>
        {currentPage === 'home' && (
          <Home 
            onNavigateToCatalog={() => setCurrentPage('catalog')}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === 'catalog' && (
          <Catalog 
            onAddToCart={handleAddToCart}
            onViewProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage('product');
            }}
          />
        )}
        {currentPage === 'product' && selectedProductId && (
          <ProductPage 
            productId={selectedProductId}
            onAddToCart={handleAddToCart}
            onBackToCatalog={() => setCurrentPage('catalog')}
          />
        )}
        {currentPage === 'cart' && (
          <Cart 
            items={cartItems}
            onRemoveItem={handleRemoveFromCart}
            onAddItem={handleAddToCart}
            onContinueShopping={() => setCurrentPage('catalog')}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
};