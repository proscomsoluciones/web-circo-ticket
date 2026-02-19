"use client";

import React, { useState } from 'react';
import { Snowflake, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

interface InicioSesionProps {
  onIrARegistro: () => void;
  onExito: () => void;
  onVolver: () => void;
}

const InicioSesion: React.FC<InicioSesionProps> = ({ onIrARegistro, onExito, onVolver }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, pass)) {
      onExito();
    } else {
      setError('Credenciales incorrectas. Prueba con el usuario demo.');
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center py-6 md:py-20 px-4 overflow-hidden">
      {/* Dynamic Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-20 scale-110"
        style={{ backgroundImage: 'url("/images/hero-ice.png")', filter: 'blur(20px)' }}
      />

      <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="bg-white/40 backdrop-blur-3xl rounded-[40px] md:rounded-[60px] p-6 md:p-10 border border-white/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]">
          <div className="text-center mb-6 md:mb-12">
            <div className="relative inline-block mb-4 md:mb-8">
              <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-20 animate-pulse" />
              <div className="relative bg-white/50 w-24 h-24 rounded-[35px] flex items-center justify-center text-blue-600 shadow-xl rotate-6 border border-white/50">
                <Snowflake size={48} className="animate-spin-slow" />
              </div>
            </div>
            <h2 className="text-4xl font-black uppercase text-slate-900 italic leading-none mb-3 tracking-tighter">
              Hola, <span className="text-blue-600">Bienvenido</span>
            </h2>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] italic uppercase">Entra a la Gala Internacional</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  placeholder="CORREO ELECTRÓNICO"
                  className="w-full pl-16 pr-8 py-3 md:py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  placeholder="CONTRASEÑA"
                  className="w-full pl-16 pr-8 py-3 md:py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 text-red-600 bg-red-50/50 backdrop-blur-md p-5 rounded-3xl text-xs font-black italic border border-red-100">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-4 md:py-6 rounded-3xl font-black uppercase italic text-xl shadow-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-4 active:scale-95 group"
            >
              <span>Acceder Ahora</span>
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>

          <div className="mt-6 md:mt-12 pt-8 border-t border-slate-200/50 text-center">
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-4 italic">¿Aún no tienes cuenta?</p>
            <button
              onClick={onIrARegistro}
              className="px-8 py-3 bg-white/50 rounded-2xl text-slate-900 font-black uppercase italic text-xs hover:bg-blue-600 hover:text-white transition-all shadow-sm border border-white/50"
            >
              Crea tu Ticket de Gala
            </button>
          </div>

          <div className="mt-4 md:mt-8 bg-blue-50/50 backdrop-blur-md p-6 rounded-3xl border border-blue-100/50">
            <div className="flex items-center gap-3 mb-3 justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Acceso Demo</p>
            </div>
            <div className="flex justify-between text-[11px] font-bold text-slate-500 italic">
              <span>{`demo@estrellas.cl`}</span>
              <span className="opacity-40">/</span>
              <span>{`cualquiera`}</span>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <button
              onClick={onVolver}
              className="text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto italic"
            >
              <span>Volver al Inicio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InicioSesion;
