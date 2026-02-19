"use client";

import React from 'react';
import { Camera, Snowflake } from 'lucide-react';

const SHOWS = [
  {
    id: 1,
    title: 'Acrobacias de Élite',
    desc: 'Vuelos que desafían la gravedad en el centro de la pista.',
    img: '/images/momento-1.jpg',
    color: 'bg-blue-600'
  },
  {
    id: 2,
    title: 'Dúos de Cristal',
    desc: 'Sincronía perfecta y elegancia en cada movimiento.',
    img: '/images/momento-2.jpg',
    color: 'bg-indigo-600'
  },
  {
    id: 3,
    title: 'Estela Solitaria',
    desc: 'Poder y técnica en una coreografía magistral.',
    img: '/images/momento-3.jpg',
    color: 'bg-cyan-600'
  },
  {
    id: 4,
    title: 'Moana Sobre Hielo',
    desc: 'Magia, valentía y aventura deslizándose frente a tus ojos.',
    img: '/images/momento-4.jpg',
    color: 'bg-teal-600'
  }
];

const GaleriaShows: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4">
            <Camera size={14} />
            <span>Nuestros Actos Principales</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic leading-none mb-6">
            Momentos <span className="text-blue-600">Inolvidables</span>
          </h2>
          <p className="text-slate-400 font-bold italic max-w-2xl mx-auto uppercase tracking-tighter">
            Descubre los actos que han cautivado a miles de personas en nuestra gala internacional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {SHOWS.map((show, idx) => (
            <div
              key={show.id}
              className="group relative bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 hover:scale-[1.02] transition-all duration-500"
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src={show.img}
                  alt={show.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                <div className="absolute top-6 right-6">
                  <div className={`${show.color} p-3 rounded-2xl text-white rotate-3 group-hover:rotate-0 transition-transform shadow-xl`}>
                    <Snowflake size={20} />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 className="text-2xl font-black uppercase italic mb-2 leading-none">{show.title}</h3>
                  <p className="text-sm font-medium text-slate-300 italic opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {show.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GaleriaShows;
