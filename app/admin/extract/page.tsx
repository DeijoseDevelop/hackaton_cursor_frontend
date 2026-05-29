'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Sparkles,
  Loader2,
  CheckCircle2,
  FileText,
  Image,
  Type,
  Send,
  X,
  Briefcase,
  GraduationCap,
  Users,
  Megaphone,
  Check,
  Zap,
} from 'lucide-react';
import { ExtractedData, OportunidadTipo, TIPO_LABELS, TIPO_BG, TIPO_MARKER } from '@/lib/types';
import { extractWithGemini, publishOportunidad } from '@/lib/api';

const tipoIcons: Record<OportunidadTipo, React.ElementType> = {
  empleo: Briefcase,
  formacion: GraduationCap,
  participacion: Users,
  convocatoria: Megaphone,
};

export default function AdminExtractPage() {
  const [input, setInput] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [extracted, setExtracted] = useState<ExtractedData | null>(null);
  const [published, setPublished] = useState(false);
  const [activeTab, setActiveTab] = useState<'texto' | 'imagen' | 'pdf'>('texto');

  const handleFileDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      setInput(`[Archivo adjunto: ${file.name}]`);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setInput(`[Archivo adjunto: ${file.name}]`);
    }
  };

  const handleExtract = async () => {
    if (!input.trim()) return;
    setExtracting(true);
    setPublished(false);
    const data = await extractWithGemini(input, activeTab);
    setExtracted(data);
    setExtracting(false);
  };

  const handlePublish = async () => {
    if (!extracted) return;
    await publishOportunidad(extracted);
    setPublished(true);
    setTimeout(() => {
      setExtracted(null);
      setInput('');
      setFileName(null);
      setPublished(false);
    }, 2500);
  };

  const clear = () => {
    setExtracted(null);
    setInput('');
    setFileName(null);
    setPublished(false);
  };

  return (
    <div className="min-h-screen bg-base relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-neon-purple/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <div className="px-5 md:px-8 pt-12 md:pt-16 pb-6">
          <div className="max-w-7xl mx-auto text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 mb-4"
            >
              <Zap size={14} className="text-neon-cyan" />
              <span className="text-xs font-bold text-neon-cyan font-label">AI Powered</span>
            </motion.div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary mb-1 font-headline">Extractor AI</h1>
            <p className="text-text-muted text-xs md:text-sm font-body">Simulando Gemini 1.5 Flash</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Input side */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-base-card rounded-2xl border border-white/[0.06] shadow-card overflow-hidden"
            >
              {/* Tabs */}
              <div className="flex border-b border-white/[0.06]">
                {(
                  [
                    { key: 'texto', label: 'Texto', icon: Type },
                    { key: 'imagen', label: 'Imagen', icon: Image },
                    { key: 'pdf', label: 'PDF', icon: FileText },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setActiveTab(tab.key);
                      clear();
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-bold transition-colors font-label ${
                      activeTab === tab.key
                        ? 'text-neon-cyan border-b-2 border-neon-cyan bg-neon-cyan/5'
                        : 'text-text-muted hover:text-text-secondary'
                    }`}
                  >
                    <tab.icon size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 md:p-6 relative">
                {activeTab === 'texto' && (
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Pega aquí el texto de una convocatoria, flyer o mensaje de WhatsApp..."
                    className="w-full h-40 md:h-48 rounded-xl border border-white/[0.08] bg-base-light p-4 text-sm text-text-primary outline-none focus:border-neon-cyan/40 focus:shadow-glow-cyan resize-none transition-all font-body placeholder:text-text-muted"
                  />
                )}

                {(activeTab === 'imagen' || activeTab === 'pdf') && (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleFileDrop}
                    className="border-2 border-dashed border-white/[0.08] rounded-xl p-8 md:p-10 text-center hover:border-neon-cyan/40 hover:bg-neon-cyan/5 transition-all cursor-pointer"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    <input
                      id="file-upload"
                      type="file"
                      accept={activeTab === 'imagen' ? 'image/*' : '.pdf'}
                      className="hidden"
                      onChange={handleFileSelect}
                    />
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-3 text-text-muted">
                      {activeTab === 'imagen' ? <Image size={22} /> : <FileText size={22} />}
                    </div>
                    <p className="text-sm font-bold text-text-primary mb-1 font-headline">
                      {fileName ? fileName : `Arrastra un ${activeTab} aquí o haz clic`}
                    </p>
                    <p className="text-xs text-text-muted font-body">Simulación: no se sube a servidor</p>
                  </div>
                )}

                {fileName && activeTab !== 'texto' && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-text-muted bg-base-light rounded-lg px-3 py-2 font-body border border-white/[0.06]">
                    <CheckCircle2 size={14} className="text-neon-cyan" />
                    {fileName}
                    <button onClick={clear} className="ml-auto text-text-muted hover:text-text-primary transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                )}

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleExtract}
                  disabled={extracting || (!input.trim() && !fileName)}
                  className="mt-5 relative w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-cyan hover:shadow-glow-purple disabled:opacity-40 disabled:cursor-not-allowed overflow-hidden font-label"
                >
                  {extracting && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    />
                  )}
                  {extracting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Procesando con Gemini...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Procesar con Gemini
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Result side */}
            <div className="min-h-0">
              <AnimatePresence>
                {extracted && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                      <h2 className="text-sm font-bold text-text-primary font-headline">Datos extraídos</h2>
                    </div>

                    <div className="bg-base-card rounded-2xl border border-white/[0.06] shadow-card overflow-hidden">
                      <div className="p-5 md:p-6 space-y-4">
                        <div className="flex items-start justify-between">
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">
                              Título
                            </p>
                            <p className="text-sm font-bold text-text-primary font-headline">{extracted.titulo}</p>
                          </motion.div>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              TIPO_BG[extracted.tipo]
                            }`}
                          >
                            {(() => {
                              const Icon = tipoIcons[extracted.tipo];
                              return <Icon size={12} />;
                            })()}
                            {TIPO_LABELS[extracted.tipo]}
                          </span>
                        </div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
                          <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">
                            Descripción
                          </p>
                          <p className="text-sm text-text-secondary leading-relaxed font-body">{extracted.descripcion}</p>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="grid grid-cols-2 gap-4"
                        >
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">Organización</p>
                            <p className="text-sm font-semibold text-text-primary font-body">{extracted.organizacion}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">Cierra</p>
                            <p className="text-sm font-semibold text-text-primary font-body">{extracted.fecha_cierre || 'Sin fecha'}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">Ubicación</p>
                            <p className="text-sm font-semibold text-text-primary font-body">{extracted.ubicacion_nombre}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-0.5 font-label">Contacto</p>
                            <p className="text-sm font-semibold text-text-primary font-body">{extracted.contacto}</p>
                          </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                          <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-1 font-label">Requisitos</p>
                          <ul className="space-y-1">
                            {extracted.requisitos.map((r, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-text-secondary font-body">
                                <Check size={14} className="text-neon-cyan shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </motion.div>

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                          <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-1 font-label">Categorías</p>
                          <div className="flex flex-wrap gap-2">
                            {extracted.categorias.map((c) => (
                              <span
                                key={c}
                                className="px-2.5 py-1 rounded-full bg-white/[0.04] text-text-secondary text-xs font-medium border border-white/[0.06] font-label"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </div>

                      <div className="p-4 md:p-5 bg-base-light border-t border-white/[0.06] flex items-center gap-3">
                        <button
                          onClick={clear}
                          className="flex-1 py-2.5 rounded-xl bg-base-card border border-white/[0.08] text-text-secondary font-bold text-xs hover:border-white/[0.15] hover:text-text-primary transition-colors font-label press-effect"
                        >
                          Cancelar
                        </button>
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={handlePublish}
                          disabled={published}
                          className={`flex-[2] py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all font-label ${
                            published
                              ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                              : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow-cyan hover:shadow-glow-purple'
                          }`}
                        >
                          {published ? (
                            <>
                              <Check size={16} /> Publicado
                            </>
                          ) : (
                            <>
                              <Send size={16} /> Publicar oportunidad
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* AI Scanning Overlay */}
      <AnimatePresence>
        {extracting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-base/90 backdrop-blur-xl flex items-center justify-center"
          >
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-neon-cyan/20" />
                <motion.div
                  className="absolute inset-0 rounded-full border-t-2 border-neon-cyan"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                />
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
                  <Sparkles size={32} className="text-neon-cyan" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-1 font-headline">Analizando contenido</h3>
              <p className="text-sm text-text-muted font-body">Gemini está extrayendo la información...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
