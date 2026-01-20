import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Trash2, Plus, Minus, UploadCloud, CreditCard, Banknote, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const hasRxItems = items.some(i => i.requiresPrescription);

  const handleCheckout = () => {
    if (hasRxItems && !uploadFile) {
      alert('Please upload a prescription for the restricted items.');
      return;
    }
    setStep('checkout');
  };

  const placeOrder = () => {
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/tracking');
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <Trash2 className="h-10 w-10 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <button 
          onClick={() => navigate('/search')}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Start Browsing
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">
        {step === 'cart' ? t('cart') : t('checkout')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {step === 'cart' ? (
            <>
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-gray-100" />
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-primary-600 font-bold mb-2">{item.price} DA</p>
                    {item.requiresPrescription && (
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-medium">
                        {t('prescRequired')}
                      </span>
                    )}
                    <div className="flex items-center gap-3 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-medium w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {hasRxItems && (
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl mt-6">
                  <h3 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                    <UploadCloud className="h-5 w-5" />
                    {t('prescRequired')}
                  </h3>
                  <p className="text-sm text-orange-700 mb-4">
                    Some items in your cart require a valid prescription. Please upload it to proceed.
                  </p>
                  <label className="block w-full border-2 border-dashed border-orange-300 rounded-lg p-6 text-center cursor-pointer hover:bg-orange-100 transition">
                    <input 
                      type="file" 
                      accept="image/*,.pdf" 
                      className="hidden" 
                      onChange={(e) => setUploadFile(e.target.files ? e.target.files[0] : null)}
                    />
                    <span className="text-orange-600 font-medium">
                      {uploadFile ? uploadFile.name : t('uploadPrescription')}
                    </span>
                  </label>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
              {/* Checkout Form */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Karim Benzema" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="05 55 ..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute top-2.5 left-3 h-5 w-5 text-gray-400" />
                  <input type="text" className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Search address..." />
                </div>
                <div className="mt-2 h-32 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  Google Map Placeholder
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">{t('paymentMethod')}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 p-3 border-2 border-primary-500 bg-primary-50 text-primary-700 rounded-lg font-medium">
                    <Banknote className="h-5 w-5" />
                    {t('cash')}
                  </button>
                  <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 hover:border-primary-500 rounded-lg text-gray-600">
                    <CreditCard className="h-5 w-5" />
                    {t('card')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-4">{t('total')}</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{totalPrice} DA</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>400 DA</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-xl text-primary-700">
                <span>Total</span>
                <span>{totalPrice + 400} DA</span>
              </div>
            </div>
            
            {step === 'cart' ? (
              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 shadow-lg shadow-primary-200 transition"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                onClick={placeOrder}
                className="w-full py-3 bg-secondary-600 text-white rounded-lg font-semibold hover:bg-secondary-700 shadow-lg shadow-secondary-200 transition"
              >
                Confirm Order
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
