import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { servicios, sobreMi } from '../data/contenido';
import { Titulo } from './piezas';
import { FotoViva } from './FotoViva';

function Fila({ t, d }: { t: string; d: string }) {
  const ref = useRef<HTMLLIElement>(null);
  // En celular se enciende la fila que pasa por el centro de la pantalla.
  const centro = useInView(ref, { margin: '-42% 0px -42% 0px' });
  return (
    <li ref={ref} className={`fila grid items-center gap-5 border-t border-white/15 py-11 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-16 ${centro ? 'activo' : ''}`}>
      <h3 className="text-[clamp(3rem,14vw,5rem)] lg:text-[clamp(4.2rem,6.4vw,6.4rem)]"><span className="llena">{t}</span></h3>
      <p className="max-w-md text-lg leading-relaxed text-white/85">{d}</p>
    </li>
  );
}

export function Servicios() {
  return (
    <section id="servicios" className="mx-auto max-w-[1400px] px-6 pt-32 sm:px-10 lg:px-16 lg:pt-56">
      <Titulo lineas={servicios.titulo.map((t) => ({ t }))} className="text-[clamp(2.1rem,8.4vw,3rem)] lg:text-5xl" />
      <ul className="mt-12 border-b border-white/15 lg:mt-20">
        {servicios.lista.map((s) => <Fila key={s.t} {...s} />)}
      </ul>
    </section>
  );
}

function Palabra({ p, avance, a, b }: { p: string; avance: MotionValue<number>; a: number; b: number }) {
  const opacity = useTransform(avance, [a, b], [0.16, 1]);
  return <><motion.span style={{ opacity }}>{p}</motion.span>{' '}</>;
}

export function SobreMi() {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const palabras = sobreMi.frase.split(' ');
  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 pt-32 sm:px-10 lg:px-16 lg:grid-cols-[1.25fr_1fr] lg:gap-28 lg:pt-56">
      <div>
        <div ref={ref}>
          <p className="titulo text-[clamp(2rem,8.4vw,3rem)] !leading-[1.25] lg:text-[clamp(2.5rem,3.6vw,3.6rem)]">
            {quieto ? sobreMi.frase : palabras.map((p, i) => (
              <Palabra key={i} p={p} avance={scrollYProgress} a={i / palabras.length} b={(i + 1) / palabras.length} />
            ))}
          </p>
        </div>
        <p className="mt-10 max-w-md text-lg leading-relaxed text-white/85">{sobreMi.firma}</p>
      </div>
      <FotoViva src="/media/fer-terraza.webp" alt="Fer trabajando con su laptop" />
    </section>
  );
}
