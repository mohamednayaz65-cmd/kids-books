import { motion } from 'motion/react';
import { products } from '../data';
import { ShoppingCart, Eye, Star } from 'lucide-react';

export default function Featured() {
  return (
    <section id="shop" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">
            Bestselling <span className="text-brand-orange">Collections</span>
          </h2>
          <p className="text-xl text-gray-600 font-medium">
            Beautiful, printable coloring books designed to spark imagination and creativity in every child.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              {/* Product Image Area */}
              <div className={`relative h-64 ${product.color} p-6 flex items-center justify-center overflow-hidden`}>
                {/* Decorative background shapes */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full mix-blend-overlay filter blur-xl transform translate-x-10 -translate-y-10"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full filter blur-lg transform -translate-x-5 translate-y-5"></div>
                
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="relative z-10 w-44 h-56 object-cover rounded-lg shadow-2xl group-hover:scale-105 transition-transform duration-500 origin-bottom"
                />
                
                {/* Quick actions overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                  <button className="bg-white text-brand-dark p-3 rounded-full hover:bg-brand-blue hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
                    <Eye size={20} />
                  </button>
                  <button className="bg-brand-orange text-white p-3 rounded-full hover:bg-orange-600 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-brand-dark leading-tight">{product.title}</h3>
                  <span className="text-xl font-black text-brand-blue">${product.price}</span>
                </div>
                
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center gap-4 text-sm font-bold text-gray-700 mb-6">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Ages {product.ageGroup}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">{product.pages} Pages</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-brand-yellow text-brand-yellow" />
                    <span className="font-bold">{product.rating}</span>
                  </div>
                  
                  <button className="bg-brand-dark text-white hover:bg-brand-blue px-5 py-2.5 rounded-full font-bold transition-colors flex items-center gap-2 text-sm">
                    Buy Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
