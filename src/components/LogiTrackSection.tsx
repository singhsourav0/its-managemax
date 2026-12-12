import React from 'react';
import { PageType } from '../types';
import { ShoppingBag, Sparkles, Boxes, Truck, CreditCard } from 'lucide-react';

interface LogiTrackSectionProps {
  onNavigate: (page: PageType) => void;
}

export const LogiTrackSection: React.FC<LogiTrackSectionProps> = ({ onNavigate }) => {
  return (
    <div id="logitrack-product-page" className="bg-white text-[#0B1221] min-h-screen pb-20">
      <section className="relative bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 mm-grid-bg pointer-events-none opacity-60" />
        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <button onClick={() => onNavigate('home')} className="hover:text-[#0B1221] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button onClick={() => onNavigate('products')} className="hover:text-[#0B1221] cursor-pointer">
              Products
            </button>
            <span>/</span>
            <span className="text-[#F94D1E] font-semibold">LogiTrack &amp; Retail 360</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E] text-xs font-semibold">
                <ShoppingBag className="w-4 h-4" />
                <span>Multi-Store Retail POS &amp; Fleet Supply Chain Hub</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                Unified Retail Inventory, Cloud POS &amp; Last-Mile Delivery
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                LogiTrack &amp; Retail 360 unifies multi-store barcode inventory, offline-capable POS checkout, automated vendor purchase orders, and live fleet delivery tracking.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Retail Demo &amp; Pricing</span>
                </button>
                <button
                  onClick={() => onNavigate('solutions-retail')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0B1221] font-semibold text-xs border border-slate-300 transition-colors cursor-pointer"
                >
                  View Retail Architecture
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">320+</span>
                  <span className="text-slate-500 text-[11px]">Retail Outlets</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-600 block">$42M+</span>
                  <span className="text-slate-500 text-[11px]">Annual POS Volume</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#F94D1E] block">99.9%</span>
                  <span className="text-slate-500 text-[11px]">Stock Accuracy</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">&lt; 3 sec</span>
                  <span className="text-slate-500 text-[11px]">Cloud POS Checkout</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 mm-hero-frame-shadow space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-[#0B1221]">LogiTrack Central Control</span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  Live Sync
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Multi-Store Sales Today</span>
                    <span className="text-xl font-extrabold text-[#0B1221]">
                      $84,290 <span className="text-xs text-slate-500 font-normal">(12 Outlets)</span>
                    </span>
                  </div>
                  <CreditCard className="w-8 h-8 text-[#F94D1E]" />
                </div>

                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#0B1221] font-semibold flex items-center gap-1.5">
                      <Boxes className="w-3.5 h-3.5 text-[#F94D1E]" />
                      Auto Vendor PO Trigger
                    </span>
                    <span className="text-[10px] text-[#F94D1E] font-bold bg-[#FFF4F0] border border-[#FED7CA] px-1.5 py-0.5 rounded">
                      Low Stock
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-mono bg-white p-2.5 rounded-lg border border-slate-200">
                    SKU #9081 dropped below min threshold (20 units). Dispatched automated PO to Vendor #12.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
              Enterprise Retail Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">
              Core Capabilities of LogiTrack &amp; Retail 360
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E]">
                <Boxes className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Multi-Store Barcode Inventory</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time stock synchronization across central warehouses and branch counters with automated batch expiry tracking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Lightning-Fast Offline POS</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Offline-capable point-of-sale checkout with thermal receipt printing, loyalty points, and WhatsApp e-invoices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0B1221]">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Fleet &amp; Delivery Dispatch</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Driver GPS tracking, route optimization, proof-of-delivery OTP, and instant WhatsApp buyer tracking links.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1221] text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Streamline Your Retail Outlets &amp; Supply Chain</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Speak directly with our retail solutions team to schedule a custom system demo.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] font-semibold text-xs text-white transition-colors cursor-pointer"
          >
            Contact Retail Solutions Team
          </button>
        </section>
      </div>
    </div>
  );
};
