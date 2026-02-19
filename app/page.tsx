"use client";

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navegacion from './componentes/Navegacion';
import Hero from './componentes/Hero';
import GaleriaShows from './componentes/GaleriaShows';
import ProcesoCompra from './componentes/ProcesoCompra';
import InicioSesion from './componentes/InicioSesion';
import Registro from './componentes/Registro';
import PerfilUsuario from './componentes/PerfilUsuario';
import PiePagina from './componentes/PiePagina';
import { useAuth } from './contexto/ContextoAutenticacion';

type Vista = 'inicio' | 'compra' | 'login' | 'registro' | 'perfil';

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const status = searchParams.get('status');
  const orderId = searchParams.get('orderId');

  const [vista, setVista] = useState<Vista>(status ? 'compra' : 'inicio');
  const { usuario } = useAuth();

  const irAInicio = () => {
    setVista('inicio');
    router.replace('/');
  };
  const irACompra = () => setVista('compra');
  const irALogin = () => setVista('login');
  const irARegistro = () => setVista('registro');
  const irAPerfil = () => {
    if (usuario) {
      setVista('perfil');
    } else {
      setVista('login');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Navegacion
        onIrAInicio={irAInicio}
        onIrAPerfil={irAPerfil}
        onIrALogin={irALogin}
      />

      <main className="flex-1">
        {vista === 'inicio' && (
          <>
            <Hero onComprarClick={irACompra} />
            <GaleriaShows />
          </>
        )}

        {vista === 'compra' && (
          <div className="w-full">
            <ProcesoCompra
              onFinalizado={irAPerfil}
              onVolver={irAInicio}
              initialStatus={status as any}
              orderId={orderId}
            />
          </div>
        )}

        {vista === 'login' && (
          <InicioSesion
            onIrARegistro={irARegistro}
            onExito={() => setVista('inicio')}
            onVolver={irAInicio}
          />
        )}

        {vista === 'registro' && (
          <Registro
            onIrALogin={irALogin}
            onExito={() => setVista('inicio')}
            onVolver={irAInicio}
          />
        )}

        {vista === 'perfil' && (
          <div className="max-w-6xl mx-auto w-full">
            <PerfilUsuario onVolver={irAInicio} />
          </div>
        )}
      </main>

      <PiePagina />

      {/* Estilos Globales Adicionales */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap');
        
        h1, h2, h3, h4, .font-archivo {
          font-family: 'Archivo Black', sans-serif;
        }

        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        
        .animate-in { animation: fade-in 0.5s ease-out; }
        .slide-in-from-bottom-8 { animation: slide-up 0.6s ease-out; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 20px; }
      `}</style>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <HomeContent />
    </Suspense>
  );
}
