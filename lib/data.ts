import { Oportunidad, Perfil } from './types';

export const BARRIOS_CARTAGENA: Record<string, { lat: number; lng: number }> = {
  'Bocagrande': { lat: 10.3974, lng: -75.5148 },
  'Centro': { lat: 10.4235, lng: -75.5483 },
  'Getsemaní': { lat: 10.4190, lng: -75.5500 },
  'Pie de la Popa': { lat: 10.4100, lng: -75.5350 },
  'Manga': { lat: 10.4050, lng: -75.5400 },
  'Castillogrande': { lat: 10.3950, lng: -75.5120 },
  'La Matuna': { lat: 10.4210, lng: -75.5450 },
  'Crespo': { lat: 10.4350, lng: -75.5250 },
  'Turbaco': { lat: 10.3320, lng: -75.4100 },
  ' default': { lat: 10.3910, lng: -75.4794 },
};

export const MOCK_OPORTUNIDADES: Oportunidad[] = [
  {
    id: '1',
    titulo: 'Convocatoria Líderes Juveniles Ambientales',
    descripcion:
      'Buscamos 20 jóvenes apasionados por el medio ambiente para conformar el comité de sostenibilidad en la ciudad amurallada. Actividades incluyen jornadas de limpieza, sensibilización ciudadana y proyectos de huertas urbanas.',
    tipo: 'participacion',
    organizacion: 'Fundación Mi Sangre',
    fecha_cierre: '2026-06-15',
    requisitos: ['14-28 años', 'Residir en Cartagena', 'Disponibilidad de 8h semanales'],
    lat: 10.4235,
    lng: -75.5483,
    contacto: 'fundacion@misanre.org',
    fuente: 'pdf',
    activo: true,
  },
  {
    id: '2',
    titulo: 'Beca Fullstack JavaScript',
    descripcion:
      'Programa de formación intensiva de 6 meses en desarrollo web fullstack con JavaScript. Incluye React, Node.js, bases de datos y pasantía remunerada al finalizar.',
    tipo: 'formacion',
    organizacion: 'UTB Liderazgo',
    fecha_cierre: '2026-06-20',
    requisitos: ['18-28 años', 'Bachiller académico', 'Conocimientos básicos de lógica'],
    lat: 10.3819,
    lng: -75.4797,
    contacto: 'utb@edu.co',
    fuente: 'manual',
    activo: true,
  },
  {
    id: '3',
    titulo: 'Vacante Community Manager',
    descripcion:
      'Hotel en Bocagrande busca joven creativo para gestión de redes sociales, creación de contenido y atención a clientes online. Contrato indefinido con beneficios de ley.',
    tipo: 'empleo',
    organizacion: 'Hotel Caribe',
    fecha_cierre: '2026-06-10',
    requisitos: ['18-28 años', 'Conocimiento en redes sociales', 'Creatividad y redacción'],
    lat: 10.3974,
    lng: -75.5148,
    contacto: 'rrhh@hotelcaribe.com',
    fuente: 'imagen',
    activo: true,
  },
  {
    id: '4',
    titulo: 'Fondo Semilla Emprendimiento',
    descripcion:
      'Capital semilla de hasta $5.000.000 COP para proyectos juveniles de impacto social en Cartagena y Bolívar. Acompañamiento técnico durante 4 meses.',
    tipo: 'convocatoria',
    organizacion: 'Gobernación de Bolívar',
    fecha_cierre: '2026-07-01',
    requisitos: ['18-28 años', 'Proyecto en etapa inicial', 'Impacto social demostrable'],
    lat: 10.4235,
    lng: -75.5351,
    contacto: 'juventud@bolivar.gov.co',
    fuente: 'pdf',
    activo: true,
  },
  {
    id: '5',
    titulo: 'Taller de Fotografía Urbana',
    descripcion:
      'Curso práctico de 4 semanas para jóvenes interesados en la fotografía documental y urbana. Se proporciona equipo si no tienes cámara. Exhibición final en Centro Cultural.',
    tipo: 'formacion',
    organizacion: 'Centro Cultural Getsemaní',
    fecha_cierre: '2026-06-12',
    requisitos: ['16-26 años', 'Vivir en Cartagena', 'Interés por el arte'],
    lat: 10.4190,
    lng: -75.5500,
    contacto: 'talleres@ccgetsemani.org',
    fuente: 'texto',
    activo: true,
  },
  {
    id: '6',
    titulo: 'Monitor de Deportes Acuáticos',
    descripcion:
      'Club náutico busca instructores de kayak y paddle surf para temporada alta. Capacitación certificada incluida. Horarios flexibles.',
    tipo: 'empleo',
    organizacion: 'Club Náutico Manga',
    fecha_cierre: '2026-06-18',
    requisitos: ['18-28 años', 'Saber nadar', 'Actitud de servicio'],
    lat: 10.4050,
    lng: -75.5400,
    contacto: 'empleo@clubnautico.co',
    fuente: 'imagen',
    activo: true,
  },
  {
    id: '7',
    titulo: 'Convocatoria Consejo Local de Juventud',
    descripcion:
      'Elección de 5 representantes juveniles para el Consejo Local de Juventud de Pie de la Popa. Participa en la planificación de políticas públicas locales.',
    tipo: 'participacion',
    organizacion: 'Alcaldía Menor Pie de la Popa',
    fecha_cierre: '2026-06-25',
    requisitos: ['14-28 años', 'Residir en Pie de la Popa', 'Liderazgo comunitario'],
    lat: 10.4100,
    lng: -75.5350,
    contacto: 'juventud@piepopa.gov.co',
    fuente: 'texto',
    activo: true,
  },
  {
    id: '8',
    titulo: 'Curso de Barbería y Estilismo',
    descripcion:
      'Formación técnica en barbería moderna, corte masculino y cuidado de barba. Kit de herramientas incluido para los primeros 15 inscritos.',
    tipo: 'formacion',
    organizacion: 'SENA Cartagena',
    fecha_cierre: '2026-06-30',
    requisitos: ['18-28 años', 'Documento de identidad', 'Compromiso de asistencia'],
    lat: 10.3910,
    lng: -75.4794,
    contacto: 'cursos@senacartagena.edu.co',
    fuente: 'manual',
    activo: true,
  },
  {
    id: '9',
    titulo: 'Voluntariado Rescate Animal',
    descripcion:
      'Fundación necesita voluntarios para cuidado temporal de animales rescatados, jornadas de adopción y campañas de esterilización. No se requiere experiencia previa.',
    tipo: 'participacion',
    organizacion: 'Fundación Patitas Cartagena',
    fecha_cierre: '2026-07-10',
    requisitos: ['16-30 años', 'Amor por los animales', 'Disponibilidad los sábados'],
    lat: 10.4350,
    lng: -75.5250,
    contacto: 'voluntarios@patitascartagena.org',
    fuente: 'imagen',
    activo: true,
  },
  {
    id: '10',
    titulo: 'Beca Inglés para el Trabajo',
    descripcion:
      'Programa gratuito de inglés técnico orientado al sector turismo y servicios. 3 niveles, certificación internacional al finalizar.',
    tipo: 'formacion',
    organizacion: 'British Council + Alcaldía',
    fecha_cierre: '2026-06-28',
    requisitos: ['18-28 años', 'Nivel básico de inglés', 'Trabajar o buscar empleo en turismo'],
    lat: 10.4235,
    lng: -75.5483,
    contacto: 'ingles@alcaldiacartagena.gov.co',
    fuente: 'pdf',
    activo: true,
  },
  {
    id: '11',
    titulo: 'Concurso de Emprendimiento Digital',
    descripcion:
      'Premio de $10.000.000 COP al mejor proyecto digital con impacto en jóvenes de Bolívar. Pitch final ante inversionistas locales.',
    tipo: 'convocatoria',
    organizacion: 'Cámara de Comercio de Cartagena',
    fecha_cierre: '2026-07-15',
    requisitos: ['18-28 años', 'Equipo de mínimo 2 personas', 'MVP funcional'],
    lat: 10.4210,
    lng: -75.5450,
    contacto: 'innovacion@camaracartagena.org',
    fuente: 'manual',
    activo: true,
  },
  {
    id: '12',
    titulo: 'Asistente de Cocina - Restaurante',
    descripcion:
      'Restaurante de comida caribeña en Getsemaní busca asistente de cocina. Oportunidad de crecimiento a chef junior. Turnos rotativos.',
    tipo: 'empleo',
    organizacion: 'Restaurante La Cocina de Pepina',
    fecha_cierre: '2026-06-08',
    requisitos: ['18-25 años', 'Gusto por la gastronomía', 'Puntualidad'],
    lat: 10.4195,
    lng: -75.5510,
    contacto: 'empleo@lapepina.com',
    fuente: 'texto',
    activo: true,
  },
];

export const MOCK_PERFILES: Perfil[] = [
  {
    id: 'p1',
    nombre: 'Mariana Torres',
    email: 'mariana@example.com',
    barrio: 'Getsemaní',
    intereses: ['tecnologia', 'ambiente', 'arte'],
    lat: 10.4190,
    lng: -75.5500,
  },
];

let oportunidadesStore: Oportunidad[] = [...MOCK_OPORTUNIDADES];

export function getOportunidadesStore(): Oportunidad[] {
  return oportunidadesStore;
}

export function addOportunidadStore(op: Oportunidad): void {
  oportunidadesStore = [op, ...oportunidadesStore];
}

export function getOportunidadByIdStore(id: string): Oportunidad | undefined {
  return oportunidadesStore.find((o) => o.id === id);
}
