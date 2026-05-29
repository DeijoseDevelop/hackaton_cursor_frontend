'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  MapPin,
  Tag,
  Save,
  Loader2,
  Briefcase,
  GraduationCap,
  Users,
  Megaphone,
  Sparkles,
  Heart,
  Check,
} from 'lucide-react';
import { Oportunidad, TIPO_LABELS, TIPO_MARKER, Perfil } from '@/lib/types';
import { createPerfil, getPerfil, getMatches } from '@/lib/api';
import { useApp } from '@/components/AppContext';
import Link from 'next/link';

const INTERESES_OPTIONS = [
  'tecnologia',
  'ambiente',
  'liderazgo',
  'arte',
  'deportes',
  'emprendimiento',
  'musica',
  'salud',
];

const BARRIOS_OPTIONS = [
  'Bocagrande',
  'Centro',
  'Getsemaní',
  'Pie de la Popa',
  'Manga',
  'Castillogrande',
  'La Matuna',
  'Crespo',
  'Turbaco',
  'Otro',
];

const tipoIcons: Record<string, React.ElementType> = {
  empleo: Briefcase,
  formacion: GraduationCap,
  participacion: Users,
  convocatoria: Megaphone,
};

export default function PerfilPage() {
  const { perfil, setPerfil } = useApp();
  const [matches, setMatches] = useState<Oportunidad[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    barrio: '',
    intereses: [] as string[],
  });

  useEffect(() => {
    getPerfil().then((p) => {
      if (p) {
        setForm({
          nombre: p.nombre,
          email: p.email,
          barrio: p.barrio,
          intereses: p.intereses,
        });
      }
    });
  }, []);

  useEffect(() => {
    if (perfil) {
      setLoadingMatches(true);
      getMatches(perfil.id).then((data) => {
        setMatches(data);
        setLoadingMatches(false);
      });
    }
  }, [perfil]);

  const toggleInteres = (i: string) => {
    setForm((prev) => ({
      ...prev,
      intereses: prev.intereses.includes(i)
        ? prev.intereses.filter((x) => x !== i)
        : [...prev.intereses, i],
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    const p = await createPerfil(form);
    setPerfil(p);
    setSaving(false);
  };

  const isComplete = form.nombre && form.email && form.barrio;
  const completionPercent = Math.min(100, ((Number(!!form.nombre) + Number(!!form.email) + Number(!!form.barrio) + Math.min(form.intereses.length / 3, 1)) / 4) * 100);

  return (
    <div className="min-h-screen bg-base relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-neon-purple/8 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-neon-cyan/8 blur-[100px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="px-5 md:px-8 pt-12 md:pt-16 pb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Avatar ring */}
              <div className="relative self-start md:self-auto">
                <svg className="w-20 h-20 md:w-24 md:h-24 -rotate-90" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 36}`}
                    strokeDashoffset={`${2 * Math.PI * 36 * (1 - completionPercent / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00F0FF" />
                      <stop offset="100%" stopColor="#A855F7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white shadow-glow-cyan">
                    <User size={28} />
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-extrabold text-text-primary font-headline">Tu perfil</h1>
                <p className="text-text-muted text-xs md:text-sm font-body">
                  {perfil ? `Hola, ${perfil.nombre}` : 'Configura tu perfil para descubrir'}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="w-24 md:w-32 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-700"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-text-muted font-label">{Math.round(completionPercent)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-1 bg-base-card rounded-2xl p-5 md:p-6 border border-white/[0.06] shadow-card h-fit"
            >
              <h2 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2 font-headline">
                <Sparkles size={16} className="text-neon-purple" />
                Información personal
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-text-muted mb-1 block font-label">Nombre completo</label>
                  <input
                    type="text"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-base-light px-4 py-2.5 text-sm text-text-primary outline-none focus:border-neon-cyan/40 focus:shadow-glow-cyan transition-all font-body placeholder:text-text-muted"
                    placeholder="Ej: Mariana Torres"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-text-muted mb-1 block font-label">Correo electrónico</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-base-light px-4 py-2.5 text-sm text-text-primary outline-none focus:border-neon-cyan/40 focus:shadow-glow-cyan transition-all font-body placeholder:text-text-muted"
                    placeholder="Ej: mariana@email.com"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-text-muted mb-1 block font-label">Barrio</label>
                  <select
                    value={form.barrio}
                    onChange={(e) => setForm({ ...form, barrio: e.target.value })}
                    className="w-full rounded-xl border border-white/[0.08] bg-base-light px-4 py-2.5 text-sm text-text-primary outline-none focus:border-neon-cyan/40 focus:shadow-glow-cyan transition-all font-body"
                  >
                    <option value="" className="bg-base-card">Selecciona tu barrio</option>
                    {BARRIOS_OPTIONS.map((b) => (
                      <option key={b} value={b} className="bg-base-card">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-text-muted mb-2 block flex items-center gap-1 font-label">
                    <Tag size={12} /> Intereses
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INTERESES_OPTIONS.map((i) => {
                      const active = form.intereses.includes(i);
                      return (
                        <motion.button
                          key={i}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => toggleInteres(i)}
                          className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all font-label ${
                            active
                              ? 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40'
                              : 'bg-white/[0.04] text-text-muted border-white/[0.08] hover:border-white/[0.15]'
                          }`}
                        >
                          {active && <Check size={10} className="inline mr-1" />}
                          {i.charAt(0).toUpperCase() + i.slice(1)}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleSave}
                disabled={!isComplete || saving}
                className={`mt-6 w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all font-label ${
                  isComplete
                    ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-cyan hover:shadow-glow-purple'
                    : 'bg-white/[0.04] text-text-muted cursor-not-allowed border border-white/[0.06]'
                }`}
              >
                {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                {saving ? 'Guardando...' : 'Guardar perfil'}
              </motion.button>
            </motion.div>

            {/* Matches */}
            <div className="lg:col-span-2">
              <AnimatePresence>
                {perfil && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-12"
                  >
                    <div className="flex items-center justify-between mb-4 md:mb-5">
                      <h2 className="text-lg md:text-xl font-bold text-text-primary flex items-center gap-2 font-headline">
                        <Heart size={18} className="text-neon-magenta" />
                        Recomendadas para ti
                      </h2>
                    </div>

                    {loadingMatches ? (
                      <div className="flex justify-center py-8">
                        <Loader2 size={24} className="animate-spin text-neon-cyan" />
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {matches.map((o) => {
                          const Icon = tipoIcons[o.tipo] ?? Briefcase;
                          return (
                            <Link
                              key={o.id}
                              href={`/oportunidad/${o.id}/`}
                              className="bg-base-card rounded-xl p-4 border border-white/[0.06] hover:border-white/[0.12] hover:shadow-card transition-all flex items-start gap-3"
                            >
                              <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-card"
                                style={{ background: TIPO_MARKER[o.tipo] }}
                              >
                                <Icon size={18} />
                              </div>
                              <div className="min-w-0">
                                <h3 className="text-sm font-bold text-text-primary truncate font-headline">{o.titulo}</h3>
                                <p className="text-xs text-text-secondary line-clamp-1 font-body">{o.descripcion}</p>
                                <span className="text-[10px] font-semibold text-text-muted mt-1 inline-block font-label">
                                  {TIPO_LABELS[o.tipo]} · {o.organizacion}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
