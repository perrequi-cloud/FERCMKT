import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Play, X } from 'lucide-react';
import { proyectos, type Proyecto } from '../data/contenido';
import { CURVA, Titulo, VideoVivo } from './piezas';

export function Proyectos() {
  const [mirando, setMirando] = useState(0);
  const [abierto, setAbierto] = useState<Proyecto | null>(null);
  const ultimo = useRef<HTMLButtonElement | null>(null);
  const cerrar = () => setAbierto(null);
  const fila = useRef<HTMLDivElement>(null);
  const vista = useInView(fila, { once: true, amount: 0.15 });
  return (
    <section id="proyectos" className="pt-32 lg:pt-56">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Titulo lineas={[{ t: 'Trabajo real,' }, { t: 'negocios reales.', lima: true }]} className="text-[clamp(2.4rem,9.5vw,3.6rem)] lg:text-6xl" />
      </div>
      <div ref={fila} className="paneles mx-auto mt-12 flex max-w-[1400px] snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:px-10 lg:px-16 lg:mt-20 lg:h-[640px] lg:gap-6 lg:overflow-visible">
        {proyectos.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            data-abierto={mirando === i}
            onMouseEnter={() => setMirando(i)}
            onFocus={() => setMirando(i)}
            onClick={(e) => { ultimo.current = e.currentTarget; setAbierto(p); }}
            initial={{ opacity: 0, y: 70 }}
            animate={vista ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: CURVA, delay: i * 0.1 }}
            className="group relative h-[68svh] max-h-[620px] w-[80vw] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-3xl bg-panel text-left lg:h-full lg:max-h-none lg:w-auto lg:max-w-none"
          >
            <VideoVivo src={`/media/${p.id}-corto.mp4`} poster={`/media/${p.id}.webp`} className="absolute inset-0 size-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black via-black/45 via-35% to-transparent to-70%" aria-hidden="true" />
            <span className="absolute right-5 top-5 grid size-12 place-items-center rounded-full bg-black/50 backdrop-blur transition-colors duration-300 group-hover:bg-lima group-hover:text-black" aria-hidden="true">
              <Play className="size-5 translate-x-px fill-current" />
            </span>
            <span className="absolute inset-x-0 bottom-0 block p-6 lg:w-[440px] lg:p-7">
              <span className="block font-semibold text-lima">{p.marca}</span>
              <span className="titulo mt-2 block max-w-[17em] text-2xl leading-[1.12] transition-opacity duration-500 lg:min-h-[2.24em] lg:text-[1.75rem] lg:opacity-0 lg:group-data-[abierto=true]:opacity-100">{p.titulo}</span>
              <span className="sr-only">. Ver proyecto</span>
            </span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence onExitComplete={() => setTimeout(() => ultimo.current?.focus({ preventScroll: true }), 50)}>{abierto && <Ventana p={abierto} cerrar={cerrar} />}</AnimatePresence>
    </section>
  );
}

function Ventana({ p, cerrar }: { p: Proyecto; cerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={`${p.marca}: ${p.titulo}`}
      onCancel={(e) => { e.preventDefault(); cerrar(); }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent text-white"
    >
      <motion.div
        initial={{ clipPath: 'inset(50% 0 50% 0)' }}
        animate={{ clipPath: 'inset(0% 0 0% 0)' }}
        exit={{ clipPath: 'inset(50% 0 50% 0)' }}
        transition={{ duration: 0.6, ease: CURVA }}
        className="h-full overflow-y-auto bg-fondo"
      >
        <button type="button" onClick={cerrar} aria-label="Cerrar" className="fixed right-5 top-5 z-10 grid size-12 place-items-center rounded-full bg-white text-black transition-colors hover:bg-lima">
          <X className="size-6" aria-hidden="true" />
        </button>
        <div className="mx-auto grid min-h-full max-w-[1200px] items-center gap-8 px-5 py-20 sm:px-10 lg:grid-cols-[auto_1fr] lg:gap-20 lg:py-10">
          <video src={`/media/${p.id}.mp4`} poster={`/media/${p.id}.webp`} controls autoPlay playsInline className="mx-auto aspect-9/16 max-h-[64svh] rounded-3xl bg-black lg:max-h-[84svh]" />
          <div>
            <p className="text-lg font-semibold text-lima">{p.marca}</p>
            <h3 className="mt-3 text-3xl lg:text-5xl">{p.titulo}</h3>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{p.resumen}</p>
            <ul className="mt-8 max-w-lg divide-y divide-white/15 border-y border-white/15">
              {p.datos.map((d) => <li key={d} className="py-3.5 text-lg font-semibold">{d}</li>)}
            </ul>
            {p.nota && <p className="mt-5 text-sm text-gris">{p.nota}</p>}
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
