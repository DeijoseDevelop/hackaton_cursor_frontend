'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Building2,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Users,
  Megaphone,
  Search,
  SlidersHorizontal,
  Clock,
  Quote,
  AlertCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Oportunidad, TIPO_BG, TIPO_LABELS, OportunidadTipo, TIPO_MARKER } from '@/lib/types';
import { getOportunidades } from '@/lib/api';
import { useApp } from '@/components/AppContext';
import SpotlightCard from '@/components/SpotlightCard';
import StatCounter from '@/components/StatCounter';
import MarqueeRow from '@/components/MarqueeRow';
import YouTubeHero from '@/components/YouTubeHero';

const tipoIcons: Record<OportunidadTipo, React.ElementType> = {
  empleo: Briefcase,
  formacion: GraduationCap,
  participacion: Users,
  convocatoria: Megaphone,
};

const marqueeItems = [
  { label: 'Empleo', icon: Briefcase, color: 'text-neon-cyan', bg: 'bg-neon-cyan/10', border: 'border-neon-cyan/20' },
  { label: 'Formación', icon: GraduationCap, color: 'text-neon-purple', bg: 'bg-neon-purple/10', border: 'border-neon-purple/20' },
  { label: 'Participación', icon: Users, color: 'text-neon-magenta', bg: 'bg-neon-magenta/10', border: 'border-neon-magenta/20' },
  { label: 'Convocatorias', icon: Megaphone, color: 'text-neon-yellow', bg: 'bg-neon-yellow/10', border: 'border-neon-yellow/20' },
  { label: 'Cartagena', icon: MapPin, color: 'text-neon-teal', bg: 'bg-neon-teal/10', border: 'border-neon-teal/20' },
];

const features = [
  {
    title: 'Encuentra Empleo',
    desc: 'Conecta con vacantes locales y nacionales sin intermediarios.',
    icon: Briefcase,
    color: 'text-neon-cyan',
    bg: 'bg-neon-cyan/10',
    border: 'border-neon-cyan/20',
  },
  {
    title: 'Fórmate Gratis',
    desc: 'Cursos, becas y talleres para potenciar tu talento.',
    icon: GraduationCap,
    color: 'text-neon-purple',
    bg: 'bg-neon-purple/10',
    border: 'border-neon-purple/20',
  },
  {
    title: 'Participa',
    desc: 'Consejos juveniles, voluntariados y espacios de liderazgo.',
    icon: Users,
    color: 'text-neon-magenta',
    bg: 'bg-neon-magenta/10',
    border: 'border-neon-magenta/20',
  },
  {
    title: 'Postúlate Ya',
    desc: 'Convocatorias abiertas con recordatorios de cierre.',
    icon: Megaphone,
    color: 'text-neon-yellow',
    bg: 'bg-neon-yellow/10',
    border: 'border-neon-yellow/20',
  },
];

const testimonials = [
  {
    name: 'Laura M.',
    barrio: 'Getsemaní',
    quote: 'Encontré mi primer empleo como diseñadora gracias a Cartagena Joven. La app es súper fácil de usar.',
    initials: 'LM',
    gradient: 'from-neon-cyan to-neon-purple',
  },
  {
    name: 'Carlos R.',
    barrio: 'Bocagrande',
    quote: 'Participé en un voluntariado que cambió mi perspectiva de la ciudad. Todo empezó aquí.',
    initials: 'CR',
    gradient: 'from-neon-magenta to-neon-yellow',
  },
  {
    name: 'Valentina S.',
    barrio: 'La Popa',
    quote: 'Las alertas de convocatorias me ayudaron a no perder una beca increíble. ¡Gracias!',
    initials: 'VS',
    gradient: 'from-neon-purple to-neon-cyan',
  },
];

