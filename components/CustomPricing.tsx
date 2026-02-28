import React, { useState } from 'react';

interface CustomPricingProps {
  onContact: () => void;
}

const CustomPricing: React.FC<CustomPricingProps> = ({ onContact }) => {
  const [selected, setSelected] = useState<string[]>([]);
  
  const services = [
    { id: 'backlinks-20', name: '20 Backlinks', price: 40 },
    { id: 'da-50', name: 'Domain Authority 50+', price: 30 },
    { id: 'traffic', name: 'Organic Traffic Growth', price: 35 },
    { id: 'one-link', name: 'One Link Per Domain', price: 25 },
    { id: 'tech-audit', name: 'Technical SEO Audit', price: 50 },
    { id: 'onpage', name: 'On-Page Optimization', price: 40 },
  ];

  const toggleService = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const totalPrice = Math.max(
    180,
    services.filter(s => selected.includes(s.id)).reduce((sum, s) => sum + s.price, 0)
  );

  return (
    <div className="glass p-8 rounded-3xl max-w-2xl mx-auto">
      <h3 className="text-3xl font-black mb-6 text-center">
        <span className="gradient-text">Custom SEO Package</span>
      </h3>
      <p className="text-slate-400 text-center mb-8">Select services to build your custom package (Minimum $180)</p>

      <div className="space-y-3 mb-8">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => toggleService(service.id)}
            className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${
              selected.includes(service.id)
                ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-500/50'
                : 'bg-slate-900/30 border border-white/10 hover:border-purple-500/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                selected.includes(service.id)
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-purple-500'
                  : 'border-slate-600'
              }`}>
                {selected.includes(service.id) && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="font-bold">{service.name}</span>
            </div>
            <span className="text-purple-400 font-black">${service.price}</span>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-6 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-400">Selected Services:</span>
          <span className="font-bold">{selected.length} items</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-black">Total Price:</span>
          <span className="text-4xl font-black gradient-text">${totalPrice}</span>
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">per month</p>
      </div>

      <button
        onClick={onContact}
        disabled={totalPrice < 180}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-4 rounded-2xl font-black text-lg shadow-xl shadow-purple-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {totalPrice < 180 ? `Add $${180 - totalPrice} more to continue` : 'Get Started Now'}
      </button>
    </div>
  );
};

export default CustomPricing;
