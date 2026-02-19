"use client";

import React from 'react';
import { QrCode, Snowflake, Save, Share2, MapPin, Calendar as CalendarIcon } from 'lucide-react';

interface TicketProps {
  ticket: {
    id: string;
    orderId: string;
    ticketNumber: number;
    totalTickets: number;
    locationName: string;
    city: string;
    address: string;
    date: string;
    time: string;
    sectionName: string;
    sectionColor: string;
    holderName: string;
    purchaseDate: string;
  };
}

const Entrada: React.FC<TicketProps> = ({ ticket }) => {
  return (
    <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row max-w-3xl mx-auto group">
      {/* Parte Izquierda: Información Principal */}
      <div className="flex-1 p-8 md:p-10 relative">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <Snowflake size={120} className="rotate-12 group-hover:rotate-45 transition-transform duration-700" />
        </div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div>
            <h3 className="text-blue-600 font-black italic uppercase text-xs tracking-widest mb-1">Gala Internacional</h3>
            <p className="text-3xl font-black text-slate-900 leading-none uppercase italic">Estrellas sobre Hielo</p>
          </div>
          <div className="bg-slate-50 px-4 py-2 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-widest">
            ORD: {ticket.orderId}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><MapPin size={18} /></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Recinto</p>
                <p className="text-sm font-black text-slate-800 uppercase">{ticket.locationName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><CalendarIcon size={18} /></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Fecha y Hora</p>
                <p className="text-sm font-black text-slate-800 uppercase">{ticket.date} • {ticket.time}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-dashed border-slate-200">
            <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-2 tracking-widest">Titular del Ticket</p>
            <p className="text-2xl font-black text-slate-900 uppercase italic leading-none">{ticket.holderName}</p>
          </div>
        </div>
      </div>

      {/* Parte Derecha: QR y Acción */}
      <div className={`w-full md:w-64 ${ticket.sectionColor} p-8 flex flex-col items-center justify-center text-white relative`}>
        <div className="bg-white p-4 rounded-3xl shadow-xl mb-6 transform group-hover:scale-110 transition-transform">
          <QrCode size={100} className="text-slate-900" />
        </div>
        <div className="text-center">
            <p className="text-[10px] font-black uppercase opacity-60 tracking-widest mb-1">Ubicación</p>
            <p className="text-2xl font-black italic uppercase leading-none mb-6">{ticket.sectionName}</p>
        </div>
        <div className="flex gap-2 w-full">
           <button className="flex-1 bg-white/20 hover:bg-white/30 p-3 rounded-2xl transition-colors flex justify-center"><Save size={20} /></button>
           <button className="flex-1 bg-white/20 hover:bg-white/30 p-3 rounded-2xl transition-colors flex justify-center"><Share2 size={20} /></button>
        </div>
        <div className="absolute top-1/2 -left-4 w-8 h-8 bg-white rounded-full hidden md:block -translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default Entrada;
