"use client";

import React, { useState } from 'react';
import { Snowflake, User, Mail, CreditCard, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

interface RegistroProps {
  onIrALogin: () => void;
  onExito: () => void;
}

const Registro: React.FC<RegistroProps> = ({ onIrALogin, onExito }) => {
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
      <div className="flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white rounded-[50px] shadow-2xl p-12 text-center border border-slate-100">
          <div className="bg-blue-500 w-24 h-24 rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-xl animate-bounce">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black uppercase italic text-slate-900 leading-none mb-4">¡Registro Exitoso!</h2>
          <p className="text-slate-400 font-bold italic uppercase tracking-tight">Bienvenido a la Gala. Iniciando sesión...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20 px-4">
      <div className="max-w-lg w-full bg-white rounded-[50px] shadow-2xl border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600 opacity-20"></div>
        
        <div className="p-10 md:p-12">
          <div className="text-center mb-10">
            <div className="bg-blue-50 w-20 h-20 rounded-[30px] flex items-center justify-center text-blue-600 mx-auto mb-6 -rotate-6">
              <Snowflake size={40} />
            </div>
            <h2 className="text-3xl font-black uppercase text-slate-900 italic leading-none mb-2">Crea tu Cuenta</h2>
            <p className="text-slate-400 font-bold text-sm tracking-tight italic uppercase">Únete a la experiencia Estrellas</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="text" 
                placeholder="NOMBRE COMPLETO" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all"
                value={datos.nombre}
                onChange={(e) => setDatos({...datos, nombre: e.target.value})}
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="email" 
                placeholder="CORREO ELECTRÓNICO" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all"
                value={datos.email}
                onChange={(e) => setDatos({...datos, email: e.target.value})}
                required
              />
            </div>

            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="text" 
                placeholder="RUT (EJ: 12.345.678-9)" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all uppercase"
                value={datos.rut}
                onChange={(e) => setDatos({...datos, rut: e.target.value})}
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="password" 
                placeholder="CONTRASEÑA" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all"
                value={datos.pass}
                onChange={(e) => setDatos({...datos, pass: e.target.value})}
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-blue-50 text-blue-600 rounded-xl text-xs font-black italic">
                {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase italic text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Comenzar la Aventura <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-dashed border-slate-100 text-center">
            <p className="text-slate-400 font-bold text-xs uppercase italic mb-4">¿Ya tienes cuenta?</p>
            <button 
              onClick={onIrALogin}
              className="text-blue-600 font-black uppercase italic text-sm hover:underline underline-offset-4"
            >
              Inicia sesión aquí
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registro;
