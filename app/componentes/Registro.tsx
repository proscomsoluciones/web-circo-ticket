"use client";

import React, { useState } from 'react';
import { Snowflake, User, Mail, CreditCard, Lock, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

interface RegistroProps {
  onIrALogin: () => void;
  onExito: () => void;
  onVolver: () => void;
}

const Registro: React.FC<RegistroProps> = ({ onIrALogin, onExito, onVolver }) => {
  const { registro, login } = useAuth();
  
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    rut: '',
    pass: ''
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (registro(datos.nombre, datos.email, datos.rut, datos.pass)) {
      setSuccess(true);
      setTimeout(() => {
        login(datos.email, datos.pass);
        onExito();
      }, 2000);
    } else {
      setError('El correo electrónico ya está registrado.');
    }
  };

  if (success) {
    return (
      <div className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-10 scale-110"
          style={{ backgroundImage: 'url("/images/hero-ice.png")', filter: 'blur(30px)' }}
        />
        <div className="max-w-md w-full relative z-10 bg-white/40 backdrop-blur-3xl rounded-[60px] p-16 text-center border border-white/40 shadow-2xl animate-in zoom-in duration-500">
          <div className="bg-blue-600 w-24 h-24 rounded-[35px] flex items-center justify-center text-white mx-auto mb-8 shadow-2xl animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-4xl font-black uppercase italic text-slate-900 leading-none mb-4">¡Bienvenido!</h2>
          <p className="text-slate-500 font-bold italic uppercase tracking-widest text-xs">Preparando tu entrada a la gala...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-20 scale-110"
        style={{ backgroundImage: 'url("/images/hero-ice.png")', filter: 'blur(20px)' }}
      />
      
      <div className="max-w-xl w-full relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="bg-white/40 backdrop-blur-3xl rounded-[60px] p-10 md:p-14 border border-white/40 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]">
          <div className="text-center mb-12">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-20 animate-pulse" />
              <div className="relative bg-white/50 w-24 h-24 rounded-[35px] flex items-center justify-center text-blue-600 shadow-xl -rotate-6 border border-white/50">
                <Snowflake size={48} className="animate-spin-slow" />
              </div>
            </div>
            <h2 className="text-4xl font-black uppercase text-slate-900 italic leading-none mb-3 tracking-tighter">
              Crea tu <span className="text-blue-600">Ticket</span>
            </h2>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] italic uppercase">Únete a la experiencia Estrellas</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="NOMBRE" 
                  className="w-full pl-14 pr-6 py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white"
                  value={datos.nombre}
                  onChange={(e) => setDatos({...datos, nombre: e.target.value})}
                  required
                />
              </div>

              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <CreditCard size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="RUT" 
                  className="w-full pl-14 pr-6 py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white uppercase"
                  value={datos.rut}
                  onChange={(e) => setDatos({...datos, rut: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                placeholder="CORREO ELECTRÓNICO" 
                className="w-full pl-14 pr-8 py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white"
                value={datos.email}
                onChange={(e) => setDatos({...datos, email: e.target.value})}
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                placeholder="CONTRASEÑA" 
                className="w-full pl-14 pr-8 py-5 bg-white/60 border-2 border-transparent focus:border-blue-600/20 rounded-3xl outline-none font-bold text-sm transition-all shadow-sm focus:shadow-xl focus:bg-white"
                value={datos.pass}
                onChange={(e) => setDatos({...datos, pass: e.target.value})}
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-3 text-red-600 bg-red-50/50 backdrop-blur-md p-5 rounded-3xl text-xs font-black italic border border-red-100">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black uppercase italic text-xl shadow-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-4 active:scale-95 group"
            >
              <span>Registrar Ahora</span>
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-200/50 text-center">
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-4 italic">¿Ya tienes cuenta?</p>
            <button 
              onClick={onIrALogin}
              className="px-8 py-3 bg-white/50 rounded-2xl text-slate-900 font-black uppercase italic text-xs hover:bg-blue-600 hover:text-white transition-all shadow-sm border border-white/50"
            >
              Inicia Sesión
            </button>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-200/50 text-center">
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

export default Registro;
