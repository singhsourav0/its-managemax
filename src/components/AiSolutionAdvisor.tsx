import React, { useState } from 'react';
import { ChatMessage, PageType } from '../types';
import { 
  Bot, 
  Send, 
  Sparkles, 
  X, 
  Cpu
} from 'lucide-react';

interface AiSolutionAdvisorProps {
  onNavigate: (page: PageType) => void;
}

export const AiSolutionAdvisor: React.FC<AiSolutionAdvisorProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [sector, setSector] = useState<string>('Education');
  const [loading, setLoading] = useState<boolean>(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: 'Hello! I am ManageMax Solutions\' virtual Lead Solutions Architect. Ask me anything about our EduPulse School ERP, CareMatrix Health OS, LogiTrack Retail Hub, or WhatsApp Business API integrations.',
      timestamp: 'Just now'
    }
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: inputQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentQuery = inputQuery;
    setInputQuery('');
    setLoading(true);

    // Static smart fallback responses based on sector
    await new Promise((r) => setTimeout(r, 800));

    const responses: Record<string, { text: string; recommendedProduct: string; estimatedTimeline: string; suggestedModules: string[] }> = {
      'Education': {
        text: `Great question about "${currentQuery}"! For schools and educational institutions, our EduPulse School ERP handles everything from RFID attendance and fee management to WhatsApp parent alerts and GPS bus tracking. We can have you live within 3–4 weeks.`,
        recommendedProduct: 'EduPulse School ERP',
        estimatedTimeline: '3–4 Weeks',
        suggestedModules: ['RFID Attendance & WhatsApp Alerts', 'Digital Fee Collection', 'Report Card Generator', 'GPS Bus Tracking']
      },
      'Healthcare': {
        text: `For your query "${currentQuery}" — CareMatrix Health OS is built exactly for this. It covers OPD/IPD queue management, electronic health records, pharmacy billing, and automated WhatsApp appointment reminders. Deployment in 4–6 weeks.`,
        recommendedProduct: 'CareMatrix Health OS',
        estimatedTimeline: '4–6 Weeks',
        suggestedModules: ['OPD Token Queue System', 'Electronic Health Records', 'Pharmacy & Lab Billing', 'WhatsApp Appointment Alerts']
      },
      'Retail & Logistics': {
        text: `Regarding "${currentQuery}" — LogiTrack Retail 360 gives you real-time multi-store inventory, offline POS billing, automated reorder alerts, and WhatsApp delivery tracking for customers. Ready in 3–5 weeks.`,
        recommendedProduct: 'LogiTrack & Retail 360',
        estimatedTimeline: '3–5 Weeks',
        suggestedModules: ['Multi-Store Inventory Sync', 'Offline POS Billing', 'Supplier PO Automation', 'WhatsApp Delivery Tracking']
      },
      'General SME': {
        text: `For "${currentQuery}" — our WorkflowAutomate SME suite and Connect360 WhatsApp API can automate your client communication, invoicing, and daily workflows. We can scope a custom solution in 2–4 weeks.`,
        recommendedProduct: 'Connect360 + WorkflowAutomate',
        estimatedTimeline: '2–4 Weeks',
        suggestedModules: ['WhatsApp Business API', 'Automated Invoicing', 'AI Document OCR', 'Client CRM & Leads']
      }
    };

    const reply = responses[sector] || responses['General SME'];

    const aiMsg: ChatMessage = {
      id: `ai-${Date.now()}`,
      sender: 'assistant',
      text: reply.text,
      recommendedProduct: reply.recommendedProduct,
      estimatedTimeline: reply.estimatedTimeline,
      suggestedModules: reply.suggestedModules,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Trigger Floating Action Button */}
      {!isOpen && (
        <button
          id="open-ai-advisor-fab"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xl hover:scale-105 transition-all cursor-pointer border border-indigo-500"
        >
          <Bot className="w-5 h-5 text-indigo-100" />
          <span>Ask AI Architect</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      )}

      {/* Floating AI Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl border border-slate-200 w-80 sm:w-96 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200 max-h-[550px] text-slate-900">
          {/* Header */}
          <div className="bg-slate-900 p-3.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-indigo-600/30 border border-indigo-400/30">
                <Cpu className="w-4 h-4 text-indigo-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold leading-none flex items-center gap-1">
                  ManageMax AI Architect
                </h4>
                <span className="text-[10px] text-slate-400">Solutions Advisor</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sector Selector Pill */}
          <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-200 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-medium">Domain Focus:</span>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="bg-white border border-slate-200 text-indigo-700 font-semibold rounded px-2 py-0.5 focus:outline-none text-[11px]"
            >
              <option value="Education">Education (School ERP)</option>
              <option value="Healthcare">Healthcare (Hospital OS)</option>
              <option value="Retail & Logistics">Retail & Logistics Hub</option>
              <option value="General SME">Custom SME Automation</option>
            </select>
          </div>

          {/* Chat Messages Log */}
          <div className="p-3 overflow-y-auto space-y-3 flex-1 text-xs bg-slate-50/50 min-h-[250px] max-h-[340px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl space-y-1.5 ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white ml-6 rounded-tr-none shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-800 mr-6 rounded-tl-none shadow-sm'
                }`}
              >
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>

                {m.recommendedProduct && (
                  <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] space-y-1 bg-slate-50 p-2 rounded">
                    <span className="font-bold text-indigo-700 block">Recommended: {m.recommendedProduct}</span>
                    {m.estimatedTimeline && (
                      <span className="text-slate-500 block">Timeline: {m.estimatedTimeline}</span>
                    )}
                    {m.suggestedModules && (
                      <div className="pt-1">
                        <span className="text-slate-500 font-medium block">Key Modules:</span>
                        <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                          {m.suggestedModules.map((mod, idx) => (
                            <li key={idx}>{mod}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className={`text-[9px] text-right font-mono ${m.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {m.timestamp}
                </div>
              </div>
            ))}

            {loading && (
              <div className="p-3 bg-white border border-slate-200 rounded-xl mr-6 text-xs text-slate-500 flex items-center gap-2 shadow-sm">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
                <span>AI Architect analyzing requirements...</span>
              </div>
            )}
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-200 flex gap-1.5">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask AI e.g. How to track school bus GPS?"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Footer Link */}
          <div className="bg-slate-50 px-3 py-1.5 text-center border-t border-slate-200">
            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('contact');
              }}
              className="text-[10px] text-indigo-600 hover:underline cursor-pointer font-medium"
            >
              Need Human Architect? Schedule Official Meeting &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
