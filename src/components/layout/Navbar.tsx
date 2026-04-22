'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Menu, X, Sun, Moon, LogOut, User,
  Leaf, LayoutDashboard, Package, ShoppingBag, ChevronDown
} from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const getDashboardLink = () => {
    if (!user) return '/auth';
    switch (user.role) {
      case 'farmer': return '/farmer/dashboard';
      case 'admin': return '/admin/dashboard';
      default: return '/shop';
    }
  };

  const navLinks = user ? (
    user.role === 'farmer' ? [
      { href: '/farmer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/farmer/products', label: 'My Products', icon: Package },
      { href: '/farmer/orders', label: 'Orders', icon: ShoppingBag },
    ] : user.role === 'admin' ? [
      { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/admin/users', label: 'Users', icon: User },
    ] : [
      { href: '/shop', label: 'Shop', icon: ShoppingBag },
      { href: '/cart', label: 'Cart', icon: ShoppingCart },
    ]
  ) : [
    { href: '/#features', label: 'Features', icon: Leaf },
    { href: '/#how-it-works', label: 'How It Works', icon: Package },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 right-0 z-50 glass"
        style={{ background: isDark ? 'rgba(10, 26, 10, 0.85)' : 'rgba(255, 255, 255, 0.85)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 20 }}
                className="text-2xl"
              >
                🌱
              </motion.div>
              <span className="font-heading text-xl font-bold gradient-text">
                FarmDirect
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-primary/10 text-foreground/70 hover:text-primary"
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <motion.button
                whileTap={{ scale: 0.9, rotate: 180 }}
                onClick={toggleTheme}
                className="p-2 rounded-xl hover:bg-primary/10 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} className="text-secondary" /> : <Moon size={18} className="text-foreground/60" />}
              </motion.button>

              {/* Cart (customer only) */}
              {user?.role === 'customer' && (
                <Link href="/cart" className="relative p-2 rounded-xl hover:bg-primary/10 transition-colors">
                  <ShoppingCart size={18} className="text-foreground/60" />
                  <AnimatePresence>
                    {totalItems > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                      >
                        {totalItems}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              )}

              {/* Auth / Profile */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-primary/10 transition-colors"
                  >
                    <span className="text-lg">{user.avatar}</span>
                    <span className="hidden sm:inline text-sm font-medium">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} className={`transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-56 rounded-2xl shadow-xl overflow-hidden glass-card"
                        style={{ background: isDark ? 'rgba(26, 46, 26, 0.95)' : 'rgba(255, 255, 255, 0.95)' }}
                      >
                        <div className="p-4 border-b border-border">
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted mt-0.5">{user.email}</p>
                          <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium capitalize">{user.role}</span>
                        </div>
                        <div className="p-2">
                          <Link
                            href={getDashboardLink()}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-primary/10 transition-colors"
                          >
                            <LayoutDashboard size={16} />
                            Dashboard
                          </Link>
                          <button
                            onClick={() => { logout(); setProfileOpen(false); }}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-red-50 text-red-600 w-full transition-colors"
                          >
                            <LogOut size={16} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/auth"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-all duration-200 shadow-lg shadow-primary/25 btn-ripple"
                >
                  Get Started
                </Link>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-primary/10 transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-border"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-primary/10 transition-colors"
                  >
                    <link.icon size={18} />
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer */}
      <div className="h-16" />

      {/* Click-away for profile dropdown */}
      {profileOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
      )}
    </>
  );
}
