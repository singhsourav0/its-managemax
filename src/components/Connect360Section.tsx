import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  MessageSquare, 
  CheckCircle2, 
  Sparkles, 
  PhoneCall, 
  Zap, 
  Users, 
  Bot, 
  ShieldCheck, 
  ArrowRight,
  Send
} from 'lucide-react';

interface Connect360SectionProps {
  onNavigate: (page: PageType) => void;
}

export const Connect360Section: React.FC<Connect360SectionProps> = ({ onNavigate }) => {
  return (
    <div id="connect360-product-page" className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      
      {/* Product Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Home</button>
            <span className="text-slate-600">/</span>
            <button onClick={() => onNavigate('products')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Products</button>
            <span className="text-slate-600">/</span>
            <span className="text-emerald-400 font-bold">Connect360 WhatsApp Suite</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Meta Verified WhatsApp Business API & AI Chatbot Platform</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Official WhatsApp API, Multi-Agent Inbox & AI Chatbots
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect360 enables enterprises, educational institutions, healthcare networks, and eCommerce brands to automate customer engagement via the official Meta WhatsApp Cloud API. Features shared multi-agent inbox, AI chatbots, automated broadcast campaigns, and direct API webhooks.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('whatsapp')}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Live WhatsApp Sandbox</span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors cursor-pointer"
                >
                  Request Official API Pricing
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">98%</span>
                  <span className="text-slate-400 text-[11px]">Open Rate Guarantee</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">5M+</span>
                  <span className="text-slate-400 text-[11px]">Messages Sent / Month</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-amber-400 block">&lt; 1 sec</span>
                  <span className="text-slate-400 text-[11px]">Webhook Latency</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-indigo-400 block">Green Badge</span>
                  <span className="text-slate-400 text-[11px]">Meta Verification</span>
                </div>
              </div>

            </div>

            {/* Right Card */}
            <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span className="text-xs font-bold text-emerald-400">Meta WhatsApp Cloud API Engine</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">200 OK</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-slate-300 font-mono text-[11px] space-y-2">
                <div className="text-emerald-400 font-bold">POST /v18.0/messages HTTP/1.1</div>
                <div className="text-slate-400">Authorization: Bearer META_WA_TOKEN</div>
                <div className="bg-slate-900 p-2 rounded text-[10px] text-indigo-300">
                  {`{ "messaging_product": "whatsapp", "to": "+14085550192", "type": "template", "template": { "name": "school_fee_reminder" } }`}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-emerald-700 text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Meta Verified Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Why Enterprise Brands Trust Connect360
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Shared Multi-Agent Inbox</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Allow 10 to 100+ support agents or school admins to collaborate on a single verified WhatsApp phone number with role assignment.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI Chatbot & Flow Automation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Build no-code conversational workflows, instant FAQ replies, interactive CTA button menus, and AI Gemini LLM auto-responders.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Broadcast Campaigns & Webhooks</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Schedule bulk WhatsApp notifications with personalized variables, payment CTA buttons, and real-time webhook status triggers.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-3xl font-extrabold">Test Our Interactive WhatsApp Sandbox</h2>
          <p className="text-xs text-slate-300">Try sending sample Meta template messages directly in our live interactive sandbox.</p>
          <button onClick={() => onNavigate('whatsapp')} className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-xs text-white shadow-md cursor-pointer">
            Open WhatsApp API Live Sandbox
          </button>
        </section>

      </div>
    </div>
  );
};
