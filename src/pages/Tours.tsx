import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Calendar, Users, MapPin, Clock, Star, CheckCircle2, Home as HomeIcon, Edit2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useCart } from '@/lib/CartContext';
import ImageSlider from '@/components/ImageSlider';

import { DEFAULT_TOURS } from '@/constants';

import { useAuth } from '@/lib/AuthContext';

export default function Tours() {
  const { profile } = useAuth();
  const [tours, setTours] = useState<any[]>(DEFAULT_TOURS);
  const [selectedDate, setSelectedDate] = useState('2026-06-10');
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const [selectedTour, setSelectedTour] = useState<any>(null);
  const { cart: globalCart, addToCart: globalAddToCart, updateQuantity: globalUpdateQuantity } = useCart();

  const getItemQuantity = (id: string) => {
    return globalCart.find(i => i.id === id)?.quantity || 0;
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

  useEffect(() => {
    const q = query(collection(db, 'content'), where('type', '==', 'tour'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const dbTours = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data().data
        })).sort((a, b) => {
          const aAvail = a.isAvailable !== false;
          const bAvail = b.isAvailable !== false;
          if (aAvail && !bAvail) return -1;
          if (!aAvail && bAvail) return 1;
          return 0;
        });
        setTours(dbTours);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-24">
      {/* Tagline */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Tour Packages</h1>
        <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Handpicked Mountain Journeys</p>
      </div>

      {/* Tour List */}
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            {tours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-xl rounded-3xl bg-white group h-full flex flex-col p-0">
                  <div className="relative h-64 overflow-hidden">
                    <ImageSlider 
                      images={[tour.image, ...(tour.images || [])].filter(Boolean)} 
                      alt={tour.title}
                      className="h-full w-full"
                    />
                    <Badge className="absolute top-4 left-4 bg-terracotta text-white border-none z-10">
                      Best Seller
                    </Badge>
                    {tour.isAvailable === false && (
                      <div className="absolute inset-0 bg-forest/40 backdrop-blur-[2px] flex items-center justify-center z-10">
                        <Badge className="bg-rose-500 text-white border-none px-6 py-2 text-sm font-bold shadow-xl">
                          Currently Unavailable
                        </Badge>
                      </div>
                    )}
                    {profile?.role === 'admin' && (
                      <Link 
                        to={tour.id ? `/admin?tab=content&type=tour&edit=${tour.id}` : `/admin?tab=content&type=tour`}
                        className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors group/edit"
                        title={tour.id ? "Edit Tour" : "Sync defaults to edit"}
                      >
                        <Edit2 className="h-4 w-4 text-forest group-hover/edit:text-terracotta transition-colors" />
                      </Link>
                    )}
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center text-yellow-500 text-sm font-bold">
                          <Star className="h-4 w-4 fill-current mr-1" />
                          {tour.rating} ({tour.reviews} reviews)
                        </div>
                        <div className="text-terracotta font-bold text-xl">{tour.price}</div>
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-forest mb-4">{tour.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-forest/60 mb-6">
                        <div className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {tour.duration}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 mb-6">
                        {tour.highlights.map((h) => (
                          <div key={h} className="flex items-center text-sm text-forest/80">
                            <CheckCircle2 className="h-4 w-4 text-terracotta mr-2" />
                            {h}
                          </div>
                        ))}
                      </div>

                      {/* Slot Selection */}
                      {tour.slots && tour.slots.length > 0 && (
                        <div className="mb-6 p-4 rounded-2xl bg-forest/[0.03] border border-forest/5">
                          <label className="text-[10px] font-bold text-forest/40 uppercase tracking-widest block mb-2">Available Slots</label>
                          <select 
                            value={selectedSlots[tour.id] || ''}
                            onChange={(e) => {
                              if (e.target.value === 'customize') {
                                document.getElementById('customize-trip')?.scrollIntoView({ behavior: 'smooth' });
                                return;
                              }
                              setSelectedSlots({ ...selectedSlots, [tour.id]: e.target.value });
                            }}
                            className="w-full bg-white border-forest/10 rounded-xl p-2 text-xs text-forest font-medium focus:ring-2 focus:ring-terracotta/20 outline-none"
                          >
                            <option value="">Select a slot</option>
                            {tour.slots.map((slot: any, i: number) => (
                              <option key={i} value={i}>
                                {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </option>
                            ))}
                            <option value="customize">✨ Customize Trip</option>
                          </select>
                        </div>
                      )}
                    </div>
                    <div className="mt-auto pt-6 border-t border-forest/5 flex items-center justify-between">
                      <Button 
                        variant="link" 
                        className="text-forest hover:text-terracotta p-0 font-bold"
                        onClick={() => setSelectedTour(tour)}
                      >
                        View Details
                      </Button>
                      <div className="flex items-center gap-3">
                        {(() => {
                          const slotIndex = selectedSlots[tour.id];
                          const currentItemId = `tour-${tour.id}${slotIndex !== undefined ? `-slot-${slotIndex}` : ''}`;
                          const quantity = getItemQuantity(currentItemId);
                          
                          return (
                            <>
                              {quantity > 0 && tour.isAvailable !== false && (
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
                                  quantity > 0 ? "w-12 p-0 flex-grow-0 bg-forest text-white" : "flex-grow bg-forest hover:bg-forest/90 text-white shadow-lg hover:shadow-forest/20",
                                  tour.isAvailable === false && "bg-forest/10 text-forest/30 cursor-not-allowed"
                                )}
                              >
                                <Button 
                                  onClick={() => {
                                    const slot = slotIndex !== undefined ? tour.slots?.[parseInt(slotIndex)] : undefined;
                                    globalAddToCart({
                                      id: currentItemId,
                                      name: tour.title,
                                      price: tour.price,
                                      type: 'Tour',
                                      image: tour.image,
                                      dateRange: formatDateRange(selectedDate, tour.duration, slot)
                                    });
                                  }}
                                  disabled={tour.isAvailable === false || (tour.slots && tour.slots.length > 0 && selectedSlots[tour.id] === undefined)}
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
                                      {tour.isAvailable === false ? 'Unavailable' : (quantity > 0 ? <Plus className="h-5 w-5" /> : 'Add to Cart')}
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
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1" id="customize-trip">
            <div className="sticky top-32">
              <Card className="border-none shadow-2xl rounded-3xl bg-white p-8">
                <h3 className="text-2xl font-heading font-bold text-forest mb-6">Customize your trip</h3>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Full Name</label>
                    <Input placeholder="Enter your name" className="rounded-xl border-forest/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Email Address</label>
                    <Input type="email" placeholder="Enter your email" className="rounded-xl border-forest/10" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Places to Visit</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Tosh', 'Kasol', 'Malana', 'Manikaran', 'Pulga', 'Kalga'].map(place => (
                        <label key={place} className="flex items-center space-x-2 text-xs text-forest/70 cursor-pointer hover:text-terracotta transition-colors">
                          <input type="checkbox" className="rounded border-forest/10 text-terracotta focus:ring-terracotta" />
                          <span>{place}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Treks to Include</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Kheerganga', 'Bunbuni Pass', 'Sar Pass', 'Pin Parvati'].map(trek => (
                        <label key={trek} className="flex items-center space-x-2 text-xs text-forest/70 cursor-pointer hover:text-terracotta transition-colors">
                          <input type="checkbox" className="rounded border-forest/10 text-terracotta focus:ring-terracotta" />
                          <span>{trek}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-forest/70">Date</label>
                      <Input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="rounded-xl border-forest/10" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-forest/70">Guests</label>
                      <Input type="number" min="1" placeholder="1" className="rounded-xl border-forest/10" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Special Requests</label>
                    <Textarea placeholder="Any specific requirements?" className="rounded-xl border-forest/10" />
                  </div>
                  <Button className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-6 rounded-full text-lg font-bold">
                    Enquire Now
                  </Button>
                </form>
                <p className="text-center text-xs text-forest/40 mt-6">
                  Our experts will contact you with a personalized itinerary.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Detail Modal */}
      {selectedTour && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-forest/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
          >
            <div className="relative h-64 shrink-0">
              <img src={selectedTour.image} alt={selectedTour.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <Plus className="h-6 w-6 rotate-45 text-forest" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-forest mb-2">{selectedTour.title}</h2>
                  <div className="flex items-center gap-4 text-sm text-forest/60">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-terracotta" /> {selectedTour.duration}</span>
                    <span className="flex items-center gap-1"><Star className="h-4 w-4 text-yellow-500 fill-current" /> {selectedTour.rating}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-terracotta">{selectedTour.price}</div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Highlights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedTour.highlights.map((h: string) => (
                      <div key={h} className="flex items-center text-sm text-forest/80 bg-cream/50 p-3 rounded-xl">
                        <CheckCircle2 className="h-4 w-4 text-terracotta mr-2 shrink-0" />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-forest mb-3 uppercase tracking-widest text-xs">Description</h4>
                  <p className="text-forest/70 text-sm leading-relaxed">
                    {selectedTour.description || "Experience the magic of the Himalayas with our curated expedition. This journey takes you through ancient villages, lush forests, and breathtaking mountain passes. Includes professional guides, comfortable stays, and authentic local meals."}
                  </p>
                </div>

                {selectedTour.slots && selectedTour.slots.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-forest/70">Select Available Slot</label>
                    <select 
                      value={selectedSlots[selectedTour.id] || ''}
                      onChange={(e) => setSelectedSlots({ ...selectedSlots, [selectedTour.id]: e.target.value })}
                      className="w-full rounded-xl border-forest/10 p-3 bg-cream/20 focus:outline-none focus:ring-2 focus:ring-terracotta/20 text-forest"
                    >
                      <option value="">Select a slot</option>
                      {selectedTour.slots.map((slot: any, i: number) => (
                        <option key={i} value={i}>
                          {new Date(slot.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })} - {new Date(slot.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <Button 
                  onClick={() => {
                    const slotIndex = selectedSlots[selectedTour.id];
                    const slot = slotIndex !== undefined ? selectedTour.slots?.[parseInt(slotIndex)] : undefined;
                    globalAddToCart({
                      id: `tour-${selectedTour.id}`,
                      name: selectedTour.title,
                      price: selectedTour.price,
                      type: 'Tour',
                      image: selectedTour.image,
                      dateRange: formatDateRange(selectedDate, selectedTour.duration, slot)
                    });
                    setSelectedTour(null);
                  }}
                  disabled={selectedTour.slots && selectedTour.slots.length > 0 && selectedSlots[selectedTour.id] === undefined}
                  className="w-full bg-forest hover:bg-forest/90 text-white py-6 rounded-full text-lg font-bold shadow-xl shadow-forest/20"
                >
                  Book This Experience
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
