import React, { useEffect, useState } from 'react';
import { Snowflake, ChevronRight, MapPin, Clock, Calendar } from 'lucide-react';
import { services, Funcion } from '../servicios/api';

interface HeroProps {
  onComprarClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onComprarClick }) => {
  const [proximaFuncion, setProximaFuncion] = useState<Funcion | null>(null);

  useEffect(() => {
    services.getFunciones()
      .then(data => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const vigentes = data
          .filter(f => {
            const funcDate = new Date(f.fecha + 'T00:00:00');
            return funcDate >= today;
          })
          .sort((a, b) => {
            const dateA = new Date(a.fecha + 'T' + a.hora);
            const dateB = new Date(b.fecha + 'T' + b.hora);
            return dateA.getTime() - dateB.getTime();
          });

        if (vigentes.length > 0) {
          setProximaFuncion(vigentes[0]);
        }
      })
      .catch(err => console.error("Error loading next function for hero:", err));
  }, []);

  const formatFechaCorta = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (d.getTime() === today.getTime()) return "HOY";
    if (d.getTime() === tomorrow.getTime()) return "MAÑANA";

    return d.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' }).toUpperCase();
  };

  return (
    <div className="relative min-h-[95vh] flex items-center overflow-hidden bg-slate-950">
      {/* Background Image with Elite Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: 'url("/images/hero-ice.png")',
          transition: 'transform 20s ease-out'
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-20 pb-20 lg:pt-0 lg:pb-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div className="max-w-3xl animate-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 backdrop-blur-md mb-10">
              <Snowflake className="text-blue-400 animate-spin-slow" size={18} />
              <span className="text-blue-100 text-xs font-black uppercase tracking-[0.3em] italic">Gala Internacional 2024</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-white leading-[0.85] uppercase italic mb-8">
              Danza y Magia <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">Sobre el Hielo</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed mb-12 max-w-2xl opacity-90 italic">
              Vive el espectáculo más prestigioso del mundo. Una producción de élite que combina el arte del patinaje artístico con la magia del invierno.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <button
                onClick={onComprarClick}
                className="group relative px-10 py-5 bg-blue-600 rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-600/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="flex items-center justify-center gap-3 text-white">
                  <span className="text-xl font-black uppercase italic">Comprar Tickets</span>
                  <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button className="px-10 py-5 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl text-white font-black uppercase italic text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                Ver Tráiler
              </button>
            </div>
          </div>

          {/* Floating Next Show Card - REDESIGNED */}
          {proximaFuncion && (
            <div className="lg:justify-self-end w-full max-w-md animate-in slide-in-from-right-12 duration-1000">
              <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[40px] p-8 border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] relative group">
                <div className="absolute -top-4 -right-4 bg-blue-600 text-white px-6 py-2 rounded-2xl text-[10px] font-black italic uppercase shadow-xl z-20 animate-bounce">
                  Cupos Disponibles
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 italic">Próxima Función</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 border border-white/5 shadow-inner">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white uppercase italic leading-none mb-1">{proximaFuncion.lugar.nombre}</h3>
                      <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{proximaFuncion.lugar.ciudad}, Chile</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <Calendar size={18} className="text-slate-500" />
                      <span className="text-white font-black uppercase italic text-sm">{formatFechaCorta(proximaFuncion.fecha)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-slate-500" />
                      <span className="text-white font-black uppercase italic text-sm">{proximaFuncion.hora.substring(0, 5)} HRS</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onComprarClick}
                  className="w-full mt-10 py-5 bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/50 rounded-3xl text-white font-black uppercase italic text-xs tracking-widest transition-all"
                >
                  Comprar Ahora
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Decorative Accents */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-slate-50/5 to-transparent z-10" />
      <Snowflake className="absolute -right-40 -bottom-40 text-blue-500/5 w-[600px] h-[600px] -rotate-12" />
    </div>
  );
};

export default Hero;
