import { CheckCircle2, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteContent';
import { EnquiryForm } from '../EnquiryForm';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 bg-[#F7F9FC] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white shadow-2xl border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Dark-Navy Contact Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#0B1220] via-[#14233D] to-[#1D3557] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
            {/* Subtle Blueprint Grid + Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15 bg-[linear-gradient(to_right,rgba(59,130,246,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.3)_1px,transparent_1px)] bg-[size:28px_28px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-60 h-60 rounded-full bg-[#3B82F6]/25 blur-3xl"
            />

            <div className="relative z-10 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-widest text-[#EAF2FF] mb-3">
                  <Headphones className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                  Contact &amp; Enquiry
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Start Your Learning Journey Today
                </h2>
                <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                  Have questions about upcoming online batches, course details,
                  or job &amp; interview assistance? Send us an enquiry and our
                  team will get back to you.
                </p>
              </div>

              {/* Glass-Navy Contact Cards */}
              <div className="space-y-3 pt-2">
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B82F6]/50 p-4 flex items-center gap-4 transition-all"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6] text-white shrink-0 shadow-md shadow-blue-500/25">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Phone / WhatsApp
                    </div>
                    <div className="font-display font-bold text-base text-white group-hover:text-blue-200 transition-colors">
                      {BRAND.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3B82F6]/50 p-4 flex items-center gap-4 transition-all"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/20 border border-blue-400/30 text-[#3B82F6] shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Email
                    </div>
                    <div className="font-display font-bold text-sm sm:text-base text-white group-hover:text-blue-200 transition-colors break-all">
                      {BRAND.email}
                    </div>
                  </div>
                </a>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#3B82F6]/20 border border-blue-400/30 text-[#3B82F6] shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Location
                    </div>
                    <div className="font-display font-bold text-base text-white">
                      {BRAND.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Trust Strip */}
            <div className="relative z-10 mt-8 pt-5 border-t border-white/10 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{BRAND.trustIndicators[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{BRAND.trustIndicators[2]}</span>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-slate-100">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#0B1220]">
                  Course Enquiry Form
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fill in your details and select the course you are interested
                  in.
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#EAF2FF] text-[#14233D] text-xs font-bold">
                24/7 Support
              </span>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
