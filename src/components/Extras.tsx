import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ArrowUp, X, ShoppingBag } from 'lucide-react';
import { products } from '../data';

export default function Extras() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasShownExitIntent, setHasShownExitIntent] = useState(false);
  const [recentPurchase, setRecentPurchase] = useState<any>(null);

  // Scroll listener for back to top
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Exit intent logic (mouse leave window)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitIntent) {
        setShowExitIntent(true);
        setHasShownExitIntent(true);
      }
    };
    
    // Fallback timer for mobile/no-mouse
    const timer = setTimeout(() => {
      if (!hasShownExitIntent) {
        setShowExitIntent(true);
        setHasShownExitIntent(true);
      }
    }, 30000); // 30 seconds

    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasShownExitIntent]);

  // Simulated recent purchases
  useEffect(() => {
    const simulatePurchases = () => {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const names = ["Emma", "Liam", "Olivia", "Noah", "Ava", "Sophia", "Jackson", "Isabella"];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const times = ["Just now", "2 mins ago", "5 mins ago"];
      const randomTime = times[Math.floor(Math.random() * times.length)];

      setRecentPurchase({
        name: randomName,
        product: randomProduct.title,
        time: randomTime,
        image: randomProduct.image
      });

      // Hide after 5 seconds
      setTimeout(() => {
        setRecentPurchase(null);
      }, 5000);
    };

    // First purchase notification after 15 seconds
    const firstTimer = setTimeout(simulatePurchases, 15000);
    
    // Then every 45-60 seconds
    const interval = setInterval(() => {
      simulatePurchases();
    }, 45000 + Math.random() * 15000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, []);


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a 
        href="#"
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute left-full ml-3 bg-white text-gray-800 text-sm font-bold py-1 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Need help?
        </span>
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed bottom-6 right-6 z-40"
          >
            <button 
              onClick={scrollToTop}
              className="bg-brand-dark text-white p-4 rounded-full shadow-lg hover:bg-brand-blue transition-colors flex items-center justify-center"
              aria-label="Back to top"
            >
              <ArrowUp size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent Purchase Toast */}
      <AnimatePresence>
        {recentPurchase && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-6 z-40 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 max-w-sm pointer-events-none"
          >
            <div className="w-12 h-16 rounded overflow-hidden flex-shrink-0">
              <img src={recentPurchase.image} alt="Product" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm text-gray-800">
                <span className="font-bold">{recentPurchase.name}</span> purchased
              </p>
              <p className="text-sm font-bold text-brand-blue truncate max-w-[200px]">
                {recentPurchase.product}
              </p>
              <p className="text-xs text-gray-500 mt-1">{recentPurchase.time}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitIntent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
              onClick={() => setShowExitIntent(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-lg bg-white rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setShowExitIntent(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-brand-dark transition-colors bg-white/50 backdrop-blur-md rounded-full p-1"
              >
                <X size={24} />
              </button>
              
              <div className="bg-gradient-to-r from-brand-yellow to-brand-orange p-8 text-center text-white relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
                <h3 className="text-3xl font-black mb-2 relative z-10">Wait! Don't leave empty handed.</h3>
                <p className="text-orange-50 font-medium relative z-10">Here is a special gift just for you.</p>
              </div>
              
              <div className="p-8 text-center bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                <div className="inline-flex items-center justify-center p-4 bg-brand-pink/10 rounded-full mb-4">
                  <ShoppingBag size={40} className="text-brand-pink" />
                </div>
                
                <h4 className="text-2xl font-black text-brand-dark mb-4">
                  Get <span className="text-brand-pink">20% OFF</span> Your First Order
                </h4>
                
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 mb-6 bg-gray-50 relative group cursor-pointer hover:border-brand-blue hover:bg-blue-50 transition-colors">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-wider block mb-1">Use Code at Checkout</span>
                  <span className="text-3xl font-black tracking-widest text-brand-dark group-hover:text-brand-blue transition-colors">KIDS20</span>
                </div>
                
                <button 
                  onClick={() => setShowExitIntent(false)}
                  className="w-full bg-brand-dark hover:bg-black text-white font-black text-lg py-4 px-8 rounded-full transition-transform hover:-translate-y-1 shadow-lg"
                >
                  Apply Discount Now
                </button>
                
                <button 
                  onClick={() => setShowExitIntent(false)}
                  className="mt-4 text-gray-400 hover:text-gray-600 font-bold text-sm underline decoration-2 underline-offset-4"
                >
                  No thanks, I'll pay full price
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
