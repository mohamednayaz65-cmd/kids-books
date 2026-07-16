import { motion } from 'motion/react';
import { Palette, MonitorOff, Puzzle, BrainCircuit, Sparkles, Home, Printer, DownloadCloud } from 'lucide-react';

export default function WhyUs() {
  const benefits = [
    { icon: <Palette size={32} />, title: 'Improve Creativity', color: 'text-brand-pink', bg: 'bg-pink-100' },
    { icon: <MonitorOff size={32} />, title: 'Reduce Screen Time', color: 'text-brand-blue', bg: 'bg-blue-100' },
    { icon: <Puzzle size={32} />, title: 'Fine Motor Skills', color: 'text-brand-orange', bg: 'bg-orange-100' },
    { icon: <BrainCircuit size={32} />, title: 'Improve Focus', color: 'text-brand-green', bg: 'bg-green-100' },
    { icon: <Sparkles size={32} />, title: 'Boost Confidence', color: 'text-brand-yellow', bg: 'bg-yellow-100' },
    { icon: <Home size={32} />, title: 'Easy Home Learning', color: 'text-indigo-500', bg: 'bg-indigo-100' },
    { icon: <Printer size={32} />, title: 'Unlimited Printing', color: 'text-teal-500', bg: 'bg-teal-100' },
    { icon: <DownloadCloud size={32} />, title: 'Instant Download', color: 'text-rose-500', bg: 'bg-rose-100' },
  ];

  return (
    <section className="py-20 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
            Why Parents <span className="text-brand-pink">Love Us</span> ❤️
          </h2>
          <p className="text-xl text-gray-600 font-medium">
            More than just coloring books. It's a tool for development, creativity, and bonding.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-shadow flex flex-col items-center text-center group border border-gray-100"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:rotate-6 ${benefit.bg} ${benefit.color}`}>
                {benefit.icon}
              </div>
              <h3 className="font-bold text-gray-800 text-lg leading-tight">{benefit.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
