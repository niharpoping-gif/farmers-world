import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Sprout, Target, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { CTABand } from '../components/CTABand';
import { Counter } from '../components/Counter';

export const About: React.FC = () => {
  return (
    <div id="about-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Hero */}
      <section className="bg-bgdark text-white py-16 lg:py-24 relative overflow-hidden text-left border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(#3ddc9710_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <span className="font-mono text-[10px] text-primary uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-block">
            Our Agritech Mission
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            About <span className="text-primary">Farmers World</span>
          </h1>
          <p className="text-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Founded with a clear vision: to establish food security in Botswana by equipping smallholders, 
            commercial farms, and agricultural organizations with high-efficiency, water-saving inputs and heavy-duty implements.
          </p>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-surface py-12 border-b border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center lg:text-left space-y-1">
              <span className="block font-display text-4xl sm:text-5xl font-extrabold text-white">
                <Counter end={10} suffix="+ Yrs" />
              </span>
              <span className="block font-mono text-[10px] text-muted tracking-wider uppercase">Local Botswana Experience</span>
            </div>
            <div className="text-center lg:text-left space-y-1">
              <span className="block font-display text-4xl sm:text-5xl font-extrabold text-primary">
                <Counter end={450} suffix="+" />
              </span>
              <span className="block font-mono text-[10px] text-muted tracking-wider uppercase">Growers Trained & Certified</span>
            </div>
            <div className="text-center lg:text-left space-y-1">
              <span className="block font-display text-4xl sm:text-5xl font-extrabold text-secondary">
                <Counter end={1200} suffix="+" />
              </span>
              <span className="block font-mono text-[10px] text-muted tracking-wider uppercase">Active Farming Clients</span>
            </div>
            <div className="text-center lg:text-left space-y-1">
              <span className="block font-display text-4xl sm:text-5xl font-extrabold text-accent">
                <Counter end={100} suffix="%" />
              </span>
              <span className="block font-mono text-[10px] text-muted tracking-wider uppercase">Botswana Owned & Managed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Story & Local Expertise */}
      <section className="py-20 text-left bg-bgdark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-primary uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full tracking-widest inline-block">
                Our Founding Legacy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Addressing Botswana’s Arid Realities
              </h2>
              <div className="font-sans text-muted text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Botswana’s agricultural climate is famously demanding. Extreme midday heat, erratic rainy seasons, 
                  and highly sandy, nutrient-leached soils create critical roadblocks for traditional cultivation. 
                  Farmers World was established to introduce robust, arid-climate technology to the local farming sector.
                </p>
                <p>
                  We didn’t just want to sell sacks of fertilizer and tools. We built a dedicated, in-house support system. 
                  By basing our core retail depot at Nakedi Road in Gaborone, we created a physical hub where growers could 
                  speak with real agronomic advisors, inspect solar pump flow rates, and access in-stock spares.
                </p>
                <p>
                  Today, we supply everything from gravity-fed drip systems that run without electric power to high-yield 
                  hybrid seeds calibrated for dry seasons, ensuring every drop of water and seed planted yields maximum results.
                </p>
              </div>
            </div>

            {/* Values Block */}
            <div className="lg:col-span-5 bg-bgdark text-white rounded-2xl p-8 border border-white/10 shadow-xl space-y-6">
              <h3 className="font-display font-bold text-xl text-white">
                Our Core Values
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 text-primary shrink-0 flex items-center justify-center">
                    <Target size={16} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Arid-Smart Design</h4>
                    <p className="text-xs text-muted font-sans mt-0.5">We select products engineered specifically for water scarcity and borehole sand clog.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary shrink-0 flex items-center justify-center">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Continuous Spares Support</h4>
                    <p className="text-xs text-muted font-sans mt-0.5">A tool is only as good as its spare parts. We maintain stock for every pump, tiller, and sprayer.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0 flex items-center justify-center">
                    <Users size={16} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Local Grower Empowerment</h4>
                    <p className="text-xs text-muted font-sans mt-0.5">We convert our depot into active training workshops, certifying hundreds of growers for free.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Community Capacity-Building Section */}
      <section className="bg-bgdark text-white py-20 relative overflow-hidden text-left border-t border-b border-white/5">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Highlight Block */}
            <div className="lg:col-span-5 bg-surface border border-white/5 rounded-2xl p-8 space-y-6">
              <span className="font-mono text-[9px] uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                Gaborone Training Hub
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                Monthly Broadhurst Workshops
              </h3>
              <p className="text-xs text-muted leading-relaxed font-sans">
                Our retail branch has an on-site demonstration layout where we host free, hands-on irrigation seminars 
                for local co-operatives, municipal planners, and active farming communities.
              </p>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2 text-muted-gray">
                  <CheckCircle size={12} className="text-primary" />
                  <span>Solar borehole pump controller programming</span>
                </li>
                <li className="flex items-center gap-2 text-muted-gray">
                  <CheckCircle size={12} className="text-primary" />
                  <span>Drip line flow rates & pressure-loss metrics</span>
                </li>
                <li className="flex items-center gap-2 text-muted-gray">
                  <CheckCircle size={12} className="text-primary" />
                  <span>Balanced crop NPK nutrition calendars</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-bgdark rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Inquire About Next Training Date</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Story description */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-primary uppercase bg-primary/10 px-3 py-1 rounded-full tracking-widest inline-block">
                Giving Back
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Our Commitment to Local Capacity Building
              </h2>
              <div className="font-sans text-muted text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Sustainable food security is not built on sales transactions alone. True resilience is established when local 
                  growers gain command over water-saving mechanics, soil health dynamics, and machinery operations.
                </p>
                <p>
                  That is why we launched our Broadhurst Workshop series. To date, we have trained and certified over 450 
                  farmers across Gaborone, Kweneng, and Kgatleng. We break down complex fluid dynamics into straightforward, 
                  practical gravity calculations that any farmer can apply on their own land.
                </p>
                <p>
                  By teaching local farmers how to maintain their own solar pumps, design gravity feedlines, and protect crops 
                  organically, we ensure their long-term survival and profitability, reducing dependence on expensive imports.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Reusable Band */}
      <CTABand
        title="Ready to Scale Your Crop Operations?"
        subtitle="Call +267 319 1686 to schedule a direct agronomy consultation or visit our depot in Broadhurst to pick up your high-quality agritech supplies."
      />

    </div>
  );
};
