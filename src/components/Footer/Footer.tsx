import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>FUTURE FURNITURE</h3>
          <p>Инновационная мебель для цифровой эпохи</p>
        </div>
        <div className="footer-section">
          <h3>Контакты</h3>
          <p>+7 (495) 123-45-67</p>
          <p>info@futurefurniture.ru</p>
          <p>Москва, ул. Технологическая, 15</p>
        </div>
        <div className="footer-section">
          <h3>Часы работы</h3>
          <p>Пн-Пт: 10:00 - 20:00</p>
          <p>Сб-Вс: 11:00 - 18:00</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FUTURE FURNITURE. Все права защищены.</p>
      </div>
    </footer>
  );
};