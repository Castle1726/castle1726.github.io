import React, { useState } from 'react';
import { Mail, Copy, Check, Phone, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-12 md:py-20 border-t border-[#262e28]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1b201d] rounded-3xl p-8 sm:p-12 text-center border border-[#2a342d] shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#243028] border border-[#314236] flex items-center justify-center mx-auto mb-4 text-[#8fb59a]">
            <Send className="w-5 h-5" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 font-display text-[#e8ece9]">
            Get in Touch
          </h2>
          <p className="text-[#c0ccc4] text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Feel free to reach out for collaborations, questions, or networking opportunities.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-[#c2654b] hover:bg-[#b05840] shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-[#e8ece9] bg-[#141715] hover:bg-[#202722] border border-[#2a342d] transition-colors shadow-sm"
              title="Copy email"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-[#8fb59a]" /> : <Copy className="w-4 h-4 text-[#727d75]" />}
              <span className="font-mono text-xs">{copiedEmail ? 'Email Copied!' : PERSONAL_INFO.email}</span>
            </button>

            <button
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-[#e8ece9] bg-[#141715] hover:bg-[#202722] border border-[#2a342d] transition-colors shadow-sm"
              title="Copy phone number"
            >
              {copiedPhone ? <Check className="w-4 h-4 text-[#8fb59a]" /> : <Phone className="w-4 h-4 text-[#727d75]" />}
              <span className="font-mono text-xs">{copiedPhone ? 'Phone Copied!' : PERSONAL_INFO.phone}</span>
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#262e28] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#9ea9a2] font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8fb59a]" />
              {PERSONAL_INFO.location}
            </span>
            <span>·</span>
            <span>{PERSONAL_INFO.institution}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
