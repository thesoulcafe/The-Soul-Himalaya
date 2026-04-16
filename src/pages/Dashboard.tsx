import { useEffect, useState } from 'react';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, ArrowRight, LogOut, Mountain, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface Booking {
  id: string;
  item: string;
  price: string;
  type: string;
  createdAt: any;
  status: string;
}

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    const q = query(
      collection(db, 'bookings'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(bookingData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, navigate]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-cream pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-heading font-bold text-forest mb-2">
              Welcome, {user.displayName || 'Traveler'}
            </h1>
            <p className="text-forest/60">Your Himalayan journey at a glance.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="border-forest/20 text-forest hover:bg-forest hover:text-white"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking History */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-heading font-bold text-forest flex items-center gap-2">
              <Calendar className="h-6 w-6 text-terracotta" />
              Booking History
            </h2>
            
            {loading ? (
              <div className="animate-pulse space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="h-32 bg-forest/5 rounded-2xl" />
                ))}
              </div>
            ) : bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="border-forest/10 hover:shadow-md transition-shadow p-0">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h3 className="font-bold text-lg text-forest">{booking.item}</h3>
                          <div className="flex items-center gap-4 text-sm text-forest/60">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {booking.createdAt?.toDate().toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              Parvati Valley
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-terracotta">{booking.price}</div>
                          <div className="text-xs uppercase tracking-widest text-forest/40 font-bold">{booking.status || 'Confirmed'}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-dashed border-forest/20 bg-transparent">
                <CardContent className="p-12 text-center">
                  <Mountain className="h-12 w-12 text-forest/10 mx-auto mb-4" />
                  <p className="text-forest/40 mb-6">No bookings found yet. Your adventure awaits!</p>
                  <Button 
                    nativeButton={false}
                    render={<Link to="/services" />} 
                    className="bg-terracotta text-white"
                  >
                    Explore Experiences
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Our Experiences Quick Access */}
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-forest flex items-center gap-2">
              <Compass className="h-6 w-6 text-terracotta" />
              Our Experiences
            </h2>
            <div className="space-y-4">
              {[
                { title: 'Tours', desc: 'Curated Himalayan journeys', icon: Mountain, href: '/tours' },
                { title: 'Treks', desc: 'Wild trails & hidden valleys', icon: Compass, href: '/treks' },
                { title: 'WFH Stay', desc: 'Work from the mountains', icon: MapPin, href: '/wfh' },
              ].map((exp) => (
                <Link key={exp.title} to={exp.href}>
                  <Card className="border-forest/10 hover:border-terracotta transition-colors group mb-4">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="p-3 bg-forest/5 rounded-xl group-hover:bg-terracotta/10 transition-colors">
                        <exp.icon className="h-5 w-5 text-terracotta" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-forest">{exp.title}</h4>
                        <p className="text-xs text-forest/60">{exp.desc}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-forest/20 group-hover:text-terracotta transition-colors" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
              <Button 
                nativeButton={false}
                render={<Link to="/services" />} 
                variant="outline" 
                className="w-full border-forest/20 text-forest hover:bg-forest hover:text-white"
              >
                View All Experiences
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
