
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Globe, Activity, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, toggleLanguage, language } = useLanguage();
  const { items } = useCart();
  const location = useLocation();

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { path: '/', label: 'home' },
    { path: '/search', label: 'search' },
    { path: '/search?view=map', label: 'navPharmacies', icon: MapPin },
    { path: '/labs', label: 'labServices' },
    { path: '/tracking', label: 'trackOrder' },
  ];

  const isActive = (path: string) => {
    if (path.includes('?')) {
      return location.pathname + location.search === path;
    }
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary-500 p-1.5 rounded-lg transition-transform group-hover:scale-110">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Sihati</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6 space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive(link.path) 
                    ? 'text-primary-600' 
                    : 'text-gray-600 hover:text-primary-500'
                }`}
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {t(link.label as any)}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4 space-x-reverse gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center text-gray-500 hover:text-primary-600 transition"
            >
              <Globe className="h-5 w-5 mx-1" />
              <span className="text-sm font-medium">{language === 'fr' ? 'العربية' : 'FR'}</span>
            </button>
            
            <Link to="/profile" className="text-gray-500 hover:text-primary-600">
              <User className="h-6 w-6" />
            </Link>

            <Link to="/cart" className="relative text-gray-500 hover:text-primary-600">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-4">
             <Link to="/cart" className="relative text-gray-500 hover:text-primary-600">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-enter">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium ${
                   isActive(link.path) ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                {link.icon && <link.icon className="h-5 w-5" />}
                {t(link.label as any)}
              </Link>
            ))}
            <button
              onClick={() => {
                toggleLanguage();
                setIsOpen(false);
              }}
              className="w-full text-left flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50"
            >
              <Globe className="h-5 w-5 mx-2" />
              {language === 'fr' ? 'العربية' : 'FR'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
