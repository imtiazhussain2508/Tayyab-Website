// Features Component - SEO Services Showcase
// Keywords: technical SEO services, link building services, AI keyword research tool
// Long-tail: white hat link building strategies, Core Web Vitals optimization services
import React from 'react';
import { FaBrain, FaChartBar, FaLink, FaBolt, FaBullseye, FaFileAlt, FaSearch, FaShieldAlt } from 'react-icons/fa';

// SEO service features - keyword research, technical audits, backlink building
const features = [
  {
    icon: FaBrain,
    title: "AI-Powered SEO Analysis",
    description: "Leverage cutting-edge AI for deep semantic analysis, advanced keyword research, competitor SEO intelligence, and predictive insights for professional SEO optimization worldwide."
  },
  {
    icon: FaChartBar,
    title: "Real-Time SEO Reporting",
    description: "Live dashboards with keyword rankings, organic traffic analytics, Google Search Console integration, and actionable SEO metrics updated daily for maximum visibility."
  },
  {
    icon: FaLink,
    title: "Premium Link Building",
    description: "Professional white-hat link building and high-quality backlink acquisition from 10,000+ authority sites. Domain authority growth through ethical link building strategies."
  },
  {
    icon: FaBolt,
    title: "Technical SEO Excellence",
    description: "Core Web Vitals optimization, schema markup implementation, XML sitemap management, crawl budget optimization, and mobile responsiveness for maximum search engine visibility."
  },
  {
    icon: FaBullseye,
    title: "Competitor SEO Intelligence",
    description: "Reverse-engineer competitor SEO strategies, analyze keyword positions, examine backlink profiles, and identify organic search market gaps for competitive advantage."
  },
  {
    icon: FaFileAlt,
    title: "SEO Content Strategy",
    description: "AI-assisted on-page SEO content creation, topic clustering, semantic keyword optimization, and content marketing strategies that rank on Google and convert customers."
  },
  {
    icon: FaSearch,
    title: "Advanced Keyword Research",
    description: "Semantic keyword mapping, search intent analysis, long-tail keyword discovery, keyword clustering, and trend forecasting for high-converting organic search traffic."
  },
  {
    icon: FaShieldAlt,
    title: "White-Hat SEO Only",
    description: "100% ethical search engine optimization compliant with Google guidelines. Long-term sustainable SEO growth protecting your domain authority and search rankings."
  }
];

// Main features section showcasing professional SEO services and organic growth strategies
const Features: React.FC = () => {
  return (
    <div className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10 px-0">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 px-4">
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 sm:mb-6">
            <span className="text-sky-500">Professional SEO Services</span> to Dominate Google
          </h2>
          <p className="text-xs sm:text-base md:text-lg lg:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            A complete <span className="text-slate-200 font-bold">SEO optimization ecosystem</span> powered by <span className="text-slate-200 font-bold">AI technology</span> and <span className="text-slate-200 font-bold">white-hat strategies</span>. Expert <span className="text-slate-200 font-bold">keyword research</span>, <span className="text-slate-200 font-bold">technical SEO</span>, <span className="text-slate-200 font-bold">link building</span>, and <span className="text-slate-200 font-bold">content optimization</span> for organic search dominance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4">
          {features.map((feature, i) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={i}
                className="glass p-6 sm:p-8 rounded-2xl border-white/5 hover:border-sky-500/30 hover:-translate-y-2 transition-all group cursor-pointer"
              >
                <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform text-sky-400">
                  <IconComponent />
                </div>
                <h3 className="text-lg sm:text-xl font-black mb-3 sm:mb-4 group-hover:text-sky-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Features;
