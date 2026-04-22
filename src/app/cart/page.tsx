'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const { user } = useAuth();

  if (!user || user.role !== 'customer') {
    return (
      <div className="min-h-screen bg-background"><Navbar />
        <div className="flex flex-col items-center justify-center py-32">
          <span className="text-6xl mb-4">🔒</span>
          <h2 className="font-heading text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-muted mb-6">Please login as a customer to view your cart</p>
          <Link href="/auth" className="px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary mb-6"><ArrowLeft size={16} /> Continue Shopping</Link>
          <h1 className="font-heading text-3xl font-bold mb-8">Shopping Cart 🛒</h1>
        </motion.div>

        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20">
            <span className="text-8xl mb-6 block">🛒</span>
            <h2 className="font-heading text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted mb-8">Browse our fresh produce and add items to your cart</p>
            <Link href="/shop" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium shadow-lg shadow-primary/25"><ShoppingBag size={18} /> Browse Products</Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div key={item.product.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100, height: 0 }}
                    className="flex gap-4 p-4 rounded-2xl bg-surface border border-border">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center flex-shrink-0">
                      <span className="text-4xl">{item.product.image}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{item.product.name}</h3>
                      <p className="text-xs text-muted mt-0.5">{item.product.farmName}</p>
                      <p className="text-primary font-bold mt-2">₹{item.product.price}/{item.product.unit}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button onClick={() => removeFromCart(item.product.id)} className="text-muted hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10"><Minus size={12} /></button>
                        <span className="font-medium w-6 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10"><Plus size={12} /></button>
                      </div>
                      <p className="font-bold text-sm">₹{item.product.price * item.quantity}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="h-fit">
              <div className="p-6 rounded-3xl bg-surface border border-border sticky top-24">
                <h3 className="font-heading text-lg font-bold mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted">Items ({totalItems})</span><span>₹{totalPrice}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Delivery</span><span className="text-primary">FREE</span></div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between font-bold text-lg"><span>Total</span><span className="text-primary">₹{totalPrice}</span></div>
                </div>
                <Link href="/checkout">
                  <motion.button whileTap={{ scale: 0.98 }} className="w-full mt-6 py-3.5 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 btn-ripple">
                    Proceed to Checkout <ArrowRight size={16} />
                  </motion.button>
                </Link>
                <p className="text-xs text-muted text-center mt-3">🔒 Secure checkout</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
