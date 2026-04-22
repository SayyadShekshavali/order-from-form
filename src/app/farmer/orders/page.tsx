'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getProducts, getOrders, saveOrders } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Package, ChevronDown } from 'lucide-react';

const statusColors: Record<string, string> = {
  pending: 'bg-gray-100 text-gray-700', confirmed: 'bg-yellow-100 text-yellow-700',
  shipped: 'bg-blue-100 text-blue-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700',
};

export default function FarmerOrdersPage() {
  const { user } = useAuth();
  const products = getProducts();
  const [orders, setOrders] = useState(getOrders());

  const myProducts = useMemo(() => products.filter(p => p.farmerId === user?.id), [products, user]);
  const myOrders = useMemo(() => orders.filter(o => o.items.some(i => myProducts.some(p => p.id === i.productId))), [orders, myProducts]);

  if (!user || user.role !== 'farmer') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold">Farmer Access Only</h2><Link href="/auth" className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  const updateStatus = (orderId: string, newStatus: string) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus as typeof o.status } : o);
    saveOrders(updated);
    setOrders(updated);
    toast.success(`Order status updated to ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl font-bold">Orders 📋</h1>
          <p className="text-muted mt-1">{myOrders.length} orders total</p>
        </motion.div>

        {myOrders.length === 0 ? (
          <div className="text-center py-20"><span className="text-8xl mb-6 block">📋</span><h2 className="font-heading text-2xl font-bold mb-2">No orders yet</h2><p className="text-muted">Orders will appear here when customers buy your products</p></div>
        ) : (
          <div className="space-y-4">
            {myOrders.map((order, i) => (
              <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl bg-surface border border-border">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-mono text-xs text-muted">{order.id}</p>
                    <p className="font-medium mt-1">{order.customerName}</p>
                    <p className="text-xs text-muted">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>{order.status}</span>
                    <div className="relative">
                      <select value={order.status} onChange={e => updateStatus(order.id, e.target.value)}
                        className="appearance-none pl-3 pr-8 py-1.5 rounded-lg border border-border bg-background text-xs cursor-pointer">
                        <option value="pending">Pending</option><option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option><option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 mb-3">
                  {order.items.filter(i => myProducts.some(p => p.id === i.productId)).map((item, j) => (
                    <div key={j} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background text-sm">
                      <span>{item.image}</span>
                      <span>{item.productName}</span>
                      <span className="text-muted">×{item.quantity}</span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <p className="text-xs text-muted">📍 {order.shippingAddress}</p>
                  <p className="font-heading font-bold text-primary">₹{order.totalAmount}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
