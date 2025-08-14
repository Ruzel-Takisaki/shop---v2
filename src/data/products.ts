export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'chairs' | 'tables' | 'sofas' | 'lighting' | 'storage';
  inStock: boolean;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Кресло Aeron',
    price: 89900,
    description: 'Эргономичное кресло премиум-класса с сетчатой спинкой',
    category: 'chairs',
    inStock: true,
    image: '/img/aeron.jpg'
  },
  {
    id: 2,
    name: 'Стол Eero',
    price: 45900,
    description: 'Минималистичный стол с карбоновой столешницей',
    category: 'tables',
    inStock: true,
    image: '/img/eero.jpg'
  },
  {
    id: 3,
    name: 'Диван Oslo',
    price: 129900,
    description: 'Модульный диван с технологией memory foam',
    category: 'sofas',
    inStock: true,
    image: '/img/oslo.jpg'
  },
  {
    id: 4,
    name: 'Лампа Arco',
    price: 32900,
    description: 'Классическая торшерная лампа из полированного мрамора',
    category: 'lighting',
    inStock: true,
    image: '/img/arco.jpg'
  },
  {
    id: 5,
    name: 'Шкаф Vault',
    price: 78900,
    description: 'Умный шкаф с биометрическим замком',
    category: 'storage',
    inStock: true,
    image: '/img/vault.jpg'
  },
  {
    id: 6,
    name: 'Стул Embody',
    price: 75900,
    description: 'Инновационный стул с поддержкой позвоночника',
    category: 'chairs',
    inStock: true,
    image: '/img/embody.jpg'
  }
];