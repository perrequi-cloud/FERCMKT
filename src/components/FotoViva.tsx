import type React from 'react';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { CURVA } from './piezas';

const RESORTE = { stiffness: 140, damping: 18, mass: 0.6 };

/** Foto con profundidad: se inclina hacia el mouse; en celular se mueve al bajar. */
export function FotoViva({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const vista = useInView(ref, { once: true, amount: 0.25 });
  const mx = useSpring(0, RESORTE);
  const my = useSpring(0, RESORTE);
  const zoom = useSpring(1.1, RESORTE);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const baja = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const rotateY = useTransform(mx, [-1, 1], [-11, 11]);
  const rotateX = useTransform(my, [-1, 1], [9, -9]);
  const x = useTransform(mx, [-1, 1], [18, -18]);
  const y = useTransform(() => baja.get() - my.get() * 14);
  const brillo = useTransform(() => `radial-gradient(circle at ${50 + mx.get() * 50}% ${50 + my.get() * 50}%, rgb(182 255 0 / .28), transparent 55%)`);

  const mover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (quieto || e.pointerType !== 'mouse') return;
    const c = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - c.left) / c.width) * 2 - 1);
    my.set(((e.clientY - c.top) / c.height) * 2 - 1);
    zoom.set(1.16);
  };
  const salir = () => { mx.set(0); my.set(0); zoom.set(1.1); };

  return (
    <div ref={ref} onPointerMove={mover} onPointerLeave={salir} className="group [perspective:1000px]">
      <motion.div
        initial={quieto ? false : { clipPath: 'inset(100% 0 0 0 round 24px)' }}
        animate={vista || quieto ? { clipPath: 'inset(0% 0 0 0 round 24px)' } : undefined}
        transition={{ duration: 1.2, ease: CURVA }}
        style={quieto ? undefined : { rotateX, rotateY }}
        className="relative overflow-hidden rounded-3xl"
      >
        <motion.img src={src} alt={alt} width={1043} height={1080} loading="lazy" style={quieto ? undefined : { x, y, scale: zoom }} className="block w-full" />
        <motion.div style={{ background: brillo }} className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
