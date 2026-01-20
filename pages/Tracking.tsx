import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle2, Truck, Package, Clock } from 'lucide-react';

const Tracking: React.FC = () => {
  const { t } = useLanguage();
  
  // Mock data
  const orderId = "#SH-8921";
  const driver = { name: "Ahmed B.", vehicle: "Renault Symbol", phone: "0550..." };
  
  const steps = [
    { id: 1, title: 'Order Confirmed', time: '10:30 AM', icon: CheckCircle2, completed: true },
    { id: 2, title: 'Preparing', time: '10:45 AM', icon: Package, completed: true },
    { id: 3, title: 'Out for Delivery', time: '11:15 AM', icon: Truck, completed: true },
    { id: 4, title: 'Delivered', time: 'Est. 11:45 AM', icon: Clock, completed: false },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-primary-600 p-6 text-white">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-xl font-bold">{t('trackOrder')}</h1>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">{orderId}</span>
          </div>
          <p className="text-primary-100">Arriving in ~30 mins</p>
        </div>

        {/* Map Placeholder */}
        <div className="h-48 bg-gray-100 flex items-center justify-center border-b border-gray-100">
           <span className="text-gray-400 font-medium">Live Map View (Google Maps API)</span>
        </div>

        {/* Driver Info */}
        <div className="p-6 border-b border-gray-100 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-xl">👨🏽‍✈️</div>
          <div>
            <h3 className="font-bold text-gray-900">{driver.name}</h3>
            <p className="text-sm text-gray-500">{driver.vehicle}</p>
          </div>
          <button className="ml-auto bg-green-500 text-white p-2 rounded-full hover:bg-green-600">
            📞
          </button>
        </div>

        {/* Timeline */}
        <div className="p-6">
          <div className="space-y-8 relative">
            {/* Vertical Line */}
            <div className="absolute left-[1.15rem] top-2 bottom-2 w-0.5 bg-gray-200 -z-10"></div>

            {steps.map((step) => (
              <div key={step.id} className="flex gap-4">
                <div className={`
                  flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2
                  ${step.completed 
                    ? 'bg-primary-50 border-primary-500 text-primary-600' 
                    : 'bg-white border-gray-300 text-gray-300'}
                `}>
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="pt-2">
                  <h4 className={`font-semibold ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                    {step.title}
                  </h4>
                  <p className="text-sm text-gray-400">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
