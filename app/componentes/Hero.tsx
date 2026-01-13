"use client";

import React from 'react';
import { Snowflake, Play, Ticket, Sparkles } from 'lucide-react';

interface HeroProps {
  onComprarClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onComprarClick }) => {
  return (
    <div className="relative overflow-hidden bg-white pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest mb-6">
              <Sparkles size={14} />
              <span>Gala 2024</span>
            </div>
            <h1 className="text-4xl tracking-tight font-black text-slate-900 sm:text-6xl lg:text-7xl italic uppercase leading-none">
              <span className="block">Danza y Magia</span>
              <span className="block text-blue-600">Sobre el Hielo</span>
            </h1>
            <p className="mt-6 text-xl text-slate-500 font-medium leading-relaxed">
              Descubre un espectáculo sin precedentes donde el patinaje artístico se fusiona con la acrobacia de élite. Las mejores estrellas del mundo llegan para transformar la pista en un universo de cristales y emoción.
            </p>
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
              <button
                onClick={onComprarClick}
                className="flex items-center justify-center gap-3 px-8 py-4 border border-transparent text-xl font-black rounded-[24px] text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 hover:scale-105 active:scale-95 italic uppercase w-full sm:w-auto"
              >
                <Ticket size={24} />
                Comprar Entradas
              </button>
              <button className="mt-3 sm:mt-0 flex items-center justify-center gap-3 px-8 py-4 border-2 border-slate-100 text-xl font-black rounded-[24px] text-slate-700 bg-white hover:bg-slate-50 transition-all italic uppercase w-full sm:w-auto">
                <Play size={20} fill="currentColor" />
                Ver Trailer
              </button>
            </div>
            <div className="mt-12 flex items-center gap-8 sm:justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-bold text-slate-400">
                <span className="block text-slate-900 font-black">+15,000 espectadores</span>
                YA VIVIERON LA MAGIA
              </div>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-[40px] shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors z-10" />
              <img
                className="w-full transform group-hover:scale-105 transition-transform duration-700"
                src="https://images.unsplash.com/photo-1517177646040-d8f2849c6701?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Patinaje sobre hielo"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl z-20 border border-white/20">
                <p className="text-blue-600 font-black italic uppercase text-xs tracking-widest mb-1">Próxima Función</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-2xl font-black text-slate-900 leading-none">Movistar Arena</p>
                    <p className="text-sm font-bold text-slate-500">Hoy, 20:30 HRS</p>
                  </div>
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-black italic">ULTIMOS CUPOS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-50 rounded-full blur-3xl opacity-50" />
    </div>
  );
};

export default Hero;
