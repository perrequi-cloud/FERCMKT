import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { enlaces, menu } from '../data/contenido';

export function Menu() {
  const { scrollY, scrollYProgress } = useScroll();
  const [oculto, setOculto] = useState(false);
  const [solido, setSolido] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const antes = scrollY.getPrevious() ?? 0;
    setOculto(y > 500 && y > antes);
    setSolido(y > 40);
  });
  return (
    <motion.header
      animate={{ y: oculto ? '-110%' : 0 }}
      onFocusCapture={() => setOculto(false)}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solido ? 'bg-fondo/85 backdrop-blur-md' : ''}`}
    >
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-16">
        <a href="#inicio" aria-label="FERCMKT, ir al inicio">
          <img src="/media/logo.webp" alt="FERCMKT" width={600} height={86} className="h-auto w-32 sm:w-36" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-8 text-[15px] font-semibold">
          {menu.map((m) => (
            <a key={m.href} href={m.href} className="hidden transition-colors hover:text-lima md:block">{m.texto}</a>
          ))}
          <a href={enlaces.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-5 py-2.5 transition-colors hover:border-lima hover:bg-lima hover:text-black">
            WhatsApp
          </a>
        </nav>
      </div>
      <motion.div style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-lima" aria-hidden="true" />
    </motion.header>
  );
}
