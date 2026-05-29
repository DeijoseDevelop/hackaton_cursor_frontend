'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Building2,
  Mail,
  CheckCircle2,
  Share2,
  Heart,
  ListChecks,
  Clock,
  Briefcase,
  GraduationCap,
  Users,
  Megaphone,
} from 'lucide-react';
import { Oportunidad, TIPO_LABELS, TIPO_MARKER } from '@/lib/types';

const tipoIcons: Record<string, React.ElementType> = {
  empleo: Briefcase,
  formacion: GraduationCap,
  participacion: Users,
  convocatoria: Megaphone,
};

export default function OportunidadDetailClient({ o }: { o: Oportunidad }) {
  const [interested, setInterested] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);
  const Icon = tipoIcons[o.tipo] ?? Briefcase;
  const color = TIPO_MARKER[o.tipo];

  const handleInterest = () => {
    setInterested(true);
    setShowToast('Guardado en tu perfil');
    setTimeout(() => setShowToast(null), 2500);
  };

  const handleShare = () => {
    const text = encodeURIComponent(
      `¡Mira esta oportunidad en Cartagena Joven!\n\n${o.titulo}\n${window.location.origin}/oportunidad/${o.id}/`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const daysLeft = o.fecha_cierre
    ? Math.max(0, Math.ceil((new Date(o.fecha_cierre).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-base relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-[120px] opacity-20"
          style={{ background: color }}
        />
      </div>

      {/* Header */}
      <div className="glass border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-3 flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-xl hover:bg-white/[0.06] text-text-secondary hover:text-text-primary transition-all press-effect"
          >
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-bold text-text-primary truncate font-headline">{o.titulo}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-4 pb-6 md:pt-6 md:pb-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            {/* Type badge */}
            <div className="flex items-center gap-2 mb-4">
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white font-label"
                style={{ background: color }}
              >
                <Icon size={14} />
                {TIPO_LABELS[o.tipo]}
              </motion.span>
              <span className="text-xs text-text-muted flex items-center gap-1 font-label">
                <Clock size={12} />
                {o.fuente === 'pdf'
                  ? 'Extraído de PDF'
                  : o.fuente === 'imagen'
                  ? 'Extraído de imagen'
                  : o.fuente === 'texto'
                  ? 'Extraído de texto'
                  : 'Publicado manualmente'}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary leading-tight mb-4 font-headline">
              {o.titulo}
            </h2>

            <p className="text-text-secondary leading-relaxed mb-6 text-sm md:text-base font-body">
              {o.descripcion}
            </p>

            {/* Countdown if urgent */}
            {daysLeft !== null && daysLeft <= 7 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 rounded-2xl bg-neon-magenta/10 border border-neon-magenta/20 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-neon-magenta/20 flex items-center justify-center text-neon-magenta">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs text-neon-magenta font-bold font-label">Cierra pronto</p>
                  <p className="text-sm text-text-secondary font-body">Quedan {daysLeft} días para aplicar</p>
                </div>
              </motion.div>
            )}

            {/* Requisitos */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-base-card rounded-2xl p-5 md:p-6 border border-white/[0.06] mb-6"
            >
              <h3 className="text-sm font-bold text-text-primary mb-3 flex items-center gap-2 font-headline">
                <ListChecks size={16} style={{ color }} />
                Requisitos
              </h3>
              <ul className="space-y-3">
                {o.requisitos.map((req, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 + i * 0.08 }}
                    className="flex items-start gap-3 text-sm text-text-secondary font-body"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color }} />
                    {req}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* CTA mobile */}
            <div className="flex items-center gap-3 lg:hidden sticky bottom-0 pb-6 pt-2 bg-base">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleInterest}
                disabled={interested}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm transition-all font-label ${
                  interested
                    ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                    : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-cyan hover:shadow-glow-purple'
                }`}
              >
                <Heart size={18} className={interested ? 'fill-neon-cyan text-neon-cyan' : ''} />
                {interested ? 'Te interesa' : 'Me interesa'}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-base-card border border-white/[0.08] text-text-secondary font-bold text-sm hover:border-white/[0.15] hover:text-text-primary transition-colors font-label"
              >
                <Share2 size={18} />
                Compartir
              </motion.button>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Meta cards */}
              {[
                { icon: Building2, label: 'Organización', value: o.organizacion },
                { icon: Calendar, label: 'Cierre', value: o.fecha_cierre ? new Date(o.fecha_cierre).toLocaleDateString('es-CO') : 'Sin fecha' },
                { icon: Mail, label: 'Contacto', value: o.contacto },
                { icon: MapPin, label: 'Ubicación', value: 'Cartagena' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="bg-base-card rounded-2xl p-4 border border-white/[0.06] flex items-center gap-3 hover:border-white/[0.12] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-white/[0.04] flex items-center justify-center text-text-muted">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold font-label">{item.label}</p>
                    <p className="text-sm font-semibold text-text-primary font-body">{item.value}</p>
                  </div>
                </motion.div>
              ))}

              {/* Desktop CTA */}
              <div className="hidden lg:flex flex-col gap-3">
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleInterest}
                  disabled={interested}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm transition-all font-label ${
                    interested
                      ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                      : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-cyan hover:shadow-glow-purple'
                  }`}
                >
                  <Heart size={18} className={interested ? 'fill-neon-cyan text-neon-cyan' : ''} />
                  {interested ? 'Te interesa' : 'Me interesa'}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-base-card border border-white/[0.08] text-text-secondary font-bold text-sm hover:border-white/[0.15] hover:text-text-primary transition-colors font-label"
                >
                  <Share2 size={18} />
                  Compartir
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="fixed bottom-28 left-4 right-4 z-50 flex justify-center"
        >
          <div className="glass-strong text-text-primary px-5 py-3 rounded-2xl shadow-card border border-white/[0.08] text-sm font-medium flex items-center gap-2 font-body">
            <CheckCircle2 size={16} className="text-neon-cyan" />
            {showToast}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
