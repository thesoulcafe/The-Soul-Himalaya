import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShieldCheck, CreditCard, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, total, item, price, type } = location.state || {};

  const items = cartItems || (item ? [{ name: item, price, type, quantity: 1 }] : []);
  const displayTotal = total ? `₹${total.toLocaleString()}` : (price || '₹0');

  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    pincode: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for payment gateway integration
    alert(`Thank you ${formData.fullName}! Redirecting to Payment Gateway for ${displayTotal}...`);
    // In a real app, you would redirect to Stripe/Razorpay etc.
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)} 
            className="mb-8 text-forest hover:text-terracotta flex items-center gap-2 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Billing Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-3xl font-heading font-bold text-forest mb-8">Billing Details</h1>
            <form id="checkout-form" onSubmit={handlePayment} className="space-y-8">
              <div className="space-y-6">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2 group"
                >
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest ml-1 group-focus-within:text-terracotta transition-colors">Full Name</label>
                  <Input 
                    required 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe" 
                    className="h-14 rounded-2xl border-forest/5 bg-white shadow-sm focus:border-terracotta/50 focus:ring-4 focus:ring-terracotta/5 transition-all placeholder:text-forest/10" 
                  />
                </motion.div>
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-2 group"
              >
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest ml-1 group-focus-within:text-terracotta transition-colors">Email Address</label>
                <Input 
                  required 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com" 
                  className="h-14 rounded-2xl border-forest/5 bg-white shadow-sm focus:border-terracotta/50 focus:ring-4 focus:ring-terracotta/5 transition-all placeholder:text-forest/10" 
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-2 group"
              >
                <label className="text-xs font-bold text-forest/40 uppercase tracking-widest ml-1 group-focus-within:text-terracotta transition-colors">Phone Number</label>
                <Input 
                  required 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210" 
                  className="h-14 rounded-2xl border-forest/5 bg-white shadow-sm focus:border-terracotta/50 focus:ring-4 focus:ring-terracotta/5 transition-all placeholder:text-forest/10" 
                />
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-2 group"
                >
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest ml-1 group-focus-within:text-terracotta transition-colors">City</label>
                  <Input 
                    required 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City" 
                    className="h-14 rounded-2xl border-forest/5 bg-white shadow-sm focus:border-terracotta/50 focus:ring-4 focus:ring-terracotta/5 transition-all placeholder:text-forest/10" 
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-2 group"
                >
                  <label className="text-xs font-bold text-forest/40 uppercase tracking-widest ml-1 group-focus-within:text-terracotta transition-colors">Pincode</label>
                  <Input 
                    required 
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="123456" 
                    className="h-14 rounded-2xl border-forest/5 bg-white shadow-sm focus:border-terracotta/50 focus:ring-4 focus:ring-terracotta/5 transition-all placeholder:text-forest/10" 
                  />
                </motion.div>
              </div>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white overflow-hidden sticky top-32 group">
              <div className="bg-forest p-8 text-white relative overflow-hidden">
                <motion.div 
                  className="absolute -right-4 -top-4 opacity-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <ShieldCheck className="h-32 w-32" />
                </motion.div>
                <h3 className="text-2xl font-heading font-bold relative z-10">Order Summary</h3>
                <p className="text-white/60 text-sm relative z-10">Review your soulful selection</p>
              </div>
              <CardContent className="p-8">
                <div className="space-y-4 mb-8">
                  {items.map((item: any, i: number) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                      className="flex justify-between items-start group"
                    >
                      <div className="flex gap-3">
                        <div className="h-10 w-10 rounded-lg bg-cream flex items-center justify-center shrink-0 border border-forest/5 shadow-inner">
                          <ShoppingBag className="h-5 w-5 text-forest/20" />
                        </div>
                        <div>
                          <div className="text-[8px] uppercase tracking-widest font-bold text-terracotta mb-0.5">{item.type}</div>
                          <h4 className="text-xs font-bold text-forest leading-tight">{item.name}</h4>
                          {item.dateRange && (
                            <div className="text-[9px] text-forest/40 font-medium mt-0.5">{item.dateRange}</div>
                          )}
                          <div className="text-[10px] text-forest/40 font-medium mt-0.5">Qty: {item.quantity}</div>
                        </div>
                      </div>
                      <div className="font-bold text-forest text-sm">{item.price}</div>
                    </motion.div>
                  ))}
                </div>
                
                <Separator className="my-6 bg-forest/5" />
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm text-forest/60">
                    <span>Subtotal</span>
                    <span>{displayTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-forest/60">
                    <span>Processing Fee</span>
                    <span>₹0</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-forest pt-2 border-t border-forest/5">
                    <span>Total Amount</span>
                    <motion.span 
                      key={displayTotal}
                      initial={{ scale: 1.1, color: '#C4622D' }}
                      animate={{ scale: 1, color: '#2D4A3E' }}
                    >
                      {displayTotal}
                    </motion.span>
                  </div>
                </div>

                <div className="bg-cream p-6 rounded-2xl space-y-4 mb-8">
                  <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 text-forest/70 text-sm">
                    <ShieldCheck className="h-5 w-5 text-terracotta" />
                    <span>Secure SSL Encryption</span>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3 text-forest/70 text-sm">
                    <CreditCard className="h-5 w-5 text-terracotta" />
                    <span>Multiple Payment Options</span>
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    form="checkout-form"
                    type="submit" 
                    className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-8 rounded-full text-xl font-bold shadow-xl shadow-terracotta/20 flex items-center justify-center gap-3 transition-all"
                  >
                    <CreditCard className="h-6 w-6" /> Pay Now
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
