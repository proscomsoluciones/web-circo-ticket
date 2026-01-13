"use client";

import React from 'react';
import { Snowflake, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

interface NavegacionProps {
  onIrAPerfil: () => void;
  onIrAInicio: () => void;
  onIrALogin: () => void;
}

const Navegacion: React.FC<NavegacionProps> = ({ onIrAPerfil, onIrAInicio, onIrALogin }) => {
  const { usuario, logout, compras } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-5 shadow-xl sticky top-0 z-50 border-b-4 border-blue-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={onIrAInicio}
        >
          <div className="bg-white p-2 rounded-xl text-blue-600 rotate-3 group-hover:rotate-0 transition-transform shadow-lg">
            <Snowflake size={24} />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase italic leading-none">Estrellas sobre Hielo</h1>
            <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Gala Internacional</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {usuario ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={onIrAPerfil}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full font-bold transition-all text-sm border border-white/20"
              >
                <User size={18} />
                <span className="hidden sm:inline">Hola, {usuario.nombre.split(' ')[0]}</span>
                {compras.length > 0 && (
                  <span className="bg-white text-blue-600 px-2 rounded-full text-[10px] font-black ml-1">
                    {compras.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => { logout(); onIrAInicio(); }}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="Cerrar Sesión"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onIrALogin}
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-full font-black uppercase text-sm transition-all shadow-lg active:scale-95"
            >
              Iniciar Sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navegacion;
