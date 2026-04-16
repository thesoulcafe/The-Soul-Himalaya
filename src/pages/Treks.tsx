import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Mountain, Compass, Map, Info, AlertTriangle, CheckCircle2, Home as HomeIcon, Edit2, Clock, Star, Zap } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';
import ImageSlider from '@/components/ImageSlider';

import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useState, useEffect } from 'react';
import { DEFAULT_TREKS } from '@/constants';

export default function Treks() {
  const { profile } = useAuth();
  const [trekList, setTrekList] = useState<any[]>(DEFAULT_TREKS);
  const [selectedDate, setSelectedDate] = useState('2026-06-10');
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const [selectedTrek, setSelectedTrek] = useState<any>(null);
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
      // Treks usually have hours, but for cart we'll assume a 1-day range if it's a day trek
      // or parse days if it's multi-day.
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
    const q = query(collection(db, 'content'), where('type', '==', 'trek'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const dbTreks = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data().data
        })).sort((a, b) => {
          const aAvail = a.isAvailable !== false;
          const bAvail = b.isAvailable !== false;
          if (aAvail && !bAvail) return -1;
          if (!aAvail && bAvail) return 1;
          return 0;
        });
        setTrekList(dbTreks);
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
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Treks & Trails</h1>
        <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Discover Wild Paths</p>
      </div>

      {/* Trek Grid */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {trekList.map((trek, index) => (
              <motion.div
                key={trek.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-2xl rounded-3xl bg-white h-full flex flex-col p-0">
                  <div className="relative h-80 overflow-hidden">
                    <ImageSlider 
                      images={[trek.image, ...(trek.images || [])].filter(Boolean)} 
                      alt={trek.title}
                      className="h-full w-full"
                    />
                    <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
                      <Badge className={`${trek.color} border-none px-4 py-1 text-sm font-bold rounded-full`}>
                        {trek.difficulty}
                      </Badge>
                      {trek.isAvailable === false && (
                        <Badge className="bg-rose-500 text-white border-none px-4 py-1 text-sm font-bold rounded-full shadow-lg">
                          Unavailable
                        </Badge>
                      )}
                    </div>
                    {trek.isAvailable === false && (
                      <div className="absolute inset-0 bg-forest/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                        <Badge className="bg-rose-500 text-white border-none px-6 py-2 text-sm font-bold shadow-xl">
                          Currently Unavailable
                        </Badge>
                      </div>
                    )}
                    {profile?.role === 'admin' && (
                      <Link 
                        to={trek.id ? `/admin?tab=content&type=trek&edit=${trek.id}` : `/admin?tab=content&type=trek`}
                        className="absolute top-6 right-6 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors group/edit"
                        title={trek.id ? "Edit Trek" : "Sync defaults to edit"}
                      >
                        <Edit2 className="h-4 w-4 text-forest group-hover/edit:text-terracotta transition-colors" />
                      </Link>
                    )}
                  </div>
                  <CardContent className="p-10 flex-grow flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-3xl font-heading font-bold text-forest">{trek.title}</h3>
                      <div className="text-terracotta font-bold">{trek.duration}</div>
                    </div>
                    <p className="text-forest/70 mb-8 flex-grow leading-relaxed">
                      {trek.description}
                    </p>
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="text-center p-4 bg-cream rounded-2xl">
                        <Mountain className="h-5 w-5 text-terracotta mx-auto mb-2" />
                        <div className="text-[10px] uppercase tracking-widest text-forest/40">Altitude</div>
                        <div className="font-bold text-forest">{trek.altitude}</div>
                      </div>
                      <div className="text-center p-4 bg-cream rounded-2xl">
                        <Compass className="h-5 w-5 text-terracotta mx-auto mb-2" />
                        <div className="text-[10px] uppercase tracking-widest text-forest/40">Type</div>
                        <div className="font-bold text-forest">Guided</div>
                      </div>
                      <div className="text-center p-4 bg-cream rounded-2xl">
                        <Map className="h-5 w-5 text-terracotta mx-auto mb-2" />
                        <div className="text-[10px] uppercase tracking-widest text-forest/40">Region</div>
                        <div className="font-bold text-forest">Parvati</div>
                      </div>
                    </div>

                    {/* Slot Selection */}
                    {trek.slots && trek.slots.length > 0 && (
                      <div className="mb-6 p-4 rounded-2xl bg-forest/[0.03] border border-forest/5">
                        <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest block mb-2">Available Slots</label>
                        <select 
                          value={selectedSlots[trek.id] || ''}
                          onChange={(e) => {
                            if (e.target.value === 'customize') {
                              window.location.href = '/contact';
                              return;
                            }
                            setSelectedSlots({ ...selectedSlots, [trek.id]: e.target.value });
                          }}
                          className="w-full bg-white border-forest/10 rounded-xl p-2 text-xs text-forest font-medium focus:ring-2 focus:ring-terracotta/20 outline-none"
                        >
                          <option value="">Select a slot</option>
                          {trek.slots.map((slot: any, i: number) => (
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
                        onClick={() => setSelectedTrek(trek)}
                      >
                        View Details
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      {(() => {
                        const slotIndex = selectedSlots[trek.id];
                        const baseId = `trek-${trek.title.toLowerCase().replace(/\s+/g, '-')}`;
                        const currentItemId = `${baseId}${slotIndex !== undefined ? `-slot-${slotIndex}` : ''}`;
                        const quantity = getItemQuantity(currentItemId);
                        
                        return (
                          <>
                            {quantity > 0 && trek.isAvailable !== false && (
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
                                quantity > 0 ? "w-12 p-0 flex-grow-0 bg-terracotta text-white" : "flex-grow bg-terracotta hover:bg-terracotta/90 text-white shadow-lg hover:shadow-terracotta/20",
                                trek.isAvailable === false && "bg-forest/10 text-forest/30 cursor-not-allowed"
                              )}
                            >
                              <Button 
                                onClick={() => {
                                  const slot = slotIndex !== undefined ? trek.slots?.[parseInt(slotIndex)] : undefined;
                                  globalAddToCart({
                                    id: currentItemId,
                                    name: trek.title,
                                    price: trek.price,
                                    type: 'Trek',
                                    image: trek.image,
                                    dateRange: formatDateRange(selectedDate, trek.duration, slot)
                                  });
                                }}
                                disabled={trek.isAvailable === false || (trek.slots && trek.slots.length > 0 && selectedSlots[trek.id] === undefined)}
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
                                    {trek.isAvailable === false ? 'Unavailable' : (quantity > 0 ? <Plus className="h-5 w-5" /> : 'Add to Cart')}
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

      {/* Trekking Info */}
      <section className="py-24 bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="bg-white/10 p-4 rounded-2xl w-fit">
              <Info className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold">Preparation</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Trekking in the Himalayas requires physical fitness and mental preparation. 
              We recommend starting a cardio routine at least 4 weeks before your trek.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-white/10 p-4 rounded-2xl w-fit">
              <AlertTriangle className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold">Safety First</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Our guides are certified in wilderness first aid. We carry oxygen cylinders 
              and medical kits on all high-altitude treks.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-white/10 p-4 rounded-2xl w-fit">
              <CheckCircle2 className="h-8 w-8 text-terracotta" />
            </div>
            <h3 className="text-2xl font-heading font-bold">What's Included</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Professional guides, camping gear, all meals during the trek, 
              permits, and transport from the base camp.
            </p>
          </div>
        </div>
      </section>

      {/* Trek Detail Modal */}
      {selectedTrek && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="relative h-64 shrink-0">
              <img src={selectedTrek.image} alt={selectedTrek.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedTrek(null)}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <Plus className="h-6 w-6 rotate-45 text-forest" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-forest mb-2">{selectedTrek.title}</h2>
                  <div className="flex items-center gap-4 text-sm text-forest/60">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-terracotta" /> {selectedTrek.duration}</span>
                    <span className="flex items-center gap-1"><Mountain className="h-4 w-4 text-terracotta" /> {selectedTrek.altitude}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-terracotta">{selectedTrek.price}</div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Description</h4>
                  <p className="text-forest/70 text-sm leading-relaxed">
                    {selectedTrek.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-cream/50 rounded-2xl">
                    <div className="text-[10px] uppercase tracking-widest text-forest/40 mb-1">Difficulty</div>
                    <div className="font-bold text-forest">{selectedTrek.difficulty}</div>
                  </div>
                  <div className="p-4 bg-cream/50 rounded-2xl">
                    <div className="text-[10px] uppercase tracking-widest text-forest/40 mb-1">Region</div>
                    <div className="font-bold text-forest">Parvati Valley</div>
                  </div>
                </div>

                {selectedTrek.slots && selectedTrek.slots.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Select Available Slot</label>
                    <select 
                      value={selectedSlots[selectedTrek.id] || ''}
                      onChange={(e) => setSelectedSlots({ ...selectedSlots, [selectedTrek.id]: e.target.value })}
                      className="w-full rounded-xl border-forest/10 p-3 bg-cream/20 focus:outline-none focus:ring-2 focus:ring-terracotta/20 text-forest"
                    >
                      <option value="">Select a slot</option>
                      {selectedTrek.slots.map((slot: any, i: number) => (
                        <option key={i} value={i}>
                          {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <Button 
                  onClick={() => {
                    const slotIndex = selectedSlots[selectedTrek.id];
                    const slot = slotIndex !== undefined ? selectedTrek.slots?.[parseInt(slotIndex)] : undefined;
                    globalAddToCart({
                      id: `trek-${selectedTrek.title.toLowerCase().replace(/\s+/g, '-')}`,
                      name: selectedTrek.title,
                      price: selectedTrek.price,
                      type: 'Trek',
                      image: selectedTrek.image,
                      dateRange: formatDateRange(selectedDate, selectedTrek.duration, slot)
                    });
                    setSelectedTrek(null);
                  }}
                  disabled={selectedTrek.slots && selectedTrek.slots.length > 0 && selectedSlots[selectedTrek.id] === undefined}
                  className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-6 rounded-full text-lg font-bold shadow-xl shadow-terracotta/20"
                >
                  Book This Trek
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
