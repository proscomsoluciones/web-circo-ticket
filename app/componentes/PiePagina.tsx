"use client";

import React from 'react';
import { Snowflake, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const PiePagina: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl rotate-3">
                <Snowflake size={24} />
              </div>
              <h2 className="text-2xl font-black tracking-tighter uppercase italic">Estrellas sobre Hielo</h2>
            </div>
            <p className="text-slate-400 font-medium leading-relaxed">
              El espectáculo de patinaje artístico más prestigioso del mundo. Una producción internacional que combina deporte, arte y magia sobre el hielo.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all group">
                  <Icon size={20} className="text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-500 mb-8 italic text-center md:text-left underline decoration-4 decoration-blue-500/20 underline-offset-8">Gala 2024</h3>
            <ul className="space-y-4 text-center md:text-left">
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Danzas de Invierno</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Acrobacia de Élite</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Efectos Especiales</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Pista Olímpica</a></li>
            </ul>
          </div>

          <div>
             <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-500 mb-8 italic text-center md:text-left underline decoration-4 decoration-blue-500/20 underline-offset-8">Links de Ayuda</h3>
             <ul className="space-y-4 text-center md:text-left">
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Puntos de Venta</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Preguntas Frecuentes</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white font-bold transition-colors">Política de Privacidad</a></li>
            </ul>
          </div>

          <div className="bg-white/5 p-8 rounded-[40px] border border-white/10">
            <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6 italic">Contacto Oficial</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-400">
                <Mail size={18} className="text-blue-500" />
                <span className="text-sm font-bold">contacto@estrellas.cl</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone size={18} className="text-blue-500" />
                <span className="text-sm font-bold">+56 2 2234 5678</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin size={18} className="text-blue-500" />
                <span className="text-sm font-bold">Santiago, Chile</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
            © 2024 Estrellas sobre Hielo Producciones • Todos los derechos reservados
          </p>
          <div className="flex gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Visa_2021.svg/1200px-Visa_2021.svg.png" alt="Visa" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1200px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
      
      {/* Decoración */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <Snowflake size={300} className="absolute -bottom-20 -left-20 text-white/5 -rotate-12" />
    </footer>
  );
};

export default PiePagina;
