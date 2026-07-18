import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CTABandProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const CTABand: React.FC<CTABandProps> = ({
  title = "Ready to Maximize Your Crop Yields?",
  subtitle = "Contact Botswana’s leading agritech supplier. Visit our Nakedi Road depot in Gaborone, call us directly, or submit an enquiry for bulk discounts, professional advice, and machinery specs.",
  className = ""
}) => {
  return (
    <section id="cta-band" className={`bg-bgdark text-white border-t border-b border-white/5 py-16 relative overflow-hidden ${className}`}>
      {/* Background Decorative Accent Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[200px] h-[200px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <span className="font-mono text-[11px] text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">
          Maximize Your Output
        </span>
        
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          {title}
        </h2>
        
        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="tel:+2673191686"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary hover:bg-primary/95 text-bgdark font-display font-bold text-base tracking-tight shadow-lg shadow-primary/25 transition-all duration-150 active:scale-95 group"
          >
            <Phone size={18} className="group-hover:rotate-12 transition-transform" />
            <span>Call +267 319 1686</span>
          </a>

          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-surface hover:bg-white/5 border border-white/10 text-white font-display font-bold text-base tracking-tight transition-all duration-150 active:scale-95 group"
          >
            <Mail size={18} className="text-muted group-hover:text-white transition-colors" />
            <span>Enquire Online</span>
            <ArrowRight size={16} className="text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        <div className="pt-6 border-t border-white/5 max-w-md mx-auto grid grid-cols-2 gap-4 text-xs font-mono text-muted">
          <div>
            <span className="block text-white font-semibold">STORE ADDRESS</span>
            <span className="block mt-1 text-[11px]">Plot 6382/C, Nakedi Road, Gaborone</span>
          </div>
          <div>
            <span className="block text-white font-semibold">IN-STORE CONSULTING</span>
            <span className="block mt-1 text-[11px]">Mon-Sat, Broadhurst Ind.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
