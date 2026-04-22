'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import {
  Leaf, TrendingUp, Truck, ShieldCheck, Users, ArrowRight,
  Star, ChevronRight, Sprout, HandCoins, Store
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PRODUCTS } from '@/lib/data';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' as const }
};

const stagger = {
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

const floatingEmojis = ['🥕', '🍅', '🥬', '🌽', '🥦', '🍋', '🥭', '🌶️'];

export default function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ======== HERO SECTION ======== */}
      <section ref={heroRef} className="relative min-h-[92vh] flex items-center overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {floatingEmojis.map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl sm:text-5xl opacity-10"
              style={{
                top: `${10 + (i * 12) % 80}%`,
                left: `${5 + (i * 15) % 90}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 5 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.3,
              }}
            >
              {emoji}
            </motion.div>
          ))}
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px]" />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-8 backdrop-blur-sm"
            >
              <Sprout size={16} className="text-primary-light" />
              <span className="text-sm text-white/80">Trusted by 10,000+ farmers across India</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight"
            >
              Farm Fresh,{' '}
              <span className="relative">
                <span className="gradient-text">Delivered</span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 rounded-full"
                  style={{ background: 'var(--gradient-1)' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
              {' '}Direct
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg sm:text-xl text-white/60 mt-6 leading-relaxed max-w-xl"
            >
              Skip the middlemen. Buy straight from local farmers. 
              Fresh organic produce at prices fair for everyone.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Link href="/auth">
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(22, 163, 74, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-2xl bg-primary text-white font-semibold text-base flex items-center gap-2 shadow-xl shadow-primary/25 btn-ripple"
                >
                  Start Shopping
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link href="/auth">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold text-base flex items-center gap-2 backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  <Leaf size={18} />
                  Join as Farmer
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex gap-8 mt-14"
            >
              {[
                { value: '10K+', label: 'Farmers' },
                { value: '50K+', label: 'Customers' },
                { value: '100K+', label: 'Orders' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-heading text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-white/60"
            />
          </div>
        </motion.div>
      </section>

      {/* ======== FEATURES SECTION ======== */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Why FarmDirect?
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
              Fresh Produce, Fair Prices
            </h2>
            <p className="text-muted mt-4 max-w-2xl mx-auto text-lg">
              We&apos;re building a transparent food system where farmers earn more and customers pay less.
            </p>
          </motion.div>

          <motion.div {...stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Sprout,
                title: 'Direct from Farm',
                desc: 'No middlemen, no markup. Products come straight from the farmer\'s field to your kitchen.',
                color: '#16a34a',
                emoji: '🌿'
              },
              {
                icon: HandCoins,
                title: 'Fair Prices',
                desc: 'Farmers get 80%+ of the sale price. Compare that to 20-30% from traditional supply chains.',
                color: '#d97706',
                emoji: '💰'
              },
              {
                icon: Truck,
                title: 'Fresh & Fast',
                desc: 'Harvested today, delivered tomorrow. No cold storage, no preservatives, just fresh produce.',
                color: '#059669',
                emoji: '🚚'
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={{ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4 }}
                className="relative p-8 rounded-3xl bg-surface border border-border card-hover group cursor-default"
              >
                <div className="absolute top-6 right-6 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                  {feature.emoji}
                </div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: `${feature.color}15` }}
                >
                  <feature.icon size={26} style={{ color: feature.color }} />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ======== HOW IT WORKS ======== */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--surface)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Simple Process
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
              How It Works
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />

            {[
              { step: '01', title: 'Sign Up', desc: 'Create your free account as a farmer or customer', icon: Users, emoji: '✨' },
              { step: '02', title: 'Browse Fresh Produce', desc: 'Explore products from verified local farmers', icon: Store, emoji: '🛒' },
              { step: '03', title: 'Place Your Order', desc: 'Add to cart and checkout with secure payment', icon: ShieldCheck, emoji: '✅' },
              { step: '04', title: 'Get Delivered', desc: 'Receive farm-fresh produce at your doorstep', icon: Truck, emoji: '📦' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-center relative"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center relative z-10 shadow-lg"
                  style={{ background: 'var(--gradient-1)' }}
                >
                  <span className="text-3xl">{item.emoji}</span>
                </motion.div>
                <div className="text-xs font-bold text-primary mb-2">{item.step}</div>
                <h3 className="font-heading text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== FEATURED PRODUCTS ======== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="flex items-end justify-between mb-12">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Fresh Arrivals
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
                Featured Products
              </h2>
            </div>
            <Link href="/auth" className="hidden sm:flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
              View All <ChevronRight size={18} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {PRODUCTS.slice(0, 8).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-3xl bg-surface border border-border overflow-hidden card-hover cursor-pointer"
              >
                <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 relative">
                  <span className="text-6xl sm:text-7xl group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                  {product.isOrganic && (
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-primary/90 text-white text-xs font-medium">
                      Organic
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-sm sm:text-base truncate">{product.name}</h3>
                  <p className="text-xs text-muted mt-1">{product.farmName}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-heading font-bold text-primary text-lg">₹{product.price}<span className="text-xs text-muted font-normal">/{product.unit}</span></span>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-secondary fill-secondary" />
                      <span className="text-xs text-muted">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="sm:hidden text-center mt-8">
            <Link href="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium text-sm">
              View All Products <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ======== TESTIMONIALS ======== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--surface)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
              Loved by Farmers & Customers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Rajesh Kumar',
                role: 'Farmer, Punjab',
                avatar: '👨‍🌾',
                text: 'FarmDirect changed my life. I now earn 3x more than selling to middlemen. My family can finally save for the future.',
                rating: 5,
              },
              {
                name: 'Priya Sharma',
                role: 'Customer, Bangalore',
                avatar: '👩',
                text: 'The freshness is unmatched! Tomatoes that actually taste like tomatoes. And knowing my money goes to farmers makes it even better.',
                rating: 5,
              },
              {
                name: 'Arun Patel',
                role: 'Farmer, Gujarat',
                avatar: '👨‍🌾',
                text: 'The dashboard helps me track everything — sales, inventory, customer feedback. It\'s like having a business manager!',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-background border border-border card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{testimonial.avatar}</span>
                  <div>
                    <p className="font-medium text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== CTA SECTION ======== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-[150px]" />
        </div>

        <motion.div {...fadeInUp} className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Join the
            <br />
            <span className="gradient-text">Farm Revolution?</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Whether you grow it or eat it, FarmDirect is your platform for a fairer food future.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/auth">
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(22, 163, 74, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-2xl bg-primary text-white font-semibold text-base flex items-center gap-2 shadow-xl"
              >
                🛒 Shop as Customer
              </motion.button>
            </Link>
            <Link href="/auth">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold text-base flex items-center gap-2 backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                🌾 Sell as Farmer
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
