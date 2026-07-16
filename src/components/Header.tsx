import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingCart, Heart, BookOpen } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop Books', href: '#shop' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-brand-blue text-white p-1.5 rounded-xl group-hover:rotate-12 transition-transform">
            <BookOpen size={24} />
          </div>
          <span className="font-black text-2xl tracking-tight text-brand-dark">Kids<span className="text-brand-orange">Books</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-gray-600 font-bold hover:text-brand-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-600 hover:text-brand-pink transition-colors relative">
            <Heart size={24} />
            <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="text-gray-600 hover:text-brand-blue transition-colors relative">
            <ShoppingCart size={24} />
            <span className="absolute -top-1 -right-1 bg-brand-blue text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </button>
          <a href="#shop" className="bg-brand-orange hover:bg-orange-500 text-white font-bold py-2.5 px-6 rounded-full shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5">
            Get 20% Off
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-800 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4 shadow-xl">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-gray-800 p-2 border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex justify-between items-center p-2 pt-4">
                <div className="flex gap-4">
                  <button className="text-gray-600 flex items-center gap-2 font-bold">
                    <Heart size={20} /> Wishlist
                  </button>
                  <button className="text-gray-600 flex items-center gap-2 font-bold">
                    <ShoppingCart size={20} /> Cart (2)
                  </button>
                </div>
              </div>
              <a href="#shop" onClick={() => setMobileMenuOpen(false)} className="bg-brand-orange text-white text-center font-bold py-3 px-6 rounded-full shadow-lg shadow-orange-200 mt-2">
                Shop Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
