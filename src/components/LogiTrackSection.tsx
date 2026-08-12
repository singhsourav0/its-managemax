import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  ShoppingBag, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  PhoneCall, 
  Boxes, 
  Truck, 
  CreditCard, 
  BarChart3, 
  MapPin, 
  ArrowRight
} from 'lucide-react';

interface LogiTrackSectionProps {
  onNavigate: (page: PageType) => void;
}

export const LogiTrackSection: React.FC<LogiTrackSectionProps> = ({ onNavigate }) => {
  return (
    <div id="logitrack-product-page" className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      
      {/* Product Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Home</button>
            <span className="text-slate-600">/</span>
            <button onClick={() => onNavigate('products')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Products</button>
            <span className="text-slate-600">/</span>
            <span className="text-indigo-400 font-bold">LogiTrack & Retail 360</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                <ShoppingBag className="w-4 h-4 text-indigo-400" />
                <span>Multi-Store Retail POS & Fleet Supply Chain Hub</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Unified Retail Inventory, Cloud POS & Last-Mile Delivery
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                LogiTrack & Retail 360 empowers supermarket chains, retail brands, and distribution hubs to unify multi-store inventory barcode scanning, cloud POS checkout, automated low-stock vendor purchase orders, and real-time delivery fleet tracking.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Retail Demo & Pricing</span>
                </button>
                <button
                  onClick={() => onNavigate('estimator')}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors cursor-pointer"
                >
                  Calculate Cost & ROI
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-indigo-400 block">320+</span>
                  <span className="text-slate-400 text-[11px]">Retail Outlets</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">$42M+</span>
                  <span className="text-slate-400 text-[11px]">Annual POS Volume</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-amber-400 block">99.9%</span>
                  <span className="text-slate-400 text-[11px]">Stock Accuracy</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-sky-400 block">&lt; 3 sec</span>
                  <span className="text-slate-400 text-[11px]">Cloud POS Checkout</span>
                </div>
              </div>

            </div>

            {/* Right Card */}
            <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span className="text-xs font-bold text-indigo-400">LogiTrack Central Control</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Live Sync</span>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Today's Multi-Store Sales</span>
                    <span className="text-xl font-bold text-emerald-400">$84,290 <span className="text-xs text-slate-400 font-normal">(12 Outlets)</span></span>
                  </div>
                  <CreditCard className="w-8 h-8 text-indigo-400" />
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium flex items-center gap-1">
                      <Boxes className="w-3.5 h-3.5 text-amber-400" />
                      Auto Vendor PO Reorder Trigger
                    </span>
                    <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">Low Stock</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-800">
                    SKU #9081 (Organic Whole Milk) dropped below min threshold (20 units). Dispatched automated PO to Vendor #12.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Modules */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-indigo-700 text-xs font-bold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              Enterprise Retail Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Core Capabilities of LogiTrack & Retail 360
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Multi-Store Barcode Inventory</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time stock level synchronization across central warehouses and retail branch counters. Automated batch expiry and barcode tracking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Lightning-Fast Cloud POS</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Offline-capable point-of-sale checkout counter with thermal printer receipts, customer loyalty points, and WhatsApp e-invoices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-sky-50 border border-sky-200 text-sky-600">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Fleet & Delivery Dispatch</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time driver GPS location tracking, delivery route optimization, proof-of-delivery OTP, and instant WhatsApp customer alerts.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-3xl font-extrabold">Streamline Your Retail Outlets & Supply Chain</h2>
          <p className="text-xs text-slate-300">Speak directly with our retail solutions team to schedule a custom system demo.</p>
          <button onClick={() => onNavigate('contact')} className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white shadow-md cursor-pointer">
            Contact Retail Solutions Team
          </button>
        </section>

      </div>
    </div>
  );
};
