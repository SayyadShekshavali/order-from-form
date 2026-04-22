'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getProducts, saveProducts, Product } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { Plus, Edit3, Trash2, X, Package, Leaf, AlertTriangle } from 'lucide-react';

const categories = ['vegetables', 'fruits', 'grains', 'dairy', 'herbs'];
const units = ['kg', 'dozen', 'bunch', 'piece', 'litre'];
const emojis: Record<string, string> = { vegetables: '🥬', fruits: '🍎', grains: '🌾', dairy: '🥛', herbs: '🌿' };

export default function FarmerProductsPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState(getProducts());
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', unit: 'kg', category: 'vegetables', stock: '', isOrganic: false });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const myProducts = useMemo(() => products.filter(p => p.farmerId === user?.id), [products, user]);

  if (!user || user.role !== 'farmer') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold">Farmer Access Only</h2><Link href="/auth" className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  const openAdd = () => { setEditingProduct(null); setForm({ name: '', description: '', price: '', unit: 'kg', category: 'vegetables', stock: '', isOrganic: false }); setShowModal(true); };
  const openEdit = (p: Product) => { setEditingProduct(p); setForm({ name: p.name, description: p.description, price: String(p.price), unit: p.unit, category: p.category, stock: String(p.stock), isOrganic: p.isOrganic }); setShowModal(true); };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) { toast.error('Fill all required fields'); return; }
    let updated: Product[];
    if (editingProduct) {
      updated = products.map(p => p.id === editingProduct.id ? { ...p, name: form.name, description: form.description, price: Number(form.price), unit: form.unit, category: form.category, stock: Number(form.stock), isOrganic: form.isOrganic, image: emojis[form.category] || '🥬' } : p);
      toast.success('Product updated! ✅');
    } else {
      const newProduct: Product = {
        id: `prod-${Date.now()}`, name: form.name, description: form.description, price: Number(form.price), unit: form.unit, category: form.category,
        image: emojis[form.category] || '🥬', stock: Number(form.stock), farmerId: user.id, farmerName: user.name, farmName: user.farmName || 'My Farm',
        isOrganic: form.isOrganic, rating: 4.5, reviews: 0, createdAt: new Date().toISOString(),
      };
      updated = [...products, newProduct];
      toast.success('Product added! 🎉');
    }
    saveProducts(updated);
    setProducts(updated);
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    saveProducts(updated);
    setProducts(updated);
    setDeleteConfirm(null);
    toast.success('Product deleted');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div><h1 className="font-heading text-3xl font-bold">My Products 📦</h1><p className="text-muted mt-1">{myProducts.length} products listed</p></div>
          <motion.button whileTap={{ scale: 0.98 }} onClick={openAdd} className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-primary/25"><Plus size={16} /> Add Product</motion.button>
        </motion.div>

        {myProducts.length === 0 ? (
          <div className="text-center py-20"><span className="text-8xl mb-6 block">📦</span><h2 className="font-heading text-2xl font-bold mb-2">No products yet</h2><p className="text-muted mb-6">Start listing your fresh produce</p><button onClick={openAdd} className="px-6 py-3 rounded-xl bg-primary text-white font-medium inline-flex items-center gap-2"><Plus size={16} /> Add First Product</button></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myProducts.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-4 rounded-2xl bg-surface border border-border card-hover">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">{product.image}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{product.name}</h3>
                    <p className="text-primary font-bold mt-1">₹{product.price}/{product.unit}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${product.stock > 50 ? 'bg-green-100 text-green-700' : product.stock > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                        {product.stock > 50 ? 'In Stock' : product.stock > 10 ? 'Low Stock' : 'Critical'} ({product.stock})
                      </span>
                      {product.isOrganic && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary flex items-center gap-1"><Leaf size={10} />Organic</span>}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => openEdit(product)} className="flex-1 py-2 rounded-lg border border-border text-sm font-medium hover:bg-background transition-colors flex items-center justify-center gap-1"><Edit3 size={14} /> Edit</button>
                  <button onClick={() => setDeleteConfirm(product.id)} className="py-2 px-3 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors"><Trash2 size={14} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-md rounded-3xl bg-surface shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
                  <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-background flex items-center justify-center"><X size={16} /></button>
                </div>
                <div className="space-y-4">
                  <input type="text" placeholder="Product Name *" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm" />
                  <textarea placeholder="Description" value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm resize-none h-20" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="number" placeholder="Price *" value={form.price} onChange={e => setForm(f => ({...f, price: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm" />
                    <select value={form.unit} onChange={e => setForm(f => ({...f, unit: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm">{units.map(u => <option key={u} value={u}>{u}</option>)}</select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm capitalize">{categories.map(c => <option key={c} value={c}>{c}</option>)}</select>
                    <input type="number" placeholder="Stock *" value={form.stock} onChange={e => setForm(f => ({...f, stock: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm" />
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isOrganic} onChange={e => setForm(f => ({...f, isOrganic: e.target.checked}))} className="w-4 h-4 rounded accent-primary" /><Leaf size={14} className="text-primary" /><span className="text-sm">Organic Product</span></label>
                  <motion.button whileTap={{ scale: 0.98 }} onClick={handleSave} className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/25">{editingProduct ? 'Update Product' : 'Add Product'}</motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation */}
        <AnimatePresence>
          {deleteConfirm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="w-full max-w-sm rounded-3xl bg-surface shadow-2xl p-6 text-center">
                <AlertTriangle size={40} className="text-red-500 mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold mb-2">Delete Product?</h3>
                <p className="text-muted text-sm mb-6">This action cannot be undone.</p>
                <div className="flex gap-3">
                  <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl border border-border font-medium text-sm">Cancel</button>
                  <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-medium text-sm">Delete</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
