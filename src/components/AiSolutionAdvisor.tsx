import React, { useState } from 'react';
import { ChatMessage, PageType } from '../types';
import { Bot, Send, Sparkles, X, Cpu } from 'lucide-react';

interface AiSolutionAdvisorProps {
  onNavigate: (page: PageType) => void;
  defaultOpen?: boolean;
}

export const AiSolutionAdvisor: React.FC<AiSolutionAdvisorProps> = ({
  onNavigate,
  defaultOpen = false
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [sector, setSector] = useState<string>('Education');
  const [loading, setLoading] = useState<boolean>(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: "Hello! I am ManageMax Solutions' virtual Lead Solutions Architect. Ask me anything about EduPulse School ERP, CareMatrix Health OS, LogiTrack Retail 360, or WhatsApp Business API workflows.",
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

    await new Promise((r) => setTimeout(r, 450));

    const responses: Record<
      string,
      { text: string; recommendedProduct: string; estimatedTimeline: string; suggestedModules: string[] }
    > = {
      Education: {
        text: `Great question about "${currentQuery}"! For schools and institutions, EduPulse School ERP handles RFID attendance, digital fees, report cards, and WhatsApp parent alerts. You can go live in 3–4 weeks.`,
        recommendedProduct: 'EduPulse School ERP',
        estimatedTimeline: '3–4 Weeks',
        suggestedModules: ['RFID Attendance & WhatsApp Alerts', 'Digital Fee Collection', 'Report Card Generator', 'GPS Bus Tracking']
      },
      Healthcare: {
        text: `For "${currentQuery}" — CareMatrix Health OS provides OPD/IPD token queues, cloud EHR, pharmacy & lab billing, and automated WhatsApp patient reminders. Deployment in 4–6 weeks.`,
        recommendedProduct: 'CareMatrix Health OS',
        estimatedTimeline: '4–6 Weeks',
        suggestedModules: ['OPD Token Queue System', 'Electronic Health Records', 'Pharmacy & Lab Billing', 'WhatsApp Appointment Alerts']
      },
      'Retail & Logistics': {
        text: `Regarding "${currentQuery}" — LogiTrack Retail 360 delivers multi-store inventory sync, offline POS billing, automated supplier POs, and WhatsApp delivery tracking in 3–5 weeks.`,
        recommendedProduct: 'LogiTrack & Retail 360',
        estimatedTimeline: '3–5 Weeks',
        suggestedModules: ['Multi-Store Inventory Sync', 'Offline POS Billing', 'Supplier PO Automation', 'WhatsApp Delivery Tracking']
      },
      'General SME': {
        text: `For "${currentQuery}" — WorkflowAutomate SME and Connect360 WhatsApp API automate document OCR, invoicing, and multi-agent customer support in 2–4 weeks.`,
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
      {!isOpen && (
        <button
          id="open-ai-advisor-fab"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B1221] hover:bg-[#F94D1E] text-white font-semibold text-xs shadow-lg transition-colors cursor-pointer"
        >
          <Bot className="w-4 h-4 text-[#F94D1E]" />
          <span>AI Solution Advisor</span>
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-2xl border border-slate-200 w-80 sm:w-96 shadow-2xl flex flex-col overflow-hidden max-h-[540px] text-[#0B1221]">
          <div className="bg-[#0B1221] p-3.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#F94D1E]/20 border border-[#F94D1E]/40">
                <Cpu className="w-4 h-4 text-[#F94D1E]" />
              </div>
              <div>
                <h4 className="text-xs font-bold leading-none">ManageMax AI Architect</h4>
                <span className="text-[10px] text-slate-400">Solutions Advisor</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Solution Advisor"
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#F8FAFC] px-3 py-2 border-b border-slate-200 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-medium">Domain Focus:</span>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="bg-white border border-slate-200 text-[#0B1221] font-semibold rounded-lg px-2 py-1 focus:outline-none focus:border-[#F94D1E] text-[11px]"
            >
              <option value="Education">Education (School ERP)</option>
              <option value="Healthcare">Healthcare (Hospital OS)</option>
              <option value="Retail & Logistics">Retail &amp; Logistics Hub</option>
              <option value="General SME">Custom SME Automation</option>
            </select>
          </div>

          <div className="p-3 overflow-y-auto space-y-3 flex-1 text-xs bg-white min-h-[240px] max-h-[330px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl space-y-1.5 ${
                  m.sender === 'user'
                    ? 'bg-[#0B1221] text-white ml-6 rounded-tr-none'
                    : 'bg-[#F8FAFC] border border-slate-200 text-[#0B1221] mr-6 rounded-tl-none'
                }`}
              >
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>

                {m.recommendedProduct && (
                  <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] space-y-1 bg-white p-2.5 rounded-lg">
                    <span className="font-bold text-[#F94D1E] block">Recommended: {m.recommendedProduct}</span>
                    {m.estimatedTimeline && (
                      <span className="text-slate-500 block">Timeline: {m.estimatedTimeline}</span>
                    )}
                    {m.suggestedModules && (
                      <ul className="list-disc list-inside text-slate-700 space-y-0.5 pt-1">
                        {m.suggestedModules.map((mod, idx) => (
                          <li key={idx}>{mod}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className={`text-[9px] text-right font-mono ${m.sender === 'user' ? 'text-slate-300' : 'text-slate-400'}`}>
                  {m.timestamp}
                </div>
              </div>
            ))}

            {loading && (
              <div className="p-3 bg-[#F8FAFC] border border-slate-200 rounded-xl mr-6 text-xs text-slate-600 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F94D1E] animate-spin" />
                <span>Analyzing requirements...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-200 flex gap-1.5">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask e.g. How to track school bus GPS?"
              className="flex-1 bg-[#F8FAFC] border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-[#0B1221] placeholder-slate-400 focus:outline-none focus:border-[#F94D1E]"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="Send message"
              className="p-2 rounded-lg bg-[#F94D1E] hover:bg-[#E03D10] text-white font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="bg-[#F8FAFC] px-3 py-2 text-center border-t border-slate-200">
            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('contact');
              }}
              className="text-[11px] text-[#F94D1E] hover:underline cursor-pointer font-semibold"
            >
              Need a Human Architect? Book Discovery Call &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
