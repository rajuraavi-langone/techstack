import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Send,
  X,
} from 'lucide-react';
import { BRAND } from '../data/siteContent';

interface FloatingQuickCtaProps {
  onOpenEnquiry: () => void;
  chatOpen: boolean;
  onToggleChat: (open: boolean) => void;
}

export function FloatingQuickCta({
  onOpenEnquiry,
  chatOpen,
  onToggleChat,
}: FloatingQuickCtaProps) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setMessage('');
  };

  return (
    <>
      {/* Bottom-Left StackSoul WhatsApp-Style Chat Widget */}
      <div className="fixed bottom-5 left-5 z-40">
        {chatOpen && (
          <div className="mb-3 w-[320px] sm:w-[340px] rounded-2xl bg-white shadow-2xl border border-slate-200/90 overflow-hidden">
            {/* Branded StackSoul Header */}
            <div className="bg-gradient-to-r from-[#0B1220] to-[#14233D] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-full bg-white p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/stacksoul-logo.jpg"
                    alt="StackSoul"
                    className="w-full h-full object-contain rounded-full"
                  />
                </span>
                <div>
                  <div className="font-display font-bold text-sm leading-tight">
                    {BRAND.name}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Online • Course Support
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleChat(false)}
                aria-label="Close StackSoul chat"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-[#F7F9FC] space-y-3">
              <div className="rounded-2xl rounded-tl-xs bg-white border border-slate-200/80 p-3.5 text-xs sm:text-sm text-[#172033] shadow-2xs leading-relaxed">
                <div className="font-bold text-[#0B1220] mb-1">
                  Welcome to {BRAND.name}
                </div>
                Hi! How can we help you with AWS, DevOps, Azure, Java, Python,
                Full Stack, or ABAP training batches?
              </div>

              {sent && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Message noted for <strong>{BRAND.name}</strong>! Click{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onToggleChat(false);
                        onOpenEnquiry();
                      }}
                      className="underline font-bold text-[#14233D] cursor-pointer"
                    >
                      Request Callback
                    </button>{' '}
                    to share your phone/email so our team can reach out.
                  </span>
                </div>
              )}

              <form onSubmit={handleSend} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message to StackSoul..."
                  aria-label="Message to StackSoul"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-[#172033] focus:outline-2 focus:outline-[#3B82F6]"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => onToggleChat(!chatOpen)}
          aria-expanded={chatOpen}
          aria-label="Chat with StackSoul"
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all cursor-pointer"
        >
          {chatOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <MessageCircle className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Bottom-Right Request Callback Action */}
      <div className="fixed bottom-5 right-5 z-30">
        <button
          type="button"
          onClick={onOpenEnquiry}
          className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-500/35 hover:scale-[1.03] transition-all cursor-pointer"
        >
          <PhoneCall className="w-4 h-4" aria-hidden="true" />
          <span>Request Callback</span>
        </button>
      </div>
    </>
  );
}
