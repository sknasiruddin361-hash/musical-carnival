import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, Heart, Share2, Plus, Minus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${slug}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
        }
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return <div className="min-h-screen pt-40 text-center">Product not found</div>;
  }

  const hasDiscount = product.discountPrice && parseFloat(product.discountPrice.toString()) < parseFloat(product.price.toString());

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[4/5] bg-slate-100 rounded-[40px] overflow-hidden shadow-2xl relative"
            >
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <div className="absolute top-8 left-8 bg-emerald-600 text-white px-6 py-2 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl">
                  Save {Math.round((1 - parseFloat(product.discountPrice!.toString()) / parseFloat(product.price.toString())) * 100)}%
                </div>
              )}
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-2xl overflow-hidden border-4 transition-all ${selectedImage === i ? 'border-emerald-600 scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
                <Star size={14} fill="currentColor" />
                <span>Top Rated Artisan Quality</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                  ))}
                  <span className="text-slate-900 font-bold ml-2">{product.rating}</span>
                </div>
                <span className="w-px h-4 bg-slate-200" />
                <span className="text-sm text-slate-500 font-medium">{product.reviewCount} Reviews</span>
              </div>
            </div>

            <div className="flex items-baseline gap-6 py-6 border-y border-slate-100">
              <span className="text-5xl font-bold text-emerald-700">
                ₹{product.discountPrice || product.price}
              </span>
              {hasDiscount && (
                <span className="text-2xl text-slate-400 line-through font-medium">
                  ₹{product.price}
                </span>
              )}
            </div>

            <p className="text-slate-600 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1 bg-slate-100 rounded-2xl p-2 border border-slate-200">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-all"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-12 text-center font-bold text-xl">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-all"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-emerald-900/20 active:scale-95 flex items-center justify-center gap-3"
                >
                  <ShoppingCart size={24} />
                  Add to Cart
                </button>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-2 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
                  <Heart size={20} />
                  Add to Wishlist
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
                  <Share2 size={20} />
                  Share Product
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-8 border-t border-slate-100">
              <div className="flex flex-col items-center text-center gap-3 p-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center">
                  <Truck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Free Shipping</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Orders over ₹2000</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-3 p-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center">
                  <RotateCcw size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Easy Returns</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">7-Day Guarantee</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-3 p-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Secure Payment</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">UPI, Cards & COD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