function OportunidadCard({
  o,
  userLat,
  userLng,
  index,
}: {
  o: Oportunidad;
  userLat?: number;
  userLng?: number;
  index: number;
}) {
  const Icon = tipoIcons[o.tipo];
  const distancia =
    userLat !== undefined && userLng !== undefined
      ? haversine(userLat, userLng, o.lat, o.lng).toFixed(1)
      : null;

  const daysLeft = o.fecha_cierre
    ? Math.max(0, Math.ceil((new Date(o.fecha_cierre).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/oportunidad/${o.id}/`}
        className="group relative block bg-base-card rounded-2xl p-5 border border-white/[0.06] hover:border-white/[0.12] shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-500 overflow-hidden gradient-border h-full"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl"
            style={{ background: `${TIPO_MARKER[o.tipo]}15` }}
          />
        </div>

        <div className="relative">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${TIPO_BG[o.tipo]}`}
            >
              <Icon size={13} />
              {TIPO_LABELS[o.tipo]}
            </span>
            {distancia && (
              <span className="flex items-center gap-1 text-[11px] text-text-muted font-medium font-label">
                <MapPin size={11} />
                {distancia} km
              </span>
            )}
          </div>

          <h3 className="text-base font-bold text-text-primary leading-snug mb-2 group-hover:text-neon-cyan transition-colors font-headline">
            {o.titulo}
          </h3>

          <p className="text-sm text-text-secondary line-clamp-2 mb-4 leading-relaxed font-body">
            {o.descripcion}
          </p>

          {daysLeft !== null && (
            <div className="w-full h-1 bg-white/5 rounded-full mb-3 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${Math.min(100, (daysLeft / 30) * 100)}%`,
                  background: TIPO_MARKER[o.tipo],
                }}
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-text-muted font-label">
            <span className="flex items-center gap-1">
              <Building2 size={12} />
              {o.organizacion}
            </span>
            {o.fecha_cierre && (
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {daysLeft !== null && daysLeft <= 5 ? (
                  <span className="text-neon-magenta font-semibold">{daysLeft}d restantes</span>
                ) : (
                  <span>{new Date(o.fecha_cierre).toLocaleDateString('es-CO')}</span>
                )}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function LandingPage() {
  const { ubicacion, filtros, setFiltros } = useApp();
  const [items, setItems] = useState<Oportunidad[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    getOportunidades({
      tipo: filtros.tipo,
      lat: ubicacion?.lat,
      lng: ubicacion?.lng,
      radio: filtros.radioKm,
    }).then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, [filtros, ubicacion]);

  const filtered = items.filter((o) =>
    searchQ
      ? `${o.titulo} ${o.descripcion} ${o.organizacion}`.toLowerCase().includes(searchQ.toLowerCase())
      : true
  );

  const heroItem = items[0];

  return (
    <div className="min-h-screen bg-base relative overflow-hidden md:-mt-20">
      {/* Hero */}
      <section className="relative px-5 pt-14 md:pt-24 pb-10 md:pb-16 min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
        {/* YouTube Video Background */}
        <YouTubeHero />
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex-1 max-w-2xl"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20 mb-5 font-label">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
                Cartagena Joven
              </span>

              <h1 className="text-[2.5rem] md:text-[4rem] font-extrabold leading-[1.1] mb-4 text-balance font-headline">
                Tu futuro{' '}
                <span className="gradient-text animate-gradient-text">brilla</span>{' '}
                en Cartagena
              </h1>

              <p className="text-text-secondary text-sm md:text-lg leading-relaxed mb-8 max-w-lg font-body">
                Encuentra empleos, becas, convocatorias y espacios para participar — todo desde tu celular.
              </p>

              <div className="flex flex-wrap gap-3">
                <motion.div whileTap={{ scale: 0.96 }}>
                  <a
                    href="#oportunidades"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-neon-cyan to-neon-purple shadow-glow-cyan transition-all hover:shadow-glow-purple text-sm font-headline"
                  >
                    Explorar Oportunidades
                    <ArrowRight size={16} />
                  </a>
                </motion.div>
                <motion.div whileTap={{ scale: 0.96 }}>
                  <Link
                    href="/map/"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-neon-cyan bg-base-light border border-neon-cyan/20 hover:bg-neon-cyan/5 transition-colors text-sm font-headline"
                  >
                    Ver en el Mapa
                    <MapPin size={16} />
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex-1 flex justify-center items-center w-full max-w-sm"
            >
              {loading || !heroItem ? (
                <div className="glass rounded-2xl p-6 w-80 h-[26rem] shimmer-bg animate-float border border-white/[0.06]" />
              ) : (
                <div className="animate-float w-full">
                  <OportunidadCard o={heroItem} index={0} userLat={ubicacion?.lat} userLng={ubicacion?.lng} />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="relative z-10 border-y border-white/[0.04] bg-base-light/30 backdrop-blur-sm">
        <MarqueeRow>
          {marqueeItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <span
                key={i}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border mr-4 ${item.bg} ${item.color} ${item.border} font-label`}
              >
                <Icon size={14} />
                {item.label}
              </span>
            );
          })}
        </MarqueeRow>
      </section>

      {/* Features */}
      <section className="relative z-10 px-5 md:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 font-headline">
            Todo lo que necesitas, <span className="gradient-text">en un solo lugar</span>
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-xl mx-auto font-body">
            Diseñado para jóvenes cartageneros que quieren crecer sin barreras.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <SpotlightCard key={f.title} delay={i * 0.1} className="h-full">
                <div className="h-full bg-base-card rounded-2xl p-5 border border-white/[0.06] hover:border-white/[0.12] shadow-card transition-all duration-500">
                  <div className={`w-10 h-10 rounded-xl ${f.bg} border ${f.border} flex items-center justify-center mb-4 ${f.color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-text-primary mb-2 font-headline">{f.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-body">{f.desc}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Demo Feed */}
      <section id="oportunidades" className="relative z-10 px-5 md:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 font-headline">
            Oportunidades <span className="gradient-text">reales</span> para ti
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-xl mx-auto font-body">
            Estas son algunas de las oportunidades activas en tu ciudad. ¡No dejes que se te escapen!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Search & Filters */}
          <div className="relative max-w-lg mx-auto mb-10">
            <div className="glass rounded-2xl p-4 flex items-center gap-3 border border-white/[0.08] focus-within:border-neon-cyan/40 focus-within:shadow-glow-cyan transition-all duration-300">
              <Search size={18} className="text-text-muted" />
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Buscar oportunidades..."
                className="bg-transparent outline-none text-sm text-text-primary placeholder:text-text-muted flex-1 font-body"
              />
              <button
                onClick={() => setShowFilters((s) => !s)}
                className="p-2.5 rounded-xl bg-base-light text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-colors"
              >
                <SlidersHorizontal size={16} />
              </button>
            </div>

            {showFilters && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="absolute top-full left-0 right-0 mt-3 glass-strong rounded-2xl p-4 z-20 border border-white/[0.08]"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {(['empleo', 'formacion', 'participacion', 'convocatoria'] as OportunidadTipo[]).map((t) => (
                    <button
                      key={t}
                      onClick={() =>
                        setFiltros((prev) => ({
                          ...prev,
                          tipo: prev.tipo === t ? undefined : t,
                        }))
                      }
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all font-label press-effect ${
                        filtros.tipo === t
                          ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40'
                          : 'bg-white/[0.04] text-text-muted border-white/[0.08] hover:border-white/[0.15]'
                      }`}
                    >
                      {TIPO_LABELS[t]}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-text-muted font-medium font-label">Radio:</span>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={filtros.radioKm}
                    onChange={(e) =>
                      setFiltros((prev) => ({ ...prev, radioKm: Number(e.target.value) }))
                    }
                    className="flex-1 accent-neon-cyan"
                  />
                  <span className="text-xs font-bold text-text-primary w-12 text-right font-label">
                    {filtros.radioKm} km
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Feed Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-base-card rounded-2xl p-5 border border-white/[0.06] shimmer-bg">
                  <div className="h-4 w-20 bg-white/5 rounded-full mb-3" />
                  <div className="h-5 w-3/4 bg-white/5 rounded-lg mb-2" />
                  <div className="h-4 w-full bg-white/5 rounded-lg mb-4" />
                  <div className="h-2 w-full bg-white/5 rounded-full" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-neon-cyan/10 flex items-center justify-center mx-auto mb-4 border border-neon-cyan/20">
                <Search size={24} className="text-neon-cyan" />
              </div>
              <p className="text-sm text-text-muted font-body">No se encontraron oportunidades.</p>
              <p className="text-xs text-text-muted/60 mt-1 font-body">Prueba con otros filtros</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {filtered.map((o, i) => (
                <OportunidadCard key={o.id} o={o} index={i} userLat={ubicacion?.lat} userLng={ubicacion?.lng} />
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-5 md:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 font-headline">
            La realidad <span className="gradient-text">joven</span> de Cartagena
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-xl mx-auto font-body">
            Datos que nos motivan a crear un puente entre los jóvenes y sus oportunidades.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {[
            {
              value: 245,
              suffix: 'K',
              label: 'Jóvenes en Cartagena',
              icon: Users,
              color: 'text-neon-cyan',
              bg: 'bg-neon-cyan/10',
              border: 'border-neon-cyan/20',
              gradient: 'from-neon-cyan to-neon-purple',
            },
            {
              value: 33,
              suffix: '',
              label: 'Organizaciones activas',
              icon: Building2,
              color: 'text-neon-purple',
              bg: 'bg-neon-purple/10',
              border: 'border-neon-purple/20',
              gradient: 'from-neon-purple to-neon-magenta',
            },
            {
              value: 128,
              suffix: '',
              label: 'Oportunidades este mes',
              icon: Briefcase,
              color: 'text-neon-teal',
              bg: 'bg-neon-teal/10',
              border: 'border-neon-teal/20',
              gradient: 'from-neon-teal to-neon-cyan',
            },
            {
              value: 87,
              suffix: '%',
              label: 'Sin acceso a info',
              icon: AlertCircle,
              color: 'text-neon-magenta',
              bg: 'bg-neon-magenta/10',
              border: 'border-neon-magenta/20',
              gradient: 'from-neon-magenta to-neon-yellow',
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/[0.06] hover:border-white/[0.12] shadow-card hover:shadow-card-hover transition-all duration-500 text-center group"
            >
              <div
                className={`w-12 h-12 rounded-xl ${stat.bg} border ${stat.border} flex items-center justify-center mx-auto mb-4 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
              >
                <stat.icon size={22} />
              </div>
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                gradient={stat.gradient}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 px-5 md:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 font-headline">
            Voces <span className="gradient-text">jóvenes</span>
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-xl mx-auto font-body">
            Historias reales de cartageneros que ya están construyendo su futuro.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/[0.06] relative"
            >
              <Quote size={24} className="text-neon-cyan/30 mb-4" />
              <p className="text-sm text-text-secondary italic leading-relaxed mb-6 font-body">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white font-headline`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary font-headline">{t.name}</p>
                  <p className="text-[11px] text-text-muted font-label">{t.barrio}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 px-5 md:px-8 py-20 md:py-32 max-w-7xl mx-auto text-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full bg-neon-purple/10 blur-[120px]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 font-headline">
            <span className="gradient-text animate-gradient-text">¿Listo para construir tu futuro?</span>
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-xl mx-auto mb-10 font-body">
            No dejes que las oportunidades pasen. Empieza hoy y descubre todo lo que Cartagena tiene para ti.
          </p>
          <motion.div whileTap={{ scale: 0.96 }} className="inline-block">
            <Link
              href="/map/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-neon-cyan to-neon-purple shadow-glow-cyan transition-all hover:shadow-glow-purple text-lg font-headline"
            >
              Explorar el Mapa
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                <ArrowRight size={20} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-5 md:px-8 py-10 max-w-7xl mx-auto text-center border-t border-white/[0.04]">
        <p className="text-xs text-text-muted font-label">
          Hecho con pasión en Cartagena para el Hackathon AI 2025.
        </p>
      </footer>
    </div>
  );
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}
