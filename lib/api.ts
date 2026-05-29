import {
  Oportunidad,
  OportunidadTipo,
  Perfil,
  ExtractedData,
} from './types';
import {
  getOportunidadesStore,
  addOportunidadStore,
  getOportunidadByIdStore,
  BARRIOS_CARTAGENA,
} from './data';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomDelay() {
  return delay(400 + Math.random() * 600);
}

function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

export async function getOportunidades(
  filters?: {
    tipo?: OportunidadTipo;
    lat?: number;
    lng?: number;
    radio?: number;
  }
): Promise<Oportunidad[]> {
  await randomDelay();
  let result = getOportunidadesStore().filter((o) => o.activo);

  if (filters?.tipo) {
    result = result.filter((o) => o.tipo === filters.tipo);
  }

  if (
    filters?.lat !== undefined &&
    filters?.lng !== undefined &&
    filters?.radio !== undefined
  ) {
    result = result.filter((o) => {
      const d = haversine(filters.lat!, filters.lng!, o.lat, o.lng);
      return d <= filters.radio!;
    });
    result.sort((a, b) => {
      const da = haversine(filters.lat!, filters.lng!, a.lat, a.lng);
      const db = haversine(filters.lat!, filters.lng!, b.lat, b.lng);
      return da - db;
    });
  }

  return result;
}

export async function getOportunidadById(id: string): Promise<Oportunidad | null> {
  await randomDelay();
  return getOportunidadByIdStore(id) ?? null;
}

export async function searchOportunidades(
  query: string,
  lat?: number,
  lng?: number,
  radio = 50
): Promise<Oportunidad[]> {
  await randomDelay();
  const q = query.toLowerCase().trim();
  const all = getOportunidadesStore().filter((o) => o.activo);

  const scored = all.map((o) => {
    let score = 0;
    const text = `${o.titulo} ${o.descripcion} ${o.organizacion} ${o.requisitos.join(' ')}`.toLowerCase();
    if (text.includes(q)) score += 10;

    // Simulate semantic closeness with keyword synonyms
    const synonymBoosts: Record<string, string[]> = {
      programar: ['tecnologia', 'software', 'desarrollo', 'javascript', 'digital'],
      tecnologia: ['programar', 'software', 'digital', 'computacion'],
      ambiente: ['ambiental', 'sostenibilidad', 'verde', 'ecologia', 'naturaleza'],
      arte: ['fotografia', 'cultural', 'creativo', 'diseño', 'musica'],
      empleo: ['trabajo', 'vacante', 'contrato', 'salario'],
      estudiar: ['formacion', 'curso', 'beca', 'capacitacion', 'universidad'],
    };

    for (const [key, synonyms] of Object.entries(synonymBoosts)) {
      if (q.includes(key)) {
        for (const syn of synonyms) {
          if (text.includes(syn)) score += 5;
        }
      }
    }

    const geoScore =
      lat !== undefined && lng !== undefined
        ? 1 / (1 + haversine(lat, lng, o.lat, o.lng) / 10)
        : 0.5;

    return { o, score: score * 0.7 + geoScore * 3 };
  });

  return scored
    .filter((s) => s.score > 0 || q.length === 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.o);
}

export async function createPerfil(data: Omit<Perfil, 'id'>): Promise<Perfil> {
  await randomDelay();
  const perfil: Perfil = { ...data, id: generateId() };
  if (typeof window !== 'undefined') {
    localStorage.setItem('cartagena_perfil', JSON.stringify(perfil));
  }
  return perfil;
}

export async function getPerfil(): Promise<Perfil | null> {
  await delay(200);
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem('cartagena_perfil');
    if (raw) return JSON.parse(raw);
  }
  return null;
}

export async function getMatches(perfilId: string): Promise<Oportunidad[]> {
  await randomDelay();
  // Simulate matching by returning a curated subset
  const all = getOportunidadesStore().filter((o) => o.activo);
  const shuffled = all.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 5);
}

export async function extractWithGemini(
  input: string,
  fileType?: 'pdf' | 'imagen' | 'texto'
): Promise<ExtractedData> {
  await delay(2000 + Math.random() * 1000);

  // Simulated AI extraction based on content hints
  const lower = input.toLowerCase();

  if (lower.includes('barber') || lower.includes('corte') || lower.includes('estilismo')) {
    return {
      titulo: 'Curso de Barbería y Estilismo',
      descripcion: 'Formación técnica en barbería moderna, corte masculino y cuidado de barba.',
      tipo: 'formacion',
      organizacion: 'SENA Cartagena',
      fecha_cierre: '2026-07-15',
      requisitos: ['18-28 años', 'Documento de identidad', 'Compromiso de asistencia'],
      ubicacion_nombre: 'Centro',
      contacto: 'cursos@senacartagena.edu.co',
      categorias: ['tecnologia', 'emprendimiento'],
    };
  }

  if (lower.includes('hotel') || lower.includes('recepcion') || lower.includes('turismo')) {
    return {
      titulo: 'Vacante Recepcionista Hotel',
      descripcion: 'Hotel boutique en el Centro busca recepcionista bilingüe para temporada alta.',
      tipo: 'empleo',
      organizacion: 'Hotel Boutique Casa San Agustín',
      fecha_cierre: '2026-06-22',
      requisitos: ['18-28 años', 'Inglés intermedio', 'Experiencia en atención al cliente'],
      ubicacion_nombre: 'Centro',
      contacto: 'talento@casasanagustin.com',
      categorias: ['tecnologia', 'liderazgo'],
    };
  }

  if (lower.includes('lider') || lower.includes('ambiental') || lower.includes('comite')) {
    return {
      titulo: 'Convocatoria Líderes Juveniles Ambientales',
      descripcion: 'Buscamos 20 jóvenes para comité de medio ambiente en la ciudad amurallada.',
      tipo: 'participacion',
      organizacion: 'Fundación Mi Sangre',
      fecha_cierre: '2026-06-15',
      requisitos: ['14-28 años', 'Residir en Cartagena', 'Disponibilidad de 8h semanales'],
      ubicacion_nombre: 'Centro',
      contacto: 'fundacion@misanre.org',
      categorias: ['ambiente', 'liderazgo'],
    };
  }

  return {
    titulo: 'Oportunidad Juvenil Cartagena',
    descripcion: 'Oportunidad identificada para jóvenes de Cartagena. Revisa los requisitos.',
    tipo: 'convocatoria',
    organizacion: 'Organización Local',
    fecha_cierre: '2026-07-30',
    requisitos: ['18-28 años', 'Residir en Cartagena'],
    ubicacion_nombre: 'Centro',
    contacto: 'contacto@organizacion.org',
    categorias: ['tecnologia', 'liderazgo'],
  };
}

export async function publishOportunidad(data: ExtractedData): Promise<Oportunidad> {
  await randomDelay();
  const coords = BARRIOS_CARTAGENA[data.ubicacion_nombre] || BARRIOS_CARTAGENA[' default'];
  const op: Oportunidad = {
    id: generateId(),
    titulo: data.titulo,
    descripcion: data.descripcion,
    tipo: data.tipo,
    organizacion: data.organizacion,
    fecha_cierre: data.fecha_cierre,
    requisitos: data.requisitos,
    lat: coords.lat + (Math.random() - 0.5) * 0.01,
    lng: coords.lng + (Math.random() - 0.5) * 0.01,
    contacto: data.contacto,
    fuente: 'manual',
    activo: true,
    creadoEn: new Date().toISOString(),
  };
  addOportunidadStore(op);
  return op;
}

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}
