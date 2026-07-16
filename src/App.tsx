/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Featured from './components/Featured';
import WhyUs from './components/WhyUs';
import HowItWorks from './components/HowItWorks';
import SpecialOffer from './components/SpecialOffer';
import SocialProof from './components/SocialProof';
import Testimonials from './components/Testimonials';
import FreeSample from './components/FreeSample';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Extras from './components/Extras';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-dark overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Featured />
        <WhyUs />
        <HowItWorks />
        <SpecialOffer />
        <SocialProof />
        <Testimonials />
        <FreeSample />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <Extras />
    </div>
  );
}
