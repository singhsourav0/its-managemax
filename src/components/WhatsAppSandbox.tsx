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
  const [recipientPhone, setRecipientPhone] = useState<string>('+1 (555) 019-2831');
  const [customText, setCustomText] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: 'system' | 'user';
    text: string;
    time: string;
    status: 'sent' | 'delivered' | 'read';
  }>>([
    {
      id: 'msg-0',
      sender: 'system',
      text: '🤖 *Connect360 WhatsApp Engine*: Connected to official Meta WhatsApp Cloud API (v19.0). Select a template or send a custom payload to test real-time message dispatch.',
      time: '10:00 AM',
      status: 'read'
    }
  ]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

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

      const data = await res.json();
      
      const newMsg = {
        id: `msg-${Date.now()}`,
        sender: 'system' as const,
        text: data.payload?.renderedText || 'Message dispatched successfully.',
        time: data.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered' as const
      };

      setChatMessages((prev) => [...prev, newMsg]);
      setCustomText('');
    } catch (error) {
      console.error('WhatsApp Sandbox error:', error);
    } finally {
      setSending(false);
    }
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        id: 'msg-0',
        sender: 'system',
        text: '🤖 *Connect360 WhatsApp Engine*: Chat cleared. Ready for new test broadcasts.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read'
      }
    ]);
  };

  return (
    <section id="whatsapp-sandbox-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> Meta Official Business API Simulator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connect360 WhatsApp API Live Sandbox
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Experience how ManageMax Solutions Pvt Ltd integrates WhatsApp Business API into School ERPs, Healthcare OS, and Retail Logistics for real-time automated client communications.
          </p>
        </div>

        {/* Sandbox Working Environment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Template Configurator & Dispatch Panel (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-600" />
                  Broadcast & Template Dispatcher
                </h3>
                <p className="text-xs text-slate-500">
                  Select an enterprise notification template or write custom parameters.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Official Meta API v19.0
              </span>
            </div>

            {/* Template Selector Grid */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Select Institutional Template:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {WHATSAPP_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedTemplate.id === tpl.id
                        ? 'bg-emerald-50 border-emerald-300 text-slate-900 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-emerald-700 uppercase block mb-0.5">
                      {tpl.category}
                    </span>
                    <span className="text-xs font-bold block text-slate-800">{tpl.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono block mt-1">{tpl.templateName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Template Parameter Inputs */}
            <form onSubmit={handleSendMessage} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Recipient Phone Number
                  </label>
                  <input
                    type="text"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">
                    Template Category
                  </label>
                  <input
                    type="text"
                    disabled
                    value={selectedTemplate.category}
                    className="w-full bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-700 block mb-1">
                  Custom Parameter Override / Custom Text (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder={`Default: Template "${selectedTemplate.title}" parameters will be auto-generated...`}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Clear Simulator
                </button>

                <button
                  type="submit"
                  disabled={sending}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? 'Dispatching...' : 'Dispatch Test WhatsApp Message'}</span>
                </button>
              </div>
            </form>

            {/* Key WhatsApp API Capabilities */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs text-slate-700">
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Meta Green Tick Partner Verification</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Bot className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>AI Conversational Chatbot Hook</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Multi-Agent Shared Customer Inbox</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>99.9% Sub-Second Delivery SLA</span>
              </div>
            </div>

          </div>

          {/* Right Column: Simulated Mobile Phone Screen (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-slate-900 rounded-[40px] border-4 border-slate-700 p-3 shadow-2xl space-y-2 relative text-white">
              {/* Phone Camera Notch */}
              <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-slate-600" />
              </div>

              {/* WhatsApp App Header */}
              <div className="bg-emerald-900/90 rounded-2xl p-3 flex items-center justify-between text-white border border-emerald-700">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs">
                    MM
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-none flex items-center gap-1">
                      <span>ManageMax Connect360</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 fill-emerald-500" />
                    </h4>
                    <span className="text-[10px] text-emerald-200">Official Business Account</span>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-200 px-2 py-0.5 rounded font-mono border border-emerald-700">
                  Online
                </span>
              </div>

              {/* Chat Messages Feed Area */}
              <div className="h-96 overflow-y-auto p-3 space-y-3 bg-slate-950 rounded-2xl border border-slate-800">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-tl-none space-y-1.5 shadow-md">
                    <p className="text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">
                      {msg.text}
                    </p>
                    <div className="flex items-center justify-end gap-1 text-[9px] text-slate-400 font-mono">
                      <span>{msg.time}</span>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Phone Bottom Footer Bar */}
              <div className="bg-slate-900 p-2 rounded-2xl border border-slate-800 flex items-center gap-2 text-slate-400 text-xs">
                <span className="flex-1 text-[11px] text-slate-400 pl-2">Reply to ManageMax Connect360...</span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-bold text-[10px] cursor-pointer"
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
