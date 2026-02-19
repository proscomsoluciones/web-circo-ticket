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
    <nav className="bg-slate-900 backdrop-blur-md text-white p-4 shadow-sm sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={onIrAInicio}
        >
          <img
            src="/images/logo-momentos.png"
            alt="Estrellas sobre Hielo"
            className="h-12 md:h-16 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </div>

        <div className="flex items-center gap-4">
          {usuario ? (
            <div className="flex items-center gap-3">
              <button
                onClick={onIrAPerfil}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full font-bold transition-all text-sm border border-white/20 text-white"
              >
                <User size={18} />
                <span className="hidden sm:inline">Hola, {usuario.nombre.split(' ')[0]}</span>
                {compras.length > 0 && (
                  <span className="bg-blue-600 text-white px-2 rounded-full text-[10px] font-black ml-1">
                    {compras.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => { logout(); onIrAInicio(); }}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300"
                title="Cerrar Sesión"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button
              onClick={onIrALogin}
              className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-full font-black uppercase text-sm transition-all shadow-lg active:scale-95 shadow-blue-600/20"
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
