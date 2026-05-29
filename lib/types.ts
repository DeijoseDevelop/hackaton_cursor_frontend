export type OportunidadTipo = 'empleo' | 'participacion' | 'formacion' | 'convocatoria';

export interface Oportunidad {
  id: string;
  titulo: string;
  descripcion: string;
  tipo: OportunidadTipo;
  organizacion: string;
  fecha_inicio?: string;
  fecha_cierre?: string;
  requisitos: string[];
  lat: number;
  lng: number;
  contacto: string;
  fuente: 'pdf' | 'imagen' | 'texto' | 'manual';
  creadoEn?: string;
  activo: boolean;
}

export interface Perfil {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  fecha_nacimiento?: string;
  barrio: string;
  intereses: string[];
  lat?: number;
  lng?: number;
}

export interface ExtractedData {
  titulo: string;
  descripcion: string;
  tipo: OportunidadTipo;
  organizacion: string;
  fecha_cierre?: string;
  requisitos: string[];
  ubicacion_nombre: string;
  contacto: string;
  categorias: string[];
}

export const TIPO_LABELS: Record<OportunidadTipo, string> = {
  empleo: 'Empleo',
  participacion: 'Participación',
  formacion: 'Formación',
  convocatoria: 'Convocatoria',
};

export const TIPO_BG: Record<OportunidadTipo, string> = {
  empleo: 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/30',
  participacion: 'bg-neon-magenta/15 text-neon-magenta border-neon-magenta/30',
  formacion: 'bg-neon-purple/15 text-neon-purple border-neon-purple/30',
  convocatoria: 'bg-neon-yellow/15 text-neon-yellow border-neon-yellow/30',
};

export const TIPO_MARKER: Record<OportunidadTipo, string> = {
  empleo: '#00F0FF',
  participacion: '#FF2D78',
  formacion: '#A855F7',
  convocatoria: '#FACC15',
};

export const TIPO_ICON_BG: Record<OportunidadTipo, string> = {
  empleo: 'bg-neon-cyan',
  participacion: 'bg-neon-magenta',
  formacion: 'bg-neon-purple',
  convocatoria: 'bg-neon-yellow',
};

export const TIPO_GLOW: Record<OportunidadTipo, string> = {
  empleo: 'shadow-glow-cyan',
  participacion: 'shadow-glow-magenta',
  formacion: 'shadow-glow-purple',
  convocatoria: 'shadow-glow-yellow',
};
