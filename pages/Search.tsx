
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../contexts/CartContext';
import { Filter, MapPin, AlertCircle, List, Map as MapIcon, ExternalLink, Loader2, Sparkles } from 'lucide-react';
import { Product, GroundedPharmacy } from '../types';
import ImageWithFallback from '../components/ImageWithFallback';
import { GoogleGenAI } from "@google/genai";

const SearchPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [groundedPharmacies, setGroundedPharmacies] = useState<GroundedPharmacy[]>([]);
  const [isSearchingMap, setIsSearchingMap] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  // Handle URL params to auto-switch to Map View
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('view') === 'map') {
      setViewMode('map');
      handleToggleMap();
    } else {
      setViewMode('list');
    }
  }, [location.search]);

  useEffect(() => {
    const lower = query.toLowerCase();
    const results = MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(lower) || 
      p.nameAr.includes(query) ||
      p.category.includes(lower)
    );
    setFilteredProducts(results);
  }, [query]);

  const fetchNearbyPharmacies = async (lat: number, lng: number) => {
    setIsSearchingMap(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Trouve les pharmacies ouvertes à proximité de ma position actuelle. Donne-moi une liste courte avec leurs noms.",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: lat,
                longitude: lng
              }
            }
          }
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const found: GroundedPharmacy[] = chunks
          .filter(chunk => chunk.maps)
          .map(chunk => ({
            title: chunk.maps.title || "Pharmacie",
            uri: chunk.maps.uri || "#",
            snippets: chunk.maps.placeAnswerSources?.map((s: any) => s.reviewSnippets).flat().filter(Boolean) || []
          }));
        setGroundedPharmacies(found);
      }
    } catch (error) {
      console.error("AI Maps Error:", error);
    } finally {
      setIsSearchingMap(false);
    }
  };

  const handleToggleMap = () => {
    if (!userLocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLocation(loc);
          fetchNearbyPharmacies(loc.lat, loc.lng);
        },
        () => alert("Impossible d'accéder à votre position pour le mode carte.")
      );
    } else if (groundedPharmacies.length === 0) {
      fetchNearbyPharmacies(userLocation.lat, userLocation.lng);
    }
  };

  const toggleToMapMode = () => {
    setViewMode('map');
    handleToggleMap();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      {/* Search Header & View Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 mb-8">
        <div className="relative flex-grow group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent focus:outline-none transition-all"
          />
        </div>

        <div className="flex bg-gray-100 p-1 rounded-2xl shadow-inner">
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all duration-300 font-semibold ${viewMode === 'list' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <List className="h-4 w-4" />
            <span>{t('listView')}</span>
          </button>
          <button 
            onClick={toggleToMapMode}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all duration-300 font-semibold ${viewMode === 'map' ? 'bg-white text-secondary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <MapIcon className="h-4 w-4" />
            <span>{t('mapView')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar (Only in List View) */}
        {viewMode === 'list' && (
          <div className="hidden lg:block space-y-6 animate-enter">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 font-bold text-gray-900 mb-6">
                <Filter className="h-5 w-5 text-primary-500" />
                <span>Filter</span>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-center space-x-2 gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 rounded-lg text-primary-600 focus:ring-primary-500 border-gray-300" />
                  <span className="text-gray-700 group-hover:text-primary-600 transition-colors">{t('prescRequired')}</span>
                </label>
                <label className="flex items-center space-x-2 gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg text-primary-600 focus:ring-primary-500 border-gray-300" />
                  <span className="text-gray-700 group-hover:text-primary-600 transition-colors">In Stock</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className={`${viewMode === 'list' ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
          {viewMode === 'list' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-enter">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group">
                  <div className="h-52 relative overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {product.requiresPrescription && (
                       <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 z-20 shadow-lg">
                        <AlertCircle className="h-3 w-3" /> RX REQUIRED
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="mb-2">
                      <p className="text-[10px] text-primary-600 font-black uppercase tracking-widest mb-1">{product.brand}</p>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">{language === 'ar' ? product.nameAr : product.name}</h3>
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-6 line-clamp-2 flex-grow leading-relaxed">
                      {language === 'ar' ? product.descriptionAr : product.description}
                    </p>

                    <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-2xl font-black text-gray-900">{product.price}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Dinar Algérien</span>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                        className={`px-6 py-3 rounded-2xl font-black text-sm tracking-tight transition-all active:scale-95 ${
                          product.inStock 
                            ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-100' 
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {product.inStock ? t('addToCart') : t('outOfStock')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Map View UI */
            <div className="space-y-6 animate-enter">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-secondary-900/5 border border-secondary-50 relative overflow-hidden">
                {/* Visual Background Decoration */}
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <MapIcon className="w-64 h-64 text-secondary-600 rotate-12" />
                </div>

                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                      <MapPin className="text-secondary-600 h-8 w-8" />
                      {t('findNearbyMap')}
                    </h2>
                    <p className="text-gray-500 mt-1 font-medium flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      Recherche augmentée par IA Gemini
                    </p>
                  </div>
                  
                  {isSearchingMap && (
                    <div className="flex items-center gap-3 bg-secondary-50 px-4 py-2 rounded-full text-secondary-600 font-bold animate-pulse">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>{t('searchingNearby')}</span>
                    </div>
                  )}
                </div>

                {!isSearchingMap && groundedPharmacies.length === 0 ? (
                  <div className="py-20 text-center">
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MapPin className="h-10 w-10 text-gray-300" />
                    </div>
                    <p className="text-gray-400 font-bold">{t('noPharmaciesFound')}</p>
                    <button 
                      onClick={() => userLocation && fetchNearbyPharmacies(userLocation.lat, userLocation.lng)}
                      className="mt-4 text-secondary-600 font-bold hover:underline"
                    >
                      Réessayer
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    {groundedPharmacies.map((pharmacy, idx) => (
                      <div 
                        key={idx} 
                        className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 hover:border-secondary-200 hover:bg-white transition-all duration-300 group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-xl font-black text-gray-900 group-hover:text-secondary-600 transition-colors">
                            {pharmacy.title}
                          </h3>
                          <a 
                            href={pharmacy.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-white p-3 rounded-2xl text-secondary-600 shadow-sm border border-gray-100 hover:bg-secondary-600 hover:text-white transition-all active:scale-90"
                          >
                            <ExternalLink className="h-5 w-5" />
                          </a>
                        </div>
                        
                        {pharmacy.snippets && pharmacy.snippets.length > 0 && (
                          <div className="bg-white/50 p-4 rounded-2xl border border-gray-50 mb-4">
                            <p className="text-sm text-gray-600 italic leading-relaxed">
                              "{pharmacy.snippets[0]}"
                            </p>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <span className="bg-secondary-100 text-secondary-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                            Vérifié par Google Maps
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Simulated Map Background Visual */}
                <div className="mt-12 h-64 rounded-[2rem] bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center relative overflow-hidden opacity-50">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay grayscale" />
                  <div className="relative z-10 text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-400 font-black uppercase text-xs tracking-widest">Visual Map Rendering Area</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
