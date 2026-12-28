import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { servicios, sobreMi } from '../data/contenido';
import { CURVA, Titulo } from './piezas';

function Fila({ t, d }: { t: string; d: string }) {
  const ref = useRef<HTMLLIElement>(null);
  // En celular se enciende la fila que pasa por el centro de la pantalla.
  const centro = useInView(ref, { margin: '-42% 0px -42% 0px' });
  return (
    <li ref={ref} className={`fila grid items-center gap-3 border-t border-white/15 py-9 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-12 ${centro ? 'activo' : ''}`}>
      <h3 className="text-[clamp(3rem,14vw,5rem)] lg:text-[clamp(5rem,8vw,8rem)]"><span className="llena">{t}</span></h3>
      <p className="max-w-md text-lg leading-relaxed text-white/85">{d}</p>
    </li>
  );
}

export function Servicios() {
  return (
    <section id="servicios" className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-10 lg:pt-40">
      <Titulo lineas={servicios.titulo.map((t) => ({ t }))} className="text-[clamp(2.1rem,8.4vw,3rem)] lg:text-5xl" />
      <ul className="mt-10 border-b border-white/15 lg:mt-14">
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
  const foto = useRef<HTMLDivElement>(null);
  const fotoVista = useInView(foto, { once: true, amount: 0.25 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const palabras = sobreMi.frase.split(' ');
  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 pt-28 sm:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-44">
      <div>
        <div ref={ref}>
          <p className="titulo text-[clamp(2rem,8.4vw,3rem)] !leading-[1.14] lg:text-[clamp(2.8rem,4.3vw,4.3rem)]">
            {quieto ? sobreMi.frase : palabras.map((p, i) => (
              <Palabra key={i} p={p} avance={scrollYProgress} a={i / palabras.length} b={(i + 1) / palabras.length} />
            ))}
          </p>
        </div>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-white/85">{sobreMi.firma}</p>
      </div>
      <div ref={foto}><motion.div
        initial={quieto ? false : { clipPath: 'inset(100% 0 0 0 round 24px)' }}
        animate={fotoVista || quieto ? { clipPath: 'inset(0% 0 0 0 round 24px)' } : undefined}
        transition={{ duration: 1.2, ease: CURVA }}
      >
        <img src="/media/fer-camara.webp" alt="Fer junto a su cámara en una grabación" width={790} height={804} loading="lazy" className="w-full" />
      </motion.div></div>
    </section>
  );
}
