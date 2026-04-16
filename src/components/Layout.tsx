import Navbar from './Navbar';
import Footer from './Footer';
import { Home } from 'lucide-react';
import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-terracotta selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Sticky Home Icon - Right Corner (where cart was) */}
      <div className="fixed bottom-8 right-8 z-50">
        <Link
          to="/"
          className="bg-forest text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group relative border border-white/20"
        >
          <span className="absolute right-full mr-4 px-4 py-2 bg-white text-forest rounded-lg shadow-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-forest/10">
            Back to Home
          </span>
          <Home className="h-7 w-7" />
        </Link>
      </div>
    </div>
  );
}
