import { motion } from 'motion/react';
import { BookImage, CreditCard, Download, Smile } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <BookImage size={40} className="text-white" />,
      title: "Choose Your Book",
      description: "Browse our collection and pick the perfect theme for your child.",
      color: "bg-brand-blue"
    },
    {
      icon: <CreditCard size={40} className="text-white" />,
      title: "Secure Payment",
      description: "Pay safely with any major credit card or PayPal.",
      color: "bg-brand-orange"
    },
    {
      icon: <Download size={40} className="text-white" />,
      title: "Instant Download",
      description: "Get immediate access to your high-quality PDF files.",
      color: "bg-brand-green"
    },
    {
      icon: <Smile size={40} className="text-white" />,
      title: "Print & Enjoy",
      description: "Print at home as many times as you like. Let the fun begin!",
      color: "bg-brand-pink"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
            How It <span className="text-brand-blue">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-1 bg-gray-200 rounded-full z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-xl border-4 border-white ${step.color} relative`}>
                {step.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-dark text-white font-black rounded-full flex items-center justify-center text-sm border-2 border-white">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-2">{step.title}</h3>
              <p className="text-gray-600 px-4">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
