import React, { useState } from 'react';

const ComparisonTool: React.FC = () => {
  const [selected, setSelected] = useState<'starter' | 'growth' | 'enterprise'>('growth');

  const packages = {
    starter: {
      name: 'Starter',
      price: '$1,200',
      features: ['5 Keywords', 'Basic Technical Audit', 'Monthly Reports', 'Email Support'],
      color: 'cyan',
    },
    growth: {
      name: 'Growth',
      price: '$2,200',
      features: ['20 Keywords', 'Advanced Technical Audit', 'Bi-weekly Reports', 'Priority Support', 'Link Building', 'Content Strategy'],
      color: 'purple',
    },
    enterprise: {
      name: 'Enterprise',
      price: '$3,500+',
      features: ['Unlimited Keywords', 'Full Technical Audit', 'Weekly Reports', '24/7 Support', 'Premium Link Building', 'AI Content Studio', 'Dedicated Manager'],
      color: 'pink',
    },
  };

  return (
    <div className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-black mb-6">
            Compare <span className="gradient-text">SEO Packages</span>
          </h2>
          <p className="text-xl text-slate-400">Choose the perfect plan for your business</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {Object.entries(packages).map(([key, pkg]) => (
            <button
              key={key}
              onClick={() => setSelected(key as any)}
              className={`px-8 py-4 rounded-2xl font-black transition-all ${
                selected === key
                  ? `bg-${pkg.color}-500 text-white shadow-xl shadow-${pkg.color}-500/40`
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {pkg.name}
            </button>
          ))}
        </div>

        <div className="glass p-12 rounded-[3rem] border-purple-500/20">
          <div className="text-center mb-8">
            <div className="text-6xl font-black mb-4">{packages[selected].price}</div>
            <div className="text-slate-400">per month</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {packages[selected].features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 bg-slate-900/30 border border-white/5 rounded-xl p-4">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-bold text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-12 py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-500/40 transition-all">
              Get Started with {packages[selected].name}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTool;
