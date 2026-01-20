
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Pill, TestTube, Truck, ShieldCheck, Sparkles, Baby, Bath } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../contexts/CartContext';
import ImageWithFallback from '../components/ImageWithFallback';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  const categories = [
    { id: 'meds', name: language === 'ar' ? 'أدوية' : 'Médicaments', icon: Pill, color: 'bg-blue-100 text-blue-600' },
    { id: 'cosmetics', name: t('cosmetics'), icon: Sparkles, color: 'bg-pink-100 text-pink-600' },
    { id: 'baby', name: t('babyCare'), icon: Baby, color: 'bg-sky-100 text-sky-600' },
    { id: 'hygiene', name: t('hygiene'), icon: Bath, color: 'bg-teal-100 text-teal-600' },
    { id: 'supplements', name: language === 'ar' ? 'فيتامينات' : 'Vitamines', icon: ShieldCheck, color: 'bg-green-100 text-green-600' },
    { id: 'labs', name: language === 'ar' ? 'مختبر' : 'Laboratoire', icon: TestTube, color: 'bg-purple-100 text-purple-600' },
    { id: 'delivery', name: language === 'ar' ? 'توصيل' : 'Livraison', icon: Truck, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary-600 pb-20 pt-10 px-4 sm:px-6 lg:px-8 rounded-b-[3rem]">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl mb-4">
            {t('welcome')}
          </h1>
          <p className="text-primary-100 text-lg mb-8">
            {t('subWelcome')}
          </p>
          
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="w-full px-6 py-4 rounded-full shadow-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-secondary-500"
            />
            <button
              type="submit"
              className={`absolute top-2 ${language === 'ar' ? 'left-2' : 'right-2'} bg-secondary-600 text-white p-2.5 rounded-full hover:bg-secondary-700 transition`}
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        {/* Categories Grid Expanded */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-12">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              onClick={() => navigate(cat.id === 'labs' ? '/labs' : `/search?category=${cat.id}`)}
              className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center cursor-pointer hover:shadow-xl hover:border-primary-200 transition-all transform hover:-translate-y-1 group"
            >
              <div className={`p-4 rounded-full mb-3 ${cat.color} group-hover:scale-110 transition-transform`}>
                <cat.icon className="h-6 w-6" />
              </div>
              <span className="font-bold text-gray-700 text-center text-sm">{cat.name}</span>
            </div>
          ))}
        </div>

        {/* Featured Products */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{t('popular')}</h2>
            <button 
              onClick={() => navigate('/search')}
              className="text-primary-600 hover:text-primary-700 font-bold text-sm bg-primary-50 px-4 py-2 rounded-full transition"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_PRODUCTS.slice(0, 4).map((product) => (
              <div key={product.id} className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100 hover:shadow-lg transition group">
                <div className="h-48 relative overflow-hidden">
                  <ImageWithFallback 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.requiresPrescription && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full z-20 shadow-md">
                      Rx Required
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-primary-600 text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                      {product.brand}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1 truncate">
                    {language === 'ar' ? product.nameAr : product.name}
                  </h3>
                  <p className="text-gray-500 text-xs mb-4 truncate">
                    {language === 'ar' ? product.descriptionAr : product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-lg font-black text-gray-900">{product.price}</span>
                      <span className="text-[10px] font-bold text-gray-400 ml-1 uppercase">DA</span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-primary-600 text-white p-3 rounded-2xl hover:bg-primary-700 shadow-md shadow-primary-100 transition active:scale-95"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple plus icon for home button
const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
  </svg>
);

export default Home;
