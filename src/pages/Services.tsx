import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Map, Coffee, Home as HomeIcon, Wind, Compass, Flower2, ShoppingBag, Star, Edit2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useAuth } from '@/lib/AuthContext';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { DEFAULT_SERVICES } from '@/constants';

export default function Services() {
  const { profile } = useAuth();
  const [services, setServices] = useState<any[]>(DEFAULT_SERVICES);

  const getIcon = (title: string) => {
    if (title.toLowerCase().includes('tour')) return Map;
    if (title.toLowerCase().includes('wfh')) return HomeIcon;
    if (title.toLowerCase().includes('yoga')) return Flower2;
    if (title.toLowerCase().includes('meditation')) return Flower2;
    if (title.toLowerCase().includes('trek')) return Compass;
    if (title.toLowerCase().includes('shop')) return ShoppingBag;
    if (title.toLowerCase().includes('adventure')) return Wind;
    return Compass;
  };

  useEffect(() => {
    const q = query(collection(db, 'content'), where('type', '==', 'service'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const dbServices = snapshot.docs
          .map(doc => ({
            id: doc.id,
            ...doc.data().data
          }))
          .filter(service => {
            const title = (service.title || '').toLowerCase();
            return !title.includes('cafe') && !title.includes('food');
          })
          .sort((a, b) => {
          // Sort by order first
          const aOrder = a.order || 999;
          const bOrder = b.order || 999;
          if (aOrder !== bOrder) return aOrder - bOrder;

          // Then by availability
          const aAvail = a.isAvailable !== false;
          const bAvail = b.isAvailable !== false;
          if (aAvail && !bAvail) return -1;
          if (!aAvail && bAvail) return 1;
          return 0;
        });
        setServices(dbServices);
      }
    });

    return () => unsubscribe();
  }, []);

  const getCardStyle = (theme: string) => {
    switch (theme) {
      case 'forest':
        return 'bg-forest text-cream border-none';
      case 'terracotta':
        return 'bg-terracotta text-white border-none';
      case 'cream':
        return 'bg-cream text-forest border-forest/10';
      case 'luxury':
        return 'bg-black text-white border-gold/20 border-2';
      default:
        return 'bg-white text-forest border-none';
    }
  };

  const getTextColor = (theme: string) => {
    if (['forest', 'terracotta', 'luxury'].includes(theme)) return 'text-white/80';
    return 'text-forest/70';
  };

  return (
    <div className="pt-24 pb-24 px-6 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Tagline */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-2">Our Experiences</h1>
          <p className="text-terracotta font-medium tracking-widest uppercase text-xs">Soulful Himalayan Journeys</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ delay: index * 0.03, type: 'spring', stiffness: 300 }}
              className="group"
            >
              <Link to={service.link || '#'}>
                <Card className={cn(
                  "relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl h-full border-0 p-0",
                  index % 4 === 0 ? "bg-forest text-cream" : 
                  index % 4 === 1 ? "bg-terracotta text-white" : 
                  index % 4 === 2 ? "bg-cream text-forest border border-forest/10" : 
                  "bg-black text-white"
                )}>
                  {/* Vibrant Gradient Overlay */}
                  <div className={cn(
                    "absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity duration-500",
                    index % 4 === 0 ? "bg-gradient-to-br from-white to-transparent" : 
                    index % 4 === 1 ? "bg-gradient-to-br from-white to-transparent" : 
                    index % 4 === 2 ? "bg-gradient-to-br from-terracotta to-transparent" : 
                    "bg-gradient-to-br from-gold to-transparent"
                  )} />
                  
                  <CardContent className="p-5 flex flex-col items-center text-center h-full relative z-10">
                    {service.isAvailable === false && (
                      <div className="absolute inset-0 bg-forest/40 backdrop-blur-[1px] flex items-center justify-center z-20">
                        <Badge className="bg-rose-500 text-white border-none px-3 py-1 text-[9px] font-bold shadow-xl">
                          Unavailable
                        </Badge>
                      </div>
                    )}
                    {profile?.role === 'admin' && (
                      <Link 
                        to={service.id ? `/admin?tab=content&type=service&edit=${service.id}` : `/admin?tab=content&type=service`}
                        className="absolute top-4 right-4 bg-white/90 p-1.5 rounded-full shadow-lg hover:bg-white transition-colors group/edit z-20"
                        title={service.id ? "Edit Service" : "Sync defaults to edit"}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Edit2 className="h-3 w-3 text-forest group-hover/edit:text-terracotta transition-colors" />
                      </Link>
                    )}
                    <div className={cn(
                      "mb-3 p-2.5 rounded-xl transition-all duration-500 shadow-sm",
                      index % 4 === 2 ? "bg-forest/5" : "bg-white/10 group-hover:bg-white/20"
                    )}>
                      {React.createElement(getIcon(service.title), { className: "h-5 w-5" })}
                    </div>
                    
                    <h3 className="text-sm font-heading font-bold mb-1 tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-[10px] leading-tight opacity-60 mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span>Explore</span>
                      <ArrowRight className="h-2 w-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
