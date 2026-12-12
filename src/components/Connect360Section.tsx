import React from 'react';
import { PageType } from '../types';
import { MessageSquare, Sparkles, Zap, Users, Bot } from 'lucide-react';

interface Connect360SectionProps {
  onNavigate: (page: PageType) => void;
}

export const Connect360Section: React.FC<Connect360SectionProps> = ({ onNavigate }) => {
  return (
    <div id="connect360-product-page" className="bg-white text-[#0B1221] min-h-screen pb-20">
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
            <span className="text-[#F94D1E] font-semibold">Connect360 WhatsApp Suite</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                <MessageSquare className="w-4 h-4" />
                <span>Meta Verified WhatsApp Business API &amp; AI Chatbot Platform</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                Official WhatsApp API, Multi-Agent Inbox &amp; AI Chatbots
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Connect360 lets schools, hospitals, and brands automate customer engagement via the official Meta WhatsApp Cloud API with a shared multi-agent inbox, AI bots, and direct ERP webhooks.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('whatsapp')}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Live WhatsApp Sandbox</span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0B1221] font-semibold text-xs border border-slate-300 transition-colors cursor-pointer"
                >
                  Request Official API Pricing
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-emerald-600 block">98%</span>
                  <span className="text-slate-500 text-[11px]">Open Rate</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">5M+</span>
                  <span className="text-slate-500 text-[11px]">Messages / Month</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#F94D1E] block">&lt; 1 sec</span>
                  <span className="text-slate-500 text-[11px]">Webhook Latency</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">Green Badge</span>
                  <span className="text-slate-500 text-[11px]">Meta Verification</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B1221] border border-slate-800 rounded-2xl p-6 text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-emerald-400">Meta WhatsApp Cloud API Engine</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                  200 OK
                </span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-slate-300 font-mono text-[11px] space-y-2">
                <div className="text-emerald-400 font-bold">POST /v19.0/messages HTTP/1.1</div>
                <div className="text-slate-400">Authorization: Bearer META_WA_TOKEN</div>
                <pre className="bg-slate-900 p-3 rounded text-[10px] text-slate-200 overflow-x-auto">
{`{
  "messaging_product": "whatsapp",
  "to": "+919876543210",
  "type": "template",
  "template": { "name": "school_fee_reminder" }
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-emerald-700 text-xs font-semibold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Meta Verified Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">Why Enterprise Teams Trust Connect360</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Shared Multi-Agent Inbox</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Allow 10 to 100+ support agents or school admins to collaborate on one verified WhatsApp number with role routing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E]">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">AI Chatbot &amp; Flow Automation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Build no-code conversational workflows, instant FAQ replies, interactive button menus, and AI auto-responders.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0B1221]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Broadcasts &amp; ERP Webhooks</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Schedule personalized template notifications with payment CTA buttons and sub-second webhook status updates.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1221] text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Test Our Interactive WhatsApp Sandbox</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Try sending sample Meta template messages directly in our live interactive sandbox.
          </p>
          <button
            onClick={() => onNavigate('whatsapp')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-semibold text-xs text-white transition-colors cursor-pointer"
          >
            Open WhatsApp API Live Sandbox
          </button>
        </section>
      </div>
    </div>
  );
};
