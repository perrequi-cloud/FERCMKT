import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { enlaces, portada } from '../data/contenido';
import { Boton, CURVA, Titulo, VideoVivo } from './piezas';

export function Portada() {
  const ref = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, (y) => Math.min(1, y / (ref.current?.offsetHeight ?? 800)));
  const escala = useTransform(scrollYProgress, [0, 1], [1, quieto ? 1 : 1.12]);
  const sube = useTransform(scrollYProgress, [0, 1], ['0%', quieto ? '0%' : '-18%']);
  const luz = useTransform(scrollYProgress, [0, 0.9], [1, quieto ? 1 : 0.15]);
  // La portada queda fija debajo: al taparse, el video se detiene.
  const [tapada, setTapada] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setTapada(v > 0.95));
  return (
    <section id="inicio" ref={ref} className="sticky top-0 flex h-svh min-h-[620px] items-end overflow-hidden lg:items-center">
      <motion.div style={{ scale: escala, opacity: luz }} className="funde absolute inset-x-0 top-0 h-[78%] lg:left-auto lg:h-full lg:w-[60%]">
        <motion.div
          className="size-full"
          initial={quieto ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: CURVA }}
        >
          <VideoVivo src="/media/hero.mp4" poster="/media/hero.webp" prioridad activo={!tapada} className="size-full object-cover object-top" />
        </motion.div>
      </motion.div>
      <div className="velo-portada absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-fondo/90 to-transparent" aria-hidden="true" />
      <motion.div style={{ y: sube, opacity: luz }} className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 sm:px-10 lg:pb-0">
        <Titulo como="h1" lineas={portada.titulo} retraso={0.15} className="text-[clamp(2.6rem,11.5vw,4.4rem)] lg:text-[clamp(4rem,6.6vw,6.6rem)]" />
        <motion.div
          initial={quieto ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: CURVA, delay: 0.65 }}
        >
          <p className="mt-5 max-w-md text-lg leading-snug text-white/85 lg:mt-7 lg:text-xl">{portada.texto}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-9">
            <Boton href={enlaces.whatsapp}>{portada.boton}</Boton>
            <a href="#proyectos" className="font-bold underline decoration-lima decoration-2 underline-offset-8 transition-colors hover:text-lima">{portada.segundo}</a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
