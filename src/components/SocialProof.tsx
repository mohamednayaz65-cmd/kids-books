import { motion } from 'motion/react';
import { DownloadCloud, Star, Users } from 'lucide-react';

export default function SocialProof() {
  return (
    <section className="py-16 bg-brand-dark relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-700 text-white text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center py-4"
          >
            <div className="bg-white/10 p-4 rounded-2xl mb-4">
              <DownloadCloud size={32} className="text-brand-blue" />
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-2">10,000+</h3>
            <p className="text-gray-400 font-bold tracking-wide uppercase">Downloads</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center py-4"
          >
            <div className="bg-white/10 p-4 rounded-2xl mb-4">
              <Star size={32} className="text-brand-yellow" />
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-2 flex items-baseline justify-center gap-1">
              4.9<span className="text-2xl text-brand-yellow">★</span>
            </h3>
            <p className="text-gray-400 font-bold tracking-wide uppercase">Customer Rating</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center py-4"
          >
            <div className="bg-white/10 p-4 rounded-2xl mb-4">
              <Users size={32} className="text-brand-pink" />
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-2">Thousands</h3>
            <p className="text-gray-400 font-bold tracking-wide uppercase">Of Happy Parents</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
