import { Heart, Star, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const hasDiscount = product.discountPrice && parseFloat(product.discountPrice.toString()) < parseFloat(product.price.toString());
  const discountPercent = hasDiscount 
    ? Math.round((1 - parseFloat(product.discountPrice!.toString()) / parseFloat(product.price.toString())) * 100)
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-emerald-100 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-500"
    >
      {/* Image Container */}
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-slate-100">
        <img 
          src={product.images[0] || 'https://images.unsplash.com/photo-1590004953392-5aba2e78636b?q=80&w=2000&auto=format&fit=crop'} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNewArrival && (
            <span className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-600 hover:bg-emerald-600 hover:text-white transition-all shadow-xl">
            <Heart size={18} />
          </button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-slate-900 hover:bg-emerald-700 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl"
          >
            <Plus size={18} />
            Quick Add
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-200"} 
            />
          ))}
          <span className="text-[10px] text-slate-400 font-bold ml-1">({product.reviewCount})</span>
        </div>
        
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors truncate">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-emerald-700">
            ₹{product.discountPrice ? parseFloat(product.discountPrice.toString()).toFixed(2) : parseFloat(product.price.toString()).toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-slate-400 line-through">
              ₹{parseFloat(product.price.toString()).toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
