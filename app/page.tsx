// 'use client';

import LandingPage from "./landing/page";

// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import {
//   MapPin,
//   Calendar,
//   Building2,
//   ArrowRight,
//   Briefcase,
//   GraduationCap,
//   Users,
//   Megaphone,
//   Loader2,
//   Search,
//   SlidersHorizontal,
//   Clock,
// } from 'lucide-react';
// import { useEffect, useState } from 'react';
// import { Oportunidad, TIPO_BG, TIPO_LABELS, OportunidadTipo, TIPO_MARKER } from '@/lib/types';
// import { getOportunidades } from '@/lib/api';
// import { useApp } from '@/components/AppContext';

// const tipoIcons: Record<OportunidadTipo, React.ElementType> = {
//   empleo: Briefcase,
//   formacion: GraduationCap,
//   participacion: Users,
//   convocatoria: Megaphone,
// };

// function OportunidadCard({ o, userLat, userLng, index }: { o: Oportunidad; userLat?: number; userLng?: number; index: number }) {
//   const Icon = tipoIcons[o.tipo];
//   const distancia =
//     userLat !== undefined && userLng !== undefined
//       ? haversine(userLat, userLng, o.lat, o.lng).toFixed(1)
//       : null;

//   const daysLeft = o.fecha_cierre
//     ? Math.max(0, Math.ceil((new Date(o.fecha_cierre).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
//     : null;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: '-50px' }}
//       transition={{ duration: 0.5, delay: index * 0.08 }}
//     >
//       <Link
//         href={`/oportunidad/${o.id}/`}
//         className="group relative block bg-base-card rounded-2xl p-5 border border-white/[0.06] hover:border-white/[0.12] shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-500 overflow-hidden gradient-border h-full"
//       >
//         {/* Subtle glow on hover */}
//         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
//           <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl" style={{ background: `${TIPO_MARKER[o.tipo]}15` }} />
//         </div>

//         <div className="relative">
//           <div className="flex items-start justify-between gap-3 mb-3">
//             <span
//               className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${TIPO_BG[o.tipo]}`}
//             >
//               <Icon size={13} />
//               {TIPO_LABELS[o.tipo]}
//             </span>
//             {distancia && (
//               <span className="flex items-center gap-1 text-[11px] text-text-muted font-medium font-label">
//                 <MapPin size={11} />
//                 {distancia} km
//               </span>
//             )}
//           </div>

//           <h3 className="text-base font-bold text-text-primary leading-snug mb-2 group-hover:text-neon-cyan transition-colors font-headline">
//             {o.titulo}
//           </h3>

//           <p className="text-sm text-text-secondary line-clamp-2 mb-4 leading-relaxed font-body">
//             {o.descripcion}
//           </p>

//           {daysLeft !== null && (
//             <div className="w-full h-1 bg-white/5 rounded-full mb-3 overflow-hidden">
//               <div
//                 className="h-full rounded-full transition-all duration-1000"
//                 style={{
//                   width: `${Math.min(100, (daysLeft / 30) * 100)}%`,
//                   background: TIPO_MARKER[o.tipo],
//                 }}
//               />
//             </div>
//           )}

//           <div className="flex flex-wrap items-center gap-3 text-[11px] text-text-muted font-label">
//             <span className="flex items-center gap-1">
//               <Building2 size={12} />
//               {o.organizacion}
//             </span>
//             {o.fecha_cierre && (
//               <span className="flex items-center gap-1">
//                 <Clock size={12} />
//                 {daysLeft !== null && daysLeft <= 5 ? (
//                   <span className="text-neon-magenta font-semibold">{daysLeft}d restantes</span>
//                 ) : (
//                   <span>{new Date(o.fecha_cierre).toLocaleDateString('es-CO')}</span>
//                 )}
//               </span>
//             )}
//           </div>
//         </div>
//       </Link>
//     </motion.div>
//   );
// }

// export default function HomePage() {
//   const { ubicacion, filtros, setFiltros } = useApp();
//   const [items, setItems] = useState<Oportunidad[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQ, setSearchQ] = useState('');
//   const [showFilters, setShowFilters] = useState(false);

//   useEffect(() => {
//     setLoading(true);
//     getOportunidades({
//       tipo: filtros.tipo,
//       lat: ubicacion?.lat,
//       lng: ubicacion?.lng,
//       radio: filtros.radioKm,
//     }).then((data) => {
//       setItems(data);
//       setLoading(false);
//     });
//   }, [filtros, ubicacion]);

//   const filtered = items.filter((o) =>
//     searchQ
//       ? `${o.titulo} ${o.descripcion} ${o.organizacion}`.toLowerCase().includes(searchQ.toLowerCase())
//       : true
//   );

//   return (
//     <div className="min-h-screen bg-base relative overflow-hidden">
//       {/* Background blobs */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-neon-cyan/8 blur-[100px]" />
//         <div className="absolute top-1/3 -right-40 w-80 h-80 rounded-full bg-neon-magenta/8 blur-[100px]" />
//         <div className="absolute -bottom-40 left-1/3 w-80 h-80 rounded-full bg-neon-purple/8 blur-[100px]" />
//       </div>

//       {/* Hero */}
//       <section className="relative px-5 md:px-8 lg:px-12 pt-14 md:pt-20 pb-10 md:pb-16">
//         <div className="relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="max-w-2xl"
//           >
//             <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20 mb-5 font-label">
//               <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
//               Cartagena Joven
//             </span>

