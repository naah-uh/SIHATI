import React from 'react';
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Profile: React.FC = () => {
  const { t } = useLanguage();

  const menuItems = [
    { icon: Package, label: 'Order History' },
    { icon: MapPin, label: 'Saved Addresses' },
    { icon: Heart, label: 'Favorites' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 h-32"></div>
        <div className="px-6 pb-6">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="bg-white p-1 rounded-full">
              <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center text-4xl border-4 border-white">
                👤
              </div>
            </div>
            <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200">
              Edit Profile
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Guest Patient</h1>
            <p className="text-gray-500">+213 555 00 00 00</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Menu</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {menuItems.map((item, idx) => (
              <button key={idx} className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-left">
                <item.icon className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">{item.label}</span>
              </button>
            ))}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-red-50 text-left text-red-600">
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
          <h2 className="font-bold text-blue-900 mb-2">Need a Pharmacist?</h2>
          <p className="text-blue-700 text-sm mb-4">
            Start a chat consultation with our available pharmacists for advice on medication.
          </p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
            Start Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
