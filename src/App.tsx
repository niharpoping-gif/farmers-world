/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Ticker } from './components/Ticker';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Tools } from './pages/Tools';
import { Irrigation } from './pages/Irrigation';
import { Inputs } from './pages/Inputs';
import { Machinery } from './pages/Machinery';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// ScrollToTop component reset view on navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      
      {/* Dynamic Seasonal stock & weather advice Marquee ticker */}
      <Ticker />

      {/* Sticky Blur Backdrop Navigation Header */}
      <Header />

      {/* Routing Surface */}
      <main className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/irrigation" element={<Irrigation />} />
          <Route path="/inputs" element={<Inputs />} />
          <Route path="/machinery" element={<Machinery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Footer with Gaborone Maps Embed and full address layout */}
      <Footer />
    </Router>
  );
}
