import React, { useState } from 'react';
import { SAAS_PRODUCTS } from '../data/mockData';
import { PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import {
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  MessageSquare,
  Zap,
  CheckCircle2,
  X,
  Play,
  Search,
  Layers,
  Camera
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

  const categories = [
    'All',
    'Education',
    'Textiles & Manufacturing',
    'AI Vision & Intelligence',
    'Healthcare',
    'Retail & Logistics',
    'Communication',
    'Business Automation',
  ];

  const filteredProducts = SAAS_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.sector === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.keyFeatures.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const activeModalProduct = SAAS_PRODUCTS.find((p) => p.id === selectedProductIdModal);

  const getProductIcon = (sector: string) => {
    switch (sector) {
      case 'Education':
        return <GraduationCap className="w-5 h-5 text-[#F94D1E]" />;
      case 'Textiles & Manufacturing':
        return <Layers className="w-5 h-5 text-emerald-700" />;
      case 'AI Vision & Intelligence':
        return <Camera className="w-5 h-5 text-[#F94D1E]" />;
      case 'Healthcare':
        return <Stethoscope className="w-5 h-5 text-[#F94D1E]" />;
      case 'Retail & Logistics':
        return <ShoppingBag className="w-5 h-5 text-[#0B1221]" />;
      case 'Communication':
        return <MessageSquare className="w-5 h-5 text-emerald-600" />;
      default:
        return <Zap className="w-5 h-5 text-[#F94D1E]" />;
    }
  };

  const getProductImage = (id: string) => {
    switch (id) {
      case 'edupulse':
        return edupulseHero;
      case 'texflow':
        return logitrackHero;
      case 'carematrix':
        return carematrixHero;
      case 'logitrack':
        return logitrackHero;
      case 'connect360':
        return connect360Hero;
      default:
        return techHeroBanner;
    }
  };

  return (
    <section id="saas-products-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            Flagship SaaS Suite
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            Purpose-Built Business Software Engine
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From K-12 school administration to hospital clinical workflows, multi-outlet retail logistics, and official Meta WhatsApp API integrations.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#F8FAFC] p-3 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0B1221] text-white'
                    : 'text-slate-600 hover:text-[#0B1221] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search features, products..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#0B1221] placeholder-slate-400 focus:outline-none focus:border-[#F94D1E]"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#F94D1E]/50 overflow-hidden mm-card-shadow flex flex-col justify-between transition-colors group"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={getProductImage(product.id)}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/65 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#0B1221] border border-slate-200 shadow-xs">
                  {product.badge}
                </span>
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-white bg-[#0B1221]/85 px-2.5 py-1 rounded-md">
                  {product.sector}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#FFF4F0] border border-[#FED7CA]">
                      {getProductIcon(product.sector)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B1221] group-hover:text-[#F94D1E] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-500">{product.tagline}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{product.description}</p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold text-[#0B1221] uppercase tracking-wider block">
                      Core Capabilities:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      {product.keyFeatures.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F94D1E] shrink-0 mt-0.5" />
                          <span className="text-[11px]">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-[#F8FAFC] p-3 rounded-xl text-center border border-slate-200">
                    {product.impactStats.map((stat, idx) => (
                      <div key={idx}>
                        <span className="text-sm font-extrabold text-[#0B1221] block">{stat.value}</span>
                        <span className="text-[10px] text-slate-500">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-4">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Ideal for: <span className="text-[#0B1221] font-semibold">{product.targetAudience}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {product.id === 'connect360' && (
                      <button
                        onClick={() => onNavigate('whatsapp')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Sandbox</span>
                      </button>
                    )}

                    <button
                      id={`btn-open-demo-${product.id}`}
                      onClick={() => onOpenModal(product.id)}
                      className="px-4 py-2 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Launch Demo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Live Product Dashboard Modal */}
      {activeModalProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1221]/50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={onCloseModal}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto text-[#0B1221]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onCloseModal}
              aria-label="Close product demo"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0B1221] hover:bg-slate-200 transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 pr-10">
              <div className="p-3 rounded-xl bg-[#FFF4F0] border border-[#FED7CA]">
                {getProductIcon(activeModalProduct.sector)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#F94D1E] uppercase">{activeModalProduct.sector}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F8FAFC] text-[#0B1221] border border-slate-200">
                    Interactive Sandbox
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#0B1221]">{activeModalProduct.name}</h3>
                <p className="text-xs text-slate-500">{activeModalProduct.tagline}</p>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F94D1E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-600 ml-2">
                    {activeModalProduct.dashboardPreview.title}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  ONLINE · 99.98%
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {activeModalProduct.dashboardPreview.metrics.map((m, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200">
                    <span className="text-[10px] font-medium text-slate-500 block">{m.label}</span>
                    <span className="text-lg font-bold text-[#0B1221] block mt-0.5">{m.value}</span>
                    <span className="text-[10px] font-semibold text-[#F94D1E]">{m.change}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0B1221] uppercase tracking-wider block">
                  Live System Operational Stream
                </span>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden bg-white">
                  {activeModalProduct.dashboardPreview.mockTable.map((row, idx) => (
                    <div key={idx} className="p-3 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div>
                        <span className="font-semibold text-[#0B1221] block">{row.col1}</span>
                        <span className="text-[11px] text-slate-500">{row.col2}</span>
                      </div>
                      <span className="px-2 py-1 rounded text-[10px] font-bold bg-[#FFF4F0] text-[#F94D1E] border border-[#FED7CA]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Need custom modules for {activeModalProduct.name}?
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onCloseModal();
                    onNavigate('solutions');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 text-[#0B1221] font-medium text-xs transition-colors cursor-pointer border border-slate-200"
                >
                  View Architecture
                </button>
                <button
                  onClick={() => {
                    onCloseModal();
                    onNavigate('contact');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer"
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
