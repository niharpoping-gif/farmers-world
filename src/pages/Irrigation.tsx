import React from 'react';
import { PRODUCTS } from '../data';
import { ProductCard } from '../components/ProductCard';
import { CTABand } from '../components/CTABand';
import { Droplet, Info, BookOpen, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Irrigation: React.FC = () => {
  // Filter products for 'irrigation' category
  const irrigation = PRODUCTS.filter(p => p.category === 'irrigation');

  return (
    <div id="irrigation-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Category Hero */}
      <section className="bg-bgdark text-white py-16 lg:py-24 relative overflow-hidden text-left border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#4c8dff15_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] tracking-widest uppercase text-accent">
            <Droplet size={12} className="text-accent" />
            <span>Water-Wise Solutions</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Irrigation <span className="text-accent">Systems</span>
          </h1>
          
          <p className="text-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            In Botswana’s semi-arid environment, water is the grower’s most critical resource. 
            We design high-efficiency, pressure-compensating drip grids, overhead brass sprinkler networks, 
            and stainless-steel solar-driven borehole pumps that optimize water distribution, mitigate evaporation losses, 
            and operate grid-free.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-white/10 pb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Water Management Inventory
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                8 high-performance products built to protect crops and save water. Get a custom schematic design by calling our engineers.
              </p>
            </div>
            <div className="font-mono text-xs text-accent bg-surface border border-white/10 px-3 py-1.5 rounded-full inline-block">
              Total items: {irrigation.length} Available
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {irrigation.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* WATER MANAGEMENT ADVICE CALLOUT */}
      <section id="water-management-advice" className="bg-bgdark text-white py-16 border-t border-b border-white/5 text-left relative overflow-hidden">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-3">
              <BookOpen className="text-accent shrink-0" size={28} />
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Water Management Advice
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Card 1: Managing Sandy Borehole Silt */}
              <div className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="font-mono text-[10px] text-accent uppercase tracking-widest bg-accent/10 px-2.5 py-1 rounded">
                  Filtration Rule
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  Protecting Drip Lines from Sand & Silt
                </h3>
                <p className="text-muted text-xs sm:text-sm leading-relaxed font-sans">
                  Many boreholes in Gaborone and neighboring districts contain high concentrations of abrasive sand. 
                  Operating drip lines without a multi-chamber disc filter (minimum 120 mesh) causes immediate emitter blockages, 
                  leading to dry patches and stunted plant rows. Always place a primary mesh or disc filtration unit immediately 
                  after your pump discharge line.
                </p>
              </div>

              {/* Card 2: Evaporation Mitigation */}
              <div className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="font-mono text-[10px] text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded">
                  Timing Equation
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  Beating Botswana’s High Evaporation Rates
                </h3>
                <p className="text-muted text-xs sm:text-sm leading-relaxed font-sans">
                  Irrigating crops during peak heat (10:00 to 15:00) causes up to 40% of discharged water to evaporate 
                  before reaching the plant root zone, wasting valuable borehole reserves and increasing electrical bills. 
                  Adjust digital tap controllers to run exclusively in the cool early mornings (05:00 - 08:00) or late afternoons (16:30 - 19:00).
                </p>
              </div>

            </div>

            {/* Engineering Consultation callout block */}
            <div className="bg-surface/50 border border-white/10 rounded-2xl p-6 text-center space-y-4 max-w-2xl mx-auto">
              <h4 className="font-display font-bold text-base text-white">
                Request a Custom Drip Layout Schematic
              </h4>
              <p className="text-muted text-xs font-sans max-w-lg mx-auto">
                Our Nakedi Road branch features specialized layout programs. Bring your field coordinates and borehole pump water output specs, and our engineers will calculate friction losses and spacing lines.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <a href="tel:+2673191686" className="inline-flex items-center gap-1.5 font-mono text-xs text-accent font-semibold hover:underline">
                  CALL ENGINEERS (+267) 319 1686
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Reusable Band */}
      <CTABand
        title="Ready to Secure Your Water Supply?"
        subtitle="Talk to an in-house irrigation engineer at +267 319 1686. We can configure a complete drip package or solar pump kit matching your specific borehole volume."
      />

    </div>
  );
};
