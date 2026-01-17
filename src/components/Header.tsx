import { ShoppingBag, User, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onAuthClick: () => void;
  onCartClick: () => void;
  cartItemCount: number;
}

export function Header({ onAuthClick, onCartClick, cartItemCount }: HeaderProps) {
  const { user, signOut, isAdmin } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-1">
            <h1 className="text-3xl font-serif tracking-wider text-gray-900">
              MAYAR <span className="text-yellow-600">D'OR</span>
            </h1>
            <p className="text-xs tracking-widest text-gray-500 mt-0.5">FINE JEWELRY</p>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#gold"
              className="text-sm tracking-wide text-gray-700 hover:text-yellow-600 transition-colors duration-200"
            >
              Collection Or
            </a>
            <a
              href="#diamond"
              className="text-sm tracking-wide text-gray-700 hover:text-yellow-600 transition-colors duration-200"
            >
              Collection Diamant
            </a>
            {user && (
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="text-sm tracking-wide text-gray-700 hover:text-yellow-600 transition-colors duration-200"
              >
                {isAdmin ? 'Administration' : 'Mon Compte'}
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-yellow-600 transition-colors duration-200"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {cartItemCount}
                </span>
              )}
            </button>

            {user ? (
              <button
                onClick={signOut}
                className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-yellow-600 transition-colors duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Se Déconnecter</span>
              </button>
            ) : (
              <button
                onClick={onAuthClick}
                className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300"
              >
                <User className="w-5 h-5" />
                <span>Se Connecter</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
