'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getProducts, getOrders } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { Package, ShoppingBag, TrendingUp, Star, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const fadeInUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

export default function FarmerDashboard() {
  const { user } = useAuth();
  const products = getProducts();
  const orders = getOrders();

  const myProducts = useMemo(() => products.filter(p => p.farmerId === user?.id), [products, user]);
  const myOrders = useMemo(() => orders.filter(o => o.items.some(i => myProducts.some(p => p.id === i.productId))), [orders, myProducts]);
  const totalRevenue = useMemo(() => myOrders.reduce((sum, o) => sum + o.items.filter(i => myProducts.some(p => p.id === i.productId)).reduce((s, i) => s + i.price * i.quantity, 0), 0), [myOrders, myProducts]);
  const avgRating = useMemo(() => myProducts.length ? (myProducts.reduce((s, p) => s + p.rating, 0) / myProducts.length).toFixed(1) : '0', [myProducts]);

  const chartData = [
    { month: 'Jan', revenue: 2400, orders: 12 }, { month: 'Feb', revenue: 3600, orders: 18 },
    { month: 'Mar', revenue: 4200, orders: 22 }, { month: 'Apr', revenue: 5100, orders: 28 },
    { month: 'May', revenue: 4800, orders: 25 }, { month: 'Jun', revenue: 6200, orders: 32 },
  ];

  if (!user || user.role !== 'farmer') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold">Farmer Access Only</h2><Link href="/auth" className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  const stats = [
    { label: 'Total Products', value: myProducts.length, icon: Package, color: '#16a34a', trend: '+12%', up: true },
    { label: 'Orders Received', value: myOrders.length, icon: ShoppingBag, color: '#d97706', trend: '+8%', up: true },
    { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: '#059669', trend: '+24%', up: true },
    { label: 'Avg Rating', value: avgRating, icon: Star, color: '#f59e0b', trend: '+0.3', up: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <motion.div {...fadeInUp} className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-heading text-3xl font-bold">Welcome back, {user.name}! 👨‍🌾</h1>
              <p className="text-muted mt-1">{user.farmName || 'Your Farm'} Dashboard</p>
            </div>
            <Link href="/farmer/products">
              <motion.button whileTap={{ scale: 0.98 }} className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-primary/25">
                <Plus size={16} /> Add Product
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl bg-surface border border-border card-hover">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                  <stat.icon size={20} style={{ color: stat.color }} />
                </div>
                <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                  {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{stat.trend}
                </span>
              </div>
              <p className="font-heading text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-heading text-lg font-bold mb-4">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <defs><linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} /><stop offset="95%" stopColor="#16a34a" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#16a34a" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-heading text-lg font-bold mb-4">Orders per Month</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)' }} />
                <Bar dataKey="orders" fill="#16a34a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold">Recent Orders</h3>
            <Link href="/farmer/orders" className="text-sm text-primary font-medium hover:underline">View All</Link>
          </div>
          {myOrders.length === 0 ? (
            <p className="text-muted text-sm py-8 text-center">No orders yet. Your products are listed and ready!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-muted text-xs border-b border-border"><th className="text-left py-3 px-2">Order ID</th><th className="text-left py-3 px-2">Customer</th><th className="text-left py-3 px-2">Items</th><th className="text-left py-3 px-2">Amount</th><th className="text-left py-3 px-2">Status</th></tr></thead>
                <tbody>
                  {myOrders.slice(0, 5).map(order => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-background/50 transition-colors">
                      <td className="py-3 px-2 font-mono text-xs">{order.id}</td>
                      <td className="py-3 px-2">{order.customerName}</td>
                      <td className="py-3 px-2">{order.items.length} items</td>
                      <td className="py-3 px-2 font-medium">₹{order.totalAmount}</td>
                      <td className="py-3 px-2"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : order.status === 'shipped' ? 'bg-blue-100 text-blue-700' : order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>{order.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
