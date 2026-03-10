import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Clock, Award } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#1A1A1A]">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000" 
            alt="Barbershop" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-[#C9A84C]/20 text-[#C9A84C] text-sm font-bold tracking-widest uppercase mb-6">
            Premium Barbering Experience
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 tracking-tight">
            SHARP LOOKS FOR <br /><span className="text-[#C9A84C]">MODERN GENTLEMEN</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Expert cuts, traditional shaves, and a premium atmosphere. Join the queue or book your preferred slot today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/book" className="px-8 py-4 bg-[#C9A84C] text-[#1A1A1A] rounded-md font-bold text-lg hover:bg-[#B8973B] transition-all shadow-lg">
              Book Appointment
            </Link>
            <Link to="/queue" className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-md font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm">
              Join Live Queue
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-6">
                <Scissors className="text-[#C9A84C]" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">Master Barbers</h3>
              <p className="text-slate-600">Our team consists of industry veterans with years of experience in classic and modern styles.</p>
            </div>
            {/* Repeat for other features */}
          </div>
        </div>
      </section>
    </>
  );
};