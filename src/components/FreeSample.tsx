import { motion } from 'motion/react';
import { Download, Sparkles } from 'lucide-react';

export default function FreeSample() {
  return (
    <section id="sample" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-brand-blue rounded-[3rem] p-8 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Decorative shapes */}
          <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-80 h-80 bg-brand-pink opacity-20 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="bg-white/20 p-4 rounded-3xl mb-6 backdrop-blur-sm inline-block">
              <Sparkles size={40} className="text-white" />
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Try Before You Buy!
            </h2>
            
            <p className="text-xl text-blue-100 font-medium mb-10">
              Not sure yet? Download a free sample page right now. No credit card required. Just print and see how much your kids love it.
            </p>
            
            <button className="bg-white hover:bg-brand-yellow text-brand-dark hover:text-brand-dark font-black text-xl py-5 px-10 rounded-full shadow-[0_10px_30px_rgba(255,255,255,0.3)] transition-all hover:-translate-y-2 flex items-center gap-3">
              <Download size={24} />
              Download Free Sample
            </button>
            <p className="text-blue-100 text-sm mt-4 opacity-80">Instant PDF download (2.4 MB)</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
