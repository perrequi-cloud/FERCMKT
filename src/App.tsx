/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandsMarquee } from './components/BrandsMarquee';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Packages } from './components/Packages';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandsMarquee />
        <Services />
        <Portfolio />
        <About />
        <Packages />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
