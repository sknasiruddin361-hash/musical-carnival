import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product, Category } from '../types';
import { SlidersHorizontal } from 'lucide-react';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Find category by slug
        const catRes = await fetch('/api/categories');
        if (catRes.ok) {
          const categories: Category[] = await catRes.json();
          const found = categories.find(c => c.slug === slug);
          if (found) {
            setCategory(found);
            const prodRes = await fetch(`/api/products?category=${found.id}`);
            if (prodRes.ok) {
              const data = await prodRes.json();
              setProducts(data);
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch category data', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!category) {
    return <div className="min-h-screen pt-40 text-center">Category not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Category Header */}
      <div className="bg-emerald-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-4 block">Collection</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">{category.name}</h1>
          {category.description && (
            <p className="text-emerald-100/70 mt-4 max-w-2xl text-lg">{category.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-32 space-y-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <SlidersHorizontal size={18} />
                  Filters
                </h3>
                <button className="text-xs font-bold text-emerald-700 uppercase tracking-tighter">Clear All</button>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Price Range</h4>
                <div className="space-y-4">
                  <input type="range" className="w-full accent-emerald-600" min="0" max="5000" />
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>₹0</span>
                    <span>₹5000+</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Sort By</h4>
                <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
                  <option>Newest First</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Popularity</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <p className="text-slate-500 text-sm">Showing <span className="font-bold text-slate-900">{products.length}</span> products</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.length > 0 ? (
                products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                  <p className="text-slate-400">No products found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
