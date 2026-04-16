import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Flower2, Sun, Moon, Wind, Heart, Sparkles, CheckCircle2, Home as HomeIcon, Edit2, Clock, Star, Zap } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';
import ImageSlider from '@/components/ImageSlider';

import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useState, useEffect } from 'react';
import { DEFAULT_YOGA } from '@/constants';

export default function Yoga() {
  const { profile } = useAuth();
  const [packageList, setPackageList] = useState<any[]>(DEFAULT_YOGA);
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
    const q = query(collection(db, 'content'), where('type', '==', 'yoga'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const dbPackages = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data().data
        })).sort((a, b) => {
          const aAvail = a.isAvailable !== false;
          const bAvail = b.isAvailable !== false;
          if (aAvail && !bAvail) return -1;
          if (!aAvail && bAvail) return 1;
          return 0;
        });
        setPackageList(dbPackages);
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
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Yoga Retreats</h1>
        <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Heal Your Soul</p>
      </div>

      {/* Philosophy */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="bg-cream p-6 rounded-full w-fit mx-auto">
              <Sun className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-forest">Awaken</h3>
            <p className="text-forest/60 text-sm">Start your day with the first light, aligning your body with the rhythm of nature.</p>
          </div>
          <div className="space-y-4">
            <div className="bg-cream p-6 rounded-full w-fit mx-auto">
              <Wind className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-forest">Breathe</h3>
            <p className="text-forest/60 text-sm">Master the art of Pranayama, using the pure Himalayan air to cleanse your spirit.</p>
          </div>
          <div className="space-y-4">
            <div className="bg-cream p-6 rounded-full w-fit mx-auto">
              <Moon className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-forest">Reflect</h3>
            <p className="text-forest/60 text-sm">End your day in deep meditation, finding peace in the silence of the peaks.</p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest mb-4">Retreat Packages</h2>
            <p className="text-forest/60">Curated experiences for every stage of your spiritual journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packageList.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white h-full flex flex-col group">
                  <div className="relative h-64 overflow-hidden">
                    <ImageSlider 
                      images={[pkg.image, ...(pkg.images || [])].filter(Boolean)} 
                      alt={pkg.title}
                      className="h-full w-full"
                    />
                    <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                    {pkg.isAvailable === false && (
                      <div className="absolute inset-0 bg-forest/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                        <Badge className="bg-rose-500 text-white border-none px-6 py-2 text-sm font-bold shadow-xl">
                          Currently Unavailable
                        </Badge>
                      </div>
                    )}
                    {profile?.role === 'admin' && (
                      <Link 
                        to={pkg.id ? `/admin?tab=content&type=yoga&edit=${pkg.id}` : `/admin?tab=content&type=yoga`}
                        className="absolute top-6 right-6 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors group/edit"
                        title={pkg.id ? "Edit Package" : "Sync defaults to edit"}
                      >
                        <Edit2 className="h-4 w-4 text-forest group-hover/edit:text-terracotta transition-colors" />
                      </Link>
                    )}
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-white/90 text-forest px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                        {pkg.focus}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-10 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-2xl font-heading font-bold text-forest">{pkg.title}</h3>
                      <div className="text-terracotta font-bold">{pkg.price}</div>
                    </div>
                    <ul className="space-y-4 mb-10 flex-grow">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-3 text-forest/70 text-sm">
                          <Sparkles className="h-4 w-4 text-terracotta shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Slot Selection */}
                    {pkg.slots && pkg.slots.length > 0 && (
                      <div className="mb-6 p-4 rounded-2xl bg-forest/[0.03] border border-forest/5">
                        <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest block mb-2">Available Slots</label>
                        <select 
                          value={selectedSlots[pkg.id] || ''}
                          onChange={(e) => {
                            if (e.target.value === 'customize') {
                              window.location.href = '/contact';
                              return;
                            }
                            setSelectedSlots({ ...selectedSlots, [pkg.id]: e.target.value });
                          }}
                          className="w-full bg-white border-forest/10 rounded-xl p-2 text-xs text-forest font-medium focus:ring-2 focus:ring-terracotta/20 outline-none"
                        >
                          <option value="">Select a slot</option>
                          {pkg.slots.map((slot: any, i: number) => (
                            <option key={i} value={i}>
                              {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </option>
                          ))}
                          <option value="customize">✨ Customize Trip</option>
                        </select>
                      </div>
                    )}

                    <div className="mb-6">
                      <Button 
                        variant="link" 
                        className="text-forest hover:text-terracotta p-0 font-bold"
                        onClick={() => setSelectedPackage(pkg)}
                      >
                        View Details
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      {(() => {
                        const slotIndex = selectedSlots[pkg.id];
                        const baseId = `yoga-${pkg.title.toLowerCase().replace(/\s+/g, '-')}`;
                        const currentItemId = `${baseId}${slotIndex !== undefined ? `-slot-${slotIndex}` : ''}`;
                        const quantity = getItemQuantity(currentItemId);
                        
                        return (
                          <>
                            {quantity > 0 && pkg.isAvailable !== false && (
                              <>
                                <Button 
                                  size="icon" 
                                  variant="outline" 
                                  className="h-10 w-10 rounded-full border-forest/10"
                                  onClick={() => globalUpdateQuantity(currentItemId, quantity - 1)}
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="font-bold text-forest text-lg">{quantity}</span>
                              </>
                            )}
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={cn(
                                "rounded-full h-12 transition-all duration-500 flex items-center justify-center overflow-hidden relative",
                                quantity > 0 ? "w-12 p-0 flex-grow-0 bg-forest text-white" : "flex-grow bg-forest hover:bg-forest/90 text-white shadow-lg shadow-forest/20",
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
                                    type: 'Yoga Retreat',
                                    image: pkg.image,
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

      {/* Quote Section */}
      <section className="py-32 bg-forest text-cream text-center px-6">
        <div className="max-w-3xl mx-auto">
          <Heart className="h-12 w-12 text-terracotta mx-auto mb-8" />
          <blockquote className="text-3xl md:text-5xl font-heading italic mb-8 leading-tight">
            "The mountains are the beginning and the end of all natural scenery."
          </blockquote>
          <cite className="text-terracotta font-bold uppercase tracking-widest not-italic">— John Ruskin</cite>
        </div>
      </section>

      {/* Yoga Detail Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="relative h-64 shrink-0">
              <img src={selectedPackage.image} alt={selectedPackage.title} className="w-full h-full object-cover" />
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
                    <span className="flex items-center gap-1"><Flower2 className="h-4 w-4 text-terracotta" /> {selectedPackage.focus}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-terracotta">{selectedPackage.price}</div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Description</h4>
                  <p className="text-forest/70 text-sm leading-relaxed">
                    {selectedPackage.description || "Immerse yourself in the ancient practice of yoga amidst the serene beauty of the Himalayas. Our retreats offer a holistic approach to wellness, combining physical postures, breathwork, and meditation."}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Retreat Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedPackage.features.map((f: string) => (
                      <div key={f} className="flex items-center text-sm text-forest/80 bg-cream/50 p-3 rounded-xl">
                        <Sparkles className="h-4 w-4 text-terracotta mr-2 shrink-0" />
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
                      id: `yoga-${selectedPackage.title.toLowerCase().replace(/\s+/g, '-')}`,
                      name: selectedPackage.title,
                      price: selectedPackage.price,
                      type: 'Yoga Retreat',
                      image: selectedPackage.image,
                      dateRange: formatDateRange(selectedDate, selectedPackage.duration, slot)
                    });
                    setSelectedPackage(null);
                  }}
                  disabled={selectedPackage.slots && selectedPackage.slots.length > 0 && selectedSlots[selectedPackage.id] === undefined}
                  className="w-full bg-forest hover:bg-forest/90 text-white py-6 rounded-full text-lg font-bold shadow-xl shadow-forest/20"
                >
                  Book This Retreat
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
