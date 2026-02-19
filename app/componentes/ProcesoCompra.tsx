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
  Loader2,
  MapPin,
  Sparkles,
  Users
} from 'lucide-react';
import { useAuth } from '../contexto/ContextoAutenticacion';
import { services, TicketItem } from '../servicios/api';



const FALLBACK_SECTIONS = {
  PALCO: {
    id: 'palco',
    name: 'Palco VIP',
    prices: { adult: 60000, child: 40000 },
    color: 'bg-indigo-600',
    desc: 'Experiencia exclusiva con mesa y servicio'
  },
  PLATEA: {
    id: 'platea',
    name: 'Platea',
    prices: { adult: 45000, child: 30000 },
    color: 'bg-blue-600',
    desc: 'Vista privilegiada frente al escenario'
  },
  GALERIA: {
    id: 'galeria',
    name: 'Galería',
    prices: { adult: 25000, child: 15000 },
    color: 'bg-cyan-500',
    desc: 'Vista panorámica general'
  }
};

const MAX_CAPACITY = 20; // Aforo por sección por función

interface ProcesoCompraProps {
  onFinalizado: () => void;
  onVolver: () => void;
  initialStatus?: 'success' | 'failure' | null;
  orderId?: string | null;
}

const ProcesoCompra: React.FC<ProcesoCompraProps> = ({ onFinalizado, onVolver, initialStatus, orderId }) => {
  const { usuario, agregarCompra, compras } = useAuth();
  const today = new Date().toISOString().split('T')[0];

  // Initialize step based on URL status
  const [step, setStep] = useState(() => {
    if (initialStatus === 'success') return 5;
    if (initialStatus === 'failure') return 6;
    return 1;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [viewDate, setViewDate] = useState(new Date());

  // If success, we are done processing. If Failure (todo), handle it.
  const [isProcessing, setIsProcessing] = useState(false);
  const [apiFunciones, setApiFunciones] = useState<import('../servicios/api').Funcion[]>([]);

  // Fetch functions on mount
  useEffect(() => {
    services.getFunciones()
      .then(data => {
        const todayAtMidnight = new Date();
        todayAtMidnight.setHours(0, 0, 0, 0);

        // Filtrar funciones expiradas
        const vigentes = data.filter(f => {
          const funcDate = new Date(f.fecha + 'T00:00:00');
          return funcDate >= todayAtMidnight;
        });

        setApiFunciones(vigentes);
      })
      .catch(err => console.error("Error fetching functions:", err));
  }, []);

  const [buyerData, setBuyerData] = useState({
    fullName: usuario?.nombre || '',
    rut: usuario?.rut || '',
    email: usuario?.email || ''
  });

  const [cart, setCart] = useState({
    location: null as any, // Start null, wait for API
    date: today,
    time: '',
    section: null as any,
    quantities: { adult: 0, child: 0 }
  });

  // Update data when functions load
  useEffect(() => {
    if (apiFunciones.length > 0) {
      // 1. Set default location if none selected
      if (!cart.location && apiFunciones[0].lugar) {
        const firstLugar = apiFunciones[0].lugar;
        setCart(c => ({
          ...c,
          location: {
            id: firstLugar.id,
            city: firstLugar.ciudad,
            name: firstLugar.nombre,
            address: firstLugar.direccion
          }
        }));
      }

      // 2. Find first available date from today onwards
      const sortedFuncs = [...apiFunciones].sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());
      const nextFunc = sortedFuncs.find(f => f.fecha >= today);
      if (nextFunc) {
        setCart(c => ({ ...c, date: nextFunc.fecha }));
      }
    }
  }, [apiFunciones]);

  // Calculate total quantity derived from state
  const totalQuantity = cart.quantities.adult + cart.quantities.child;

  const [attendees, setAttendees] = useState<any[]>([]);

  useEffect(() => {
    // Generate attendees based on total quantity
    // First slot is always buyer (Adult usually), remaining slots are attendees
    const neededAttendees = Math.max(0, totalQuantity - 1);

    setAttendees(prev => {
      if (prev.length === neededAttendees) return prev;

      const newAttendees = [...prev];
      if (newAttendees.length < neededAttendees) {
        // Add new slots
        for (let i = newAttendees.length; i < neededAttendees; i++) {
          newAttendees.push({ id: i, fullName: '', type: 'Acompañante' });
        }
      } else {
        // Remove extra slots
        newAttendees.splice(neededAttendees);
      }
      return newAttendees;
    });
  }, [totalQuantity]);

  const getSectionAvailability = (sectionId: string) => {
    const currentFunction = apiFunciones.find(f => f.fecha === cart.date && f.hora.startsWith(cart.time) && f.lugar.id === cart.location?.id);
    if (!currentFunction) return 0;

    const sectorMap: Record<string, number> = { 'palco': 3, 'platea': 2, 'galeria': 1 };
    const backendId = sectorMap[sectionId] || 0;

    const backendSector = currentFunction.sectores.find(s => s.sector_id === backendId);

    // If sector doesn't exist for this function, availability is 0
    if (!backendSector) return 0;

    // Use backend availability if possible, otherwise fallback
    return backendSector.cupos_disponibles ?? 0;
  };

  const getSectionPrice = (sectorId: number) => {
    const currentFunction = apiFunciones.find(f => f.fecha === cart.date && f.hora.startsWith(cart.time) && f.lugar.id === cart.location?.id);
    if (!currentFunction) {
      return { adult: 0, child: 0 };
    }

    const backendSector = currentFunction.sectores.find(s => s.sector_id === sectorId);

    if (backendSector && backendSector.precios) {
      const adultPrice = backendSector.precios.find(p => p.tipo.toLowerCase().includes('adulto'))?.precio || 0;
      const childPrice = backendSector.precios.find(p => p.tipo.toLowerCase().includes('niño'))?.precio || 0;
      return { adult: adultPrice, child: childPrice };
    }

    return { adult: 0, child: 0 };
  };


  const currentFunction = apiFunciones.find(f => f.fecha === cart.date && f.hora.startsWith(cart.time));

  // Derive locations from API data
  const availableLocations = React.useMemo(() => {
    const uniqueLocs = new Map();
    apiFunciones.forEach(f => {
      if (f.lugar && !uniqueLocs.has(f.lugar.id)) {
        uniqueLocs.set(f.lugar.id, {
          id: f.lugar.id,
          city: f.lugar.ciudad,
          name: f.lugar.nombre,
          address: f.lugar.direccion,
          region: 'Metropolitana' // Backend doesn't send region yet, fallback
        });
      }
    });
    const locations = Array.from(uniqueLocs.values());
    console.log("Unique Locations Found:", locations);
    return locations;
  }, [apiFunciones]);

  const filteredLocations = availableLocations.filter(loc =>
    loc.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatRut = (rut: string) => {
    // Eliminar caracteres que no sean números ni k/K
    let value = rut.replace(/[^0-9kK]/g, '').toUpperCase();

    // Si está vacío o es muy corto, retornar limpio
    if (value.length <= 1) return value;

    // Separar dígito verificador
    const dv = value.slice(-1);
    let rutBody = value.slice(0, -1);

    // Formatear cuerpo con puntos
    rutBody = rutBody.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return `${rutBody}-${dv}`;
  };

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRut(e.target.value);
    setBuyerData({ ...buyerData, rut: formatted });
  };

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const isFormValid = buyerData.fullName.length > 3 && buyerData.rut.length > 7 && buyerData.email.includes('@');

  const confirmPurchase = async () => {
    if (!cart.section) return;

    setIsProcessing(true);
    setStep(5); // Ir a la simulación de pago visualization

    try {
      // 1. Find function ID
      // Try to find exact match by date/time and location
      const foundFunc = apiFunciones.find(f => f.fecha === cart.date && f.hora.startsWith(cart.time) && f.lugar.id === cart.location?.id);
      const funcionId = foundFunc ? foundFunc.id : (apiFunciones.find(f => f.lugar.id === cart.location?.id)?.id || 1);

      // 2. Map sector ID
      // Map sector names to backend IDs (Based on DB dump: Galeria=1, Platea=2, Palco=3)
      const sectorId = cart.section.sector_id;

      // 3. Prepare items
      const items: TicketItem[] = [];
      if (cart.quantities.adult > 0) items.push({ tipo: 'adulto', cantidad: cart.quantities.adult });
      if (cart.quantities.child > 0) items.push({ tipo: 'niño', cantidad: cart.quantities.child });

      // 4. Send to API
      const payload = {
        nombre: buyerData.fullName,
        rut: buyerData.rut,
        email: buyerData.email,
        funcion_id: funcionId,
        sector_id: sectorId,
        canal: 'online' as const,
        tipo_pago: 'tarjeta_debito', // Simulated payment method
        items
      };

      const response = await services.crearCompra(payload);

      // Success handling
      // Success handling: Payku Redirect
      if (response.ok && response.url) {
        window.location.href = response.url;
        return;
      }

      // Fallback (legacy or presencial if implemented)
      if (response.ok && response.entradas) {
        /* Legacy logic removed or kept for offline/admin flows */
        /* ... */
      } else {
        throw new Error("Respuesta inesperada del servidor");
      }

    } catch (error) {
      console.error("Purchase error:", error);
      alert("Hubo un error al procesar tu compra. Por favor intenta nuevamente.");
      setStep(4); // Go back
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + "T00:00:00").toLocaleDateString('es-ES', options);
  };

  const calculateTotal = () => {
    if (!cart.section) return 0;
    const prices = getSectionPrice(cart.section.sector_id);
    return (prices.adult * cart.quantities.adult) + (prices.child * cart.quantities.child);
  };

  return (
    <div className="animate-in fade-in duration-700 py-6 md:py-10 min-h-screen flex items-center justify-center relative bg-slate-950 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

      <div className="w-full max-w-5xl mx-auto px-4 relative z-10">

        {/* Progress System */}
        <div className="flex justify-center mb-6 md:mb-10 relative text-scale-90 md:text-scale-100">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -z-10 rounded-full" />
          <div className="flex items-center gap-4 sm:gap-8 bg-slate-950/80 backdrop-blur-xl p-3 px-6 rounded-full border border-white/10 shadow-2xl">
            {[1, 2, 3, 4].map((i) => (
              <React.Fragment key={i}>
                <button
                  onClick={() => i < step && setStep(i)}
                  disabled={i >= step}
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-black transition-all duration-500 border-2 ${step >= i
                    ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] scale-110'
                    : 'bg-slate-900 border-slate-700 text-slate-500'
                    } ${i < step ? 'cursor-pointer hover:bg-blue-700' : 'cursor-default'}`}>
                  {step > i ? <CheckCircle2 size={18} /> : <span>{i}</span>}
                </button>
                {i < 4 && (
                  <div className={`w-8 md:w-16 h-1 rounded-full transition-all duration-700 ${step > i ? 'bg-gradient-to-r from-blue-600 to-cyan-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-800'
                    }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-2xl rounded-[32px] md:rounded-[48px] shadow-2xl border border-white/10 overflow-hidden flex flex-col min-h-[500px] md:min-h-[600px] relative pb-28 md:pb-0">

          <Snowflake className="absolute top-4 right-4 text-white/5 w-24 h-24 -rotate-12 pointer-events-none" />

          {step === 1 && (
            <div className="p-4 md:p-10 flex-1 animate-in slide-in-from-right-8 duration-500">
              <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
                <div className="w-full">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
                    <Sparkles size={12} /> Tour 2024
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black uppercase italic text-white leading-none mb-3 drop-shadow-lg">
                    Selecciona <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Tu Ciudad</span>
                  </h2>
                  <p className="text-slate-400 font-medium text-lg">¿Dónde vivirás la magia del hielo?</p>
                </div>
                <div className="relative w-full lg:w-80 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={20} />
                  <input
                    type="text"
                    placeholder="BUSCAR CIUDAD..."
                    className="w-full pl-12 pr-4 py-4 bg-white/5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/50 text-white font-bold border border-white/10 focus:border-blue-500/50 transition-all placeholder:text-slate-600 text-sm tracking-widest uppercase"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredLocations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setCart({ ...cart, location: loc })}
                    className={`p-6 rounded-[24px] border border-white/5 text-left transition-all relative group hover:scale-[1.02] overflow-hidden ${cart.location?.id === loc.id
                      ? 'bg-blue-600/20 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.2)]'
                      : 'bg-white/5 hover:bg-white/10 hover:border-white/20'
                      }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${cart.location?.id === loc.id ? 'opacity-100' : ''}`} />

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg ${cart.location?.id === loc.id ? 'bg-blue-500 text-white' : 'bg-slate-950/50 text-slate-400 border border-white/10'
                          }`}>
                          {loc.city}
                        </span>
                        {cart.location?.id === loc.id && <div className="p-1 bg-blue-500 rounded-full text-white shadow-[0_0_15px_rgba(59,130,246,0.8)]"><CheckCircle2 size={14} /></div>}
                      </div>
                      <p className={`font-black uppercase italic text-2xl leading-none mb-2 ${cart.location?.id === loc.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                        {loc.name}
                      </p>
                      <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
                        <MapPin size={12} /> {loc.address}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-4 md:p-10 flex-1 animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl md:text-5xl font-black uppercase italic text-center text-white mb-6 md:mb-8 drop-shadow-lg">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Agenda</span> tu Experiencia
              </h2>

              <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                <div className="flex flex-col gap-6 relative z-10">
                  {/* Header del Calendario */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-1">Selecciona tu Fecha</span>
                      <h3 className="text-2xl font-black text-white uppercase italic">
                        {new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(viewDate)}
                      </h3>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const newDate = new Date(viewDate);
                          newDate.setMonth(viewDate.getMonth() - 1);
                          setViewDate(newDate);
                        }}
                        className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={() => {
                          const newDate = new Date(viewDate);
                          newDate.setMonth(viewDate.getMonth() + 1);
                          setViewDate(newDate);
                        }}
                        className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>

                  {/* Grid del Calendario */}
                  <div className="grid grid-cols-7 gap-2">
                    {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((day, idx) => (
                      <div key={idx} className="text-center text-[10px] font-black text-slate-600 py-2">
                        {day}
                      </div>
                    ))}

                    {(() => {
                      const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
                      const firstDayOfMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
                      const days = [];

                      // Celdas vacías al inicio
                      for (let i = 0; i < firstDayOfMonth; i++) {
                        days.push(<div key={`empty-${i}`} />);
                      }

                      // Días del mes
                      for (let d = 1; d <= daysInMonth; d++) {
                        const dateStr = `${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                        const isAvailable = apiFunciones.some(f => f.fecha === dateStr && f.lugar.id === cart.location?.id);
                        const isSelected = cart.date === dateStr;
                        const isToday = new Date().toISOString().split('T')[0] === dateStr;

                        days.push(
                          <button
                            key={d}
                            disabled={!isAvailable}
                            onClick={() => setCart({ ...cart, date: dateStr, time: '' })}
                            className={`
                                relative p-2 h-11 rounded-xl font-black text-sm transition-all flex items-center justify-center
                                ${isSelected
                                ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] scale-110 z-10'
                                : isAvailable
                                  ? 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                                  : 'text-slate-700 cursor-not-allowed border border-transparent'
                              }
                              `}
                          >
                            {d}
                            {isToday && !isSelected && (
                              <div className="absolute bottom-1 w-1 h-1 bg-blue-400 rounded-full" />
                            )}
                            {isAvailable && !isSelected && (
                              <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                            )}
                          </button>
                        );
                      }
                      return days;
                    })()}
                  </div>

                  <div className="mt-4 pt-6 border-t border-white/5 flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Funciones Disponibles</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="text-slate-400" size={20} />
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-300">Horarios Disponibles</label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                    {(() => {
                      const availableTimes = apiFunciones
                        .filter(f => f.fecha === cart.date && f.lugar.id === cart.location?.id)
                        .map(f => f.hora.substring(0, 5)) // "18:00:00" -> "18:00"
                        .filter((v, i, a) => a.indexOf(v) === i) // unique
                        .sort();

                      if (availableTimes.length === 0) {
                        return <p className="col-span-full text-slate-500 text-sm italic">No hay funciones para esta fecha.</p>;
                      }

                      return availableTimes.map(time => (
                        <button
                          key={time}
                          onClick={() => setCart({ ...cart, time })}
                          className={`p-5 rounded-2xl border font-black text-xl transition-all flex flex-col md:flex-row justify-between items-center relative overflow-hidden group ${cart.time === time
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)] scale-[1.02]'
                            : 'bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/30'
                            }`}
                        >
                          {cart.time === time && (
                            <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />
                          )}
                          <div className="flex items-center gap-3 relative z-10">
                            {cart.time === time ? (
                              <CheckCircle2 size={20} className="text-emerald-400 animate-in zoom-in duration-300" />
                            ) : (
                              <Clock size={16} className="text-slate-500 group-hover:text-slate-300 transition-colors" />
                            )}
                            <span>{time}</span>
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-widest relative z-10 ${cart.time === time ? 'text-emerald-400/60' : 'opacity-60'}`}>
                            {cart.time === time ? 'Seleccionado' : 'Horas'}
                          </span>
                        </button>
                      ))
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-4 md:p-10 flex-1 animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-3xl md:text-5xl font-black uppercase italic text-center text-white mb-6 md:mb-8 drop-shadow-lg">
                Elige tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Ubicación</span>
              </h2>

              <div className="max-w-4xl mx-auto flex flex-col lg:flex-row gap-6 items-stretch">
                <div className="flex-1 w-full bg-slate-950/50 rounded-[40px] p-5 md:p-6 flex flex-col items-center gap-4 shadow-2xl relative border border-white/10">
                  <div className="w-full py-2 bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-2xl text-[10px] font-black flex items-center justify-center uppercase tracking-[0.4em] text-cyan-200 border border-white/5 mb-1">
                    Escenario Principal
                  </div>

                  <div className="w-full space-y-3">
                    {currentFunction?.sectores.map((s) => {
                      const prices = getSectionPrice(s.sector_id);
                      const isSelected = cart.section?.sector_id === s.sector_id;

                      // Determinar color basado en sector_id o nombre (para mantener estética)
                      let colorClass = 'bg-cyan-600 border-cyan-400';
                      if (s.sector.toLowerCase().includes('palco')) colorClass = 'bg-indigo-600 border-indigo-400 shadow-[0_0_40px_rgba(79,70,229,0.5)]';
                      if (s.sector.toLowerCase().includes('platea')) colorClass = 'bg-blue-600 border-blue-400 shadow-[0_0_30px_rgba(37,99,235,0.4)]';

                      return (
                        <button
                          key={s.sector_id}
                          disabled={s.cupos_disponibles <= 0}
                          onClick={() => setCart({ ...cart, section: s })}
                          className={`w-full p-4 md:p-5 rounded-[24px] md:rounded-[30px] border transition-all group relative flex flex-col md:flex-row items-center justify-between text-left overflow-hidden ${isSelected
                            ? `${colorClass} scale-[1.01]`
                            : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                            } ${s.cupos_disponibles <= 0 ? 'opacity-40 cursor-not-allowed grayscale' : ''}`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                          <div className="relative z-10 mb-4 md:mb-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-2xl md:text-3xl font-black italic uppercase text-white leading-none block">{s.sector}</span>
                              {s.sector.toLowerCase().includes('palco') && (
                                <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">VIP</span>
                              )}
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest opacity-80 ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                              {s.descripcion || (s.sector.toLowerCase().includes('palco') ? 'Experiencia exclusiva' : 'Ubicación privilegiada')}
                            </span>
                          </div>

                          <div className="flex flex-col gap-2 relative z-10">
                            <div className="text-center md:text-right bg-black/20 p-3 rounded-2xl border border-white/10 min-w-[120px]">
                              <div className="mb-1">
                                <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Adulto</span>
                                <span className="font-black text-lg text-white">${prices.adult.toLocaleString()}</span>
                              </div>
                              <div>
                                <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Niño</span>
                                <span className="font-black text-lg text-white">${prices.child.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-center md:text-right">
                              <span className={`text-[9px] font-black uppercase tracking-widest ${s.cupos_disponibles < 10 ? 'text-orange-400' : 'text-slate-500'}`}>
                                {s.cupos_disponibles} Disponibles
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="w-full lg:w-72 bg-white/5 backdrop-blur-md p-5 md:p-6 rounded-[40px] border border-white/10 shadow-xl space-y-4 flex flex-col justify-center">
                  <div className="text-center">
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-4 tracking-[0.2em] italic">Configura tus Entradas</p>

                    {/* Adult Counter */}
                    <div className="flex flex-col gap-2 mb-4">
                      <span className="text-xs font-black uppercase text-white tracking-widest text-left pl-2">Adultos</span>
                      <div className="flex items-center justify-between bg-black/20 p-2 rounded-2xl border border-white/5">
                        <button onClick={() => setCart({ ...cart, quantities: { ...cart.quantities, adult: Math.max(0, cart.quantities.adult - 1) } })} className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xl font-black transition-colors">—</button>
                        <span className="text-3xl font-black italic text-white">{cart.quantities.adult}</span>
                        <button onClick={() => setCart({ ...cart, quantities: { ...cart.quantities, adult: Math.min(10, cart.quantities.adult + 1) } })} className="w-10 h-10 bg-white text-slate-900 rounded-xl text-xl font-black hover:scale-105 transition-transform">+</button>
                      </div>
                    </div>

                    {/* Child Counter */}
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-black uppercase text-white tracking-widest text-left pl-2">Niños</span>
                      <div className="flex items-center justify-between bg-black/20 p-2 rounded-2xl border border-white/5">
                        <button onClick={() => setCart({ ...cart, quantities: { ...cart.quantities, child: Math.max(0, cart.quantities.child - 1) } })} className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl text-white text-xl font-black transition-colors">—</button>
                        <span className="text-3xl font-black italic text-white">{cart.quantities.child}</span>
                        <button onClick={() => setCart({ ...cart, quantities: { ...cart.quantities, child: Math.min(10, cart.quantities.child + 1) } })} className="w-10 h-10 bg-white text-slate-900 rounded-xl text-xl font-black hover:scale-105 transition-transform">+</button>
                      </div>
                    </div>

                  </div>
                  <div className="pt-6 border-t border-white/10 text-center">
                    <p className="text-[10px] font-black uppercase text-slate-500 mb-2 italic tracking-widest">Total a Pagar</p>
                    <p className="text-4xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-500 tracking-tighter">
                      ${calculateTotal().toLocaleString('es-CL')}
                    </p>
                    {cart.section && totalQuantity > cart.section.cupos_disponibles && (
                      <p className="mt-2 text-[10px] font-black text-red-400 uppercase italic">
                        ¡Solo quedan {cart.section.cupos_disponibles} lugares!
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="p-4 md:p-10 flex-1 animate-in slide-in-from-right-8 duration-500 overflow-y-auto">
              <h2 className="text-3xl md:text-5xl font-black uppercase italic text-center text-white mb-8 md:mb-10 drop-shadow-lg">
                Datos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Compra</span>
              </h2>

              <div className="grid lg:grid-cols-2 gap-12 items-stretch">
                {/* LEFT COLUMN: FORM & ATTENDEES (Unified for Symmetry) */}
                <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 flex flex-col h-full">
                  <div className="space-y-8 flex-1">
                    {/* Nombre */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-4">Nombre Titular</label>
                      <div className="relative group">
                        <CircleUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={24} />
                        <input type="text" placeholder="EJ: JUAN PÉREZ" value={buyerData.fullName} onChange={(e) => setBuyerData({ ...buyerData, fullName: e.target.value })} className="w-full pl-14 pr-6 py-5 bg-black/20 rounded-3xl outline-none focus:ring-2 focus:ring-blue-500/50 border border-white/5 focus:border-blue-500/50 font-bold text-lg text-white placeholder:text-slate-700 transition-all uppercase" />
                      </div>
                    </div>

                    {/* RUT */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-4">RUT / DNI</label>
                      <div className="relative group">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={24} />
                        <input
                          type="text"
                          placeholder="12.345.678-9"
                          value={buyerData.rut}
                          onChange={handleRutChange}
                          maxLength={12}
                          className="w-full pl-14 pr-6 py-5 bg-black/20 rounded-3xl outline-none border border-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/50 font-bold text-lg uppercase text-white placeholder:text-slate-700 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-4">Correo Electrónico</label>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors font-black">@</div>
                        <input type="email" placeholder="CLIENTE@EJEMPLO.COM" value={buyerData.email} onChange={(e) => setBuyerData({ ...buyerData, email: e.target.value })} className="w-full pl-14 pr-6 py-5 bg-black/20 rounded-3xl outline-none border border-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/50 font-bold text-lg text-white placeholder:text-slate-700 transition-all uppercase" />
                      </div>
                    </div>

                    {/* Attendees Section (Now Inside Left Card) */}
                    {totalQuantity > 1 && (
                      <div className="pt-8 mt-8 border-t border-white/10">
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] italic mb-4 flex items-center gap-2"><Users size={12} /> Acompañantes ({totalQuantity - 1})</p>
                        <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                          {attendees.map((att, idx) => {
                            const isAdultSlot = idx < (cart.quantities.adult - 1);
                            const ticketTypeLabel = isAdultSlot ? 'Adulto' : 'Niño';

                            return (
                              <div key={att.id} className="relative group">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
                                  <span className="text-[9px] font-black text-slate-500 uppercase">{ticketTypeLabel}</span>
                                </div>
                                <input
                                  type="text"
                                  placeholder={`NOMBRE INVITADO #${idx + 1}`}
                                  value={att.fullName}
                                  onChange={(e) => {
                                    const newAtts = [...attendees];
                                    newAtts[idx].fullName = e.target.value;
                                    setAttendees(newAtts);
                                  }}
                                  className="w-full pl-24 pr-6 py-4 bg-black/20 border border-white/5 rounded-2xl outline-none focus:bg-white/5 focus:border-blue-500/30 font-bold text-sm text-white placeholder:text-slate-700 transition-colors uppercase"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN: SUMMARY */}
                <div className="bg-gradient-to-b from-blue-900/40 to-slate-900/80 rounded-[40px] p-8 md:p-10 text-white shadow-2xl h-full border border-white/10 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20" />

                  <div>
                    <div className="flex items-center gap-3 mb-8 relative z-10">
                      <ShieldCheck className="text-blue-400" size={24} />
                      <span className="font-black uppercase tracking-[0.3em] text-[9px] md:text-[10px] text-slate-400">Resumen Seguro</span>
                    </div>
                    <div className="space-y-8 relative z-10">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-white font-black italic uppercase text-2xl leading-none mb-2">{cart.location?.city}</p>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cart.location?.name}</p>
                        </div>
                        <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-black italic uppercase text-blue-200">{cart.time} HRS</div>
                      </div>
                      <div className="py-8 border-y border-white/10">
                        <p className="text-2xl font-black italic uppercase mb-2 text-blue-100">{formatDate(cart.date)}</p>
                        <p className="text-slate-400 font-bold italic tracking-tight">{cart.section?.name}</p>
                        <div className="mt-4 flex gap-4 text-xs font-bold text-slate-500 uppercase">
                          <span className="bg-white/5 px-3 py-1 rounded-full">{cart.quantities.adult} Adultos</span>
                          <span className="bg-white/5 px-3 py-1 rounded-full">{cart.quantities.child} Niños</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 flex justify-between items-end relative z-10">
                    <span className="text-xs font-black uppercase text-slate-500 italic tracking-widest">Total Final</span>
                    <span className="text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-500 leading-none drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                      ${calculateTotal().toLocaleString('es-CL')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center animate-in zoom-in-95 duration-500">
              {isProcessing ? (
                <div className="space-y-12 w-full max-w-md">
                  <div className="relative w-40 h-40 mx-auto">
                    <Loader2 size={160} className="text-blue-500 animate-spin absolute -inset-10 opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900 rounded-full border border-blue-500/30">
                      <CreditCard size={48} className="text-blue-400 animate-bounce" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl font-black uppercase italic text-white mb-2">Procesando Pago</h2>
                    <p className="text-slate-400 font-bold italic tracking-tighter">Conectando de forma segura con tu banco...</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 animate-progress-fast shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
                    </div>
                    <p className="text-[10px] font-black uppercase text-slate-600 tracking-widest italic animate-pulse">Encriptación SSL 256-bit activa</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="w-40 h-40 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-[0_0_50px_rgba(34,197,94,0.4)] animate-in bounce-in duration-700">
                    <CheckCircle2 size={80} />
                  </div>
                  <div>
                    <h2 className="text-5xl font-black uppercase italic text-white mb-4 leading-none">¡Pago Exitoso!</h2>
                    <p className="text-xl font-bold text-slate-400 italic">Disfruta la magia.</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/10 max-w-sm mx-auto transform hover:scale-105 transition-transform cursor-default">
                    <p className="text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest italic leading-none">Orden de compra</p>
                    <p className="text-2xl font-black text-blue-400 italic">#{orderId || compras[0]?.orderId || "ICE-99B"}</p>
                  </div>
                  <button
                    onClick={onFinalizado}
                    className="px-12 py-5 bg-white text-slate-900 rounded-[28px] font-black uppercase italic text-xl shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-slate-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 mx-auto group"
                  >
                    Ver mis Tickets <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={onVolver}
                    className="px-8 py-3 bg-transparent text-slate-400 font-bold uppercase italic text-sm hover:text-white transition-colors flex items-center gap-2 mx-auto"
                  >
                    Volver al Inicio
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Error View */}
          {step === 6 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center animate-in zoom-in-95 duration-500">
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="w-40 h-40 bg-red-500 rounded-full flex items-center justify-center text-white mx-auto shadow-[0_0_50px_rgba(239,68,68,0.4)] animate-in bounce-in duration-700">
                  <span className="text-6xl font-black">X</span>
                </div>
                <div>
                  <h2 className="text-5xl font-black uppercase italic text-white mb-4 leading-none">Pago Fallido</h2>
                  <p className="text-xl font-bold text-slate-400 italic">No pudimos procesar tu transacción.</p>
                </div>
                <button
                  onClick={() => { setStep(1); }}
                  className="px-12 py-5 bg-white text-slate-900 rounded-[28px] font-black uppercase italic text-xl shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-slate-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 mx-auto group"
                >
                  Intentar Nuevamente
                </button>
              </div>
            </div>
          )}

          {/* NAVEGACIÓN INFERIOR DARK */}
          {step < 5 && (
            <div className="fixed bottom-0 left-0 right-0 p-4 md:static md:p-10 bg-slate-950/90 backdrop-blur-xl md:bg-transparent border-t border-white/10 md:border-none z-40 flex justify-between items-center mt-auto md:mt-0 pb-safe">
              <button onClick={step > 1 ? handlePrev : onVolver} className="pl-4 pr-6 py-4 font-black text-slate-500 hover:text-white transition-colors uppercase italic flex items-center gap-2 text-sm md:text-base group">
                <ChevronLeft size={20} className="md:w-6 md:h-6 group-hover:-translate-x-1 transition-transform" /> <span className="hidden xs:inline">Volver</span>
              </button>

              <button
                disabled={
                  (step === 1 && !cart.location) ||
                  (step === 2 && !cart.time) ||
                  (step === 3 && (!cart.section || totalQuantity === 0 || totalQuantity > cart.section.cupos_disponibles)) ||
                  (step === 4 && (!isFormValid || isProcessing))
                }
                onClick={step === 4 ? confirmPurchase : handleNext}
                className="bg-white text-slate-950 px-8 md:px-12 py-3 md:py-5 rounded-full font-black uppercase italic text-sm md:text-xl shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:scale-100 disabled:shadow-none flex items-center gap-2 md:gap-4 ml-auto"
              >
                {step === 4 ? "CONFIRMAR PAGO" : "CONTINUAR"}
                <ChevronRight size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
          )}
        </div>

        <style jsx>{`
            .custom-scrollbar::-webkit-scrollbar { width: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 20px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.4); }
            @keyframes progress-fast {
            0% { width: 0%; }
            100% { width: 100%; }
            }
            .animate-progress-fast {
            animation: progress-fast 4s linear;
            }
        `}</style>

      </div>
    </div >
  );
};

export default ProcesoCompra;
