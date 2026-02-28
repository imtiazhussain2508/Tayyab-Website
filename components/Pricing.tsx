// Pricing Component - SEO Service Packages & Link Building Plans
// Keywords: affordable SEO packages, SEO services pricing, link building services cost
// Long-tail: professional SEO services for small business, enterprise SEO agency pricing
import React, { useState } from 'react';
import { AppRoute } from '../types';

interface PricingProps {
  onContact: () => void;
}

// SEO pricing plans - Basic, Standard, Premium, Custom packages for organic growth
const plans = [
  {
    name: "Basic SEO",
    price: "$1200",
    originalPrice: "",
    period: "Monthly",
    description: "Perfect for startups building organic search authority",
    features: [
      "10 Backlinks",
      "Domain Authority 40+",
      "Organic Traffic 2K+",
      "One Link Per Domain",
      "Keyword Research Included",
      "SEO Optimization"
    ],
    popular: false
  },
  {
    name: "Standard SEO",
    price: "$4000",
    originalPrice: "$5500",
    period: "Monthly",
    description: "Ideal for growing companies with technical SEO needs",
    features: [
      "20 Backlinks",
      "Domain Authority 50+",
      "Organic Traffic Growth",
      "One Link Per Domain",
      "Technical SEO Audit",
      "On-Page Optimization"
    ],
    popular: true
  },
  {
    name: "Premium SEO",
    price: "$6600",
    originalPrice: "$7500",
    period: "Monthly",
    description: "For established brands seeking search dominance",
    features: [
      "30 Backlinks",
      "Domain Authority 60+",
      "Organic Traffic 10K+",
      "One Link Per Domain",
      "Full SEO Strategy",
      "Content Marketing Included",
      "Priority Support 24/7",
      "Dedicated SEO Manager"
    ],
    popular: false,
    badge: "Best Value"
  },
  {
    name: "Custom SEO Package",
    price: "$180",
    originalPrice: "",
    period: "Start",
    description: "Build your own package with selected services",
    features: [
      "Choose Your Services",
      "Flexible Pricing",
      "Minimum $180/month",
      "Custom Backlink Strategy",
      "Tailored SEO Solutions",
      "Professional Optimization"
    ],
    popular: false,
    isCustom: true
  }
];

// Main pricing component - transparent SEO service packages and backlink building plans
const Pricing: React.FC<PricingProps> = ({ onContact }) => {
  const [showCustom, setShowCustom] = useState(false);

  return (
    <div className="pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 px-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6">SEO Services & <span className="gradient-text">Professional Pricing Plans</span></h1>
          <p className="text-xs sm:text-base md:text-lg lg:text-xl text-slate-400 mb-8 leading-relaxed">Transparent pricing for professional SEO packages. Choose your keyword ranking and link building strategy. Affordable SEO services for startups to enterprise solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`glass p-6 sm:p-8 rounded-2xl relative ${plan.popular ? 'border-2 border-purple-500 md:scale-105' : 'border border-white/5'} hover:-translate-y-2 transition-all`}
            >
              {plan.badge && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-emerald-500 px-3 sm:px-6 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase">
                  {plan.badge}
                </div>
              )}
              {plan.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 px-3 sm:px-6 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase">
                  Popular
                </div>
              )}
              
              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-black mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-[10px] sm:text-xs md:text-sm mb-4 sm:mb-6 leading-relaxed">{plan.description}</p>
                {plan.originalPrice && plan.originalPrice !== plan.price && (
                  <div className="text-slate-500 line-through text-base sm:text-lg mb-1">{plan.originalPrice}</div>
                )}
                <div className="flex items-end justify-center gap-1">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-black gradient-text">{plan.price}</span>
                </div>
                <span className="text-slate-500 font-bold text-[10px] sm:text-xs">{plan.period}</span>
              </div>

              <ul className="space-y-2 sm:space-y-4 mb-6 sm:mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-300 text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => plan.isCustom ? setShowCustom(true) : onContact()}
                className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl font-black text-xs sm:text-sm md:text-base transition-all ${plan.popular ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-xl shadow-purple-500/30' : 'glass hover:bg-white/10'}`}
              >
                {plan.isCustom ? 'Build Custom Package' : 'Book Now'}
              </button>
            </div>
          ))}
        </div>

        {showCustom && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowCustom(false)}>
            <div className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <CustomPricingContent onContact={() => { setShowCustom(false); onContact(); }} onClose={() => setShowCustom(false)} />
            </div>
          </div>
        )}

        <div className="mt-12 sm:mt-16 md:mt-20 text-center px-4">
          <p className="text-slate-400 mb-4 sm:mb-6 text-xs sm:text-base">Need a custom professional SEO solution?</p>
          <button onClick={onContact} className="glass px-6 sm:px-10 py-3 sm:py-4 rounded-lg sm:rounded-2xl font-bold text-xs sm:text-base hover:bg-white/10 transition-all">
            Contact SEO Experts
          </button>
        </div>
      </div>
    </div>
  );
};

