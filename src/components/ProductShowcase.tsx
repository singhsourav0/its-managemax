import React, { useState } from 'react';
import { SAAS_PRODUCTS } from '../data/mockData';
import { PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import { 
  GraduationCap, 
  Stethoscope, 
  ShoppingBag, 
  MessageSquare, 
  Zap, 
  CheckCircle2, 
  X, 
  Play, 
  Search
} from 'lucide-react';

interface ProductShowcaseProps {
  onNavigate: (page: PageType) => void;
  selectedProductIdModal: string | null;
  onCloseModal: () => void;
  onOpenModal: (productId: string) => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  onNavigate,
  selectedProductIdModal,
  onCloseModal,
  onOpenModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Education', 'Healthcare', 'Retail & Logistics', 'Communication', 'Business Automation'];

  const filteredProducts = SAAS_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.sector === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.keyFeatures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const activeModalProduct = SAAS_PRODUCTS.find((p) => p.id === selectedProductIdModal);

  const getProductIcon = (sector: string) => {
    switch (sector) {
      case 'Education': return <GraduationCap className="w-6 h-6 text-amber-600" />;
      case 'Healthcare': return <Stethoscope className="w-6 h-6 text-rose-600" />;
      case 'Retail & Logistics': return <ShoppingBag className="w-6 h-6 text-indigo-600" />;
      case 'Communication': return <MessageSquare className="w-6 h-6 text-emerald-600" />;
      default: return <Zap className="w-6 h-6 text-indigo-600" />;
    }
  };

  const getProductImage = (id: string) => {
    switch (id) {
      case 'edupulse': return edupulseHero;
      case 'carematrix': return carematrixHero;
      case 'logitrack': return logitrackHero;
      case 'connect360': return connect360Hero;
      default: return 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80';
    }
  };

  return (
    <section id="saas-products-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Flagship Software as a Service (SaaS) Products
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Purpose-Built Business Software Engine
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From complete K-12 school administration to hospital clinical workflows, multi-outlet retail logistics, and official Meta WhatsApp API integrations, explore ManageMax Solutions' turnkey SaaS platforms.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search features, products..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Products Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-xl group"
            >
              {/* Product Card Top Photo Banner */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={getProductImage(product.id)}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur-sm text-slate-900 border border-white/50 shadow-sm">
                  {product.badge}
                </span>
                <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-slate-900/60 backdrop-blur-sm px-2.5 py-1 rounded-md">
                  {product.sector}
                </span>
              </div>

              <div className="p-6 space-y-4">
                {/* Header: Icon, Title */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      {getProductIcon(product.sector)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {product.tagline}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
                    Core Functionality & Modules:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {product.keyFeatures.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="text-[11px]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Impact Metrics Bar */}
                <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-center border border-slate-200">
                  {product.impactStats.map((stat, idx) => (
                    <div key={idx}>
                      <span className="text-sm font-extrabold text-indigo-700 block">{stat.value}</span>
                      <span className="text-[10px] text-slate-500">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-6">
                <span className="text-[11px] text-slate-500 font-medium">
                  Ideal for: <span className="text-slate-800 font-semibold">{product.targetAudience}</span>
                </span>
                
                <div className="flex items-center gap-2">
                  {product.id === 'connect360' ? (
                    <button
                      onClick={() => onNavigate('whatsapp')}
                      className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Sandbox</span>
                    </button>
                  ) : null}

                  <button
                    id={`btn-open-demo-${product.id}`}
                    onClick={() => onOpenModal(product.id)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Launch Live Demo UI</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Live Product Dashboard Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 text-slate-900">
            {/* Modal Close Button */}
            <button
              onClick={onCloseModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 pr-10">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                {getProductIcon(activeModalProduct.sector)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase">{activeModalProduct.sector}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Live Simulated Sandbox
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">{activeModalProduct.name}</h3>
                <p className="text-xs text-slate-500">{activeModalProduct.tagline}</p>
              </div>
            </div>

            {/* Simulated Live UI Canvas */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-600 ml-2">
                    {activeModalProduct.dashboardPreview.title}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  SYSTEM ONLINE (99.98%)
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {activeModalProduct.dashboardPreview.metrics.map((m, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                    <span className="text-[10px] font-medium text-slate-500 block">{m.label}</span>
                    <span className="text-lg font-bold text-slate-900 block mt-0.5">{m.value}</span>
                    <span className="text-[10px] font-semibold text-indigo-600">{m.change}</span>
                  </div>
                ))}
              </div>

              {/* Mock Operations Table */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Live System Operational Stream:
                </span>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                  {activeModalProduct.dashboardPreview.mockTable.map((row, idx) => (
                    <div key={idx} className="p-3 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div>
                        <span className="font-semibold text-slate-900 block">{row.col1}</span>
                        <span className="text-[11px] text-slate-500">{row.col2}</span>
                      </div>
                      <span className="px-2 py-1 rounded text-[10px] font-bold bg-slate-100 text-indigo-700 border border-slate-200">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Need custom module modifications for {activeModalProduct.name}?
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onCloseModal();
                    onNavigate('estimator');
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs transition-colors cursor-pointer border border-slate-200"
                >
                  Configure Quote
                </button>
                <button
                  onClick={() => {
                    onCloseModal();
                    onNavigate('contact');
                  }}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-sm"
                >
                  Request Dedicated RFP
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
