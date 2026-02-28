// Main App Component - NextGen SEO Agency Website
// Primary Keywords: AI SEO agency, professional SEO services, technical SEO audit services
// Secondary Keywords: keyword research tool, link building services, organic traffic growth
// Long-tail Keywords: affordable SEO packages for startups, enterprise SEO services, SaaS SEO agency
// Target: Small businesses, startups, e-commerce, SaaS companies seeking Google rankings
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import CaseStudies from './components/CaseStudies';
import Pricing from './components/Pricing';
import Newsletter from './components/Newsletter';
import LiveChat from './components/LiveChat';
import ScrollProgress from './components/ScrollProgress';
import FAQ from './components/FAQ';
import Features from './components/Features';
import BeforeAfter from './components/BeforeAfter';
import Team from './components/Team';
import ParticleBackground from './components/ParticleBackground';
import LiveKeywordSearch from './components/LiveKeywordSearch';
import DashboardPreview from './components/DashboardPreview';
import ScrollReveal from './components/ScrollReveal';
import ComparisonTool from './components/ComparisonTool';
import FloatingActionButton from './components/FloatingActionButton';
import InteractiveServices from './components/InteractiveServices';
import { ThemeProvider } from './components/ThemeToggle';
import { AppRoute } from './types';
import { HiOutlinePencilSquare, HiOutlineLink, HiOutlineCog6Tooth, HiOutlineSparkles, HiOutlineTag, HiOutlineDocumentText, HiOutlineArrowsRightLeft, HiOutlineClipboardDocumentCheck, HiOutlineQueueList, HiOutlineCursorArrowRays, HiOutlineMegaphone, HiOutlineNewspaper, HiOutlineChartBarSquare, HiOutlineGlobeAlt, HiOutlinePhoto, HiOutlineUserGroup, HiOutlineBolt, HiOutlineCodeBracket, HiOutlineServerStack, HiOutlineLockClosed, HiOutlineDocumentMagnifyingGlass, HiOutlineDevicePhoneMobile, HiOutlineBeaker, HiOutlineMap, HiOutlineRocketLaunch, HiOutlineCpuChip, HiOutlineLightBulb } from 'react-icons/hi2';

// Service page component - showcasing SEO services with features, benefits, and CTAs
const ServicePage = ({ title, description, features, benefits, route, setRoute, icon }: any) => (
  <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
    <div className="mb-20 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="w-20 h-20 mb-6 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            {icon}
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">{title} <span className="gradient-text">Service</span></h1>
          <p className="text-xl md:text-2xl text-slate-400 leading-relaxed">{description}</p>
        </div>
        <div className="flex-1">
          <div className="glass p-8 rounded-3xl border-purple-500/20">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-4xl font-black gradient-text mb-2">300%+</div>
                <div className="text-slate-400 text-sm font-bold">Avg Growth</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black gradient-text mb-2">6-12</div>
                <div className="text-slate-400 text-sm font-bold">Months</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black gradient-text mb-2">100%</div>
                <div className="text-slate-400 text-sm font-bold">White-Hat</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black gradient-text mb-2">24/7</div>
                <div className="text-slate-400 text-sm font-bold">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
      {features.map((f: any, i: number) => (
        <div key={i} className="glass p-8 rounded-3xl border-white/5 hover:border-purple-500/30 transition-all hover:-translate-y-2 group hover-lift">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-colors">{f.title}</h3>
          <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
        </div>
      ))}
    </div>
    <div className="glass p-12 rounded-[3rem] border-purple-500/20 bg-purple-500/[0.02] text-center">
      <h2 className="text-3xl font-black mb-6">Drive Real Growth with NextGen SEO</h2>
      <p className="text-slate-400 mb-10 max-w-2xl mx-auto">{benefits}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <button onClick={() => { setRoute(AppRoute.CONTACT); window.scrollTo(0, 0); }} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-purple-500/20 transition-all">Start Your Project</button>
        <button onClick={() => { setRoute(AppRoute.CONTACT); window.scrollTo(0, 0); }} className="glass px-10 py-4 rounded-2xl font-black text-lg hover:bg-white/5 transition-all">Get a Consultation</button>
      </div>
    </div>
  </div>
);

