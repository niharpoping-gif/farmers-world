import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, ArrowRight, CheckCircle, Award, Users, Sprout, ShieldAlert, Tractor, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { TRUST_POINTS, AUDIENCE_SEGMENTS, WHY_US_ITEMS, STEP_ITEMS } from '../data';
import { CategoryCard } from '../components/CategoryCard';
import { CTABand } from '../components/CTABand';
import { DynamicIcon } from '../components/DynamicIcon';
import { Counter } from '../components/Counter';
import { RotatingShowcase } from '../components/RotatingShowcase';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleScrollToMap = () => {
    navigate('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="homepage-root" className="relative">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="bg-bgdark text-white pt-16 pb-24 lg:pt-24 lg:pb-32 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 right-1/10 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-1/10 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headline and CTAs */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-[10px] text-primary tracking-wider uppercase">
                  Botswana’s Premier Agritech Depot
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
                Arid-Climate Agritech Built for <span className="text-primary">Botswana’s Soil.</span>
              </h1>

              <p className="text-muted text-base sm:text-lg max-w-2xl font-sans leading-relaxed">
                Farming in Botswana is a rigorous test of water and soil management. Operating from 
                <strong className="text-white"> Plot 6382/C Nakedi Road, Gaborone</strong>, Farmers World supplies high-yield seeds, 
                water-saving drip systems, robust farm implements, and genuine spares. Whether you run a 
                backyard plot or a multi-hectare vegetable farm, we deliver.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="tel:+2673191686"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary hover:bg-primary/95 text-bgdark font-display font-bold text-base tracking-tight shadow-lg shadow-primary/25 transition-all duration-150 active:scale-95 group"
                >
                  <Phone size={18} className="group-hover:rotate-12 transition-transform" />
                  <span>Call Gaborone Store</span>
                </a>

                <button
                  onClick={handleScrollToMap}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-surface hover:bg-white/5 border border-white/10 text-white font-display font-bold text-base tracking-tight transition-all duration-150 active:scale-95 group"
                >
                  <MapPin size={18} className="text-muted group-hover:text-white transition-colors" />
                  <span>Visit Nakedi Road Depot</span>
                  <ArrowRight size={16} className="text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </button>
              </div>

              {/* Minimal stats row */}
              <div className="pt-8 border-t border-white/5 grid grid-cols-3 gap-4 text-left">
                <div>
                  <span className="block font-display text-2xl font-bold text-primary">
                    <Counter end={100} suffix="%" />
                  </span>
                  <span className="block font-mono text-[9px] text-muted tracking-wider uppercase mt-1">Botswana Owned</span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold text-secondary">
                    <Counter end={450} suffix="+" />
                  </span>
                  <span className="block font-mono text-[9px] text-muted tracking-wider uppercase mt-1">Farmers Trained</span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold text-accent">PN10</span>
                  <span className="block font-mono text-[9px] text-muted tracking-wider uppercase mt-1">Pro Pipe Spec</span>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Abstract Visual / UI Showcase */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden"
              >
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                      <span className="font-mono text-xs uppercase tracking-widest text-muted">DEPOT SPECIALISTS</span>
                    </div>
                    <span className="font-mono text-[9px] text-white/40 bg-white/5 px-2 py-0.5 rounded">ONLINE</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-xl text-white">
                      Need custom specifications?
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      Our in-house engineers design drip lines, solar pumps, and greenhouse irrigation grids customized for your crop type and water pressure.
                    </p>
                  </div>

                  {/* Quick in-store benefit tag list */}
                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center gap-2.5 text-xs text-white/90">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      <span>Pressure Compensating Emitters (Aquadrop)</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/90">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      <span>Stainless Steel Solar Borehole Submersibles</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/90">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      <span>Certified SC501 Hybrid Early-Maturity Seeds</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/90">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      <span>Complete stock of walk-behind tillers & spares</span>
                    </div>
                  </div>

                  {/* Direct Contact Button */}
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-between p-4 bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/30 rounded-xl text-primary font-mono text-xs uppercase tracking-wider transition-all"
                  >
                    <span>Request Custom Design Quote</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST POINTS BAR */}
      <section id="trust-bar" className="bg-bglight py-12 border-b border-black/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_POINTS.map((point) => (
              <div key={point.id} className="flex gap-4 items-start text-left">
                <div className="w-10 h-10 rounded-xl bg-bgdark/5 border border-black/5 text-bgdark shrink-0 flex items-center justify-center">
                  <DynamicIcon name={point.iconName} size={18} className="text-bgdark" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-ink leading-tight">
                    {point.title}
                  </h4>
                  <p className="text-xs text-muted-gray leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROTATING CORE DIVISION SHOWCASE */}
      <RotatingShowcase />

      {/* 3. WHAT WE OFFER (PRODUCT CATEGORIES) */}
      <section id="what-we-offer" className="bg-bgdark text-white py-20 lg:py-28 text-left border-t border-b border-white/5 relative overflow-hidden">
        {/* Ambient grid glow */}
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-[10px] text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full uppercase tracking-widest inline-block">
              Agricultural Supply Divisions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-none">
              What We Offer
            </h2>
            <p className="text-muted text-base sm:text-lg">
              Explore our heavy-duty catalogs designed specifically for Botswana’s climate and soil. Pricing is custom-quoted upon direct enquiry to ensure you receive the most competitive bulk terms.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CategoryCard
              title="Irrigation Systems"
              description="Water-saving drip lines, center pivots, micro-sprinklers, and solar borehole pumps for efficient year-round growth in dry regions."
              path="/irrigation"
              iconName="Droplet"
              badge="8 Core Products"
              featured={true}
              className="md:col-span-2 lg:col-span-2"
            />
            <CategoryCard
              title="Seeds & Inputs"
              description="Certified non-GMO hybrid seeds, organic & compound fertilizers, livestock feed, and precision crop protection."
              path="/inputs"
              iconName="Sprout"
              badge="8 Core Products"
              className="md:col-span-1 lg:col-span-1"
            />
            <CategoryCard
              title="Machinery & Spares"
              description="Reliable walk-behind tractors, petrol water pumps, commercial mist blowers, and diesel hammer mills."
              path="/machinery"
              iconName="Settings"
              badge="8 Core Products"
              className="md:col-span-1 lg:col-span-1"
            />
            <CategoryCard
              title="Tools & Hardware"
              description="Heavy-duty farm tools, shears, wheelbarrows, and soil-testing instruments built to endure Botswana's tough soils."
              path="/tools"
              iconName="Wrench"
              badge="8 Core Products"
              className="md:col-span-1 lg:col-span-1"
            />
            <CategoryCard
              title="Custom Engineering Hub"
              description="Need custom borehole sizing, water filtration pressure calculations, or bespoke greenhouses? Connect with Nakedi Road."
              path="/contact"
              iconName="Wrench"
              badge="Expert Support"
              className="md:col-span-1 lg:col-span-1"
            />
          </div>

        </div>
      </section>

      {/* 4. WHO WE SERVE */}
      <section id="who-we-serve" className="bg-bgdark text-white py-20 lg:py-28 relative overflow-hidden text-left border-t border-b border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          
          {/* Section Header */}
          <div className="max-w-3xl space-y-4 text-left">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full inline-block">
              Engineered Solutions for Every Scale
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Who We Serve
            </h2>
            <p className="text-muted text-base sm:text-lg font-sans">
              From backyard crop protection to automated center-pivot commercial setups, we scale our products, consultation, and logistics to match your exact operation size.
            </p>
          </div>

          {/* Segments Display */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {AUDIENCE_SEGMENTS.map((segment) => (
              <div
                key={segment.id}
                className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-primary/20 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="inline-block font-mono text-[9px] uppercase tracking-wider text-bgdark bg-primary px-2.5 py-0.5 rounded font-bold">
                    {segment.audienceType}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                    {segment.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed font-sans">
                    {segment.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 space-y-2.5">
                  <span className="block font-mono text-[10px] text-primary/80 uppercase tracking-widest">
                    Core Solutions:
                  </span>
                  <ul className="space-y-2">
                    {segment.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted/90">
                        <CheckCircle size={14} className="text-primary shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WHY FARMERS WORLD (DIFFERENTIATORS) */}
      <section id="why-farmers-world" className="bg-bgdark text-white py-20 lg:py-28 text-left relative overflow-hidden">
        <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-[10px] text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded-full inline-block">
              Why Botswana Chooses Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Why Farmers World
            </h2>
            <p className="text-muted text-base sm:text-lg">
              We are not just order-takers. We understand the physical and biological realities of planting in Gaborone, Kweneng, and the Kgatleng districts. Here is how we ensure your farming business succeeds.
            </p>
          </div>

          {/* Differentiators Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_US_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-white/5 hover:border-white/10 rounded-2xl p-6 sm:p-8 flex gap-5 items-start transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary shrink-0 flex items-center justify-center">
                  <DynamicIcon name={item.iconName} size={20} className="text-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. CAPACITY BUILDING FEATURE SECTION */}
      <section id="capacity-building" className="bg-bglight py-20 lg:py-28 text-left border-t border-b border-black/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Graphics/Card Detail column */}
            <div className="lg:col-span-5">
              <div className="bg-bgdark text-white rounded-2xl p-8 border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-primary tracking-widest uppercase bg-primary/10 px-2 py-1 rounded">
                    Broadhurst Depot Training
                  </span>
                  <span className="font-mono text-[9px] text-muted">Est. 2024</span>
                </div>

                <div className="space-y-2">
                  <span className="block font-display text-4xl font-extrabold text-primary">
                    450+
                  </span>
                  <span className="block font-sans text-sm font-semibold text-white">
                    Local Growers Trained & Certified
                  </span>
                </div>

                <p className="text-xs text-muted leading-relaxed font-sans">
                  Our hands-on workshop series breaks down solar borehole sizing, friction losses, and customized crop nutrient balancing.
                </p>

                <div className="border-t border-white/5 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted">Next Session:</span>
                    <span className="text-secondary font-mono">Saturday 8:30 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Enrollment cost:</span>
                    <span className="text-primary font-mono">FREE (Booking required)</span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-bgdark rounded-xl font-display font-bold text-xs uppercase tracking-wider"
                >
                  <span>Book Workshop Seat</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Story details column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-primary bg-bgdark text-white px-3 py-1 rounded-full uppercase tracking-widest inline-block">
                Capacity Building
              </span>
              
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-tight">
                Empowering Gaborone’s Next-Gen Growers
              </h2>
              
              <div className="space-y-4 font-sans text-muted-gray text-sm sm:text-base leading-relaxed">
                <p>
                  Every month, Farmers World converts our Broadhurst depot into an active, hands-on training center. We teach local smallholder farmers the mechanics of gravity-fed drip systems, solar pump maintenance, and balanced soil nutrition.
                </p>
                <p>
                  Our goal is to help growers transition from vulnerable rain-fed farming to resilient, year-round production. We focus on low-pressure gravity systems that run without electrical grids, helping reduce high fuel bills and optimizing local water use.
                </p>
              </div>

              <div className="pt-4 grid grid-cols-2 gap-4 text-left">
                <div className="space-y-1">
                  <span className="block font-display text-lg font-bold text-ink">Water-Wise focus</span>
                  <span className="block text-xs text-muted-gray">Maximizing gravity efficiency and soil moisture holding.</span>
                </div>
                <div className="space-y-1">
                  <span className="block font-display text-lg font-bold text-ink">Certified Agronomists</span>
                  <span className="block text-xs text-muted-gray">Direct instruction from agricultural professionals.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section id="how-it-works" className="bg-bgdark text-white py-20 lg:py-28 text-left relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full inline-block">
              Straightforward Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              How It Works
            </h2>
            <p className="text-muted text-base sm:text-lg">
              We keep procurement fast and hassle-free. From initial tech review to farmstead delivery, here is how we work with you.
            </p>
          </div>

          {/* 3 Step Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {STEP_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 space-y-4 relative"
              >
                {/* Large indicator number */}
                <div className="font-mono text-5xl font-extrabold text-white/5 absolute top-4 right-6 select-none">
                  {item.stepNumber}
                </div>

                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono flex items-center justify-center font-bold text-sm">
                  {item.stepNumber}
                </div>

                <h3 className="font-display font-bold text-xl text-white pt-2">
                  {item.title}
                </h3>
                
                <p className="text-muted text-sm leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. FINAL REUSABLE CTA BAND */}
      <CTABand />

    </div>
  );
};
