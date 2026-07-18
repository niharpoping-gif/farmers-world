import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Check, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Contact: React.FC = () => {
  const location = useLocation();
  
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check router state for product pre-population
  useEffect(() => {
    if (location.state && typeof location.state === 'object') {
      const stateObj = location.state as { productName?: string; productCategory?: string };
      if (stateObj.productName) {
        setMessage(`Hello Farmers World, I would like to request technical specifications and a custom price quote for: "${stateObj.productName}". Please advise on availability at your Nakedi Road store.`);
      }
      if (stateObj.productCategory) {
        setCategory(stateObj.productCategory);
      }
    }
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Submission
    setTimeout(() => {
      console.log('--- FARMERS WORLD CONTACT SUBMISSION ---');
      console.log('Name:', name);
      console.log('Phone:', phone);
      console.log('Email:', email);
      console.log('Category:', category);
      console.log('Message:', message);
      console.log('----------------------------------------');

      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form
      setName('');
      setPhone('');
      setEmail('');
      setCategory('general');
      setMessage('');
    }, 1200);
  };

  return (
    <div id="contact-page-root" className="bg-bgdark text-white min-h-screen">
      
      {/* Hero Header */}
      <section className="bg-bgdark text-white py-16 lg:py-20 text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3ddc9710_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <span className="font-mono text-[10px] text-primary uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-block">
            Get In Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Contact <span className="text-primary">Our Store</span>
          </h1>
          <p className="text-muted text-base sm:text-lg max-w-2xl leading-relaxed">
            Have questions about solar pump heads, seed spacing, bulk compound fertilizers, or walk-behind tiller spare parts? 
            Call our Nakedi Road team, send us an email, or submit the enquiry form below.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16 lg:py-24 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Direct Info Cards & Map */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Core Store Location Card */}
              <div className="bg-surface border border-white/5 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white pb-3 border-b border-white/5">
                  Farmers World Depot
                </h2>

                <ul className="space-y-5 text-sm">
                  <li className="flex gap-4 items-start">
                    <MapPin className="text-primary shrink-0 mt-0.5" size={20} />
                    <div>
                      <span className="block font-semibold text-white">Physical Address</span>
                      <span className="block text-muted text-xs sm:text-sm mt-0.5 leading-relaxed">
                        Plot 6382/C, Nakedi Road,<br />
                        Broadhurst Industrial, Gaborone, Botswana
                      </span>
                    </div>
                  </li>

                  <li className="flex gap-4 items-start">
                    <Phone className="text-primary shrink-0 mt-0.5" size={20} />
                    <div>
                      <span className="block font-semibold text-white">Advisory Store Line</span>
                      <a href="tel:+2673191686" className="block text-primary font-mono text-sm sm:text-base mt-0.5 hover:underline">
                        +267 319 1686
                      </a>
                      <span className="block text-white/50 text-[10px] mt-0.5">Click to call directly from mobile</span>
                    </div>
                  </li>

                  <li className="flex gap-4 items-start">
                    <Mail className="text-primary shrink-0 mt-0.5" size={20} />
                    <div>
                      <span className="block font-semibold text-white">Enquiries Email</span>
                      <a href="mailto:info@farmersworld.farm" className="block text-muted text-sm mt-0.5 hover:text-primary hover:underline font-mono">
                        info@farmersworld.farm
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4 items-start">
                    <Clock className="text-secondary shrink-0 mt-0.5" size={20} />
                    <div>
                      <span className="block font-semibold text-white">Working Depot Hours</span>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted mt-1 font-sans">
                        <span>Monday - Friday</span>
                        <span className="text-white font-medium">07:30 - 17:00</span>
                        <span>Saturday</span>
                        <span className="text-white font-medium">08:00 - 13:00</span>
                        <span>Sunday & Holidays</span>
                        <span className="text-secondary font-medium">Closed</span>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Custom WhatsApp Action Card */}
              <div className="bg-emerald-950/10 border border-emerald-500/10 text-white rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-center justify-between hover:border-emerald-500/20 transition-all">
                <div className="flex gap-4 items-start text-left">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <MessageSquare size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-emerald-400">
                      Chat on WhatsApp
                    </h3>
                    <p className="text-xs text-muted leading-relaxed font-sans">
                      Prefer messaging? Text our Nakedi Road team for fast stock updates and mobile snapshots of machinery.
                    </p>
                  </div>
                </div>
                
                <a
                  href="https://wa.me/2673191686"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-display font-bold text-xs uppercase tracking-wider shadow-md transition-all shrink-0 active:scale-95"
                >
                  <span>WhatsApp Us</span>
                </a>
              </div>

            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7">
              <div className="bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="mb-6 pb-4 border-b border-white/5 relative z-10">
                  <h2 className="font-display font-bold text-2xl text-white">
                    Technical Specifications Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                    Submit your field details and required specs. Our agronomists will design a custom proposal and call you back.
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-6 text-center space-y-4 relative z-10"
                    >
                      <div className="w-12 h-12 bg-emerald-500 text-bgdark rounded-full flex items-center justify-center mx-auto shadow-md">
                        <Check size={24} strokeWidth={3} />
                      </div>
                      <h3 className="font-display font-bold text-lg text-emerald-400">
                        Enquiry Transmitted Successfully
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-200 leading-relaxed font-sans max-w-md mx-auto">
                        Mamele! Your details have been delivered directly to our Broadhurst Industrial depot. 
                        A Farmers World consultant will review your specifications and contact you shortly by telephone.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="inline-flex px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs uppercase tracking-widest transition-colors"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                      
                      {/* Name & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block font-mono text-[10px] text-muted uppercase tracking-widest">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Thabo Molefe"
                            className="w-full px-4 py-3 rounded-xl bg-bgdark/50 border border-white/10 focus:border-primary focus:outline-none text-sm transition-all text-white placeholder-white/20 font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block font-mono text-[10px] text-muted uppercase tracking-widest">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. +267 71 234 567"
                            className="w-full px-4 py-3 rounded-xl bg-bgdark/50 border border-white/10 focus:border-primary focus:outline-none text-sm transition-all text-white placeholder-white/20 font-sans"
                          />
                        </div>
                      </div>

                      {/* Email & Category */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block font-mono text-[10px] text-muted uppercase tracking-widest">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. thabo@growers.co.bw"
                            className="w-full px-4 py-3 rounded-xl bg-bgdark/50 border border-white/10 focus:border-primary focus:outline-none text-sm transition-all text-white placeholder-white/20 font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block font-mono text-[10px] text-muted uppercase tracking-widest">
                            Required Product Division *
                          </label>
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-bgdark/50 border border-white/10 focus:border-primary focus:outline-none text-sm transition-all text-white font-sans"
                          >
                            <option value="general" className="bg-bgdark text-white font-sans">General Advisory</option>
                            <option value="tools" className="bg-bgdark text-white font-sans">Tools & Hardware</option>
                            <option value="irrigation" className="bg-bgdark text-white font-sans">Irrigation Systems</option>
                            <option value="inputs" className="bg-bgdark text-white font-sans">Seeds & Crop Inputs</option>
                            <option value="machinery" className="bg-bgdark text-white font-sans">Machinery & Spares</option>
                            <option value="training" className="bg-bgdark text-white font-sans">Broadhurst Training Workshops</option>
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <label className="block font-mono text-[10px] text-muted uppercase tracking-widest">
                          Provide Field Specs, Acreage or Question *
                        </label>
                        <textarea
                          required
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your soil type, borehole yield, or specific machine codes so our in-store agronomist can prepare your technical answers..."
                          className="w-full px-4 py-3 rounded-xl bg-bgdark/50 border border-white/10 focus:border-primary focus:outline-none text-sm transition-all text-white placeholder-white/20 font-sans resize-y leading-relaxed"
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-primary hover:bg-primary/90 text-bgdark font-display font-bold text-sm tracking-widest uppercase shadow-md transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-4 h-4 border-2 border-bgdark border-t-transparent rounded-full animate-spin" />
                              <span>Transmitting Specs...</span>
                            </>
                          ) : (
                            <>
                              <Send size={15} />
                              <span>Transmit Enquiry</span>
                            </>
                          )}
                        </button>
                      </div>

                    </form>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Embedded Location Map Section */}
      <section className="bg-bgdark text-white py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
              Physical Navigation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Visit Plot 6382/C Nakedi Road
            </h2>
            <p className="text-muted text-xs sm:text-sm font-sans leading-relaxed">
              We are located in Broadhurst Industrial Area, Gaborone. Look for the bright Farmers World signage immediately off Nakedi Road. 
              Ample secure truck parking is available for direct machinery loading.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-surface h-[380px] w-full shadow-2xl relative max-w-5xl mx-auto">
            <iframe
              title="Farmers World Nakedi Road Gaborone Depot Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3643.9069153099955!2d25.92212907534433!3d-24.611364578103323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ebbe149a43a0e4d%3A0xe67ca54bf38f8f2e!2sNakedi%20Rd%2C%20Gaborone!5e0!3m2!1sen!2sbw!4v1700000000000!5m2!1sen!2sbw"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

    </div>
  );
};