//             <h1 className="text-[2.5rem] md:text-[3.5rem] font-extrabold leading-[1.1] mb-4 text-balance font-headline">
//               Tu futuro{' '}
//               <span className="gradient-text">empieza</span>{' '}
//               aquí
//             </h1>
//             <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 max-w-lg font-body">
//               Empleos, formación, convocatorias y espacios de participación — todo en un solo lugar.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.2, duration: 0.5 }}
//             className="flex gap-3 mb-8 md:mb-10 max-w-xl"
//           >
//             {[
//               { num: '12+', label: 'Oportunidades', color: 'from-neon-cyan to-neon-purple' },
//               { num: '4', label: 'Categorías', color: 'from-neon-magenta to-neon-yellow' },
//               { num: '9', label: 'Barrios', color: 'from-neon-purple to-neon-cyan' },
//             ].map((stat) => (
//               <div
//                 key={stat.label}
//                 className="flex-1 bg-base-elevated rounded-2xl p-3 md:p-4 border border-white/[0.06] text-center"
//               >
//                 <p className={`text-lg md:text-xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent font-headline`}>
//                   {stat.num}
//                 </p>
//                 <p className="text-[10px] text-text-muted font-medium font-label">{stat.label}</p>
//               </div>
//             ))}
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.35, duration: 0.5 }}
//             className="relative max-w-xl"
//           >
//             <div className="glass rounded-2xl p-4 flex items-center gap-3 border border-white/[0.08] focus-within:border-neon-cyan/40 focus-within:shadow-glow-cyan transition-all duration-300">
//               <Search size={18} className="text-text-muted" />
//               <input
//                 type="text"
//                 value={searchQ}
//                 onChange={(e) => setSearchQ(e.target.value)}
//                 placeholder="Buscar oportunidades..."
//                 className="bg-transparent outline-none text-sm text-text-primary placeholder:text-text-muted flex-1 font-body"
//               />
//               <button
//                 onClick={() => setShowFilters((s) => !s)}
//                 className="p-2.5 rounded-xl bg-base-light text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-colors"
//               >
//                 <SlidersHorizontal size={16} />
//               </button>
//             </div>

//             {showFilters && (
//               <motion.div
//                 initial={{ opacity: 0, y: -8, scale: 0.96 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 className="absolute top-full left-0 right-0 mt-3 glass-strong rounded-2xl p-4 z-20 border border-white/[0.08]"
//               >
//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {(['empleo', 'formacion', 'participacion', 'convocatoria'] as OportunidadTipo[]).map(
//                     (t) => (
//                       <button
//                         key={t}
//                         onClick={() =>
//                           setFiltros((prev) => ({
//                             ...prev,
//                             tipo: prev.tipo === t ? undefined : t,
//                           }))
//                         }
//                         className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all font-label press-effect ${
//                           filtros.tipo === t
//                             ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40'
//                             : 'bg-white/[0.04] text-text-muted border-white/[0.08] hover:border-white/[0.15]'
//                         }`}
//                       >
//                         {TIPO_LABELS[t]}
//                       </button>
//                     )
//                   )}
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <span className="text-xs text-text-muted font-medium font-label">Radio:</span>
//                   <input
//                     type="range"
//                     min={1}
//                     max={50}
//                     value={filtros.radioKm}
//                     onChange={(e) =>
//                       setFiltros((prev) => ({ ...prev, radioKm: Number(e.target.value) }))
//                     }
//                     className="flex-1 accent-neon-cyan"
//                   />
//                   <span className="text-xs font-bold text-text-primary w-12 text-right font-label">
//                     {filtros.radioKm} km
//                   </span>
//                 </div>
//               </motion.div>
//             )}
//           </motion.div>
//         </div>
//       </section>

//       {/* Feed */}
//       <section className="px-5 md:px-8 lg:px-12 py-4 relative z-10">
//         <div className="flex items-center justify-between mb-5 md:mb-6">
//           <h2 className="text-lg md:text-xl font-bold text-text-primary font-headline">Oportunidades</h2>
//           <Link
//             href="/map/"
//             className="text-xs font-bold text-neon-cyan flex items-center gap-1 hover:text-neon-cyan/80 transition-colors font-label"
//           >
//             Mapa <ArrowRight size={14} />
//           </Link>
//         </div>

//         {loading ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-5">
//             {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
//               <div key={i} className="bg-base-card rounded-2xl p-5 border border-white/[0.06] shimmer-bg">
//                 <div className="h-4 w-20 bg-white/5 rounded-full mb-3" />
//                 <div className="h-5 w-3/4 bg-white/5 rounded-lg mb-2" />
//                 <div className="h-4 w-full bg-white/5 rounded-lg mb-4" />
//                 <div className="h-2 w-full bg-white/5 rounded-full" />
//               </div>
//             ))}
//           </div>
//         ) : filtered.length === 0 ? (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="text-center py-16"
//           >
//             <div className="w-16 h-16 rounded-full bg-neon-cyan/10 flex items-center justify-center mx-auto mb-4 border border-neon-cyan/20">
//               <Search size={24} className="text-neon-cyan" />
//             </div>
//             <p className="text-sm text-text-muted font-body">No se encontraron oportunidades.</p>
//             <p className="text-xs text-text-muted/60 mt-1 font-body">Prueba con otros filtros</p>
//           </motion.div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-5">
//             {filtered.map((o, i) => (
//               <OportunidadCard
//                 key={o.id}
//                 o={o}
//                 index={i}
//                 userLat={ubicacion?.lat}
//                 userLng={ubicacion?.lng}
//               />
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

// function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
//   const R = 6371;
//   const dLat = toRad(lat2 - lat1);
//   const dLng = toRad(lng2 - lng1);
//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(toRad(lat1)) *
//       Math.cos(toRad(lat2)) *
//       Math.sin(dLng / 2) *
//       Math.sin(dLng / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   return R * c;
// }

// function toRad(deg: number) {
//   return (deg * Math.PI) / 180;
// }

export default LandingPage;
