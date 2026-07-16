import { motion } from 'motion/react';
import { Star, ShieldCheck, Download, Printer, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-20 left-[-10%] w-72 h-72 bg-brand-pink/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-20 right-[-10%] w-72 h-72 bg-brand-yellow/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-brand-blue/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-brand-orange font-bold text-sm mb-6">
              <Star size={16} className="fill-brand-orange text-brand-orange" />
              Over 10,000+ Happy Parents
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-brand-dark leading-tight mb-6">
              Turn Screen Time into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-green">Creative Learning!</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 font-medium max-w-2xl mx-auto lg:mx-0">
              Printable Coloring Books loved by thousands of parents. Fun, educational, and perfect for home learning.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a href="#shop" className="w-full sm:w-auto bg-brand-orange hover:bg-orange-500 text-white font-black text-lg py-4 px-8 rounded-full shadow-[0_10px_20px_rgba(251,146,60,0.3)] transition-all hover:-translate-y-1 text-center">
                🛒 Shop Now
              </a>
              <a href="#sample" className="w-full sm:w-auto bg-white border-2 border-gray-200 hover:border-brand-blue hover:text-brand-blue text-gray-700 font-black text-lg py-4 px-8 rounded-full transition-all text-center">
                🎁 Free Sample
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
              <div className="flex flex-col items-center lg:items-start gap-1">
                <Download size={24} className="text-brand-blue" />
                <span className="text-sm font-bold text-gray-700">Instant PDF Download</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-1">
                <Printer size={24} className="text-brand-pink" />
                <span className="text-sm font-bold text-gray-700">Print Unlimited Times</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-1">
                <Heart size={24} className="text-brand-green" />
                <span className="text-sm font-bold text-gray-700">Safe for Kids</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-1">
                <ShieldCheck size={24} className="text-brand-yellow" />
                <span className="text-sm font-bold text-gray-700">Secure Payment</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 relative w-full max-w-lg lg:max-w-none"
          >
            <div className="relative rounded-[2.5rem] bg-gradient-to-tr from-brand-blue/20 to-brand-pink/20 p-4 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1000&h=800" 
                alt="Happy family coloring together" 
                className="rounded-[2rem] object-cover w-full h-auto"
              />
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border-4 border-brand-yellow/20"
              >
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-brand-yellow text-brand-yellow" />)}
                </div>
                <p className="font-bold text-sm text-gray-800">"Kids love it!"</p>
              </motion.div>
              
              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border-4 border-brand-blue/20 flex items-center gap-3"
              >
                <div className="bg-green-100 p-2 rounded-full">
                  <Download size={20} className="text-brand-green" />
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-800">10k+ Downloads</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
