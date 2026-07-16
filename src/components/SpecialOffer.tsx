import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Gift } from 'lucide-react';

export default function SpecialOffer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-brand-yellow via-brand-orange to-brand-pink rounded-3xl p-1 shadow-2xl relative overflow-hidden"
        >
          {/* Animated sparkles background could go here */}
          <div className="bg-white rounded-[1.4rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-yellow/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 font-bold px-4 py-1.5 rounded-full text-sm mb-4">
                🎉 LIMITED TIME OFFER
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-2">
                BUY 2 BOOKS
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-pink mb-4">
                GET 1 FREE!
              </h3>
              <p className="text-lg text-gray-600 font-medium">
                Add 3 books to your cart and the discount will be applied automatically.
              </p>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6 bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm w-full md:w-auto">
              <p className="font-bold text-gray-500 uppercase tracking-widest text-sm">Offer Ends In:</p>
              
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-2xl font-black text-brand-dark shadow-sm">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <span className="text-xs font-bold text-gray-400 mt-2">HOURS</span>
                </div>
                <div className="text-2xl font-black text-gray-300 mt-3">:</div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-2xl font-black text-brand-dark shadow-sm">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <span className="text-xs font-bold text-gray-400 mt-2">MINS</span>
                </div>
                <div className="text-2xl font-black text-gray-300 mt-3">:</div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-2xl font-black text-brand-orange shadow-sm animate-pulse">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <span className="text-xs font-bold text-gray-400 mt-2">SECS</span>
                </div>
              </div>

              <a href="#shop" className="w-full bg-brand-dark hover:bg-black text-white font-black py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-transform hover:scale-105">
                <Gift size={20} /> Claim Offer Now
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
