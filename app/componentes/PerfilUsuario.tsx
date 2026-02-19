"use client";

import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Lock, 
  Ticket as TicketIcon, 
  Camera, 
  ChevronRight, 
  Snowflake,
  ShieldCheck,
  AlertCircle,
  Save
} from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';
import Entrada from './Entrada';

interface PerfilUsuarioProps {
  onVolver: () => void;
}

const PerfilUsuario: React.FC<PerfilUsuarioProps> = ({ onVolver }) => {
  const { usuario, compras, actualizarUsuario } = useAuth();
  const [activeTab, setActiveTab] = useState<'entradas' | 'editar' | 'seguridad'>('entradas');
  
  const [perfilData, setPerfilData] = useState({
    nombre: usuario?.nombre || '',
    email: usuario?.email || '',
    rut: usuario?.rut || ''
  });

  const [passData, setPassData] = useState({ actual: '', nueva: '', confirmar: '' });
  const [mensaje, setMensaje] = useState<{ tipo: string, texto: string }>({ tipo: '', texto: '' });

  const guardarPerfil = (e: React.FormEvent) => {
    e.preventDefault();
    actualizarUsuario(perfilData);
    setMensaje({ tipo: 'exito', texto: 'Perfil actualizado con éxito.' });
    setTimeout(() => setMensaje({ tipo: '', texto: '' }), 3000);
  };

  const cambiarPass = (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.nueva !== passData.confirmar) {
      setMensaje({ tipo: 'error', texto: 'Las contraseñas no coinciden.' });
      return;
    }
    setMensaje({ tipo: 'exito', texto: 'Contraseña actualizada (simulado).' });
    setPassData({ actual: '', nueva: '', confirmar: '' });
    setTimeout(() => setMensaje({ tipo: '', texto: '' }), 3000);
  };

  if (!usuario) return null;

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar / Info Usuario */}
        <div className="lg:w-80 space-y-6">
          <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-slate-100 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-24 bg-blue-600 opacity-10"></div>
            <div className="relative z-10">
              <div className="w-28 h-28 rounded-[40px] bg-blue-600 mx-auto mb-6 flex items-center justify-center text-white shadow-2xl rotate-3 group-hover:rotate-0 transition-transform relative group/avatar">
                 <User size={48} />
                 <button className="absolute -bottom-2 -right-2 bg-white text-blue-600 p-2 rounded-xl shadow-lg opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                    <Camera size={16} />
                 </button>
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-none mb-1 uppercase italic">{usuario.nombre}</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{usuario.rut}</p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[40px] p-4 shadow-2xl border-4 border-slate-800">
            {[
              { id: 'entradas', label: 'Mis Tickets', icon: TicketIcon, count: compras.length },
              { id: 'editar', label: 'Editar Perfil', icon: Settings },
              { id: 'seguridad', label: 'Seguridad', icon: ShieldCheck }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between p-5 rounded-[30px] transition-all mb-2 ${
                  activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xl scale-[1.02]' 
                  : 'text-slate-500 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-4">
                  <tab.icon size={22} className={activeTab === tab.id ? 'text-white' : 'text-slate-600'} />
                  <span className="font-black uppercase italic text-sm tracking-tight">{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black ${activeTab === tab.id ? 'bg-white text-blue-600' : 'bg-slate-800 text-slate-500'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="flex-1">
          {mensaje.texto && (
            <div className={`mb-6 p-6 rounded-3xl flex items-center gap-4 animate-in slide-in-from-top-4 duration-300 ${
              mensaje.tipo === 'exito' ? 'bg-blue-50 text-blue-600 border-2 border-blue-100' : 'bg-red-50 text-red-600 border-2 border-red-100'
            }`}>
              {mensaje.tipo === 'exito' ? <ShieldCheck size={24} /> : <AlertCircle size={24} />}
              <p className="font-black italic uppercase text-sm">{mensaje.texto}</p>
            </div>
          )}

          {activeTab === 'entradas' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-end mb-4 px-4">
                <div>
                  <h3 className="text-4xl font-black uppercase italic text-blue-600 leading-none mb-2">Mis Tickets</h3>
                  <p className="text-slate-400 font-bold italic uppercase text-xs tracking-widest">Gala Internacional 2024</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                  <Snowflake size={32} />
                </div>
              </div>
              
              {compras.length > 0 ? (
                <div className="grid gap-8">
                  {compras.map((ticket, idx) => (
                    <div key={idx} className="animate-in slide-in-from-bottom-8 duration-500" style={{ animationDelay: `${idx * 150}ms` }}>
                      <Entrada ticket={ticket} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-[50px] p-20 text-center border-4 border-dashed border-slate-100">
                   <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center text-slate-200 mx-auto mb-6">
                      <TicketIcon size={48} />
                   </div>
                   <p className="text-2xl font-black text-slate-300 uppercase italic">Aún no tienes tickets</p>
                   <p className="text-slate-400 font-bold mt-2">¡La magia te está esperando!</p>
                   <button 
                     onClick={onVolver} 
                     className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase italic text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all"
                   >
                     Seguir Explorando
                   </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'editar' && (
            <div className="bg-white rounded-[50px] p-10 md:p-14 shadow-2xl border border-slate-100 animate-in slide-in-from-right-4 duration-500">
              <h3 className="text-4xl font-black uppercase italic text-blue-600 mb-10 underline decoration-8 decoration-blue-50 underline-offset-4">Datos Personales</h3>
              <form onSubmit={guardarPerfil} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] italic ml-4">Nombre Completo</label>
                    <input type="text" value={perfilData.nombre} onChange={(e) => setPerfilData({...perfilData, nombre: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl outline-none focus:ring-4 ring-blue-50 border-2 border-transparent focus:border-blue-600/10 font-bold text-lg" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] italic ml-4">RUT</label>
                    <input type="text" value={perfilData.rut} onChange={(e) => setPerfilData({...perfilData, rut: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl outline-none border-2 border-transparent font-bold text-lg text-slate-400" disabled />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] italic ml-4">Email de Contacto</label>
                  <input type="email" value={perfilData.email} onChange={(e) => setPerfilData({...perfilData, email: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl outline-none focus:ring-4 ring-blue-50 border-2 border-transparent focus:border-blue-600/10 font-bold text-lg" />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-12 py-5 rounded-3xl font-black uppercase italic text-xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-3">
                  <Save size={24} /> Guardar Cambios
                </button>
              </form>
            </div>
          )}

          {activeTab === 'seguridad' && (
            <div className="bg-slate-900 rounded-[50px] p-10 md:p-14 shadow-2xl border-4 border-slate-800 animate-in slide-in-from-right-4 duration-500">
              <h3 className="text-4xl font-black uppercase italic text-blue-500 mb-10">Seguridad</h3>
              <form onSubmit={cambiarPass} className="space-y-6 max-w-md">
                <input type="password" placeholder="CONTRASEÑA ACTUAL" value={passData.actual} onChange={(e) => setPassData({...passData, actual: e.target.value})} className="w-full px-8 py-5 bg-slate-800 rounded-3xl outline-none border-2 border-slate-700 focus:border-blue-500 text-white font-bold" />
                <input type="password" placeholder="NUEVA CONTRASEÑA" value={passData.nueva} onChange={(e) => setPassData({...passData, nueva: e.target.value})} className="w-full px-8 py-5 bg-slate-800 rounded-3xl outline-none border-2 border-slate-700 focus:border-blue-500 text-white font-bold" />
                <input type="password" placeholder="CONFIRMAR NUEVA" value={passData.confirmar} onChange={(e) => setPassData({...passData, confirmar: e.target.value})} className="w-full px-8 py-5 bg-slate-800 rounded-3xl outline-none border-2 border-slate-700 focus:border-blue-500 text-white font-bold" />
                <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black uppercase italic text-xl shadow-2xl shadow-blue-900/50 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 mt-4">
                  <Lock size={24} /> Actualizar Clave
                </button>
              </form>
              <div className="mt-12 p-8 bg-white/5 rounded-[40px] border border-white/5 flex items-start gap-4">
                 <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl"><ShieldCheck size={32} /></div>
                 <div>
                    <p className="text-white font-black uppercase italic text-sm mb-1">Tu cuenta está protegida</p>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed">Utilizamos encriptación de grado bancario para asegurar que tus datos y entradas estén siempre a salvo bajo nuestra carpa digital.</p>
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerfilUsuario;
