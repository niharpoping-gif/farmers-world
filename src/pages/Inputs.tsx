import React from 'react';
import { PRODUCTS } from '../data';
import { ProductCard } from '../components/ProductCard';
import { CTABand } from '../components/CTABand';
import { Sprout, ShieldAlert, CheckCircle, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Inputs: React.FC = () => {
  // Filter products for 'inputs' category
  const inputs = PRODUCTS.filter(p => p.category === 'inputs');

  return (
    <div id="inputs-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Category Hero */}
      <section className="bg-bgdark text-white py-16 lg:py-24 relative overflow-hidden text-left border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#3ddc9710_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] tracking-widest uppercase text-primary">
            <Sprout size={12} />
            <span>Premium Crop Supplies</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Inputs & <span className="text-primary">Supplies</span>
          </h1>
          
          <p className="text-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Protect your yield from dry snaps and pest pressure. We stock certified hybrid seed cultivars 
            designed for shorter growing seasons, organic crop protection, balanced basal/top-dress fertilizers, 
            and premium livestock feed concentrators that maximize weight gain.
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
                Certified Crop & Feed Inputs
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                8 high-potency inputs calibrated for Botswana’s soils. Available for in-store pickup or bulk transport delivery.
              </p>
            </div>
            <div className="font-mono text-xs text-primary bg-surface border border-white/10 px-3 py-1.5 rounded-full inline-block">
              Total items: {inputs.length} Available
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {inputs.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* Custom Crop Advisory Callout */}
      <section className="bg-bgdark text-white py-12 border-t border-b border-white/5 text-left relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-surface border border-white/5 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-center">
            <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/25 text-primary shrink-0 flex items-center justify-center">
              <ShieldAlert size={28} className="stroke-[1.5]" />
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-bold text-xl text-white">
                Agronomist Advisory: Cultivar Selection
              </h3>
              <p className="text-muted text-sm leading-relaxed font-sans">
                Due to erratic dry seasons in Gaborone, planting long-maturity seed varieties increases the risk of complete crop loss. 
                Our certified SC501 maize and Kalahari sorghum varieties are engineered for quick early growth and deep taproot 
                penetration. This guarantees crop survival and high seed head volumes, even during seasons with limited rain.
              </p>
              <div className="flex gap-4 text-xs font-mono text-primary/90 pt-1">
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> Drought-Tolerant Hybrids
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> Certified Non-GMO Seeds
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Reusable Band */}
      <CTABand
        title="Ready to Secure Your Sowing Season Inputs?"
        subtitle="Call +267 319 1686 to speak with our agronomists on Nakedi Road. We can reserve seed lots, Compound D basal sacks, and organic biocides for your upcoming cycles."
      />

    </div>
  );
};
