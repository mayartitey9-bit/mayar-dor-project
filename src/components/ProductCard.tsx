import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: 'gold' | 'diamond';
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAddToCart = () => {
    setIsAnimating(true);
    onAddToCart(product);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image_url}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isAnimating ? 'scale-105 translate-y-1' : 'group-hover:scale-110'
          }`}
        />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-serif text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-serif text-yellow-600">
            {product.price.toLocaleString()} TND
          </span>
          <button
            onClick={handleAddToCart}
            className={`flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full font-semibold transition-all duration-300 transform ${
              isAnimating
                ? 'shadow-2xl shadow-yellow-500/70 scale-105'
                : 'shadow-lg shadow-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/60 hover:scale-105 active:scale-95'
            }`}
            style={{
              boxShadow: isAnimating
                ? '0 10px 30px rgba(245, 158, 11, 0.8), 0 0 40px rgba(245, 158, 11, 0.6)'
                : '0 4px 15px rgba(245, 158, 11, 0.5)',
            }}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm">Ajouter au Panier</span>
          </button>
        </div>
      </div>
    </div>
  );
}
