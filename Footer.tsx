import { Instagram, Facebook, Mail, Phone, MapPin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                <span className="font-bold text-xl">NR</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">NR Islamic Shop</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium destination for high-quality Islamic products. From elegant clothing to artisan attars and spiritual essentials.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Shop Categories</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Islamic Clothing</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Attar & Fragrances</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Prayer Essentials</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Islamic Books & Quran</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Home Decor</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Customer Service</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Order Tracking</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex gap-3 text-slate-400 text-sm">
                <MapPin size={20} className="text-emerald-500 shrink-0" />
                <span>Rampurhat, Birbhum, West Bengal, India</span>
              </div>
              <div className="flex gap-3 text-slate-400 text-sm">
                <Phone size={20} className="text-emerald-500 shrink-0" />
                <div className="flex flex-col">
                  <span>+91 7047461594</span>
                  <span className="text-[10px] uppercase font-bold text-emerald-600">Maulana Nasiruddin Rizvi</span>
                </div>
              </div>
              <div className="flex gap-3 text-slate-400 text-sm">
                <Mail size={20} className="text-emerald-500 shrink-0" />
                <span>contact@nrislamicshop.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs text-center md:text-left">
            © 2026 NR Islamic Shop. All rights reserved. Designed for spiritual excellence.
          </p>
          <div className="flex gap-6 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
