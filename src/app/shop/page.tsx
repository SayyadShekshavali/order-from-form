'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { getProducts, Product } from '@/lib/data';
import toast from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { Search, Filter, Star, ShoppingCart, Plus, Minus, X, SlidersHorizontal, Leaf, ChevronDown } from 'lucide-react';

const categories = ['all', 'vegetables', 'fruits', 'grains', 'dairy', 'herbs'];

export default function ShopPage() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const products = getProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);

  const filtered = useMemo(() => {
    let result = products.filter(p => {
      if (category !== 'all' && p.category !== category) return false;
      if (organicOnly && !p.isOrganic) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.farmName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        default: return a.name.localeCompare(b.name);
      }
    });
    return result;
  }, [products, search, category, sortBy, organicOnly]);

  const handleAddToCart = (product: Product) => {
    if (!user || user.role !== 'customer') {
      toast.error('Please login as a customer');
      return;
    }
    addToCart(product, 1);
    toast.success(`${product.name} added to cart! 🛒`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">Fresh Market 🌿</h1>
          <p className="text-muted mt-2">Browse fresh produce directly from local farmers</p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="text" placeholder="Search products or farms..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-surface text-sm" />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="appearance-none pl-4 pr-10 py-3 rounded-xl border border-border bg-surface text-sm cursor-pointer">
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className={`px-4 py-3 rounded-xl border text-sm flex items-center gap-2 transition-colors ${showFilters ? 'bg-primary text-white border-primary' : 'border-border bg-surface'}`}>
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>
        </motion.div>

        {/* Filter bar */}
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-6 overflow-hidden">
              <div className="p-4 rounded-2xl border border-border bg-surface">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-sm font-medium">Category:</span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(c => (
                      <button key={c} onClick={() => setCategory(c)} className={`px-4 py-1.5 rounded-full text-sm capitalize transition-all ${category === c ? 'bg-primary text-white' : 'bg-background hover:bg-primary/10'}`}>{c}</button>
                    ))}
                  </div>
                  <div className="h-6 w-px bg-border hidden sm:block" />
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={organicOnly} onChange={e => setOrganicOnly(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
                    <Leaf size={14} className="text-primary" />
                    <span className="text-sm">Organic Only</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category pills (always visible) */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`px-5 py-2 rounded-full text-sm capitalize whitespace-nowrap transition-all ${category === c ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-surface border border-border hover:border-primary/30'}`}>{c === 'all' ? '🛒 All' : c === 'vegetables' ? '🥬 Vegetables' : c === 'fruits' ? '🍎 Fruits' : c === 'grains' ? '🌾 Grains' : c === 'dairy' ? '🥛 Dairy' : '🌿 Herbs'}</button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-muted mb-6">{filtered.length} products found</p>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product, i) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} whileHover={{ y: -4 }}
              className="group rounded-3xl bg-surface border border-border overflow-hidden card-hover">
              <div onClick={() => { setSelectedProduct(product); setQty(1); }} className="aspect-square flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 cursor-pointer relative overflow-hidden">
                <span className="text-6xl sm:text-7xl group-hover:scale-110 transition-transform duration-500">{product.image}</span>
                {product.isOrganic && <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-primary text-white text-xs font-medium flex items-center gap-1"><Leaf size={10} />Organic</span>}
                {product.stock < 20 && <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-medium">Low Stock</span>}
              </div>
              <div className="p-4">
                <h3 className="font-medium text-sm truncate">{product.name}</h3>
                <p className="text-xs text-muted mt-0.5 truncate">{product.farmName}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Star size={12} className="text-secondary fill-secondary" /><span className="text-xs text-muted">{product.rating} ({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-heading font-bold text-primary text-lg">₹{product.price}<span className="text-xs text-muted font-normal">/{product.unit}</span></span>
                  <motion.button whileTap={{ scale: 0.9 }} onClick={() => handleAddToCart(product)} className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors">
                    <Plus size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="font-heading text-xl font-bold mb-2">No products found</h3>
            <p className="text-muted">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg rounded-3xl bg-surface shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center hover:bg-black/20 transition-colors"><X size={16} /></button>
              <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                <span className="text-8xl">{selectedProduct.image}</span>
              </div>
              <div className="p-6">
                {selectedProduct.isOrganic && <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3"><Leaf size={12} />Organic</span>}
                <h2 className="font-heading text-2xl font-bold">{selectedProduct.name}</h2>
                <p className="text-muted mt-2 text-sm leading-relaxed">{selectedProduct.description}</p>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-1"><Star size={16} className="text-secondary fill-secondary" /><span className="font-medium">{selectedProduct.rating}</span><span className="text-muted text-sm">({selectedProduct.reviews} reviews)</span></div>
                </div>
                <div className="mt-4 p-3 rounded-xl bg-background flex items-center gap-3">
                  <span className="text-2xl">{selectedProduct.farmerId === 'farmer-1' ? '👨‍🌾' : selectedProduct.farmerId === 'farmer-2' ? '👩‍🌾' : '👨‍🌾'}</span>
                  <div><p className="font-medium text-sm">{selectedProduct.farmerName}</p><p className="text-xs text-muted">{selectedProduct.farmName}</p></div>
                </div>
                <div className="flex items-center justify-between mt-6">
                  <div><span className="font-heading text-3xl font-bold text-primary">₹{selectedProduct.price}</span><span className="text-muted text-sm">/{selectedProduct.unit}</span></div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10"><Minus size={14} /></button>
                    <span className="font-medium w-8 text-center">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10"><Plus size={14} /></button>
                  </div>
                </div>
                <motion.button whileTap={{ scale: 0.98 }} onClick={() => { if(!user||user.role!=='customer'){toast.error('Login as customer');return;} addToCart(selectedProduct, qty); toast.success(`Added ${qty} × ${selectedProduct.name}`); setSelectedProduct(null); }}
                  className="w-full mt-4 py-3.5 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 btn-ripple">
                  <ShoppingCart size={18} /> Add to Cart — ₹{selectedProduct.price * qty}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
