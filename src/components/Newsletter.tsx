import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-20 bg-brand-pink relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-8 backdrop-blur-sm">
          <Mail size={40} className="text-white" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
          Get FREE Coloring Pages Every Week
        </h2>
        
        <p className="text-xl text-pink-100 font-medium mb-10 max-w-2xl mx-auto">
          Join our newsletter and receive a brand new printable activity sheet directly in your inbox every Sunday morning.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            required
            className="flex-1 px-6 py-4 rounded-full text-lg focus:outline-none focus:ring-4 focus:ring-white/50 border-0 shadow-xl text-brand-dark placeholder-gray-400"
          />
          <button 
            type="submit"
            className="bg-brand-dark hover:bg-black text-white font-black text-lg py-4 px-8 rounded-full shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <span>Subscribe</span>
            <Send size={20} />
          </button>
        </form>
        <p className="text-pink-100/80 text-sm mt-4">We respect your privacy. No spam ever.</p>
      </div>
    </section>
  );
}
