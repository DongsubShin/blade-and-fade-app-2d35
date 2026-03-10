import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const UserLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-[#1A1A1A] font-bold text-xl uppercase tracking-wider">
                Blade & Fade
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-[#1E293B] font-medium hover:text-[#C9A84C] transition-colors">Home</Link>
              <Link to="/services" className="text-[#1E293B] font-medium hover:text-[#C9A84C] transition-colors">Services</Link>
              <Link to="/queue" className="text-[#1E293B] font-medium hover:text-[#C9A84C] transition-colors">Live Queue</Link>
              <Link to="/book" className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-md font-bold hover:bg-opacity-90 transition-all shadow-sm">
                Book Now
              </Link>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-primary p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        <Outlet />
      </main>

      <footer className="bg-[#1A1A1A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 Blade & Fade Barbershop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};