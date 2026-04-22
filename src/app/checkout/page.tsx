'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { getOrders, saveOrders, Order } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { CreditCard, Smartphone, Building2, MapPin, Check, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';

type Step = 'address' | 'payment' | 'processing' | 'success';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState<Step>('address');
  const [address, setAddress] = useState(user?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  if (!user || user.role !== 'customer') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🔒</span><h2 className="font-heading text-2xl font-bold mb-2">Access Denied</h2><Link href="/auth" className="px-6 py-3 rounded-xl bg-primary text-white font-medium">Login</Link></div></div>);
  }

  if (items.length === 0 && step !== 'success') {
    return (<div className="min-h-screen bg-background"><Navbar /><div className="flex flex-col items-center justify-center py-32"><span className="text-6xl mb-4">🛒</span><h2 className="font-heading text-2xl font-bold mb-2">Cart is empty</h2><Link href="/shop" className="px-6 py-3 rounded-xl bg-primary text-white font-medium">Browse Products</Link></div></div>);
  }

  const formatCard = (v: string) => v.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim().slice(0, 19);
  const formatExpiry = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d; };

  const handlePayment = async () => {
    setStep('processing');
    await new Promise(r => setTimeout(r, 3000));
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      customerId: user.id,
      customerName: user.name,
      items: items.map(i => ({ productId: i.product.id, productName: i.product.name, quantity: i.quantity, price: i.product.price, image: i.product.image })),
      totalAmount: totalPrice,
      status: 'confirmed',
      paymentStatus: 'completed',
      paymentMethod,
      shippingAddress: address,
      createdAt: new Date().toISOString(),
    };
    const orders = getOrders();
    saveOrders([...orders, newOrder]);
    clearCart();
    setStep('success');
    toast.success('Order placed successfully! 🎉');
  };

  const steps = ['address', 'payment', 'processing', 'success'];
  const stepIndex = steps.indexOf(step);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary mb-6"><ArrowLeft size={16} /> Back to Cart</Link>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-10">
          {['Address', 'Payment', 'Confirm'].map((label, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= stepIndex ? 'bg-primary text-white' : 'bg-border text-muted'}`}>
                {i < stepIndex ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-sm hidden sm:inline ${i <= stepIndex ? 'text-primary font-medium' : 'text-muted'}`}>{label}</span>
              {i < 2 && <div className={`flex-1 h-0.5 rounded ${i < stepIndex ? 'bg-primary' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Address Step */}
          {step === 'address' && (
            <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl bg-surface border border-border">
                <h2 className="font-heading text-xl font-bold mb-6 flex items-center gap-2"><MapPin size={20} className="text-primary" /> Delivery Address</h2>
                <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your full delivery address..." className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm resize-none h-32" required />
                <motion.button whileTap={{ scale: 0.98 }} onClick={() => { if(!address.trim()){toast.error('Please enter address');return;} setStep('payment'); }}
                  className="w-full mt-6 py-3.5 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
                  Continue to Payment <ArrowLeft size={16} className="rotate-180" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="p-6 rounded-3xl bg-surface border border-border">
                <h2 className="font-heading text-xl font-bold mb-6 flex items-center gap-2"><CreditCard size={20} className="text-primary" /> Payment Method</h2>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[{ id: 'card', icon: CreditCard, label: 'Card' }, { id: 'upi', icon: Smartphone, label: 'UPI' }, { id: 'netbanking', icon: Building2, label: 'Net Banking' }].map(m => (
                    <button key={m.id} onClick={() => setPaymentMethod(m.id)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${paymentMethod === m.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                      <m.icon size={20} className={`mx-auto mb-1 ${paymentMethod === m.id ? 'text-primary' : 'text-muted'}`} /><span className="text-xs font-medium">{m.label}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-muted mb-1 block">Card Number</label>
                      <input type="text" value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))} placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-mono tracking-wider" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="text-xs font-medium text-muted mb-1 block">Expiry</label><input type="text" value={cardExpiry} onChange={e => setCardExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-mono" /></div>
                      <div><label className="text-xs font-medium text-muted mb-1 block">CVV</label><input type="password" value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g,'').slice(0,3))} placeholder="•••" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-mono" /></div>
                    </div>
                  </div>
                )}
                {paymentMethod === 'upi' && <input type="text" placeholder="yourname@upi" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm" />}
                {paymentMethod === 'netbanking' && <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm"><option>Select Bank</option><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option></select>}

                <div className="mt-6 p-4 rounded-xl bg-background">
                  <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span>₹{totalPrice}</span></div>
                  <div className="flex justify-between text-sm mt-1"><span className="text-muted">Delivery</span><span className="text-primary">FREE</span></div>
                  <div className="h-px bg-border my-2" />
                  <div className="flex justify-between font-bold"><span>Total</span><span className="text-primary">₹{totalPrice}</span></div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep('address')} className="px-6 py-3.5 rounded-xl border border-border font-medium text-sm hover:bg-background transition-colors">Back</button>
                  <motion.button whileTap={{ scale: 0.98 }} onClick={handlePayment}
                    className="flex-1 py-3.5 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 btn-ripple">
                    <ShieldCheck size={16} /> Pay ₹{totalPrice}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Processing Step */}
          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center py-20">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="w-20 h-20 rounded-full border-4 border-primary/20 border-t-primary mx-auto mb-6" />
              <h2 className="font-heading text-2xl font-bold mb-2">Processing Payment...</h2>
              <p className="text-muted">Please wait while we process your payment securely</p>
              <motion.div className="flex justify-center gap-1 mt-6">
                {[0,1,2].map(i => (<motion.div key={i} className="w-2 h-2 rounded-full bg-primary" animate={{ scale: [1,1.5,1], opacity:[0.5,1,0.5] }} transition={{ duration:1, repeat: Infinity, delay: i*0.2 }} />))}
              </motion.div>
            </motion.div>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}>
                  <Check size={40} className="text-primary" />
                </motion.div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h2 className="font-heading text-3xl font-bold mb-2">Order Confirmed! 🎉</h2>
                <p className="text-muted mb-8">Your fresh produce is on its way!</p>
                <div className="flex justify-center gap-4">
                  <Link href="/shop" className="px-6 py-3 rounded-xl border border-border font-medium text-sm hover:bg-surface transition-colors">Continue Shopping</Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
