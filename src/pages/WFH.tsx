import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Wifi, Coffee, Laptop, Mountain, CheckCircle2, ShieldCheck, Zap, Home as HomeIcon, Edit2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';
import ImageSlider from '@/components/ImageSlider';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { DEFAULT_WFH } from '@/constants';

export default function WFH() {
  const { profile } = useAuth();
  const [packages, setPackages] = useState<any[]>(DEFAULT_WFH);
  const [selectedDate, setSelectedDate] = useState('2026-06-10');
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const { cart: globalCart, addToCart: globalAddToCart, updateQuantity: globalUpdateQuantity } = useCart();

  const formatDateRange = (startDateStr: string, durationStr: string, slot?: any) => {
    if (slot && slot.startDate && slot.endDate) {
      try {
        const start = new Date(slot.startDate);
        const end = new Date(slot.endDate);
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
        return `${start.toLocaleDateString('en-IN', options)} to ${end.toLocaleDateString('en-IN', { ...options, year: 'numeric' })}`;
      } catch (e) {
        return "10 June to 15 June 2026";
      }
    }
    try {
      const startDate = new Date(startDateStr);
      const daysMatch = durationStr.match(/(\d+)\s*Days/);
      const days = daysMatch ? parseInt(daysMatch[1]) : 1;
      
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + days - 1);
      
      const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
      const startFormatted = startDate.toLocaleDateString('en-IN', options);
      const endFormatted = endDate.toLocaleDateString('en-IN', { ...options, year: 'numeric' });
      
      return `${startFormatted} to ${endFormatted}`;
    } catch (e) {
      return "10 June to 15 June 2026";
    }
  };

  useEffect(() => {
    const q = query(collection(db, 'content'), where('type', '==', 'wfh'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const dbItems = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data().data
        })).sort((a, b) => {
          const aAvail = a.isAvailable !== false;
          const bAvail = b.isAvailable !== false;
          if (aAvail && !bAvail) return -1;
          if (!aAvail && bAvail) return 1;
          return 0;
        });
        setPackages(dbItems);
      }
    });

    return () => unsubscribe();
  }, []);

  const getItemQuantity = (id: string) => {
    return globalCart.find(i => i.id === id)?.quantity || 0;
  };

  return (
    <div className="pt-24">
      {/* Tagline */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Work From Himalaya</h1>
        <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Elevate Your Productivity</p>
      </div>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Wifi, title: 'Starlink Internet', desc: 'Reliable 100+ Mbps connection for your video calls.' },
              { icon: Zap, title: 'Power Backup', desc: 'Uninterrupted power supply with solar and generator backup.' },
              { icon: Laptop, title: 'Pro Workspaces', desc: 'Ergonomic chairs and desks in every room.' },
              { icon: Mountain, title: 'Inspiring Views', desc: 'Every workstation faces the majestic snow peaks.' }
            ].map((feature, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="bg-cream p-6 rounded-3xl w-fit mx-auto">
                  <feature.icon className="h-8 w-8 text-terracotta" />
                </div>
                <h3 className="text-xl font-bold text-forest">{feature.title}</h3>
                <p className="text-forest/60 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest mb-4">Our Stay Packages</h2>
            <p className="text-forest/60">Choose the duration that fits your soul's pace.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className={`relative h-full border-none shadow-xl rounded-[2.5rem] overflow-hidden ${pkg.popular ? 'bg-forest text-white ring-4 ring-terracotta/20' : 'bg-white text-forest'}`}>
                  {pkg.popular && (
                    <div className="absolute top-6 right-6">
                      <Badge className="bg-terracotta text-white border-none px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  {pkg.isAvailable === false && (
                    <div className="absolute inset-0 bg-forest/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                      <Badge className="bg-rose-500 text-white border-none px-6 py-2 text-sm font-bold shadow-xl">
                        Currently Unavailable
                      </Badge>
                    </div>
                  )}
                  {profile?.role === 'admin' && (
                    <Link 
                      to={pkg.id ? `/admin?tab=content&type=wfh&edit=${pkg.id}` : `/admin?tab=content&type=wfh`}
                      className="absolute top-6 left-6 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors group/edit z-10"
                      title={pkg.id ? "Edit Package" : "Sync defaults to edit"}
                    >
                      <Edit2 className="h-4 w-4 text-forest group-hover/edit:text-terracotta transition-colors" />
                    </Link>
                  )}
                  <div className="relative h-48 overflow-hidden">
                    <ImageSlider 
                      images={[pkg.image, ...(pkg.images || [])].filter(Boolean)} 
                      alt={pkg.title}
                      className="h-full w-full"
                    />
                  </div>
                  <CardContent className="p-10">
                    <div className="mb-8">
                      <h3 className="text-2xl font-heading font-bold mb-2">{pkg.title}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">{pkg.price}</span>
                        <span className={`text-sm ${pkg.popular ? 'text-white/60' : 'text-forest/40'}`}>/ {pkg.duration}</span>
                      </div>
                    </div>
                    <ul className="space-y-4 mb-10">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <CheckCircle2 className={`h-5 w-5 shrink-0 ${pkg.popular ? 'text-terracotta' : 'text-terracotta'}`} />
                          <span className={`text-sm ${pkg.popular ? 'text-white/80' : 'text-forest/70'}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Slot Selection */}
                    {pkg.slots && pkg.slots.length > 0 && (
                      <div className={`mb-6 p-4 rounded-2xl border ${pkg.popular ? 'bg-white/5 border-white/10' : 'bg-forest/[0.03] border-forest/5'}`}>
                        <label className={`text-[10px] font-bold uppercase tracking-widest block mb-2 ${pkg.popular ? 'text-white/40' : 'text-forest/40'}`}>Available Slots</label>
                        <select 
                          value={selectedSlots[pkg.id] || ''}
                          onChange={(e) => {
                            if (e.target.value === 'customize') {
                              window.location.href = '/contact';
                              return;
                            }
                            setSelectedSlots({ ...selectedSlots, [pkg.id]: e.target.value });
                          }}
                          className={`w-full rounded-xl p-2 text-xs font-medium outline-none ${pkg.popular ? 'bg-white/10 border-white/10 text-white' : 'bg-white border-forest/10 text-forest'}`}
                        >
                          <option value="">Select a slot</option>
                          {pkg.slots.map((slot: any, i: number) => (
                            <option key={i} value={i}>
                              {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </option>
                          ))}
                          <option value="customize" className={pkg.popular ? 'text-forest' : ''}>✨ Customize Trip</option>
                        </select>
                      </div>
                    )}

                    <div className="mb-6">
                      <Button 
                        variant="link" 
                        className={`${pkg.popular ? 'text-white/80 hover:text-white' : 'text-forest/60 hover:text-terracotta'} p-0 font-bold`}
                        onClick={() => setSelectedPackage(pkg)}
                      >
                        View Details
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      {(() => {
                        const slotIndex = selectedSlots[pkg.id];
                        const baseId = `wfh-${pkg.title.toLowerCase().replace(/\s+/g, '-')}`;
                        const currentItemId = `${baseId}${slotIndex !== undefined ? `-slot-${slotIndex}` : ''}`;
                        const quantity = getItemQuantity(currentItemId);
                        
                        return (
                          <>
                            {quantity > 0 && pkg.isAvailable !== false && (
                              <>
                                <Button 
                                  size="icon" 
                                  variant="outline" 
                                  className={`h-10 w-10 rounded-full ${pkg.popular ? 'border-white/20 text-white hover:bg-white/10' : 'border-forest/10 text-forest'}`}
                                  onClick={() => globalUpdateQuantity(currentItemId, quantity - 1)}
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className={`font-bold text-lg ${pkg.popular ? 'text-white' : 'text-forest'}`}>{quantity}</span>
                              </>
                            )}
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={cn(
                                "rounded-full h-12 transition-all duration-500 flex items-center justify-center overflow-hidden relative",
                                quantity > 0 ? cn("w-12 p-0 flex-grow-0 text-white", pkg.popular ? 'bg-terracotta' : 'bg-forest') : cn("flex-grow text-white shadow-lg", pkg.popular ? 'bg-terracotta hover:bg-terracotta/90 shadow-terracotta/20' : 'bg-forest hover:bg-forest/90 shadow-forest/20'),
                                pkg.isAvailable === false && "bg-forest/10 text-forest/30 cursor-not-allowed"
                              )}
                            >
                              <Button 
                                onClick={() => {
                                  const slot = slotIndex !== undefined ? pkg.slots?.[parseInt(slotIndex)] : undefined;
                                  globalAddToCart({
                                    id: currentItemId,
                                    name: pkg.title,
                                    price: pkg.price,
                                    type: 'WFH Stay',
                                    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=400&q=80',
                                    dateRange: formatDateRange(selectedDate, pkg.duration, slot)
                                  });
                                }}
                                disabled={pkg.isAvailable === false || (pkg.slots && pkg.slots.length > 0 && selectedSlots[pkg.id] === undefined)}
                                className="w-full h-full bg-transparent hover:bg-transparent text-inherit border-none shadow-none z-10"
                              >
                                <AnimatePresence mode="wait">
                                  <motion.div
                                    key={quantity > 0 ? 'plus' : 'add'}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.5 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                    className="flex items-center justify-center gap-2"
                                  >
                                    {pkg.isAvailable === false ? 'Unavailable' : (quantity > 0 ? <Plus className="h-5 w-5" /> : 'Add to Cart')}
                                  </motion.div>
                                </AnimatePresence>
                              </Button>
                              {quantity > 0 && (
                                <motion.div 
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1.5, opacity: 0 }}
                                  transition={{ duration: 0.5 }}
                                  className="absolute inset-0 bg-white/20 rounded-full pointer-events-none"
                                />
                              )}
                            </motion.div>
                          </>
                        );
                      })()}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center space-x-4 mb-8">
            <ShieldCheck className="h-12 w-12 text-terracotta" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-forest mb-6">Safe, Secure & Soulful</h2>
          <p className="text-forest/70 text-lg leading-relaxed mb-10">
            We understand the needs of digital nomads. From high-speed internet to 24/7 security and home-cooked organic meals, 
            we ensure your stay is productive and peaceful.
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale">
            {/* Mock logos */}
            <div className="font-bold text-2xl">NOMADLIST</div>
            <div className="font-bold text-2xl">WORKATION</div>
            <div className="font-bold text-2xl">HIMALAYAS</div>
          </div>
        </div>
      </section>

      {/* WFH Detail Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="relative h-64 shrink-0">
              <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80" alt={selectedPackage.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <Plus className="h-6 w-6 rotate-45 text-forest" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-6 text-forest">
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-2">{selectedPackage.title}</h2>
                  <div className="flex items-center gap-4 text-sm opacity-60">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-terracotta" /> {selectedPackage.duration}</span>
                    <span className="flex items-center gap-1"><Wifi className="h-4 w-4 text-terracotta" /> Starlink Ready</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-terracotta">{selectedPackage.price}</div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Description</h4>
                  <p className="text-forest/70 text-sm leading-relaxed">
                    {selectedPackage.description || "Experience the perfect blend of work and wellness in the heart of the Himalayas. Our WFH packages are designed to provide you with a productive environment and a peaceful retreat."}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Included Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedPackage.features.map((f: string) => (
                      <div key={f} className="flex items-center text-sm text-forest/80 bg-cream/50 p-3 rounded-xl">
                        <CheckCircle2 className="h-4 w-4 text-terracotta mr-2 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {selectedPackage.slots && selectedPackage.slots.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Select Available Slot</label>
                    <select 
                      value={selectedSlots[selectedPackage.id] || ''}
                      onChange={(e) => setSelectedSlots({ ...selectedSlots, [selectedPackage.id]: e.target.value })}
                      className="w-full rounded-xl border-forest/10 p-3 bg-cream/20 focus:outline-none focus:ring-2 focus:ring-terracotta/20 text-forest"
                    >
                      <option value="">Select a slot</option>
                      {selectedPackage.slots.map((slot: any, i: number) => (
                        <option key={i} value={i}>
                          {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <Button 
                  onClick={() => {
                    const slotIndex = selectedSlots[selectedPackage.id];
                    const slot = slotIndex !== undefined ? selectedPackage.slots?.[parseInt(slotIndex)] : undefined;
                    globalAddToCart({
                      id: `wfh-${selectedPackage.title.toLowerCase().replace(/\s+/g, '-')}`,
                      name: selectedPackage.title,
                      price: selectedPackage.price,
                      type: 'WFH Stay',
                      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=400&q=80',
                      dateRange: formatDateRange(selectedDate, selectedPackage.duration, slot)
                    });
                    setSelectedPackage(null);
                  }}
                  disabled={selectedPackage.slots && selectedPackage.slots.length > 0 && selectedSlots[selectedPackage.id] === undefined}
                  className="w-full bg-forest hover:bg-forest/90 text-white py-6 rounded-full text-lg font-bold shadow-xl shadow-forest/20"
                >
                  Book This Stay
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
