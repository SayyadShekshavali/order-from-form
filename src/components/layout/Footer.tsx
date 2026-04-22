'use client';

import { Leaf, Heart, Globe, ExternalLink, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌱</span>
              <span className="font-heading text-xl font-bold text-white">FarmDirect</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Connecting farmers directly with customers. Fresh produce, fair prices, zero middlemen.
            </p>
            <div className="flex gap-3 mt-6">
              {[Globe, ExternalLink, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-primary/50 transition-all duration-200 group">
                  <Icon size={16} className="text-white/60 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Shop', 'About Us', 'Contact'].map(item => (
                <li key={item}>
                  <Link href="/" className="text-sm text-white/50 hover:text-primary-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Farmers */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">For Farmers</h4>
            <ul className="space-y-2">
              {['Sell Your Produce', 'Farmer Dashboard', 'Pricing Plans', 'Success Stories'].map(item => (
                <li key={item}>
                  <Link href="/" className="text-sm text-white/50 hover:text-primary-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'].map(item => (
                <li key={item}>
                  <Link href="/" className="text-sm text-white/50 hover:text-primary-light transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © 2025 FarmDirect. All rights reserved.
          </p>
          <p className="text-sm text-white/40 flex items-center gap-1">
            Made with <Heart size={14} className="text-red-400 fill-red-400" /> for Farmers
            <Leaf size={14} className="text-primary-light" />
          </p>
        </div>
      </div>
    </footer>
  );
}