const CustomPricingContent: React.FC<{ onContact: () => void; onClose: () => void }> = ({ onContact, onClose }) => {
  const [selected, setSelected] = useState<string[]>([]);
  
  const services = [
    { id: 'backlinks-10', name: '10 Backlinks', price: 30, category: 'backlinks' },
    { id: 'backlinks-20', name: '20 Backlinks', price: 55, category: 'backlinks' },
    { id: 'backlinks-30', name: '30 Backlinks', price: 75, category: 'backlinks' },
    { id: 'backlinks-50', name: '50 Backlinks', price: 120, category: 'backlinks' },
    { id: 'traffic-2k', name: 'Traffic 2K+', price: 25, category: 'traffic' },
    { id: 'traffic-5k', name: 'Traffic 5K+', price: 45, category: 'traffic' },
    { id: 'traffic-10k', name: 'Traffic 10K+', price: 70, category: 'traffic' },
    { id: 'traffic-20k', name: 'Traffic 20K+', price: 120, category: 'traffic' },
    { id: 'da-40', name: 'Domain Authority 40+', price: 30, category: 'other' },
    { id: 'da-50', name: 'Domain Authority 50+', price: 45, category: 'other' },
    { id: 'da-60', name: 'Domain Authority 60+', price: 65, category: 'other' },
    { id: 'keyword-research', name: 'Keyword Research', price: 35, category: 'other' },
    { id: 'technical-audit', name: 'Technical SEO Audit', price: 50, category: 'other' },
    { id: 'content-marketing', name: 'Content Marketing', price: 60, category: 'other' },
    { id: 'priority-support', name: 'Priority Support 24/7', price: 40, category: 'other' },
  ];

  const toggleService = (id: string, category: string) => {
    setSelected(prev => {
      if (category === 'backlinks' || category === 'traffic') {
        // Remove other items from same category
        const filtered = prev.filter(s => {
          const service = services.find(srv => srv.id === s);
          return service?.category !== category;
        });
        // Toggle current item
        return prev.includes(id) ? filtered : [...filtered, id];
      } else {
        // For 'other' category, allow multiple selections
        return prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id];
      }
    });
  };

  const totalPrice = Math.max(
    180,
    services.filter(s => selected.includes(s.id)).reduce((sum, s) => sum + s.price, 0)
  );

  const groupedServices = {
    backlinks: services.filter(s => s.category === 'backlinks'),
    traffic: services.filter(s => s.category === 'traffic'),
    other: services.filter(s => s.category === 'other'),
  };

  return (
    <div className="glass p-8 rounded-3xl relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/50 hover:bg-slate-800 flex items-center justify-center transition-all z-10"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <h3 className="text-3xl font-black mb-6 text-center">
        <span className="gradient-text">Custom SEO Package</span>
      </h3>
      <p className="text-slate-400 text-center mb-8">Select services to build your custom package (Minimum $180)</p>

      <div className="space-y-6 mb-8">
        {/* Backlinks Section */}
        <div>
          <h4 className="text-lg font-black mb-3 text-purple-400">🔗 Backlinks</h4>
          <div className="grid grid-cols-2 gap-3">
            {groupedServices.backlinks.map(service => (
              <div
                key={service.id}
                onClick={() => toggleService(service.id, service.category)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                  selected.includes(service.id)
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-500/50'
                    : 'bg-slate-900/30 border border-white/10 hover:border-purple-500/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                    selected.includes(service.id)
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-purple-500'
                      : 'border-slate-600'
                  }`}>
                    {selected.includes(service.id) && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="font-bold text-sm">{service.name}</span>
                </div>
                <span className="text-purple-400 font-black text-sm">${service.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Section */}
        <div>
          <h4 className="text-lg font-black mb-3 text-cyan-400">📈 Traffic</h4>
          <div className="grid grid-cols-2 gap-3">
            {groupedServices.traffic.map(service => (
              <div
                key={service.id}
                onClick={() => toggleService(service.id, service.category)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                  selected.includes(service.id)
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/50'
                    : 'bg-slate-900/30 border border-white/10 hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                    selected.includes(service.id)
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500 border-cyan-500'
                      : 'border-slate-600'
                  }`}>
                    {selected.includes(service.id) && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="font-bold text-sm">{service.name}</span>
                </div>
                <span className="text-cyan-400 font-black text-sm">${service.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Other Services */}
        <div>
          <h4 className="text-lg font-black mb-3 text-emerald-400">⚡ Additional Services</h4>
          <div className="space-y-2">
            {groupedServices.other.map(service => (
              <div
                key={service.id}
                onClick={() => toggleService(service.id, service.category)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                  selected.includes(service.id)
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500/50'
                    : 'bg-slate-900/30 border border-white/10 hover:border-emerald-500/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${
                    selected.includes(service.id)
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-500'
                      : 'border-slate-600'
                  }`}>
                    {selected.includes(service.id) && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="font-bold text-sm">{service.name}</span>
                </div>
                <span className="text-emerald-400 font-black text-sm">${service.price}</span>
              </div>
            ))}
          </div>
        </div>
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

export default Pricing;
