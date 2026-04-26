import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Layers, 
  Shield, 
  Layout,
  X,
  ExternalLink,
  DollarSign,
  Euro,
  PoundSterling,
  TrendingUp,
  Users
} from 'lucide-react';

// Import images
import executiveImg from './assets/executive_dashboard_preview_1777193430271.png';
import analyticsImg from './assets/analytics_dashboard_preview_1777193453921.png';
import riskImg from './assets/risk_dashboard_preview_1777193480083.png';

const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#f0f7ff]">
    <div className="absolute inset-0" 
      style={{ 
        backgroundImage: `
          linear-gradient(to right, #dbeafe 1px, transparent 1px),
          linear-gradient(to bottom, #dbeafe 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px'
      }} 
    />
    <div className="absolute inset-0" 
      style={{ 
        backgroundImage: `
          linear-gradient(to right, #bfdbfe 1px, transparent 1px),
          linear-gradient(to bottom, #bfdbfe 1px, transparent 1px)
        `,
        backgroundSize: '160px 160px'
      }} 
    />
    <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/20 via-transparent to-indigo-100/20" />
  </div>
);

const CurrencyBackground = () => {
  const currencies = [
    { icon: DollarSign, color: 'text-blue-600/30' },
    { icon: Euro, color: 'text-indigo-600/30' },
    { icon: PoundSterling, color: 'text-sky-600/30' },
    { icon: TrendingUp, color: 'text-blue-700/30' }
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {[...Array(40)].map((_, i) => {
        const Currency = currencies[i % currencies.length].icon;
        const color = currencies[i % currencies.length].color;
        const size = Math.random() * 30 + 20;
        const left = Math.random() * 100;
        const duration = Math.random() * 8 + 8;
        const delay = Math.random() * -20;

        return (
          <motion.div
            key={i}
            className={`absolute ${color}`}
            style={{ left: `${left}%`, top: -50 }}
            initial={{ 
              opacity: 0,
              scale: Math.random() * 0.4 + 0.6,
              rotate: 0
            }}
            animate={{ 
              y: ['0vh', '110vh'],
              opacity: [0, 1, 1, 0],
              rotate: 360
            }}
            transition={{ 
              duration: duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: delay
            }}
          >
            <Currency size={size} />
          </motion.div>
        );
      })}
    </div>
  );
};

const Card = ({ title, description, icon: Icon, onClick }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    onClick={onClick}
    className="bg-white/80 backdrop-blur-xl p-6 lg:p-8 rounded-[2rem] flex flex-col h-full transition-all duration-300 cursor-pointer group shadow-2xl shadow-blue-500/5 hover:shadow-blue-500/10 border border-white"
  >
    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 lg:mb-8 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
      <Icon size={24} className="lg:hidden" />
      <Icon size={28} className="hidden lg:block" />
    </div>
    <h3 className="text-xl lg:text-2xl font-black mb-3 lg:mb-4 text-slate-900 tracking-tight">{title}</h3>
    <p className="text-slate-500 mb-6 lg:mb-8 flex-grow leading-relaxed font-medium text-sm lg:text-base">{description}</p>
    <div className="inline-flex items-center text-blue-600 font-black group-hover:text-blue-700 transition-colors uppercase text-[10px] lg:text-xs tracking-widest">
      Preview Portal
      <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
    </div>
  </motion.div>
);

const Modal = ({ isOpen, onClose, data }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          className="relative w-full max-w-5xl bg-white/95 backdrop-blur-2xl rounded-[3.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border border-white flex flex-col lg:flex-row h-auto lg:h-[640px]"
        >
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 z-30 p-3 rounded-full bg-white/50 backdrop-blur-md text-slate-400 hover:text-slate-900 transition-all hover:rotate-90 shadow-sm border border-white"
          >
            <X size={20} />
          </button>

          {/* Image Section */}
          <div className="lg:w-[55%] relative h-72 lg:h-full bg-slate-100 overflow-hidden group/img">
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src={data.image} 
              alt={data.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
            <div className="absolute top-8 left-8 flex items-center space-x-2 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Live System</span>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="lg:w-[45%] p-10 lg:p-16 flex flex-col justify-between relative">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-4 mb-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                  <data.icon size={28} />
                </div>
                <div className="h-px w-8 bg-blue-100" />
                <span className="text-xs font-black text-blue-600 uppercase tracking-[0.4em]">Portal</span>
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tighter"
              >
                {data.title}
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-slate-500 text-lg leading-relaxed font-medium"
              >
                {data.description} Access specialized metrics and secure real-time synchronization with our next-gen financial architecture.
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <a 
                href={data.tableauLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-5 lg:py-6 rounded-3xl font-black text-lg transition-all active:scale-[0.97] flex items-center justify-center group shadow-xl shadow-blue-600/30"
              >
                Launch Dashboard <ArrowRight size={20} className="ml-3 transform group-hover:translate-x-1.5 transition-transform" />
              </a>
              <button 
                onClick={onClose}
                className="w-full text-slate-400 hover:text-slate-600 font-black text-xs uppercase tracking-[0.3em] transition-all hover:tracking-[0.4em] flex items-center justify-center"
              >
                <X size={14} className="mr-2" /> Return to Hub
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const App = () => {
  const [selectedDashboard, setSelectedDashboard] = useState(null);

  const pages = [
    {
      id: 'customer',
      title: "Customer Profile",
      description: "Detailed demographics, credit history, and behavioral analytics for individual loan applicants and existing borrowers.",
      link: "#",
      icon: Users,
      image: analyticsImg,
      tableauLink: "https://public.tableau.com/views/CustomerAnalytics/Profile"
    },
    {
      id: 'bank',
      title: "Bank Profile",
      description: "Comprehensive institutional performance metrics, asset distribution, and global banking footprint overview.",
      link: "#",
      icon: Layout,
      image: executiveImg,
      tableauLink: "https://public.tableau.com/views/BankPerformance/GlobalOverview"
    },
    {
      id: 'risk',
      title: "Risk Analysis",
      description: "Predictive risk modeling, delinquency tracking, and compliance monitoring across all loan categories.",
      link: "#",
      icon: Shield,
      image: riskImg,
      tableauLink: "https://public.tableau.com/views/RiskAssessment/RiskHeatmap"
    }
  ];

  return (
    <div className="relative h-screen w-screen text-slate-900 selection:bg-blue-500/10 flex flex-col items-center justify-center overflow-hidden">
      <GridBackground />
      <CurrencyBackground />

      {/* Decorative Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-20">
        <div className="absolute top-[5%] left-[5%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[5%] right-[5%] w-[40%] h-[40%] bg-indigo-200/30 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl w-full z-30 flex flex-col items-center justify-center h-full px-6 py-12">
        <div className="text-center mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-[10px] lg:text-xs font-black uppercase tracking-[0.3em] mb-4 lg:mb-6 shadow-sm"
          >
            Financial Management Hub
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-4 lg:mb-6 tracking-tighter leading-none"
          >
            Bank<span className="text-blue-600">Loan</span> Portals
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base lg:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-semibold px-4"
          >
            Explore a three-dimensional view of your loan portfolio. From deep customer profiling and operational efficiency to predictive risk modeling, our management hub transforms raw data into strategic banking intelligence.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 w-full">
          {pages.map((page, index) => (
            <motion.div
              key={page.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card 
                {...page} 
                onClick={() => setSelectedDashboard(page)}
              />
            </motion.div>
          ))}
        </div>

        <footer className="mt-12 lg:mt-16 text-slate-400 text-[10px] lg:text-xs z-30 text-center font-bold uppercase tracking-widest">
          <p>© 2026 BankLoan Inc. All rights reserved.</p>
        </footer>
      </div>

      <Modal 
        isOpen={!!selectedDashboard} 
        onClose={() => setSelectedDashboard(null)} 
        data={selectedDashboard || {}} 
      />
    </div>
  );
};

export default App;
