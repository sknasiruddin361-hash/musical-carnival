import { useState, useEffect } from 'react';
import { ShieldCheck, Truck, RotateCcw, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('/api/products?featured=true');
        if (response.ok) {
          const data = await response.json();
          setFeaturedProducts(data);
        }
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const trustBadges = [
    { icon: <Truck size={32} />, title: 'Fast Delivery', desc: 'Secure shipping across India' },
    { icon: <ShieldCheck size={32} />, title: 'Secure Payment', desc: '100% protected transactions' },
    { icon: <RotateCcw size={32} />, title: 'Easy Returns', desc: '7-day hassle-free returns' },
    { icon: <Clock size={32} />, title: '24/7 Support', desc: 'Dedicated customer care' },
  ];

  return (
    <main>
      <Hero />
      
      {/* Trust Badges */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-16 h-16 bg-slate-50 text-emerald-700 rounded-2xl flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300">
                  {badge.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{badge.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategorySection />
      
      {/* Featured Products */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-700 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Handpicked</span>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Featured Products</h2>
            <p className="text-slate-500 max-w-lg mx-auto">
              Explore our most loved and premium selection of Islamic essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="h-[400px] bg-slate-200 rounded-3xl animate-pulse" />
              ))
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Newsletter / Contact Promo */}
      <section className="py-24 bg-emerald-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 opacity-50" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Need help finding the right product?</h2>
          <p className="text-emerald-100/70 mb-10 text-lg">
            Our expert Maulana Nasiruddin Rizvi is available for personal consultation and guidance on all Islamic products.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href="tel:+917047461594" 
              className="w-full sm:w-auto bg-white text-emerald-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl active:scale-95"
            >
              Call: +91 7047461594
            </a>
            <a 
              href="https://wa.me/917047461594" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl active:scale-95 border border-emerald-500"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