// About page - founder Tayyab Meer, team, mission, and SEO agency expertise
const AboutPage = () => (
  <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
    <div className="glass p-12 rounded-[3rem] border-purple-500/20 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-xs font-black uppercase mb-6">Founder & CEO</div>
          <h1 className="text-5xl font-black mb-6">Meet <span className="gradient-text">Tayyab Mehmood</span></h1>
          <p className="text-lg text-slate-400 leading-relaxed mb-8">
            With over 10 years of experience in digital marketing and SEO, Tayyab founded NextGen SEO to revolutionize how businesses approach search engine optimization. His vision combines cutting-edge AI technology with proven SEO strategies to deliver unprecedented results.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <div className="font-bold text-slate-200 mb-1">Ethical White-Hat Strategies</div>
                <div className="text-sm text-slate-400">100% Google-approved techniques for sustainable growth</div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <div className="font-bold text-slate-200 mb-1">Real-time Data Intelligence</div>
                <div className="text-sm text-slate-400">AI-powered analytics for instant optimization</div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <div>
                <div className="font-bold text-slate-200 mb-1">Custom Growth Frameworks</div>
                <div className="text-sm text-slate-400">Tailored strategies for your unique business goals</div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-[3rem] blur-3xl" />
            <img 
              src="/pics/New folder/Tayyab.png" 
              alt="Tayyab Mehmood - Founder & CEO"
              className="relative w-full h-auto rounded-[3rem] border-2 border-purple-500/30"
            />
          </div>
        </div>
      </div>
    </div>

    <Team />

    <div className="mb-32">
      <h2 className="text-5xl font-black mb-16 text-center">Our <span className="gradient-text">Mission</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass p-8 rounded-3xl text-center hover-lift">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4">Results-Driven</h3>
          <p className="text-slate-400">We measure success by your growth, not vanity metrics. Every strategy is ROI-focused.</p>
        </div>
        <div className="glass p-8 rounded-3xl text-center hover-lift">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4">Partnership</h3>
          <p className="text-slate-400">Your success is our success. We work as an extension of your team, not just a vendor.</p>
        </div>
        <div className="glass p-8 rounded-3xl text-center hover-lift">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black mb-4">Innovation</h3>
          <p className="text-slate-400">Combining 10+ years of SEO expertise with cutting-edge AI technology for unmatched results.</p>
        </div>
      </div>
    </div>

    <div className="glass p-12 rounded-[3rem] border-purple-500/20 bg-purple-500/[0.02] text-center">
      <h2 className="text-4xl font-black mb-6">Ready to Transform Your Business?</h2>
      <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg">Join 200+ companies that trust NextGen SEO for their organic growth strategy.</p>
      <button onClick={() => { window.scrollTo(0, 0); }} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-12 py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-500/20 transition-all">Get Started Today</button>
    </div>
  </div>
);

