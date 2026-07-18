import React from 'react';
import { PRODUCTS } from '../data';
import { ProductCard } from '../components/ProductCard';
import { CTABand } from '../components/CTABand';
import { Settings, Wrench, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Machinery: React.FC = () => {
  // Filter products for 'machinery' category
  const machinery = PRODUCTS.filter(p => p.category === 'machinery');

  return (
    <div id="machinery-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Category Hero */}
      <section className="bg-bgdark text-white py-16 lg:py-24 relative overflow-hidden text-left border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#ffb62710_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] tracking-widest uppercase text-secondary">
            <Settings size={12} className="text-secondary" />
            <span>Commercial Farm Machinery</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Machinery & <span className="text-secondary">Spares</span>
          </h1>
          
          <p className="text-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Accelerate your harvest and automate crop preparation. We provide heavy-duty walk-behind cultivators, 
            high-displacement water pumps, motorized mist blowers, stationary hammer mills, and solar electric fencing. 
            All machinery purchases are backed by a complete stock of genuine wear-and-tear replacement parts.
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
                Heavy-Duty Farming Machinery
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                8 high-throughput machines built for commercial-grade performance. All machines include full operational demonstrations.
              </p>
            </div>
            <div className="font-mono text-xs text-secondary bg-surface border border-white/10 px-3 py-1.5 rounded-full inline-block">
              Total items: {machinery.length} Available
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {machinery.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* Custom Machinery Spares Callout */}
      <section className="bg-bgdark text-white py-12 border-t border-b border-white/5 text-left relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-surface border border-white/5 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-center">
            <div className="w-16 h-16 rounded-xl bg-secondary/10 border border-secondary/25 text-secondary shrink-0 flex items-center justify-center">
              <Wrench size={28} className="stroke-[1.5]" />
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-bold text-xl text-white">
                Mechanical Support & Genuine Spare Parts
              </h3>
              <p className="text-muted text-sm leading-relaxed font-sans">
                A tractor or hammer mill is only as useful as its spare parts. At our Nakedi Road depot, we stock 
                complete replacement lines including carburetor jets, spark plugs, piston rings, drive belts, spray nozzles, 
                and pump impellers. Our specialized in-house mechanics handle servicing and setup so your farm never experiences down-time.
              </p>
              <div className="flex gap-4 text-xs font-mono text-secondary/90 pt-1">
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> In-Store Service Workshop
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> 100% Genuine Manufacturer Spares
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Reusable Band */}
      <CTABand
        title="Looking for Specific Engine or Pump Specifications?"
        subtitle="Call +267 319 1686 to speak with our Nakedi Road machinery desk. We provide on-site demos, transport coordination, and dedicated support."
      />

    </div>
  );
};
