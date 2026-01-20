import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Activity, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary-500 p-1 rounded">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">Sihati</span>
            </div>
            <p className="text-sm text-gray-500">
              {t('subWelcome')}
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              {t('needHelp')}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-500">
                <Phone className="h-4 w-4 mx-2" />
                <span>+213 21 00 00 00</span>
              </div>
              <div className="flex items-center text-gray-500">
                <Mail className="h-4 w-4 mx-2" />
                <span>support@sihati.dz</span>
              </div>
            </div>
          </div>

          <div>
             <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">
              Legal
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t('disclaimer')}
            </p>
             <p className="text-xs text-gray-400 mt-2">
              © 2024 Sihati Algeria. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
