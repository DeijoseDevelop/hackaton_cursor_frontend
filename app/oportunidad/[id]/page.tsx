import { Metadata } from 'next';
import { getOportunidadByIdStore, MOCK_OPORTUNIDADES } from '@/lib/data';
import OportunidadDetailClient from './OportunidadDetailClient';

export function generateStaticParams() {
  return MOCK_OPORTUNIDADES.map((o) => ({ id: o.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const o = getOportunidadByIdStore(params.id);
  return {
    title: o ? `${o.titulo} | Cartagena Joven` : 'Oportunidad | Cartagena Joven',
  };
}

export default function OportunidadPage({ params }: { params: { id: string } }) {
  const o = getOportunidadByIdStore(params.id);
  if (!o) return <div className="p-8 text-center text-slate-400">Oportunidad no encontrada</div>;
  return <OportunidadDetailClient o={o} />;
}
