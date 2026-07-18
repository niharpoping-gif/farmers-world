import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, 
  Tractor, 
  Sprout, 
  Wrench, 
  ArrowRight, 
  Plus, 
  Minus, 
  CheckCircle, 
  Phone, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface CategoryShowcase {
  id: string;
  name: string;
  categoryKey: string;
  icon: React.ReactNode;
  color: string; // Tailwind text color
  borderColor: string;
  bgColor: string;
  tag: string;
  headline: string;
  description: string;
  path: string;
  highlights: string[];
  featuredProducts: {
    name: string;
    desc: string;
    spec: string;
  }[];
}

const CATEGORIES: CategoryShowcase[] = [
  {
    id: 'c1',
    name: 'Drip Irrigation & Solar Pumps',
    categoryKey: 'irrigation',
    icon: <Droplet className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />,
    color: 'text-accent',
    borderColor: 'border-accent/20',
    bgColor: 'bg-accent/10',
    tag: 'Water Management',
    headline: 'PN10 Grade Arid-Climate Hydraulics',
    description: 'Custom-designed micro-drip grids and stainless steel solar submersibles engineered to operate reliably with sandy, high-mineral borehole water.',
    path: '/irrigation',
    highlights: [
      'Save up to 40% water using localized drip zones',
      'High-grade UV-treated HDPE and LDPE pipelines',
      'Zero-grid solar pumping with smart MPPT controllers'
    ],
    featuredProducts: [
      {
        name: 'Aquadrop Professional 16mm Drip Roll',
        desc: 'Built-in cylindrical pressure compensating emitters with sand-clog labyrinth filters.',
        spec: '400m Roll | 1.6L/hr Flow'
      },
      {
        name: 'Stainless Steel Solar Borehole Submersible',
        desc: 'Brushless DC motor with high-efficiency rotor for continuous high-head pumping.',
        spec: '3-Inch | 1.5kW | Smart Controller'
      }
    ]
  },
  {
    id: 'c2',
    name: 'Heavy-Duty Farming Machinery',
    categoryKey: 'machinery',
    icon: <Tractor className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />,
    color: 'text-secondary',
    borderColor: 'border-secondary/20',
    bgColor: 'bg-secondary/10',
    tag: 'Farming Equipment',
    headline: 'High-Throughput Land Cultivation',
    description: 'Rugged petrol rototillers, durable tractor-mounted boom sprayers, and heavy diesel water pumps built for heavy clay and dry soil preparation.',
    path: '/machinery',
    highlights: [
      'High-torque petrol engines with reinforced gearboxes',
      'In-store demonstration and comprehensive spare parts depot',
      'Fully certified mechanical service team on Nakedi Road'
    ],
    featuredProducts: [
      {
        name: '7.5HP Walk-Behind Petrol Cultivator',
        desc: 'Dual-rotation steel blades with heavy-duty mud guards and adjustable furrow attachment.',
        spec: '212cc Engine | 1050mm Tilling Width'
      },
      {
        name: 'Heavy-Duty 3-Inch High-Flow Petrol Pump',
        desc: 'Cast-iron impeller and casing with tubular steel wrap-around protective frames.',
        spec: '60,000 L/hr Capacity | 30m Max Head'
      }
    ]
  },
  {
    id: 'c3',
    name: 'Certified Seeds & Crop Inputs',
    categoryKey: 'inputs',
    icon: <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />,
    color: 'text-primary',
    borderColor: 'border-primary/20',
    bgColor: 'bg-primary/10',
    tag: 'Crop Nutrition',
    headline: 'Calibrated Yield Optimization',
    description: 'High-germination hybrid seed varieties combined with specialized slow-release fertilizers formulated precisely for Gaborone & Kweneng soils.',
    path: '/inputs',
    highlights: [
      'SC501 drought-tolerant early maturity varieties',
      'Water-retaining organic soil-conditioning compounds',
      'Targeted pest & fungal control formulated for hot seasons'
    ],
    featuredProducts: [
      {
        name: 'SC501 Hybrid White Maize Seeds',
        desc: 'Certified drought-hardy and disease-tolerant seed variety with fast 110-day maturity.',
        spec: '10kg / 25kg Bags | High Germination Rate'
      },
      {
        name: 'Premium Slow-Release NPK Blend',
        desc: 'High-nitrogen formula with trace elements customized for Botswana’s nutrient-leached soils.',
        spec: '50kg Bags | Soil-Corrective pH'
      }
    ]
  },
  {
    id: 'c4',
    name: 'Heavy-Duty Tools & Hardware',
    categoryKey: 'tools',
    icon: <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    color: 'text-white',
    borderColor: 'border-white/20',
    bgColor: 'bg-white/5',
    tag: 'Rugged Implements',
    headline: 'Professional Grade Tools',
    description: 'Forged high-carbon steel spades, premium knapsack sprayers, digital soil pH meters, and UV-stabilized harvest crates built for decades of wear.',
    path: '/tools',
    highlights: [
      'Lasher and premium brand heavy-duty construction',
      'Continuous structural guarantee under rough field conditions',
      'Complete replacement nozzles, shafts, and spring hardware'
    ],
    featuredProducts: [
      {
        name: 'Falken Heavy Farmer Wheelbarrow',
        desc: 'Continuous tubular steel frame, solid polyurethane puncture-proof tyre, and deep steel tray.',
        spec: '150kg Load Cap | Solid Poly Tyre'
      },
      {
        name: 'Premium Knapsack Sprayer (16 Litre)',
        desc: 'Double-filter piston mechanism, telescopic stainless lance, and ergonomic padded straps.',
        spec: '16L Tank | 2.0 - 4.5 Bar Pressure'
      }
    ]
  }
];

