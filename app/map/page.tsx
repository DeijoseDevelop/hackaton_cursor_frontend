'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Loader2,
  SlidersHorizontal,
  Search,
  Briefcase,
  GraduationCap,
  Users,
  Megaphone,
  Navigation,
  X,
} from 'lucide-react';
import { GoogleMap, useLoadScript, MarkerF } from '@react-google-maps/api';
import { Oportunidad, OportunidadTipo, TIPO_LABELS, TIPO_MARKER } from '@/lib/types';
import { searchOportunidades } from '@/lib/api';
import { useApp } from '@/components/AppContext';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const defaultCenter = {
  lat: 10.391,
  lng: -75.4794,
};

function svgIconUrl(color: string) {
  const svg = encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 24 24' fill='${color}' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z'/><circle cx='12' cy='10' r='3' fill='white'/></svg>`
  );
  return `data:image/svg+xml;utf8,${svg}`;
}

export default function MapPage() {
  const { ubicacion, filtros, setFiltros, setUbicacion } = useApp();
  const [items, setItems] = useState<Oportunidad[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState<Oportunidad | null>(null);
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const router = useRouter();

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey,
  });

  useEffect(() => {
    setLoading(true);
    searchOportunidades(
      searchQ || ' ',
      ubicacion?.lat,
      ubicacion?.lng,
      filtros.radioKm
    ).then((data) => {
      let filtered = data;
      if (filtros.tipo) {
        filtered = data.filter((d) => d.tipo === filtros.tipo);
      }
      setItems(filtered);
      setLoading(false);
    });
  }, [searchQ, filtros, ubicacion]);

  useEffect(() => {
    if (ubicacion) {
      setMapCenter({ lat: ubicacion.lat, lng: ubicacion.lng });
    }
  }, [ubicacion]);

  const handleMarkerClick = useCallback(
    (o: Oportunidad) => {
      setSelected(o);
      setMapCenter({ lat: o.lat, lng: o.lng });
    },
    []
  );

  const handleLocate = () => {
    setUbicacion({ lat: 10.419, lng: -75.55 });
  };

  const mapOptions = useMemo(
    () => ({
      disableDefaultUI: true,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry',
          stylers: [{ color: '#161622' }],
        },
        {
          featureType: 'all',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#A5A5B8' }],
        },
        {
          featureType: 'all',
          elementType: 'labels.text.stroke',
          stylers: [{ color: '#0A0A0F' }],
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#0A0A0F' }],
        },
        {
          featureType: 'road',
          elementType: 'geometry',
          stylers: [{ color: '#1E1E2E' }],
        },
        {
          featureType: 'poi',
          elementType: 'geometry',
          stylers: [{ color: '#161622' }],
        },
        {
          featureType: 'transit',
          elementType: 'geometry',
          stylers: [{ color: '#1E1E2E' }],
        },
      ],
    }),
    []
  );

  if (loadError) {
    return (
      <div className="h-screen flex items-center justify-center bg-base px-6">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-neon-magenta/10 flex items-center justify-center mx-auto mb-4 border border-neon-magenta/20">
            <MapPin size={28} className="text-neon-magenta" />
          </div>
          <h2 className="text-lg font-bold text-text-primary mb-2 font-headline">Error al cargar el mapa</h2>
          <p className="text-sm text-text-secondary mb-4 font-body">
            No se pudo cargar Google Maps. Verifica tu API key o tu conexión.
          </p>
          <p className="text-xs text-text-muted font-mono bg-base-card rounded-lg p-3 break-all border border-white/[0.06]">
            {loadError.message}
          </p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-screen flex items-center justify-center bg-base">
        <div className="text-center">
          <Loader2 size={32} className="animate-spin text-neon-cyan mx-auto mb-3" />
          <p className="text-sm text-text-muted font-body">Cargando mapa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full bg-base">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={mapCenter}
        zoom={13}
        options={mapOptions}
      >
        {items.map((o) => (
          <MarkerF
            key={o.id}
            position={{ lat: o.lat, lng: o.lng }}
            icon={{
              url: svgIconUrl(TIPO_MARKER[o.tipo]),
              scaledSize: new google.maps.Size(44, 44),
              anchor: new google.maps.Point(22, 44),
            }}
            onClick={() => handleMarkerClick(o)}
          />
        ))}
      </GoogleMap>

      {/* Top overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 pt-6 pointer-events-none">
        <div className="max-w-md md:max-w-lg mx-auto pointer-events-auto">
          <div className="glass rounded-2xl p-3 flex items-center gap-2 shadow-card border border-white/[0.08]">
            <Search size={18} className="text-text-muted ml-1" />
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

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                className="mt-3 glass-strong rounded-2xl p-4 shadow-card border border-white/[0.08]"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {(['empleo', 'formacion', 'participacion', 'convocatoria'] as OportunidadTipo[]).map(
                    (t) => (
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
                    )
                  )}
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
          </AnimatePresence>
        </div>
      </div>

      {/* Locate button with neon pulse */}
      <button
        onClick={handleLocate}
        className="absolute top-24 right-4 z-10 p-3.5 bg-base-card rounded-full shadow-card text-neon-cyan border border-neon-cyan/20 animate-glow-pulse"
      >
        <Navigation size={20} />
      </button>

      {/* Loading */}
      {loading && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10">
          <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm text-text-secondary shadow-card border border-white/[0.08]">
            <Loader2 size={16} className="animate-spin text-neon-cyan" />
            Cargando...
          </div>
        </div>
      )}

      {/* Selected card */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-24 left-4 right-4 z-10 max-w-md md:max-w-lg mx-auto"
          >
            <div
              onClick={() => router.push(`/oportunidad/${selected.id}/`)}
              className="bg-base-card rounded-2xl p-4 shadow-card-hover border border-white/[0.08] cursor-pointer hover:border-white/[0.15] transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                  style={{ background: TIPO_MARKER[selected.tipo] }}
                >
                  {TIPO_LABELS[selected.tipo]}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(null);
                  }}
                  className="text-text-muted hover:text-text-primary w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/[0.06] transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              <h3 className="text-base font-bold text-text-primary mb-1 font-headline">{selected.titulo}</h3>
              <p className="text-xs text-text-secondary line-clamp-2 mb-2 font-body">{selected.descripcion}</p>
              <div className="flex items-center gap-3 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {selected.organizacion}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
