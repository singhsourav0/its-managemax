import React, { useState } from 'react';
import { WHATSAPP_TEMPLATES } from '../data/mockData';
import { WhatsAppTemplate, PageType } from '../types';
import {
  MessageSquare,
  Send,
  CheckCheck,
  Zap,
  ShieldCheck,
  Bot,
  Users,
  Clock,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

interface WhatsAppSandboxProps {
  onNavigate: (page: PageType) => void;
}

export const WhatsAppSandbox: React.FC<WhatsAppSandboxProps> = ({ onNavigate }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<WhatsAppTemplate>(WHATSAPP_TEMPLATES[0]);
  const [recipientPhone, setRecipientPhone] = useState<string>('+91 98765 43210');
  const [customText, setCustomText] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<
    Array<{
      id: string;
      sender: 'system' | 'user';
      text: string;
      time: string;
      status: 'sent' | 'delivered' | 'read';
    }>
  >([
    {
      id: 'msg-0',
      sender: 'system',
      text: 'Connect360 WhatsApp Engine: Connected to official Meta WhatsApp Cloud API (v19.0). Select a template or enter custom text to test real-time dispatch.',
      time: '10:00 AM',
      status: 'read'
    }
  ]);

  const buildLocalPreview = () => {
    if (customText.trim()) {
      return `To ${recipientPhone}:\n${customText.trim()}`;
    }
    const params = Object.entries(selectedTemplate.samplePayload.parameters)
      .map(([k, v]) => `• ${k}: ${v}`)
      .join('\n');
    return `[${selectedTemplate.title}] → ${recipientPhone}\n${params}\n\nStatus: Dispatched via Connect360 Cloud API (290ms)`;
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    let rendered = buildLocalPreview();

    try {
      const res = await fetch('/api/whatsapp-simulator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template: selectedTemplate.templateName,
          recipientPhone,
          customText
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.payload?.renderedText) {
          rendered = data.payload.renderedText;
        }
      }
    } catch {
      // Uses deterministic local simulation when running as a static site
    }

    setChatMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: 'system',
        text: rendered,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered'
      }
    ]);
    setCustomText('');
    setSending(false);
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        id: 'msg-0',
        sender: 'system',
        text: 'Connect360 WhatsApp Engine: Chat cleared. Ready for new test broadcasts.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read'
      }
    ]);
  };

  return (
    <section id="whatsapp-sandbox-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> Meta Official Business API Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            Connect360 WhatsApp API Live Sandbox
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Experience how ManageMax integrates WhatsApp Business API into School ERPs, Healthcare OS, and Retail Logistics for instant client notifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 space-y-6">
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0B1221] flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#F94D1E]" />
                  Broadcast &amp; Template Dispatcher
                </h3>
                <p className="text-xs text-slate-500">
                  Select an enterprise notification template or write custom parameters.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Meta API v19.0
              </span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-[#0B1221] uppercase tracking-wider block">
                Select Institutional Template
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {WHATSAPP_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl)}
                    className={`p-3 rounded-xl text-left border transition-colors cursor-pointer ${
                      selectedTemplate.id === tpl.id
                        ? 'bg-white border-[#F94D1E] text-[#0B1221] shadow-xs'
                        : 'bg-white/60 border-slate-200 text-slate-600 hover:text-[#0B1221] hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-[#F94D1E] uppercase block mb-0.5">
                      {tpl.category}
                    </span>
                    <span className="text-xs font-bold block text-[#0B1221]">{tpl.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-1">{tpl.templateName}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-4 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#0B1221] block mb-1">Recipient Phone Number</label>
                  <input
                    type="text"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    required
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#0B1221] block mb-1">Template Category</label>
                  <input
                    type="text"
                    disabled
                    value={selectedTemplate.category}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#0B1221] block mb-1">
                  Custom Parameter Override / Custom Text (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={`Default: Template "${selectedTemplate.title}" parameters will be dispatched...`}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] placeholder-slate-400 focus:outline-none focus:border-[#F94D1E]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="px-3 py-1.5 rounded-xl bg-white text-slate-600 hover:text-[#0B1221] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Clear Simulator
                </button>

                <button
                  type="submit"
                  disabled={sending}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? 'Dispatching...' : 'Dispatch Test Message'}</span>
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs text-slate-700">
              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Meta Green Tick Verification</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <Bot className="w-4 h-4 text-[#F94D1E] shrink-0" />
                <span>AI Conversational Bot Hook</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <Users className="w-4 h-4 text-[#0B1221] shrink-0" />
                <span>Multi-Agent Shared Inbox</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>99.9% Sub-Second SLA</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-[#0B1221] rounded-[36px] border-4 border-slate-800 p-3 shadow-xl space-y-2 relative text-white">
              <div className="w-28 h-4 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              </div>

              <div className="bg-emerald-900 rounded-2xl p-3 flex items-center justify-between text-white border border-emerald-700">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs">
                    MM
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-none flex items-center gap-1">
                      <span>ManageMax Connect360</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                    </h4>
                    <span className="text-[10px] text-emerald-200">Official Business Account</span>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-200 px-2 py-0.5 rounded font-mono border border-emerald-700">
                  Online
                </span>
              </div>

              <div className="h-96 overflow-y-auto p-3 space-y-3 bg-slate-950 rounded-2xl border border-slate-800">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-tl-none space-y-1.5"
                  >
                    <p className="text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <div className="flex items-center justify-end gap-1 text-[9px] text-slate-400 font-mono">
                      <span>{msg.time}</span>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 p-2 rounded-2xl border border-slate-800 flex items-center gap-2 text-slate-400 text-xs">
                <span className="flex-1 text-[11px] text-slate-400 pl-2">Reply to Connect360...</span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-3 py-1.5 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-[10px] cursor-pointer transition-colors"
                >
                  Connect API
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