export const RotatingShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const autoRotateTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [progress, setProgress] = useState(0);

  // Auto rotation logic
  useEffect(() => {
    if (isPaused || isExpanded) {
      if (autoRotateTimerRef.current) {
        clearInterval(autoRotateTimerRef.current);
      }
      return;
    }

    // Reset progress on active index change
    setProgress(0);

    const intervalTime = 50; // Update progress every 50ms
    const totalDuration = 6000; // 6 seconds per category
    const increment = (intervalTime / totalDuration) * 100;

    autoRotateTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((prevIndex) => (prevIndex + 1) % CATEGORIES.length);
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => {
      if (autoRotateTimerRef.current) {
        clearInterval(autoRotateTimerRef.current);
      }
    };
  }, [activeIndex, isPaused, isExpanded]);

  const handleSelectCategory = (index: number) => {
    setActiveIndex(index);
    setProgress(0);
    setIsPaused(true); // Pause on manual click
  };

  const activeCategory = CATEGORIES[activeIndex];

  return (
    <section id="interactive-showcase-section" className="bg-bgdark text-white py-8 sm:py-16 relative border-b border-white/5">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#3ddc9708_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-10">
        
        {/* Section Header */}
        <div className="text-left space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] tracking-widest uppercase text-primary">
            <Sparkles size={10} className="text-primary animate-pulse" />
            Interactive Core Division Showcase
          </div>
          <h2 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-white">
            Botswana’s Proven <span className="text-primary">Dryland Equipment</span>
          </h2>
          <p className="text-[11px] sm:text-xs md:text-sm text-muted leading-relaxed font-sans max-w-2xl">
            Farmers World provides specialized, field-tested materials. Hover to pause the auto-rotating system block, select any division below, and expand to view real catalog items.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
          
          {/* LEFT SIDE: Category Toggles (Auto-Rotation Indicators) */}
          <div className="lg:col-span-5 space-y-2.5 w-full order-2 lg:order-1 text-left">
            <div className="font-mono text-[9px] text-muted tracking-wider uppercase mb-1 block border-b border-white/5 pb-1">
              Select Division To Freeze & Investigate
            </div>
            
            {/* Highly compact 2x2 grid on mobile, vertical stack on large screens */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5">
              {CATEGORIES.map((cat, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={cat.id}
                    id={`showcase-trigger-${cat.categoryKey}`}
                    onClick={() => handleSelectCategory(idx)}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => {
                      if (!isExpanded) setIsPaused(false);
                    }}
                    className={`w-full text-left p-2.5 sm:p-4 rounded-xl border transition-all duration-300 relative overflow-hidden flex items-center gap-2 sm:gap-4 ${
                      isCurrent
                        ? 'bg-surface border-white/10 shadow-lg'
                        : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/5'
                    }`}
                  >
                    {/* Progress indicator bar on current active item */}
                    {isCurrent && !isExpanded && (
                      <div 
                        className="absolute bottom-0 left-0 h-0.5 sm:h-1 bg-primary transition-all duration-75"
                        style={{ width: `${progress}%` }}
                      />
                    )}

                    {/* Icon container */}
                    <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 ${cat.bgColor}`}>
                      {React.cloneElement(cat.icon as React.ReactElement, { className: 'w-4 h-4 sm:w-5 sm:h-5' })}
                    </div>

                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[8px] sm:text-[9px] uppercase text-muted tracking-wider truncate">
                          {cat.tag}
                        </span>
                        {isCurrent && (
                          <span className="hidden sm:inline-block font-mono text-[8px] text-primary uppercase tracking-widest bg-primary/10 px-1.5 py-0.5 rounded">
                            Inspecting
                          </span>
                        )}
                      </div>
                      <h4 className={`font-display font-bold text-xs sm:text-sm lg:text-base tracking-tight truncate ${isCurrent ? 'text-white' : 'text-muted'}`}>
                        {cat.name}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Helper Note - hidden or extremely small on mobile */}
            <div className="p-3 bg-surface/40 border border-white/5 rounded-xl flex items-center gap-2.5 text-[10px] sm:text-xs text-muted leading-relaxed">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>
                All equipment is available for physical inspection and dry-testing at Nakedi Road.
              </span>
            </div>
          </div>

          {/* RIGHT SIDE: The Square Rotating Block */}
          <div 
            className="lg:col-span-7 w-full order-1 lg:order-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              if (!isExpanded) setIsPaused(false);
            }}
          >
            <div 
              id="rotating-square-block"
              className="bg-surface border border-white/10 rounded-2xl p-4 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Soft colored accent background glow based on active category */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

              {/* Square block wrapper - compact on mobile */}
              <div className="relative z-10 space-y-4 sm:space-y-8 flex-1 flex flex-col justify-between min-h-[250px] sm:min-h-[380px]">
                
                {/* Active category state metadata */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-1 sm:p-1.5 rounded-md ${activeCategory.bgColor}`}>
                      {React.cloneElement(activeCategory.icon as React.ReactElement, { className: 'w-4 h-4 sm:w-5 sm:h-5' })}
                    </div>
                    <span className="font-mono text-[8px] sm:text-[10px] tracking-widest uppercase text-muted">
                      {activeCategory.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[8px] sm:text-[9px] text-white/30">
                    <span>Index: {activeIndex + 1}/4</span>
                  </div>
                </div>

                {/* Main animated description box */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3 text-left flex-1 flex flex-col justify-center"
                  >
                    <div>
                      <span className="inline-block px-2 py-0.5 text-[9px] font-mono rounded bg-white/5 text-white/80 border border-white/10 uppercase tracking-wider">
                        Core Division Focus
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-lg sm:text-2xl lg:text-3xl text-white tracking-tight leading-tight">
                      {activeCategory.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed font-sans">
                      {activeCategory.description}
                    </p>

                    {/* Highlights bullet grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5 pt-1.5">
                      {activeCategory.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-start gap-1.5 text-[11px] sm:text-xs text-white/90">
                          <CheckCircle size={12} className="text-primary shrink-0 mt-0.5" />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Row Interactive Triggers */}
                <div className="flex flex-row items-center justify-between gap-3 border-t border-white/5 pt-3.5 mt-auto">
                  
                  {/* Explanatory instruction */}
                  <span className="text-left font-mono text-[8px] sm:text-[10px] text-muted-gray leading-normal max-w-[150px] sm:max-w-none">
                    {isExpanded ? 'Active inventory loaded' : 'Click Inspect to view catalog'}
                  </span>

                  {/* Primary interactive trigger for "Click open more content" */}
                  <div className="flex gap-1.5 sm:gap-2.5">
                    <button
                      id="expand-more-content-btn"
                      onClick={() => setIsExpanded(!isExpanded)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl font-display font-bold text-[10px] uppercase tracking-wider transition-all ${
                        isExpanded
                          ? 'bg-white/5 border border-white/10 text-white'
                          : 'bg-primary hover:bg-primary/95 text-bgdark shadow-lg shadow-primary/10'
                      }`}
                    >
                      {isExpanded ? (
                        <>
                          <Minus size={12} />
                          <span>Close</span>
                        </>
                      ) : (
                        <>
                          <Plus size={12} />
                          <span>Inspect</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={activeCategory.path}
                      className="inline-flex items-center justify-center p-2 sm:p-3 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 text-white hover:text-primary hover:border-primary/20 transition-all"
                      title="View all details on division page"
                    >
                      <ExternalLink size={14} />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* EXPANDABLE MORE CONTENT DRAWER (Smooth animated container) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              id="expanded-showcase-content"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden bg-surface/50 border border-white/5 rounded-2xl"
            >
              <div className="p-4 sm:p-10 space-y-6 sm:space-y-8 text-left">
                
                {/* Mini inner header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4 sm:pb-5">
                  <div>
                    <span className="font-mono text-[8px] sm:text-[9px] uppercase text-primary tracking-widest">
                      DEPOT STOCK ENQUIRY
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-xl text-white">
                      Featured {activeCategory.name} Catalog
                    </h3>
                  </div>
                  <Link
                    to={activeCategory.path}
                    className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-primary hover:text-white transition-colors"
                  >
                    <span>Browse {activeCategory.categoryKey} store</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {activeCategory.featuredProducts.map((prod, pIdx) => (
                    <div 
                      key={pIdx}
                      className="bg-bgdark/60 border border-white/5 hover:border-white/10 rounded-xl p-4 sm:p-5 space-y-3 sm:space-y-4 transition-all"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <h4 className="font-display font-bold text-sm sm:text-base text-white">
                          {prod.name}
                        </h4>
                        <span className="font-mono text-[8px] sm:text-[9px] text-primary bg-primary/10 px-1.5 py-0.5 rounded shrink-0 uppercase tracking-wider">
                          In-Stock
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-muted leading-relaxed font-sans">
                        {prod.desc}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="font-mono text-[9px] sm:text-[10px] text-muted-gray uppercase">
                          Technical Spec:
                        </span>
                        <span className="font-mono text-[9px] sm:text-[10px] text-white bg-white/5 px-2 py-0.5 rounded">
                          {prod.spec}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct action panel */}
                <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 sm:p-6 flex flex-col md:flex-row gap-4 sm:gap-5 items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-sm sm:text-base text-primary">
                      Ready to request custom quantities or delivery?
                    </h4>
                    <p className="text-[11px] sm:text-xs text-muted leading-relaxed max-w-2xl">
                      Call our Nakedi Road technical representatives or send a WhatsApp list. We configure fittings, pipe dimensions, and bulk transport parameters instantly.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full md:w-auto shrink-0">
                    <a
                      href="tel:+2673191686"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary/95 text-bgdark font-display font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      <Phone size={12} />
                      <span>Call +267 319 1686</span>
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white font-display font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      <span>Submit Specs Online</span>
                    </Link>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
