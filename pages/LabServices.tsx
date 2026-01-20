import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TestTube, Home, FileText, Calendar } from 'lucide-react';

const LabServices: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    { title: 'Home Collection', desc: 'Nurse visits your home', icon: Home },
    { title: 'Report Delivery', desc: 'Get results digitally', icon: FileText },
    { title: 'Schedule Test', desc: 'Book appointment', icon: Calendar },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-full mb-4">
          <TestTube className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('labServices')}</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Professional laboratory services from the comfort of your home. 
          Partnered with certified labs across Algeria.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {services.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-purple-300 transition text-center group">
            <div className="mx-auto w-12 h-12 bg-gray-50 text-gray-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-50 group-hover:text-purple-600 transition">
              <s.icon className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">{s.title}</h3>
            <p className="text-gray-500">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-purple-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Upload Prescription for Analysis</h2>
          <p className="text-purple-100">Simply upload your doctor's request and we'll handle the rest.</p>
        </div>
        <button className="mt-6 md:mt-0 px-6 py-3 bg-white text-purple-700 font-bold rounded-lg shadow hover:bg-gray-100 transition">
          Upload Request
        </button>
      </div>
    </div>
  );
};

export default LabServices;