// Blog page - SEO insights, strategies, keyword research tips, technical SEO guides
const BlogPage = () => {
  const posts = [
    { 
      title: "The Impact of Advanced AI on SEO Strategies", 
      category: "AI & Trends", 
      date: "June 12, 2025", 
      excerpt: "Discover how recent advances in AI are reshaping search algorithms and what it means for your SEO strategy. Learn about machine learning, natural language processing, and predictive analytics in modern SEO.", 
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      author: "Tayyab Mehmood"
    },
    { 
      title: "Mastering Core Web Vitals in 2025", 
      category: "Technical SEO", 
      date: "June 08, 2025", 
      excerpt: "A comprehensive guide to optimizing LCP, FID, and CLS for better rankings and user experience. Includes real-world examples, tools, and step-by-step optimization techniques for maximum performance.", 
      readTime: "12 min",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      author: "Fatima Ahad"
    },
    { 
      title: "Why Backlinks Still Rule the SERPs", 
      category: "Off-Page", 
      date: "June 05, 2025", 
      excerpt: "Despite algorithm changes, quality backlinks remain the #1 ranking factor. Here's how to build them ethically and effectively. Discover white-hat link building strategies that actually work in 2025.", 
      readTime: "10 min",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
      author: "Mahmood Akhtar"
    },
    { 
      title: "Voice Search Optimization Essentials", 
      category: "Future Tech", 
      date: "May 29, 2025", 
      excerpt: "With 50% of searches now voice-based, learn how to optimize for conversational queries. Understand user intent, featured snippets, and local SEO for voice search dominance.", 
      readTime: "9 min",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&q=80",
      author: "Islam Mehmood"
    },
    { 
      title: "Local SEO: Dominate Your Market", 
      category: "Strategy", 
      date: "May 25, 2025", 
      excerpt: "Complete guide to ranking #1 in local search results and Google Maps for your business. Master Google Business Profile optimization, local citations, and review management strategies.", 
      readTime: "11 min",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      author: "Haroon Hussain"
    },
    { 
      title: "Content Strategy That Converts", 
      category: "Content", 
      date: "May 20, 2025", 
      excerpt: "Learn how to create content that ranks on Google and converts visitors into customers. Discover keyword research, content clustering, and conversion optimization techniques that drive real business results.", 
      readTime: "13 min",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      author: "Muhammad Fahad"
    },
  ];
  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-black mb-6">Intelligence <span className="gradient-text">Hub</span></h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">Expert insights, strategies, and trends from the NextGen SEO team</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((p, i) => (
          <div key={i} className="glass rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-all cursor-pointer group hover-lift">
            <div className="relative h-48 overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/80 to-pink-500/80 backdrop-blur-sm text-white text-xs font-black uppercase">
                {p.category}
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-center mb-4 text-slate-500 text-xs font-bold">
                <span>{p.author}</span>
                <span>{p.readTime} read</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-colors leading-tight">{p.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">{p.excerpt}</p>
              <div className="flex justify-between items-center text-slate-500 text-xs font-bold uppercase pt-4 border-t border-white/5">
                <span>{p.date}</span>
                <span className="text-purple-400 group-hover:translate-x-2 transition-transform">Read More →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <button className="glass px-10 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">Load More Articles</button>
      </div>
    </div>
  );
};

// Contact page - consultation booking, SEO audit requests, client inquiries
const ContactPage = () => {
  const [formData, setFormData] = React.useState({ name: '', email: '', service: '', message: '' });
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.name.trim() || !formData.message.trim()) return;
    setStatus('sending');

    try {
      const res = await fetch('https://formspree.io/f/mwvnwgen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message
        })
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', service: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black mb-6">Ready to <span className="text-sky-500">Scale with SEO?</span></h1>
          <p className="text-slate-400 text-lg">Connect with Tayyab Mehmood's expert SEO agency team to discuss your Google ranking goals and organic search strategy.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="glass p-10 rounded-[3rem] border-white/5">
            <h2 className="text-3xl font-black mb-8">Send us a message</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Full Name" 
                  required
                  className="bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
                />
                <input 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  type="email"
                  placeholder="Work Email" 
                  required
                  className="bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
                />
              </div>
              <input 
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
                placeholder="Service Interested In (e.g., Technical SEO, Link Building)" 
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 mb-6 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
              />
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell us about your project..." 
                required
                className="w-full h-32 bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 mb-8 focus:ring-2 focus:ring-purple-500/50 focus:outline-none" 
              />
              <button 
                type="submit"
                disabled={status !== 'idle'}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-5 rounded-2xl font-black text-xl shadow-xl shadow-purple-500/40 transition-all disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Email Us</h3>
              <p className="text-slate-400 mb-4">Get a response within 24 hours</p>
              <a href="mailto:tayyabcubicexp@gmail.com" className="text-purple-400 font-bold hover:text-purple-300">tayyabcubicexp@gmail.com</a>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Call Us</h3>
              <p className="text-slate-400 mb-4">Mon-Fri, 9AM-6PM PKT</p>
              <a href="tel:+923480440402" className="text-cyan-400 font-bold hover:text-cyan-300">+92 348 0440402</a>
            </div>

            <div className="glass p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-black mb-2">Visit Us</h3>
              <p className="text-slate-400">123 SEO Street, Digital City<br/>New York, NY 10001</p>
            </div>

            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-black mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/company/nextgenseo-official/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 hover:bg-blue-600 transition-all flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://x.com/next_genseo" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 hover:bg-sky-500 transition-all flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 hover:bg-blue-700 transition-all flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
                <a href="https://www.instagram.com/next.genseo/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-white/5 hover:bg-pink-600 transition-all flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main app router - handles navigation between SEO services, tools, and pages
const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);

  // Simple tool page renderer
  const ToolPage = ({ title, desc }: { title: string; desc: string }) => (
    <div className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4">{title}</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">{desc}</p>
      </div>
      <div className="glass p-8 rounded-2xl">
        <p className="text-slate-300">This is a lightweight interface for the tool. You can wire up APIs and interactive UI here.</p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.HOME: return (
        <>
          <Hero onStart={setCurrentRoute} />
          <ScrollReveal>
            <InteractiveServices />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <LiveKeywordSearch />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <DashboardPreview />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <BeforeAfter />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <Testimonials />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <FAQ />
          </ScrollReveal>
          <Newsletter />
        </>
      );
      
      // Services
      case AppRoute.SERVICE_ONPAGE: return (
        <ServicePage 
          icon={<HiOutlinePencilSquare className="w-12 h-12 text-white" />}
          title="On-Page SEO Optimization" 
          description="Transform your content into a high-performance ranking machine with our professional semantic optimization frameworks. Advanced keyword placement, meta tag optimization, and content strategy for Google dominance."
          features={[
            { icon: <HiOutlineTag className="w-8 h-8 text-purple-400" />, title: "Keyword Optimization Strategy", desc: "AI-driven semantic keyword placement and search intent alignment." },
            { icon: <HiOutlineDocumentText className="w-8 h-8 text-purple-400" />, title: "Meta Tags & Title Tags", desc: "CTR-focused title and meta description optimization for Google." },
            { icon: <HiOutlineArrowsRightLeft className="w-8 h-8 text-purple-400" />, title: "Internal Linking Strategy", desc: "Building powerful site silos to distribute authority and improve rankings." },
            { icon: <HiOutlineClipboardDocumentCheck className="w-8 h-8 text-purple-400" />, title: "On-Page SEO Audit", desc: "Complete analysis and improvement of page-level SEO factors." },
            { icon: <HiOutlineQueueList className="w-8 h-8 text-purple-400" />, title: "Heading Structure Optimization", desc: "H1-H6 hierarchy implementation for better crawling and rankings." },
            { icon: <HiOutlineCursorArrowRays className="w-8 h-8 text-purple-400" />, title: "User Experience & SEO", desc: "Matching content intent with user behavior for higher rankings and conversions." }
          ]}
          benefits="Join hundreds of businesses that saw a 300% increase in organic traffic and Google rankings through on-page SEO mastery."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_OFFPAGE: return (
        <ServicePage 
          icon={<HiOutlineLink className="w-12 h-12 text-white" />}
          title="Off-Page SEO & Link Building" 
          description="Build high-authority digital ecosystems and professional backlink profiles that establish your brand as a market leader. Expert link building from high-authority sites and digital PR strategies."
          features={[
            { icon: <HiOutlineLink className="w-8 h-8 text-purple-400" />, title: "Professional Link Building", desc: "Quality-vetted backlinks from Tier 1 industry authoritative websites." },
            { icon: <HiOutlineMegaphone className="w-8 h-8 text-purple-400" />, title: "Digital PR & Outreach", desc: "Earning brand mentions and backlinks from high-authority news outlets." },
            { icon: <HiOutlineChartBarSquare className="w-8 h-8 text-purple-400" />, title: "Backlink Gap Analysis", desc: "Analyzing competitor backlink profiles and reclaiming lost link equity." },
            { icon: <HiOutlineGlobeAlt className="w-8 h-8 text-purple-400" />, title: "Social Media & SEO", desc: "Amplifying content reach across social networks for domain authority." },
            { icon: <HiOutlinePhoto className="w-8 h-8 text-purple-400" />, title: "Content Assets for Links", desc: "Creating linkable infographics, case studies, and data resources." },
            { icon: <HiOutlineUserGroup className="w-8 h-8 text-purple-400" />, title: "Competitor Link Strategy", desc: "Reverse-engineering and beating competitor link profiles." }
          ]}
          benefits="NextGen SEO's off-page and link building team secures quality backlinks and placements that your competitors cannot reach."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_TECHNICAL: return (
        <ServicePage 
          icon={<HiOutlineCog6Tooth className="w-12 h-12 text-white" />}
          title="Technical SEO & Site Performance" 
          description="Fix the foundation with our comprehensive technical SEO deep-scans that eliminate barriers between your site and Google's index. Core Web Vitals optimization, schema markup, and crawlability improvements."
          features={[
            { icon: <HiOutlineBolt className="w-8 h-8 text-purple-400" />, title: "Core Web Vitals Optimization", desc: "LCP, CLS, and FID optimization for Google's ranking factors." },
            { icon: <HiOutlineCodeBracket className="w-8 h-8 text-purple-400" />, title: "JavaScript & SEO", desc: "Ensuring dynamic and React content is properly rendered and indexed by Google." },
            { icon: <HiOutlineServerStack className="w-8 h-8 text-purple-400" />, title: "Crawl Budget & Indexation", desc: "Directing search bot crawlers to your most valuable pages efficiently." },
            { icon: <HiOutlineLockClosed className="w-8 h-8 text-purple-400" />, title: "HTTPS & Security", desc: "SSL certificates and server-side security protocols for trust ranking." },
            { icon: <HiOutlineDocumentMagnifyingGlass className="w-8 h-8 text-purple-400" />, title: "Schema Markup Implementation", desc: "Advanced JSON-LD structured data for Rich Snippets and SERP enhancements." },
            { icon: <HiOutlineDevicePhoneMobile className="w-8 h-8 text-purple-400" />, title: "Mobile SEO & Responsiveness", desc: "Mobile-first indexing compliance and flawless responsive design." }
          ]}
          benefits="Technical SEO excellence is the minimum requirement for modern Google rankings. We ensure you never fall behind competitors."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );
      case AppRoute.SERVICE_AI: return (
        <ServicePage 
          icon={<HiOutlineSparkles className="w-12 h-12 text-white" />}
          title="AI-Powered SEO" 
          description="The future is now. We use advanced AI models to predict search trends before they happen."
          features={[
            { icon: <HiOutlineBeaker className="w-8 h-8 text-purple-400" />, title: "Predictive Analytics", desc: "Forecasting seasonal search shifts with AI." },
            { icon: <HiOutlineMap className="w-8 h-8 text-purple-400" />, title: "Semantic Mapping", desc: "Mapping topic clusters using NLP logic." },
            { icon: <HiOutlineRocketLaunch className="w-8 h-8 text-purple-400" />, title: "Automated Insights", desc: "Real-time auditing of millions of data points." },
            { icon: <HiOutlineCpuChip className="w-8 h-8 text-purple-400" />, title: "AI Content Studio", desc: "Generating high-authority drafts for scale." },
            { icon: <HiOutlineChartBarSquare className="w-8 h-8 text-purple-400" />, title: "SERP Simulations", desc: "Testing ranking changes in a sandbox environment." },
            { icon: <HiOutlineLightBulb className="w-8 h-8 text-purple-400" />, title: "Personalized Outreach", desc: "AI-enhanced communication for better link success." }
          ]}
          benefits="Leverage the same technology as Silicon Valley giants with NextGen's AI SEO Suite."
          route={currentRoute}
          setRoute={setCurrentRoute}
        />
      );

        // AI Tools
        case AppRoute.TOOL_AUDIT: return <ToolPage title="AI SEO Audit" desc="Run an automated site audit powered by our AI pipeline to surface critical SEO issues and prioritized fixes." />;
        case AppRoute.TOOL_KEYWORDS: return <ToolPage title="Semantic Keyword Lab" desc="Explore semantic keyword clusters and discover high-opportunity search terms." />;
        case AppRoute.TOOL_WRITER: return <ToolPage title="AI Content Writer" desc="Generate SEO-optimized content drafts with tone, structure, and keyword guidance." />;
        case AppRoute.TOOL_COMPETITOR: return <ToolPage title="Competitor Intel" desc="Reverse-engineer competitor strategies, backlink profiles, and top-performing content." />;
        case AppRoute.TOOL_ASSISTANT: return <ToolPage title="AI Expert Chat" desc="Ask the AI Expert Chat for recommendations, audits, and on-the-fly strategy guidance." />;

      // AI Tools removed — deprecated routes cleaned

      // Corporate
      case AppRoute.ABOUT: return <AboutPage />;
      case AppRoute.BLOG: return <BlogPage />;
      case AppRoute.CONTACT: return <ContactPage />;
      case AppRoute.PRICING: return <Pricing onContact={() => { setCurrentRoute(AppRoute.CONTACT); window.scrollTo(0, 0); }} />;
      case AppRoute.CASE_STUDIES: return <CaseStudies />;

      default: return <Hero onStart={setCurrentRoute} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen selection:bg-purple-500/30 relative">
        <ParticleBackground />
        <ScrollProgress />
        <Navbar currentRoute={currentRoute} setRoute={setCurrentRoute} />
        <main className="pt-16 min-h-[80vh] relative z-10">{renderContent()}</main>
        <LiveChat />
        <FloatingActionButton />

      <footer className="border-t border-white/5 py-12 px-6 mt-20 relative overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950/20 to-slate-900 dark:from-[#010410] dark:to-[#020617]">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-pink-500/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] opacity-30" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Logo & About */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4 group cursor-pointer" onClick={() => { setCurrentRoute(AppRoute.HOME); window.scrollTo(0, 0); }}>
                <img src="/pics/logo.png" alt="NextGen SEO" className="w-12 h-12 object-contain group-hover:scale-110 transition-transform" />
                <span className="text-lg font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">NextGen<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">SEO</span></span>
              </div>
              <p className="text-white text-sm leading-relaxed mb-6 max-w-xs">
                Premium search intelligence platform founded by <span className="text-white font-semibold">Tayyab Mehmood</span>. We build the future of search visibility.
              </p>
              <div className="flex gap-2">
                <a href="https://www.linkedin.com/company/nextgenseo-official/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border border-white/10 text-slate-400 hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://x.com/next_genseo" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all border border-white/10 text-slate-400 hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="https://www.instagram.com/next.genseo/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all border border-white/10 text-slate-400 hover:scale-110">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Services</h4>
              <ul className="space-y-2 text-white text-sm">
                <li><button onClick={() => { setCurrentRoute(AppRoute.SERVICE_ONPAGE); window.scrollTo(0, 0); }} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all hover:translate-x-1">On-Page SEO</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.SERVICE_OFFPAGE); window.scrollTo(0, 0); }} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all hover:translate-x-1">Off-Page & PR</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.SERVICE_TECHNICAL); window.scrollTo(0, 0); }} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all hover:translate-x-1">Technical SEO</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.SERVICE_AI); window.scrollTo(0, 0); }} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all hover:translate-x-1">AI Solutions</button></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Company</h4>
              <ul className="space-y-2 text-white text-sm">
                <li><button onClick={() => { setCurrentRoute(AppRoute.HOME); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">Home</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.ABOUT); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">About Us</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.BLOG); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">Blog</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.CONTACT); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">Contact</button></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wider text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Resources</h4>
              <ul className="space-y-2 text-white text-sm">
                <li><button onClick={() => { setCurrentRoute(AppRoute.PRICING); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">Pricing</button></li>
                <li><button onClick={() => { setCurrentRoute(AppRoute.CASE_STUDIES); window.scrollTo(0, 0); }} className="hover:text-sky-400 transition-all hover:translate-x-1">Case Studies</button></li>
                <li><a href="mailto:hello@nextgenseo.com" className="hover:text-sky-400 transition-all hover:translate-x-1">Email Us</a></li>
                <li><a href="tel:+1234567890" className="hover:text-sky-400 transition-all hover:translate-x-1">Call Us</a></li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-white text-xs font-semibold">
            <p className="text-center sm:text-left">© 2025 NextGen SEO. Masterminded by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Tayyab Mehmood</span></p>
            <a href="/privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 transition-all">Privacy Policy</a>
          </div>
        </div>
      </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;

