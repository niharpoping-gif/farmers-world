import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/tools', label: 'Tools' },
  { path: '/irrigation', label: 'Irrigation' },
  { path: '/inputs', label: 'Inputs' },
  { path: '/machinery', label: 'Machinery' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' }
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full bg-bgdark/90 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary flex items-center justify-center font-display font-extrabold text-bgdark text-base sm:text-xl tracking-tight transition-transform duration-300 group-hover:scale-105">
              FW
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm sm:text-lg tracking-tight leading-none text-white group-hover:text-primary transition-colors duration-200">
                FARMERS WORLD
              </span>
              <span className="font-mono text-[8px] sm:text-[9px] text-muted tracking-widest uppercase mt-0.5">
                Gaborone, Botswana
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary'
                    : 'text-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Call / Action elements */}
          <div className="hidden sm:flex items-center gap-6">
            <a
              href="tel:+2673191686"
              className="flex items-center gap-2 text-sm font-mono text-white/95 hover:text-primary transition-colors duration-150"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <Phone size={14} className="text-primary" />
              <span>+267 319 1686</span>
            </a>
            <a
              href="tel:+2673191686"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-bgdark font-display font-bold text-sm tracking-tight transition-all duration-200 active:scale-95 shadow-md shadow-primary/20 hover:shadow-primary/35"
            >
              <span>Call Now</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Mobile Phone Link + Hamburger button */}
          <div className="flex items-center gap-4 lg:hidden">
            <a
              href="tel:+2673191686"
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-white/10 text-primary hover:bg-white/5 transition-all duration-200"
              aria-label="Call Farmers World"
            >
              <Phone size={16} />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-11 h-11 rounded-xl bg-surface border border-white/10 text-white hover:text-primary hover:bg-white/5 transition-all duration-200"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-in Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-20 bg-bgdark/98 backdrop-blur-lg z-30 lg:hidden flex flex-col justify-between border-t border-white/10 shadow-2xl max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="px-5 py-5 space-y-4">
              <span className="block font-mono text-[9px] uppercase text-muted tracking-widest border-b border-white/10 pb-1.5">
                NAVIGATION MENU
              </span>
              <nav className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block py-1.5 text-lg font-display font-semibold tracking-tight transition-colors duration-200 ${
                      isActive(link.path)
                        ? 'text-primary pl-2.5 border-l-2 border-primary'
                        : 'text-muted hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="p-4 bg-surface border-t border-white/10 space-y-3">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[8px] uppercase text-muted tracking-widest">
                  OUR DEPOT DIRECT LINE
                </span>
                <a
                  href="tel:+2673191686"
                  className="flex items-center gap-2 text-base font-mono text-white hover:text-primary transition-colors duration-150"
                >
                  <Phone size={14} className="text-primary" />
                  <span>+267 319 1686</span>
                </a>
              </div>

              <a
                href="tel:+2673191686"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-bgdark font-display font-bold text-sm tracking-tight shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all duration-150"
              >
                <span>Call Store Now</span>
                <ArrowRight size={14} />
              </a>

              <div className="text-center">
                <span className="font-mono text-[9px] text-muted block max-w-xs mx-auto leading-normal">
                  Plot 6382/C, Nakedi Rd, Broadhurst Industrial, Gaborone
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
