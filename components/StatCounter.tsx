'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

export default function StatCounter({
  value,
  suffix = '',
  label,
  gradient = 'from-neon-cyan to-neon-purple',
}: {
  value: number;
  suffix?: string;
  label: string;
  gradient?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className={`text-4xl md:text-5xl font-extrabold bg-gradient-to-r ${gradient} bg-clip-text text-transparent font-headline`}>
        {count}
        {suffix}
      </p>
      <p className="text-sm text-text-muted font-label mt-2">{label}</p>
    </div>
  );
}
