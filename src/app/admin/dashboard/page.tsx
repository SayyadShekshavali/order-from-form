'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getUsers, getProducts, getOrders } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { Users, Package, ShoppingBag, TrendingUp, ArrowUpRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';

export default function AdminDashboard() {
  const { user } = useAuth();
  const users = getUsers();
  const products = getProducts();
  const orders = getOrders();

  const farmers = useMemo(() => users.filter(u => u.role === 'farmer'), [users]);
  const customers = useMemo(() => users.filter(u => u.role === 'customer'), [users]);
  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + o.totalAmount, 0), [orders]);

  const userDistribution = [
    { name: 'Farmers', value: farmers.length, color: '#16a34a' },
    { name: 'Customers', value: customers.length, color: '#d97706' },
    { name: 'Admins', value: users.filter(u => u.role === 'admin').length, color: '#6366f1' },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 12400 }, { month: 'Feb', revenue: 18600 },
    { month: 'Mar', revenue: 22200 }, { month: 'Apr', revenue: 28100 },
    { month: 'May', revenue: 24800 }, { month: 'Jun', revenue: 32200 },
  ];

  const categoryData = [
    { category: 'Vegetables', orders: 45 }, { category: 'Fruits', orders: 32 },
    { category: 'Grains', orders: 18 }, { category: 'Dairy', orders: 24 }, { category: 'Herbs', orders: 15 },
  ];

  const recentActivity = [
    { action: 'New order placed', user: 'Priya Sharma', time: '2 min ago', emoji: '🛒' },
    { action: 'Product listed', user: 'Rajesh Kumar', time: '15 min ago', emoji: '📦' },
    { action: 'Order delivered', user: 'Vikram Singh', time: '1 hour ago', emoji: '✅' },
    { action: 'New signup', user: 'Anita Verma', time: '2 hours ago', emoji: '👤' },
    { action: 'Payment received', user: 'Lakshmi Devi', time: '3 hours ago', emoji: '💰' },
  ];

  if (!user || user.role !== 'admin') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold">Admin Access Only</h2><Link href="/auth" className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  const stats = [
    { label: 'Total Farmers', value: farmers.length, icon: Users, color: '#16a34a', trend: '+5' },
    { label: 'Total Customers', value: customers.length, icon: Users, color: '#d97706', trend: '+12' },
    { label: 'Total Products', value: products.length, icon: Package, color: '#6366f1', trend: '+8' },
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: '#059669', trend: '+24%' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl font-bold">Admin Dashboard 🛡️</h1>
          <p className="text-muted mt-1">Platform overview and analytics</p>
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
                <span className="text-xs font-medium text-green-600 flex items-center gap-0.5"><ArrowUpRight size={12} />{stat.trend}</span>
              </div>
              <p className="font-heading text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-surface border border-border lg:col-span-2">
            <h3 className="font-heading text-lg font-bold mb-4">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)' }} />
                <Line type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-heading text-lg font-bold mb-4">User Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={userDistribution} innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {userDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {userDistribution.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} /><span className="text-xs text-muted">{d.name} ({d.value})</span></div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Orders by Category */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-heading text-lg font-bold mb-4">Orders by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="category" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--surface)' }} />
                <Bar dataKey="orders" fill="#16a34a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-lg font-bold">Recent Activity</h3>
              <Link href="/admin/users" className="text-sm text-primary font-medium hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-background transition-colors">
                  <span className="text-xl">{activity.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <p className="text-xs text-muted">{activity.user}</p>
                  </div>
                  <span className="text-xs text-muted whitespace-nowrap">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
