import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export const CURVA = [0.2, 0.8, 0.2, 1] as const;

/** Título que sube línea por línea desde una máscara. */
export function Titulo({
  lineas, className = '', como = 'h2', retraso = 0,
}: {
  lineas: { t: string; lima?: boolean }[];
  className?: string;
  como?: 'h1' | 'h2';
  retraso?: number;
}) {
  const quieto = useReducedMotion();
  const Marca = como;
  const ref = useRef<HTMLHeadingElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.4 });
  return (
    <Marca ref={ref} className={className}>
      {lineas.map((l, i) => (
        <span key={l.t} className="-mb-[.1em] block overflow-hidden pb-[.16em]">
          <motion.span
            className={`block ${l.lima ? 'text-lima' : ''}`}
            initial={quieto ? false : { y: '110%' }}
            animate={visto || quieto ? { y: 0 } : undefined}
            transition={{ duration: 0.9, ease: CURVA, delay: retraso + i * 0.09 }}
          >
            {l.t}{' '}
          </motion.span>
        </span>
      ))}
    </Marca>
  );
}

/** Número que sube al aparecer. */
export function Contador({ valor, decimales = 0, antes = '', despues = '' }: {
  valor: number; decimales?: number; antes?: string; despues?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.6 });
  const quieto = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visto) return;
    if (quieto) { setN(valor); return; }
    const a = animate(0, valor, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setN });
    return () => a.stop();
  }, [visto, valor, quieto]);
  const f = (x: number) => x.toLocaleString('en-US', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{antes}{f(valor)}{despues}</span>
      <span aria-hidden="true">{antes}{f(n)}{despues}</span>
    </span>
  );
}

export function Boton({ href, children, claro = false }: { href: string; children: React.ReactNode; claro?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`boton inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-bold ${claro ? 'bg-white text-black' : 'bg-lima text-black'}`}
    >
      {children}
      <ArrowUpRight className="size-5" strokeWidth={2.4} aria-hidden="true" />
    </a>
  );
}

/** Video sin sonido que solo corre mientras se ve (o mientras `activo`). */
export function VideoVivo({ src, srcCelular, poster, className = '', activo = true, prioridad = false, sonido = false }: {
  src: string; srcCelular?: string; poster: string; className?: string; activo?: boolean; prioridad?: boolean; sonido?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visto = useInView(ref, { amount: 0.25 });
  const quieto = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (visto && activo && !quieto) v.play().catch(() => {});
    else v.pause();
  }, [visto, activo, quieto]);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = !sonido;
    // Al activar el sonido, la frase empieza desde el inicio.
    if (sonido) { v.currentTime = 0; v.play().catch(() => {}); }
  }, [sonido]);
  return (
    <video
      ref={ref} poster={poster} muted loop playsInline
      preload={prioridad ? 'auto' : 'none'} aria-hidden="true" tabIndex={-1} className={className}
    >
      {srcCelular && <source src={srcCelular} media="(max-width: 639px)" type="video/mp4" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
