import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import product1 from './assets/product1 collier 1 diamant .jpg';
import product2 from './assets/product2 collier diamant.jpg';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: 'gold' | 'diamond';
};

type CartItem = {
  id: string;
  product: Product;
  quantity: number;
};

const goldProducts: Product[] = [
  {
    id: 'gold-1',
    name: 'Collier Or 18K',
    description: 'Élégant collier en or 18K avec motif floral',
    price: 7000,
    image_url: product1,
    category: 'gold',
  },
  {
    id: 'gold-1',
    name: 'Collier Or 18K',
    description: 'Collier raffiné en or 18K',
    price: 5000,
    image_url: product1,
    category: 'gold',
  },
   {
    id: 'gold-1',
    name: 'Collier Or 24K',
    description: 'Collier chic en or 24k',
    price: 8000,
    image_url: product1,
    category: 'gold',
  },
  

  {
    id: 'gold-2',
    name: 'Bague Or 18K',
    description: 'Bague élégante en or 18K',
    price: 8000,
    image_url: product1,
    category: 'gold',
  },
  {
    id: 'gold-2',
    name: 'Bague Or 18K',
    description: 'Bague chic en or 18K',
    price: 6000,
    image_url: product1,
    category: 'gold',
  },
  {
    id: 'gold-2',
    name: 'Bague Or 24k',
    description: 'Bague stylée en or 24k',
    price: 9000,
    image_url: product1,
    category: 'gold',
  },
  {
    id: 'gold-3',
    name: 'Bracelet Or 18K',
    description: 'Bracelet raffiné en or 18K',
    price: 3000,
    image_url: product1,
    category: 'gold',
  },
   {
    id: 'gold-3',
    name: 'Bracelet Or 18K',
    description: 'Bracelet chic en or 18K',
    price: 5000,
    image_url: product1,
    category: 'gold',
  },
   {
    id: 'gold-3',
    name: 'Bracelet Or 18K',
    description: 'Bracelet stylé en or 18K',
    price: 4000,
    image_url: product1,
    category: 'gold',
  },
  
];

const diamondProducts: Product[] = [
  {
    id: 'diamond-1',
    name: 'Collier Diamant',
    description: 'Collier élégant en diamant 1 ct',
    price: 50000,
    image_url: product2,
    category: 'diamond',
  },
   {
    id: 'diamond-1',
    name: 'Collier Diamant',
    description: 'Collier raffiné en diamant 1 ct',
    price: 60000,
    image_url: product2,
    category: 'diamond',
  },
   {
    id: 'diamond-1',
    name: 'Collier Diamant',
    description: 'Collier stylé en diamant 1 ct',
    price: 40000,
    image_url: product2,
    category: 'diamond',
  },
  {
    id: 'diamond-2',
    name: 'Bague Diamant',
    description: 'Bague solitaire en diamant 1 ct',
    price: 9000,
    image_url: product2,
    category: 'diamond',
  },
   {
    id: 'diamond-2',
    name: 'Bague Diamant',
    description: 'ague raffinée solitaire en diamant 2 ct',
    price: 45000,
    image_url: product2,
    category: 'diamond',
  },
   {
    id: 'diamond-2',
    name: 'Bague Diamant',
    description: 'Bague stylée solitaire en diamant 1 ct',
    price: 10000,
    image_url: product2,
    category: 'diamond',
  },
  {
    id: 'diamond-3',
    name: 'Bracelet Diamant',
    description: 'Bracelet brillant en diamant 1 ct',
    price: 15000,
    image_url: product2,
    category: 'diamond',
  },
  {
    id: 'diamond-3',
    name: 'Bracelet Diamant',
    description: 'Bracelet raffiné en diamant 1 ct',
    price: 20000,
    image_url: product2,
    category: 'diamond',
  },
  {
    id: 'diamond-3',
    name: 'Bracelet Diamant',
    description: 'Bracelet précieux en diamant 1.5 ct',
    price: 35000,
    image_url: product2,
    category: 'diamond',
  },
];

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find((item) => item.product.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { id: Date.now().toString(), product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
    } else {
      setCartItems(cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  const handleCheckout = () => {
    setCartItems([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        onAuthClick={() => {}}
        onCartClick={() => setIsCartOpen(true)}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
      />

      <main className="pt-20">
        <Hero />

        <section id="collections" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif text-gray-900 mb-4">Nos Collections</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explorez notre sélection exquise de pièces de joaillerie artisanales
              </p>
            </div>

            <div id="gold" className="mb-16">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Collection Or</h3>
              <p className="text-gray-600 mb-8">
                Pièces d'or 18K et 24K de qualité exceptionnelle
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {goldProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>

            <div id="diamond" className="mb-16">
              <h3 className="text-3xl font-serif text-gray-900 mb-2">Collection Diamant</h3>
              <p className="text-gray-600 mb-8">
                Collection de diamants de qualité supérieure
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {diamondProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 text-white py-12 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h3 className="text-3xl font-serif mb-2">
              MAYAR <span className="text-yellow-500">D'OR</span>
            </h3>
            <p className="text-gray-400 text-sm tracking-widest mb-4">BIJOUX FINS</p>
            <p className="text-gray-400 text-sm">
              Créer une élégance intemporelle depuis la création.
            </p>
          </div>
        </footer>
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;