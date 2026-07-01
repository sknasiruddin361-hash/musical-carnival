import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    name: 'Islamic Clothing',
    count: '120+ Products',
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1934&auto=format&fit=crop',
    color: 'bg-emerald-50',
    slug: 'clothing'
  },
  {
    name: 'Premium Attar',
    count: '45+ Products',
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=1935&auto=format&fit=crop',
    color: 'bg-amber-50',
    slug: 'attar'
  },
  {
    name: 'Quran & Books',
    count: '200+ Products',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1974&auto=format&fit=crop',
    color: 'bg-blue-50',
    slug: 'books'
  },
  {
    name: 'Prayer Essentials',
    count: '80+ Products',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-rose-50',
    slug: 'prayer'
  }
];

export default function CategorySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-emerald-700 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Collections</span>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Shop by Category</h2>
          </div>
          <button className="flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors">
            View All Categories
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.a
              key={category.name}
              href={`/category/${category.slug}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative h-80 rounded-[40px] overflow-hidden ${category.color} border border-slate-100 hover:border-emerald-200 transition-all duration-500`}
            >
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{category.name}</h3>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{category.count}</span>
                </div>
                
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-xl shadow-slate-200/50 group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300">
                  <ArrowRight size={20} />
                </div>
              </div>

              <div className="absolute bottom-0 right-0 w-48 h-48 translate-x-4 translate-y-4 group-hover:scale-110 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-700">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover rounded-tl-[40px] shadow-2xl"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
