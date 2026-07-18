import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-bgdark text-white border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-display font-extrabold text-bgdark text-lg">
                FW
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                FARMERS WORLD
              </span>
            </Link>
            <p className="text-sm text-muted font-sans leading-relaxed">
              Equipping Botswana’s growers with water-wise irrigation, drought-hardy inputs, and premium machinery since day one. Our mission is local food security and grower profitability.
            </p>
            <div className="pt-2">
              <span className="inline-block font-mono text-[10px] text-primary/80 uppercase tracking-widest bg-white/5 px-2.5 py-1 rounded">
                Plot 6382/C, Nakedi Rd
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
              Sitemap Links
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Home Dashboard</span>
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Tools & Hardware</span>
                </Link>
              </li>
              <li>
                <Link to="/irrigation" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Irrigation Systems</span>
                </Link>
              </li>
              <li>
                <Link to="/inputs" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Seeds & Crop Inputs</span>
                </Link>
              </li>
              <li>
                <Link to="/machinery" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Machinery & Spares</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>About Our Company</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors flex items-center gap-1.5 group">
                  <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                  <span>Contact & Enquiries</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>
                  Plot 6382/C, Nakedi Rd, Broadhurst Industrial, Gaborone, Botswana
                </span>
              </li>
              <li>
                <a href="tel:+2673191686" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Phone size={18} className="text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-mono text-sm">+267 319 1686</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@farmersworld.farm" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Mail size={18} className="text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-mono text-sm">info@farmersworld.farm</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-secondary shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="block font-medium text-white/90">Mon - Fri: 07:30 - 17:00</span>
                  <span className="block text-muted">Sat: 08:00 - 13:00 | Sun: Closed</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Map */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white">
              Our Location Depot
            </h3>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-surface h-[160px] relative">
              <iframe
                title="Farmers World Gaborone Store Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3643.9069153099955!2d25.92212907534433!3d-24.611364578103323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ebbe149a43a0e4d%3A0xe67ca54bf38f8f2e!2sNakedi%20Rd%2C%20Gaborone!5e0!3m2!1sen!2sbw!4v1700000000000!5m2!1sen!2sbw"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <span className="block text-center text-[10px] font-mono text-muted">
              Broadhurst Industrial, Gaborone
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {currentYear} Farmers World. All rights reserved.</p>
          <div className="flex gap-6 font-mono text-[10px]">
            <a href="tel:+2673191686" className="hover:text-primary transition-colors">CALL +267 319 1686</a>
            <span className="text-white/10">|</span>
            <a href="mailto:info@farmersworld.farm" className="hover:text-primary transition-colors">EMAIL ADVISORS</a>
            <span className="text-white/10">|</span>
            <span className="text-muted/85">GABORONE, BOTSWANA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
