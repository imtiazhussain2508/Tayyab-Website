import React, { useState } from 'react';
import { AppRoute } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentRoute, setRoute }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const navAction = (route: AppRoute) => {
    setRoute(route);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 h-16 sm:h-20 flex items-center px-3 sm:px-6 md:px-12 justify-between backdrop-blur-xl">
      <div 
        className="flex items-center gap-1 sm:gap-2 cursor-pointer group shrink-0"
        onClick={() => navAction(AppRoute.HOME)}
      >
        <img src="/pics/logo.png" alt="NextGen SEO Agency" className="h-10 sm:h-14 w-10 sm:w-14 object-contain group-hover:scale-110 transition-transform duration-300" />
        <span className="text-sm sm:text-lg md:text-2xl font-black tracking-tighter hidden sm:inline group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">NextGen<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">SEO</span></span>
        <span className="text-xs font-black tracking-tighter sm:hidden">NG<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">SEO</span></span>
      </div>

      <div className="hidden lg:flex items-center gap-6 xl:gap-8">
        <button onClick={() => navAction(AppRoute.HOME)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${currentRoute === AppRoute.HOME ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>Home</button>
        
        <div className="relative group/sub">
          <button className={`text-xs xl:text-sm font-bold uppercase tracking-wider flex items-center gap-1 transition-all hover:scale-105 ${currentRoute.startsWith('service') ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>
            Services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300">
            <div className="glass border border-white/10 w-56 rounded-2xl overflow-hidden shadow-2xl">
              <button onClick={() => navAction(AppRoute.SERVICE_ONPAGE)} className="w-full text-left px-5 py-4 text-xs font-bold uppercase text-slate-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all">On-Page SEO</button>
              <button onClick={() => navAction(AppRoute.SERVICE_OFFPAGE)} className="w-full text-left px-5 py-4 text-xs font-bold uppercase text-slate-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all">Off-Page SEO</button>
              <button onClick={() => navAction(AppRoute.SERVICE_TECHNICAL)} className="w-full text-left px-5 py-4 text-xs font-bold uppercase text-slate-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all">Technical SEO</button>
              <button onClick={() => navAction(AppRoute.SERVICE_AI)} className="w-full text-left px-5 py-4 text-xs font-bold uppercase text-slate-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all">AI-Powered SEO</button>
            </div>
          </div>
        </div>

        <button onClick={() => navAction(AppRoute.PRICING)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${currentRoute === AppRoute.PRICING ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>Pricing</button>
        <button onClick={() => navAction(AppRoute.CASE_STUDIES)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${currentRoute === AppRoute.CASE_STUDIES ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>Cases</button>
        <button onClick={() => navAction(AppRoute.ABOUT)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${currentRoute === AppRoute.ABOUT ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>About</button>
        <button onClick={() => navAction(AppRoute.BLOG)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${currentRoute === AppRoute.BLOG ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>Blog</button>
        <button onClick={() => navAction(AppRoute.CONTACT)} className={`text-xs xl:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500 hover:to-pink-500 px-6 py-3 rounded-xl transition-all hover:scale-105 border border-purple-500/30 ${currentRoute === AppRoute.CONTACT ? 'text-white from-purple-500 to-pink-500' : 'text-purple-400 hover:text-white'}`}>Contact</button>
      </div>

      <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-slate-400 p-2">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {menuOpen && (
        <div className="absolute top-16 sm:top-20 left-0 right-0 glass border-b border-white/10 p-4 sm:p-6 flex flex-col gap-2 sm:gap-4 lg:hidden max-h-[90vh] overflow-y-auto">
          <button onClick={() => navAction(AppRoute.HOME)} className="text-left font-bold uppercase text-slate-300 px-3 py-2 text-xs sm:text-sm hover:text-sky-400 transition-colors">Home</button>
          
          <div className="border-t border-white/5 my-2 pt-2">
            <div className="text-xs uppercase font-black text-slate-500 px-3 py-1 mb-2">SEO Services</div>
            <button onClick={() => navAction(AppRoute.SERVICE_ONPAGE)} className="w-full text-left font-bold uppercase text-slate-300 pl-6 text-xs sm:text-sm py-2 hover:text-sky-400 transition-colors">On-Page SEO</button>
            <button onClick={() => navAction(AppRoute.SERVICE_OFFPAGE)} className="w-full text-left font-bold uppercase text-slate-300 pl-6 text-xs sm:text-sm py-2 hover:text-sky-400 transition-colors">Off-Page & Link Building</button>
            <button onClick={() => navAction(AppRoute.SERVICE_TECHNICAL)} className="w-full text-left font-bold uppercase text-slate-300 pl-6 text-xs sm:text-sm py-2 hover:text-sky-400 transition-colors">Technical SEO</button>
            <button onClick={() => navAction(AppRoute.SERVICE_AI)} className="w-full text-left font-bold uppercase text-slate-300 pl-6 text-xs sm:text-sm py-2 hover:text-sky-400 transition-colors">AI-Powered SEO</button>
          </div>

          <div className="border-t border-white/5 my-2 pt-2">
            <button onClick={() => navAction(AppRoute.PRICING)} className="w-full text-left font-bold uppercase text-slate-300 px-3 py-2 text-xs sm:text-sm hover:text-sky-400 transition-colors">Pricing</button>
            <button onClick={() => navAction(AppRoute.CASE_STUDIES)} className="w-full text-left font-bold uppercase text-slate-300 px-3 py-2 text-xs sm:text-sm hover:text-sky-400 transition-colors">Case Studies</button>
            <button onClick={() => navAction(AppRoute.ABOUT)} className="w-full text-left font-bold uppercase text-slate-300 px-3 py-2 text-xs sm:text-sm hover:text-sky-400 transition-colors">About</button>
            <button onClick={() => navAction(AppRoute.BLOG)} className="w-full text-left font-bold uppercase text-slate-300 px-3 py-2 text-xs sm:text-sm hover:text-sky-400 transition-colors">Blog</button>
            <button onClick={() => navAction(AppRoute.CONTACT)} className="w-full text-left font-bold uppercase bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 text-purple-400 px-3 py-2 text-xs sm:text-sm rounded-lg mt-2 transition-colors">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;