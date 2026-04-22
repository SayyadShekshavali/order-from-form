'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { getUsers, saveUsers, User } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Search, Shield, UserCheck, UserX, ChevronDown } from 'lucide-react';

const roleColors: Record<string, string> = {
  farmer: 'bg-green-100 text-green-700', customer: 'bg-blue-100 text-blue-700', admin: 'bg-purple-100 text-purple-700',
};

export default function AdminUsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState(getUsers());
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  if (!user || user.role !== 'admin') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold">Admin Access Only</h2><Link href="/auth" className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  const filtered = users.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleActive = (userId: string) => {
    const updated = users.map(u => u.id === userId ? { ...u, isActive: !u.isActive } : u);
    saveUsers(updated);
    setUsers(updated);
    const toggled = updated.find(u => u.id === userId);
    toast.success(`${toggled?.name} ${toggled?.isActive ? 'activated' : 'deactivated'}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading text-3xl font-bold">User Management 👥</h1>
          <p className="text-muted mt-1">{users.length} total users</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-surface text-sm" />
          </div>
          <div className="relative">
            <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-3 rounded-xl border border-border bg-surface text-sm cursor-pointer">
              <option value="all">All Roles</option><option value="farmer">Farmers</option><option value="customer">Customers</option><option value="admin">Admins</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>
        </div>

        {/* Users Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl bg-surface border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted text-xs border-b border-border bg-background/50">
                  <th className="text-left py-4 px-4">User</th>
                  <th className="text-left py-4 px-4">Email</th>
                  <th className="text-left py-4 px-4">Role</th>
                  <th className="text-left py-4 px-4">Joined</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    className="border-b border-border/50 hover:bg-background/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{u.avatar}</span>
                        <div><p className="font-medium">{u.name}</p>{u.farmName && <p className="text-xs text-muted">{u.farmName}</p>}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted">{u.email}</td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${roleColors[u.role]}`}>{u.role}</span></td>
                    <td className="py-3 px-4 text-muted text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <span className={`flex items-center gap-1 text-xs font-medium ${u.isActive ? 'text-green-600' : 'text-red-500'}`}>
                        {u.isActive ? <><UserCheck size={12} /> Active</> : <><UserX size={12} /> Inactive</>}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {u.role !== 'admin' && (
                        <button onClick={() => toggleActive(u.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${u.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
                      {u.role === 'admin' && <span className="flex items-center gap-1 text-xs text-muted"><Shield size={12} /> Protected</span>}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16"><span className="text-6xl mb-4 block">🔍</span><h3 className="font-heading text-xl font-bold mb-2">No users found</h3><p className="text-muted">Try adjusting your search or filters</p></div>
        )}
      </div>
    </div>
  );
}
