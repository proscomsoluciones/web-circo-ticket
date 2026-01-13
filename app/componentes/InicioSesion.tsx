"use client";

import React, { useState } from 'react';
import { Snowflake, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

interface InicioSesionProps {
  onIrARegistro: () => void;
  onExito: () => void;
}

const InicioSesion: React.FC<InicioSesionProps> = ({ onIrARegistro, onExito }) => {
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
    <div className="flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full bg-white rounded-[50px] shadow-2xl border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600 opacity-20"></div>
        
        <div className="p-10 md:p-12">
          <div className="text-center mb-10">
            <div className="bg-blue-50 w-20 h-20 rounded-[30px] flex items-center justify-center text-blue-600 mx-auto mb-6 rotate-6">
              <Snowflake size={40} />
            </div>
            <h2 className="text-3xl font-black uppercase text-slate-900 italic leading-none mb-2">Bienvenido de Vuelta</h2>
            <p className="text-slate-400 font-bold text-sm tracking-tight italic uppercase">Ingresa a tu cuenta de Estrellas</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 p-4 rounded-xl text-xs font-black italic mb-6">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="email" 
                placeholder="CORREO ELECTRÓNICO" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="password" 
                placeholder="CONTRASEÑA" 
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-600 rounded-2xl outline-none font-bold text-sm transition-all"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase italic text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Entrar a la Gala <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-dashed border-slate-100 text-center">
            <p className="text-slate-400 font-bold text-xs uppercase italic mb-4">¿No tienes cuenta?</p>
            <button 
              onClick={onIrARegistro}
              className="text-blue-600 font-black uppercase italic text-sm hover:underline underline-offset-4"
            >
              Regístrate aquí y vive la magia
            </button>
          </div>

          <div className="mt-8 bg-blue-50/50 p-6 rounded-3xl border-2 border-dashed border-blue-100">
             <p className="text-[10px] font-black uppercase text-blue-600 mb-2 tracking-widest text-center">Cuenta para Pruebas</p>
             <div className="space-y-1 text-center">
                <p className="text-xs font-black text-slate-600">User: <span className="font-mono">demo@estrellas.cl</span></p>
                <p className="text-xs font-black text-slate-600">Pass: <span className="font-mono">cualquiera</span></p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InicioSesion;
