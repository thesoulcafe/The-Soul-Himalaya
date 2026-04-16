import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Wind, Waves, MapPin, Shield, Zap, ArrowRight, Home as HomeIcon, Star, Edit2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';
import { useAuth } from '@/lib/AuthContext';
import ImageSlider from '@/components/ImageSlider';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { DEFAULT_ADVENTURE } from '@/constants';

export default function Adventure() {
  const { profile } = useAuth();
  const [activities, setActivities] = useState<any[]>(DEFAULT_ADVENTURE);
  const { cart: globalCart, addToCart: globalAddToCart, updateQuantity: globalUpdateQuantity } = useCart();
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const selectedDate = new Date().toISOString();

  useEffect(() => {
    const q = query(collection(db, 'content'), where('type', '==', 'adventure'));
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
        setActivities(dbItems);
      }
    });

    return () => unsubscribe();
  }, []);

  const getItemQuantity = (id: string) => {
    return globalCart.find(i => i.id === id)?.quantity || 0;
  };

  const getIcon = (title: string) => {
    if (title.toLowerCase().includes('para')) return Wind;
    if (title.toLowerCase().includes('raft')) return Waves;
    return Zap;
  };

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

  return (
    <div className="pt-24">
      {/* Tagline */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Adventure Sports</h1>
        <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Feel The Adrenaline</p>
      </div>

      {/* Activities Grid */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-none shadow-2xl rounded-[2.5rem] bg-white h-full flex flex-col group">
                    <div className="relative h-80 overflow-hidden">
                      <ImageSlider 
                        images={[activity.image, ...(activity.images || [])].filter(Boolean)} 
                        alt={activity.title}
                        className="h-full w-full"
                      />
                      <div className="absolute top-6 left-6 bg-white/90 p-3 rounded-2xl shadow-lg flex items-center gap-3 z-10">
                        {React.createElement(getIcon(activity.title), { className: "h-6 w-6 text-terracotta" })}
                        {activity.isAvailable === false && (
                          <Badge className="bg-rose-500 text-white border-none px-3 py-1 text-[10px] font-bold rounded-full">
                            Unavailable
                          </Badge>
                        )}
                      </div>
                      {activity.isAvailable === false && (
                        <div className="absolute inset-0 bg-forest/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                          <Badge className="bg-rose-500 text-white border-none px-6 py-2 text-sm font-bold shadow-xl">
                            Currently Unavailable
                          </Badge>
                        </div>
                      )}
                      {profile?.role === 'admin' && (
                        <Link 
                          to={activity.id ? `/admin?tab=content&type=adventure&edit=${activity.id}` : `/admin?tab=content&type=adventure`}
                          className="absolute top-6 right-6 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors group/edit"
                          title={activity.id ? "Edit Activity" : "Sync defaults to edit"}
                        >
                          <Edit2 className="h-4 w-4 text-forest group-hover/edit:text-terracotta transition-colors" />
                        </Link>
                      )}
                    </div>
                  <CardContent className="p-10 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-3xl font-heading font-bold text-forest">{activity.title}</h3>
                      <div className="text-terracotta font-bold text-xl">{activity.price}</div>
                    </div>
                    <p className="text-forest/70 mb-8 leading-relaxed">
                      {activity.description}
                    </p>

                    {activity.slots && activity.slots.length > 0 && (
                      <div className="mb-8 space-y-3">
                        <div className="flex justify-between items-center px-1">
                          <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest">Select Available Slot</label>
                        </div>
                        <select 
                          className="w-full h-12 rounded-xl bg-forest/[0.03] border-none focus:ring-2 focus:ring-terracotta/20 font-medium px-4 outline-none appearance-none cursor-pointer text-sm"
                          value={selectedSlots[activity.id] || ''}
                          onChange={(e) => {
                            if (e.target.value === 'customize') {
                              window.location.href = '/contact';
                              return;
                            }
                            setSelectedSlots({ ...selectedSlots, [activity.id]: e.target.value });
                          }}
                        >
                          <option value="" disabled>Choose a date range...</option>
                          {activity.slots.map((slot: any, idx: number) => (
                            <option key={idx} value={idx} disabled={!slot.available}>
                              {formatDateRange('', '', slot)} {!slot.available ? '(Full)' : ''}
                            </option>
                          ))}
                          <option value="customize">✨ Customize Trip</option>
                        </select>
                      </div>
                    )}

                    <div className="space-y-3 mb-10 flex-grow">
                      {activity.highlights.map((h) => (
                        <div key={h} className="flex items-center text-sm text-forest/80">
                          <Zap className="h-4 w-4 text-terracotta mr-3" />
                          {h}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-6 border-t border-forest/5">
                      <div className="text-xs uppercase tracking-widest font-bold text-forest/40">
                        Duration: {activity.duration}
                      </div>
                      <div className="flex items-center gap-3">
                        {(() => {
                          const slotIndex = selectedSlots[activity.id];
                          const baseId = `adventure-${activity.title.toLowerCase().replace(/\s+/g, '-')}`;
                          const currentItemId = `${baseId}${slotIndex !== undefined ? `-slot-${slotIndex}` : ''}`;
                          const quantity = getItemQuantity(currentItemId);
                          
                          return (
                            <>
                              {quantity > 0 && activity.isAvailable !== false && (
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
                                quantity > 0 ? "w-12 p-0 flex-grow-0 bg-terracotta text-white" : "flex-grow bg-terracotta hover:bg-terracotta/90 text-white shadow-lg shadow-terracotta/20",
                                activity.isAvailable === false && "bg-forest/10 text-forest/30 cursor-not-allowed"
                              )}
                            >
                              <Button 
                                onClick={() => {
                                  const slot = slotIndex !== undefined ? activity.slots?.[parseInt(slotIndex)] : undefined;
                                  globalAddToCart({
                                    id: currentItemId,
                                    name: activity.title,
                                    price: activity.price,
                                    type: 'Adventure Activity',
                                    image: activity.image,
                                    dateRange: formatDateRange(selectedDate, activity.duration, slot)
                                  });
                                }}
                                disabled={activity.isAvailable === false || (activity.slots && activity.slots.length > 0 && selectedSlots[activity.id] === undefined)}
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
                                    {activity.isAvailable === false ? 'Unavailable' : (quantity > 0 ? <Plus className="h-5 w-5" /> : 'Add to Cart')}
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
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-24 bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Shield className="h-16 w-16 text-terracotta mb-8" />
            <h2 className="text-4xl font-heading font-bold mb-6">Your Safety is Our Priority</h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              We work only with certified pilots and experienced rafters who have years of experience in the Himalayan terrain. 
              All equipment is regularly inspected and meets international safety standards.
            </p>
            <ul className="space-y-4">
              {[
                'Certified Professional Guides',
                'Top-of-the-line Safety Gear',
                'Comprehensive Pre-flight/Pre-raft Briefing',
                'Emergency Response Team on Standby'
              ].map((item) => (
                <li key={item} className="flex items-center space-x-3">
                  <div className="h-1.5 w-1.5 bg-terracotta rounded-full" />
                  <span className="text-cream/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1530866495547-08497ff13ee2?auto=format&fit=crop&w=1000&q=80"
                alt="Safety Gear"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
