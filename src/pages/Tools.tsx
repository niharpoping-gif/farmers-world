import React from 'react';
import { PRODUCTS } from '../data';
import { ProductCard } from '../components/ProductCard';
import { CTABand } from '../components/CTABand';
import { Wrench, Shield, CheckCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const Tools: React.FC = () => {
  // Filter products for 'tools' category
  const tools = PRODUCTS.filter(p => p.category === 'tools');

  return (
    <div id="tools-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Category Hero */}
      <section className="bg-bgdark text-white py-16 lg:py-24 relative overflow-hidden text-left border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#3ddc9710_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] tracking-widest uppercase text-primary">
            <Wrench size={12} />
            <span>Category Catalog</span>
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Tools & <span className="text-primary">Equipment</span>
          </h1>
          
          <p className="text-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Botswana’s dry, hardened soils demand tools with exceptional metallurgy and reinforced points. 
            From premium Lasher digging implements to professional knapsack sprayers and agritech soil analysis instruments, 
            our tools are hand-selected to reduce physical fatigue and survive extreme daily field use.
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
                Heavy-Duty Tools Inventory
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                8 professional-grade implements designed for longevity. Pricing is custom-quoted by volume and transport logistics.
              </p>
            </div>
            <div className="font-mono text-xs text-primary bg-surface border border-white/10 px-3 py-1.5 rounded-full inline-block">
              Total items: {tools.length} Available
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* Custom Hardware Quality Callout */}
      <section className="bg-bgdark text-white py-12 border-t border-b border-white/5 text-left relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-surface border border-white/5 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-center">
            <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/25 text-primary shrink-0 flex items-center justify-center">
              <Shield size={28} className="stroke-[1.5]" />
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-bold text-xl text-white">
                Our Guarantee: Zero Cast-Iron Implements
              </h3>
              <p className="text-muted text-sm leading-relaxed font-sans">
                Many low-cost tools break instantly when hitting rocks in sandy or hardened soils. 
                At Farmers World, we strictly stock forged steel, heat-treated high-carbon implements with shock-absorbing handles. 
                When you buy from Nakedi Road, you invest in tools that stay functional season after season.
              </p>
              <div className="flex gap-4 text-xs font-mono text-primary/90 pt-1">
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> Heat-Treated Carbon Steel
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle size={12} /> Fibreglass Core Shafts
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Reusable Band */}
      <CTABand
        title="Ready to Equip Your Farming Crew?"
        subtitle="Call +267 319 1686 to speak with our Nakedi Road hardware desk. We provide custom discounts on bulk orders of wheelbarrows, spades, and sprayers, and can arrange transport across Botswana."
      />

    </div>
  );
};
