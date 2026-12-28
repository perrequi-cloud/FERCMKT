import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react';
import { marcas } from '../data/contenido';

const PASO = 55; // píxeles por segundo cuando nadie la toca

/** Fila de logos que avanza sola, se detiene con el mouse y se arrastra hacia cualquier lado. */
export function Marcas() {
  const pista = useRef<HTMLUListElement>(null);
  const ancho = useRef(0);
  const x = useMotionValue(0);
  const quieto = useReducedMotion();
  const encima = useRef(false);
  const impulso = useRef(0);
  const dedo = useRef<{ x: number; t: number } | null>(null);
  const [agarrada, setAgarrada] = useState(false);

  useEffect(() => {
    const medir = () => { ancho.current = (pista.current?.scrollWidth ?? 0) / 2; };
    medir();
    const o = new ResizeObserver(medir);
    if (pista.current) o.observe(pista.current);
    return () => o.disconnect();
  }, []);

  const mover = (d: number) => {
    const w = ancho.current;
    if (w) x.set(-((((-(x.get() + d)) % w) + w) % w));
  };

  useAnimationFrame((_, ms) => {
    if (dedo.current) return;
    const s = Math.min(ms, 50) / 1000;
    impulso.current *= Math.exp(-s * 2.6);
    if (Math.abs(impulso.current) < 8) impulso.current = 0;
    const solo = encima.current || quieto ? 0 : -PASO;
    if (impulso.current || solo) mover((impulso.current || solo) * s);
  });

  const soltar = () => {
    if (dedo.current && performance.now() - dedo.current.t > 90) impulso.current = 0;
    dedo.current = null;
    setAgarrada(false);
  };

  return (
    <div
      className={`bordes mt-20 touch-pan-y select-none overflow-hidden lg:mt-36 ${agarrada ? 'cursor-grabbing' : 'cursor-grab'}`}
      onPointerEnter={(e) => { encima.current = e.pointerType === 'mouse'; }}
      onPointerLeave={() => { encima.current = false; }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        impulso.current = 0;
        dedo.current = { x: e.clientX, t: performance.now() };
        setAgarrada(true);
      }}
      onPointerMove={(e) => {
        const a = dedo.current;
        if (!a) return;
        const t = performance.now();
        const d = e.clientX - a.x;
        mover(d);
        const v = (d / Math.max(t - a.t, 8)) * 1000;
        impulso.current = Math.max(-2500, Math.min(2500, impulso.current * 0.6 + v * 0.4));
        dedo.current = { x: e.clientX, t };
      }}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onLostPointerCapture={soltar}
    >
      <motion.ul ref={pista} style={{ x }} className="flex w-max will-change-transform">
        {[...marcas, ...marcas].map(([id, nombre], i) => (
          <li key={id + i} aria-hidden={i >= marcas.length} className="mr-14 flex h-20 w-32 shrink-0 items-center justify-center sm:mr-24 sm:w-40">
            <img src={`/media/marcas/${id}.webp`} alt={i < marcas.length ? nombre : ''} draggable={false} className="max-h-full max-w-full object-contain" />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
