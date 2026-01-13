"use client";

import React, { useState, useEffect } from 'react';
import { 
  Ticket, 
  Calendar, 
  Clock, 
  Search,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ShieldCheck,
  Snowflake,
  CircleUser,
  CreditCard,
  Loader2
} from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';

const LOCATIONS = [
  { id: 'stgo-centro', city: 'Santiago', zone: 'Centro', name: 'Movistar Arena', address: 'Parque O\'Higgins' },
  { id: 'viña', region: 'Valparaíso', city: 'Viña del Mar', name: 'Quinta Vergara', address: 'Errázuriz 563' },
  { id: 'conce', region: 'Biobío', city: 'Concepción', name: 'Gimnasio Municipal', address: 'Collao' }
];

const SHOW_TIMES = ["14:00", "17:30", "20:30"];

const SECTIONS = {
  PLATEA: { id: 'platea', name: 'Palco Premium', price: 45000, color: 'bg-blue-600' },
  GALERIA: { id: 'galeria', name: 'Preferencial', price: 25000, color: 'bg-cyan-500' }
};

const MAX_CAPACITY = 15; // Aforo por sección por función

interface ProcesoCompraProps {
  onFinalizado: () => void;
  onVolver: () => void;
}

const ProcesoCompra: React.FC<ProcesoCompraProps> = ({ onFinalizado, onVolver }) => {
  const { usuario, agregarCompra, compras } = useAuth();
  const today = new Date().toISOString().split('T')[0];
  const [step, setStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [buyerData, setBuyerData] = useState({
    fullName: usuario?.nombre || '',
    rut: usuario?.rut || '',
    email: usuario?.email || ''
  });

  const [cart, setCart] = useState({
    location: LOCATIONS[0],
    date: today,
    time: '',
    section: null as any,
    quantity: 1
  });

  const [attendees, setAttendees] = useState<any[]>([]);

  useEffect(() => {
    const newAttendees = Array.from({ length: Math.max(0, cart.quantity - 1) }, (_, i) => ({
      id: i,
      fullName: ''
    }));
    setAttendees(newAttendees);
  }, [cart.quantity]);

  const getSectionAvailability = (sectionId: string) => {
    const sold = compras.filter(t => 
      t.locationName === cart.location.name && 
      t.date === cart.date && 
      t.time === cart.time && 
      t.sectionName === (sectionId === 'platea' ? SECTIONS.PLATEA.name : SECTIONS.GALERIA.name)
    ).length;
    return Math.max(0, MAX_CAPACITY - sold);
  };

  const plateaAvailable = getSectionAvailability('platea');
  const galeriaAvailable = getSectionAvailability('galeria');

  const filteredLocations = LOCATIONS.filter(loc => 
    loc.city.toLowerCase().includes(searchTerm.toLowerCase()) || 
    loc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const isFormValid = buyerData.fullName.length > 3 && buyerData.rut.length > 7 && buyerData.email.includes('@');

  const confirmPurchase = () => {
    setIsProcessing(true);
    setStep(5); // Ir a la simulación de pago
    
    // Simular procesamiento del banco
    setTimeout(() => {
      const newTickets = [];
      const orderId = Math.random().toString(36).substr(2, 6).toUpperCase();

      for (let i = 0; i < cart.quantity; i++) {
        const holderName = i === 0 ? buyerData.fullName : (attendees[i-1]?.fullName || `Acompañante ${i + 1}`);
        
        newTickets.push({
          id: `${orderId}-${i + 1}`,
          orderId: orderId,
          ticketNumber: i + 1,
          totalTickets: cart.quantity,
          locationName: cart.location.name,
          city: cart.location.city,
          address: cart.location.address,
          date: cart.date,
          time: cart.time,
          sectionName: cart.section.name,
          sectionColor: cart.section.color,
          holderName: holderName,
          purchaseDate: new Date().toLocaleString()
        });
      }
      
      agregarCompra(newTickets);
      setIsProcessing(false);
    }, 4000); // 4 segundos de simulación "premium"
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + "T00:00:00").toLocaleDateString('es-ES', options);
  };

  return (
    <div className="animate-in fade-in duration-500 py-12">
      <div className="flex justify-center mb-12">
        <div className="flex items-center gap-2 bg-white p-2 rounded-full shadow-md border border-slate-100">
          {[1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all ${
                step >= i ? 'bg-blue-600 text-white shadow-lg scale-110' : 'bg-slate-50 text-slate-300'
              }`}>
                {step > i ? <CheckCircle2 size={20} /> : i}
              </div>
              {i < 4 && <div className={`w-6 h-1 rounded-full ${step > i ? 'bg-blue-600' : 'bg-slate-100'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col min-h-[500px] md:min-h-[600px] relative">
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-600 opacity-20 hidden md:block"></div>
        
        {step === 1 && (
          <div className="p-8 md:p-12 flex-1 animate-in slide-in-from-right-4 duration-300">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-10">
              <div className="w-full">
                <h2 className="text-3xl md:text-4xl font-black uppercase italic text-blue-600 leading-none mb-2 underline decoration-8 decoration-blue-50 underline-offset-4">Tour Nacional</h2>
                <p className="text-slate-400 font-medium italic text-base md:text-lg tracking-tight">Selecciona la ciudad de la gala.</p>
              </div>
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Buscar ciudad..." 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-4 ring-blue-50 text-sm font-bold border-2 border-transparent transition-all"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredLocations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setCart({ ...cart, location: loc })}
                  className={`p-6 rounded-[32px] border-4 text-left transition-all relative group ${
                    cart.location?.id === loc.id 
                    ? 'border-blue-600 bg-blue-50/50 shadow-xl' 
                    : 'border-slate-50 bg-white hover:border-blue-100 hover:scale-[1.02]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${cart.location?.id === loc.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {loc.city}
                    </span>
                    {cart.location?.id === loc.id && <div className="p-1 bg-blue-600 rounded-full text-white shadow-lg"><CheckCircle2 size={16} /></div>}
                  </div>
                  <p className={`font-black uppercase italic text-2xl leading-none mb-1 ${cart.location?.id === loc.id ? 'text-blue-600' : 'text-slate-700'}`}>
                    {loc.name}
                  </p>
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter italic">{loc.address}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 md:p-12 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-3xl md:text-4xl font-black uppercase italic text-blue-600 mb-8 md:mb-10 underline decoration-8 decoration-blue-50 underline-offset-4">Elige tu Función</h2>
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
              <div className="bg-slate-900 rounded-3xl md:rounded-[45px] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden group">
                <Calendar className="mb-6 text-blue-500 relative z-10" size={48} />
                <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 block mb-2 relative z-10">Sesión</label>
                <input 
                  type="date" 
                  min={today}
                  value={cart.date}
                  onChange={(e) => setCart({...cart, date: e.target.value, time: ''})}
                  className="w-full bg-transparent border-b-4 border-slate-800 py-4 text-4xl font-black outline-none focus:border-blue-500 transition-colors relative z-10"
                />
                <div className="mt-8 text-blue-400 font-black italic uppercase text-xl relative z-10">
                  {formatDate(cart.date)}
                </div>
                <Snowflake size={200} className="absolute -bottom-20 -right-20 text-white/5 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
              </div>

              <div className="space-y-6">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 block ml-4">Horarios Disponibles</label>
                <div className="grid gap-4">
                  {SHOW_TIMES.map(time => (
                    <button
                      key={time}
                      onClick={() => setCart({...cart, time})}
                      className={`p-6 rounded-[28px] border-4 font-black text-xl transition-all flex justify-between items-center ${
                        cart.time === time ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-lg' : 'border-slate-50 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span>{time} HRS</span>
                      <Clock size={24} className={cart.time === time ? 'text-blue-600' : 'text-slate-200'} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PASO 3: ASIENTOS */}
        {step === 3 && (
          <div className="p-8 md:p-12 flex-1 animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-3xl md:text-4xl font-black uppercase italic text-blue-600 text-center mb-10 md:mb-12 underline decoration-8 decoration-blue-50 underline-offset-4">Selecciona tus Lugares</h2>
            <div className="max-w-4xl mx-auto flex flex-col lg:flex-row gap-8 md:gap-12 items-center">
              <div className="flex-1 w-full bg-slate-900 rounded-[40px] md:rounded-[60px] p-8 md:p-12 flex flex-col items-center gap-6 md:gap-8 shadow-2xl relative border-[8px] md:border-[12px] border-slate-800">
                <div className="w-full h-10 bg-cyan-400 rounded-b-[40px] text-[10px] font-black flex items-center justify-center uppercase tracking-[0.4em] text-cyan-950 shadow-[0_10px_30px_rgba(34,211,238,0.3)]">Pista de Hielo</div>
                
                <button 
                  disabled={plateaAvailable <= 0}
                  onClick={() => setCart({...cart, section: SECTIONS.PLATEA})} 
                  className={`w-full p-8 md:p-10 rounded-t-[60px] md:rounded-t-[100px] border-4 transition-all group relative ${
                    cart.section?.id === 'platea' 
                    ? 'bg-blue-600 border-white text-white scale-105 shadow-2xl' 
                    : plateaAvailable <= 0 
                      ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed opacity-50' 
                      : 'bg-slate-800 border-blue-500/20 text-blue-400 hover:bg-slate-800/80'
                  }`}
                >
                  {plateaAvailable <= 0 && <div className="absolute inset-0 flex items-center justify-center font-black uppercase italic text-red-500 text-3xl rotate-12">AGOTADO</div>}
                  <span className="block text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Exclusivo</span>
                  <span className="text-3xl md:text-4xl font-black italic uppercase leading-none">Palco Premium</span>
                  <p className="mt-2 font-black text-xl md:text-2xl italic tracking-tighter">
                    {plateaAvailable <= 0 ? "Sin Cupos" : `$45.000`}
                  </p>
                  {plateaAvailable > 0 && plateaAvailable <= MAX_CAPACITY && <p className="text-[10px] font-black uppercase mt-2 text-blue-300">¡Solo quedan {plateaAvailable} tickets!</p>}
                </button>

                <button 
                  disabled={galeriaAvailable <= 0}
                  onClick={() => setCart({...cart, section: SECTIONS.GALERIA})} 
                  className={`w-full p-10 rounded-[40px] border-4 transition-all relative ${
                    cart.section?.id === 'galeria' 
                    ? 'bg-cyan-600 border-white text-white scale-105 shadow-2xl' 
                    : galeriaAvailable <= 0 
                      ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed opacity-50'
                      : 'bg-slate-800 border-cyan-500/20 text-cyan-400 hover:bg-slate-800/80'
                  }`}
                >
                  {galeriaAvailable <= 0 && <div className="absolute inset-0 flex items-center justify-center font-black uppercase italic text-red-500 text-3xl -rotate-12">AGOTADO</div>}
                  <span className="block text-xs font-black uppercase tracking-widest opacity-60 mb-2">General</span>
                  <span className="text-4xl font-black italic uppercase leading-none">Preferencial</span>
                  <p className="mt-2 font-black text-2xl italic tracking-tighter">
                    {galeriaAvailable <= 0 ? "Sin Cupos" : `$25.000`}
                  </p>
                  {galeriaAvailable > 0 && galeriaAvailable <= MAX_CAPACITY && <p className="text-[10px] font-black uppercase mt-2 text-cyan-300">¡Solo quedan {galeriaAvailable} tickets!</p>}
                </button>
              </div>

              <div className="w-full lg:w-72 bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl space-y-8">
                 <div className="text-center">
                    {(plateaAvailable <= 0 || galeriaAvailable <= 0) && (
                      <div className="mb-6 p-4 bg-amber-50 rounded-2xl border border-amber-100 text-left">
                        <p className="text-[10px] font-black text-amber-600 uppercase italic">Recomendación:</p>
                        <p className="text-[10px] font-bold text-slate-600">Algunas secciones están llenas. Prueba con otra función o sector para asegurar tu entrada.</p>
                      </div>
                    )}
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-6 tracking-widest italic">¿Cuántos Tickets?</p>
                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-2xl">
                       <button onClick={() => setCart({...cart, quantity: Math.max(1, cart.quantity-1)})} className="w-14 h-14 bg-white rounded-xl shadow-sm text-blue-600 text-3xl font-black active:scale-95 transition-transform">—</button>
                       <span className="text-5xl font-black italic text-slate-800">{cart.quantity}</span>
                       <button onClick={() => setCart({...cart, quantity: Math.min(10, cart.quantity+1)})} className="w-14 h-14 bg-white rounded-xl shadow-sm text-blue-600 text-3xl font-black active:scale-95 transition-transform">+</button>
                    </div>
                 </div>
                 <div className="pt-8 border-t border-dashed border-slate-200 text-center">
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-2 italic">Total a Pagar</p>
                    <p className="text-4xl font-black italic text-blue-600 tracking-tighter">${((cart.section?.price || 0) * cart.quantity).toLocaleString('es-CL')}</p>
                    {cart.section && cart.quantity > (cart.section.id === 'platea' ? plateaAvailable : galeriaAvailable) && (
                      <p className="mt-4 text-[10px] font-black text-red-500 uppercase italic bg-red-50 p-2 rounded-xl border border-red-100 animate-pulse">
                        Lo sentimos, solo quedan {cart.section.id === 'platea' ? plateaAvailable : galeriaAvailable} cupos.
                      </p>
                    )}
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* PASO 4: DATOS */}
        {step === 4 && (
          <div className="p-8 md:p-12 flex-1 animate-in slide-in-from-right-4 duration-300 overflow-y-auto">
            <h2 className="text-4xl font-black uppercase italic text-blue-600 mb-10 underline decoration-8 decoration-blue-50 underline-offset-4">Datos del Propietario</h2>
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-slate-50/50 p-8 rounded-[40px] border-2 border-slate-50 space-y-6">
                  <div className="relative">
                    <CircleUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={24} />
                    <input type="text" placeholder="NOMBRE COMPLETO" value={buyerData.fullName} onChange={(e) => setBuyerData({...buyerData, fullName: e.target.value})} className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl outline-none focus:ring-4 ring-blue-50 border-2 border-transparent focus:border-blue-600/10 font-bold text-lg" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="RUT" value={buyerData.rut} onChange={(e) => setBuyerData({...buyerData, rut: e.target.value})} className="w-full px-6 py-5 bg-white rounded-2xl outline-none border-2 border-transparent focus:border-blue-600/10 font-bold text-sm uppercase" />
                    <input type="email" placeholder="CORREO" value={buyerData.email} onChange={(e) => setBuyerData({...buyerData, email: e.target.value})} className="w-full px-6 py-5 bg-white rounded-2xl outline-none border-2 border-transparent focus:border-blue-600/10 font-bold text-sm" />
                  </div>
                </div>

                {cart.quantity > 1 && (
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                     <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] italic ml-4">Nombres de Acompañantes</p>
                     {attendees.map((att, idx) => (
                       <div key={att.id} className="relative">
                         <div className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-black text-slate-400">#{idx + 2}</div>
                         <input 
                           type="text" 
                           placeholder={`Nombre completo del acompañante`}
                           value={att.fullName}
                           onChange={(e) => {
                             const newAtts = [...attendees];
                             newAtts[idx].fullName = e.target.value;
                             setAttendees(newAtts);
                           }}
                           className="w-full pl-16 pr-6 py-4 bg-white border-2 border-slate-50 rounded-2xl outline-none focus:border-blue-600/20 font-bold text-sm"
                         />
                       </div>
                     ))}
                  </div>
                )}
              </div>

              <div className="bg-slate-900 rounded-3xl md:rounded-[50px] p-8 md:p-10 text-white shadow-2xl h-fit lg:sticky top-4 border-2 border-blue-500/10">
                <div className="flex items-center gap-3 mb-6 md:mb-8">
                   <ShieldCheck className="text-blue-500" size={24} />
                   <span className="font-black uppercase tracking-[0.3em] text-[9px] md:text-[10px] text-slate-500">Resumen de Pago Seguro</span>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                     <div>
                        <p className="text-blue-500 font-black italic uppercase text-2xl leading-none mb-2">{cart.location?.city}</p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{cart.location?.name}</p>
                     </div>
                     <div className="bg-white/5 px-4 py-2 rounded-xl text-xs font-black italic uppercase">{cart.time} HRS</div>
                  </div>
                  <div className="py-6 border-y border-slate-800">
                    <p className="text-2xl font-black italic uppercase mb-2">{formatDate(cart.date)}</p>
                    <p className="text-slate-400 font-bold italic tracking-tight">{cart.quantity}x {cart.section?.name}</p>
                  </div>
                  <div className="pt-4 flex justify-between items-end">
                    <span className="text-xs font-black uppercase text-slate-500 italic tracking-widest">Total Final</span>
                    <span className="text-5xl font-black italic text-white leading-none">${((cart.section?.price || 0) * cart.quantity).toLocaleString('es-CL')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PASO 5: SIMULACIÓN DE PAGO */}
        {step === 5 && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center animate-in zoom-in-95 duration-500">
            {isProcessing ? (
              <div className="space-y-12 w-full max-w-md">
                <div className="relative w-40 h-40 mx-auto">
                    <Loader2 size={160} className="text-blue-600 animate-spin absolute -inset-10 opacity-10" />
                    <div className="absolute inset-0 flex items-center justify-center bg-blue-50 rounded-full shadow-inner">
                        <CreditCard size={48} className="text-blue-600 animate-bounce" />
                    </div>
                </div>
                <div>
                  <h2 className="text-3xl font-black uppercase italic text-slate-800 mb-2">Procesando Pago</h2>
                  <p className="text-slate-400 font-bold italic tracking-tighter">Conectando de forma segura con tu banco...</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-blue-600 animate-progress-fast shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
                  </div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest italic animate-pulse">Encriptación SSL 256-bit activa</p>
                </div>
              </div>
            ) : (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="w-40 h-40 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-2xl shadow-green-200 animate-in bounce-in duration-700">
                    <CheckCircle2 size={80} />
                </div>
                <div>
                    <h2 className="text-5xl font-black uppercase italic text-slate-800 mb-4 leading-none">¡Pago Exitoso!</h2>
                    <p className="text-xl font-bold text-slate-400 italic">Tus tickets se han generado correctamente.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-[32px] border-2 border-slate-100 max-w-sm mx-auto transform hover:scale-105 transition-transform cursor-default">
                    <p className="text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest italic leading-none">Orden de compra</p>
                    <p className="text-2xl font-black text-blue-600 italic">#{compras[0]?.orderId || "ICE-99B"}</p>
                </div>
                <button 
                  onClick={onFinalizado}
                  className="px-12 py-5 bg-blue-600 text-white rounded-[28px] font-black uppercase italic text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 mx-auto group"
                >
                  Ver mis Tickets <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* NAVEGACIÓN INFERIOR */}
        {step < 5 && (
          <div className="p-8 md:p-10 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center mt-auto">
            <button onClick={step > 1 ? handlePrev : onVolver} className="px-8 py-4 font-black text-slate-400 hover:text-blue-600 transition-colors uppercase italic flex items-center gap-2">
              <ChevronLeft size={24} /> Volver
            </button>

            <button 
              disabled={
                (step === 1 && !cart.location) || 
                (step === 2 && !cart.time) || 
                (step === 3 && (!cart.section || cart.quantity > (cart.section.id === 'platea' ? plateaAvailable : galeriaAvailable))) || 
                (step === 4 && (!isFormValid || isProcessing))
              }
              onClick={step === 4 ? confirmPurchase : handleNext}
              className="bg-blue-600 text-white px-6 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-[28px] font-black uppercase italic text-base md:text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all disabled:opacity-20 flex items-center gap-2 md:gap-4 ml-auto"
            >
              {step === 4 ? "¡PAGAR!" : "SIGUIENTE"} 
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 20px; }
        @keyframes progress-fast {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress-fast 4s linear;
        }
      `}</style>
    </div>
  );
};

export default ProcesoCompra;
