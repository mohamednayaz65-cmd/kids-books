import { BookOpen, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300 py-16 border-t-8 border-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="bg-brand-blue text-white p-1.5 rounded-xl">
                <BookOpen size={24} />
              </div>
              <span className="font-black text-2xl tracking-tight text-white">Kids<span className="text-brand-orange">Books</span></span>
            </a>
            <p className="text-gray-400 mb-6">
              Making learning fun and creative for children everywhere with high-quality, printable coloring and activity books.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Shop Books</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Free Sample</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Reviews</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-pink transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Printing Guide</a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-green transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Cookie Policy</a></li>
            </ul>
            <div className="mt-8">
              <p className="text-sm font-bold text-white mb-2">Secure Payments by</p>
              <div className="flex gap-2 opacity-70">
                {/* Simulated payment icons */}
                <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">VISA</div>
                <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">MC</div>
                <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">AMEX</div>
                <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold">PAYPAL</div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} KidsBooks. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Email Support: hello@kidsbooks.example.com
          </p>
        </div>
      </div>
    </footer>
  );
}
