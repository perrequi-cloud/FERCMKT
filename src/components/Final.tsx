import type React from 'react';
import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { cierre, enlaces, precio, preguntas } from '../data/contenido';
import { Boton, Contador, Titulo } from './piezas';

export function Precio() {
  return (
    <section id="precio" className="mx-auto max-w-[1400px] px-6 pt-32 sm:px-10 lg:px-16 lg:pt-56">
      <div className="grid gap-10 rounded-[2rem] bg-panel p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:p-20">
        <div>
          <Titulo lineas={[{ t: precio.titulo }]} className="text-3xl lg:text-4xl" />
          <p className="mt-10 text-lg font-semibold text-white/85 lg:mt-20">Desde</p>
          <p className="titulo text-[clamp(4.2rem,19vw,7rem)] text-lima lg:text-[clamp(5rem,8vw,8rem)]">
            <Contador valor={precio.desde} antes="S/" />
          </p>
          <p className="mt-1 text-lg font-semibold text-white/85">al mes</p>
        </div>
        <div>
          <ul className="space-y-5">
            {precio.incluye.map((x) => (
              <li key={x} className="flex gap-3 text-lg font-semibold">
                <Check className="mt-0.5 size-6 shrink-0 text-lima" strokeWidth={2.6} aria-hidden="true" />{x}
              </li>
            ))}
          </ul>
          <div className="mt-9"><Boton href={enlaces.propuesta}>{precio.boton}</Boton></div>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-gris">{precio.nota}</p>
        </div>
      </div>
    </section>
  );
}

export function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(null);
  return (
    <section className="mx-auto grid max-w-[1400px] gap-10 px-6 pt-32 sm:px-10 lg:px-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:pt-56">
      <Titulo lineas={[{ t: 'Antes de' }, { t: 'escribirme' }]} className="text-[clamp(2.4rem,9.5vw,3.6rem)] lg:text-5xl" />
      <div className="border-b border-white/15">
        {preguntas.map((q, i) => {
          const si = abierta === i;
          return (
            <div key={q.p} className="border-t border-white/15">
              <h3 className="!font-texto !text-xl !font-bold !leading-snug !tracking-normal">
                <button type="button" aria-expanded={si} aria-controls={`r${i}`} onClick={() => setAbierta(si ? null : i)} className="flex w-full items-center justify-between gap-6 py-7 text-left transition-colors hover:text-lima">
                  {q.p}
                  <Plus className={`size-6 shrink-0 text-lima transition-transform duration-500 ${si ? 'rotate-45' : ''}`} aria-hidden="true" />
                </button>
              </h3>
              <div id={`r${i}`} className="pregunta" data-abierta={si} inert={!si}>
                <div className="overflow-hidden"><p className="max-w-xl pb-7 text-lg leading-relaxed text-white/85">{q.r}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const Filas = ({ t }: { t: string }) => (
  <div className="corre" style={{ '--dur': '38s' } as React.CSSProperties}>
    {Array.from({ length: 4 }, (_, i) => <span key={i} className="titulo contorno shrink-0 pr-[.35em] text-[clamp(5rem,15vw,13rem)]">{t}</span>)}
  </div>
);

export function Cierre() {
  return (
    <footer className="relative mt-32 overflow-hidden lg:mt-56">
      <div className="absolute inset-x-0 top-6 -z-0 opacity-60 lg:top-10" aria-hidden="true">
        <Filas t="CONTENIDO → CLIENTES" />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-5 pb-16 pt-36 text-center sm:px-10 lg:pb-24 lg:pt-72">
        <Titulo lineas={[{ t: cierre.titulo[0] }, { t: cierre.titulo[1], lima: true }]} className="text-[clamp(2.6rem,11vw,4.6rem)] lg:text-[clamp(4rem,6.4vw,6.6rem)]" />
        <p className="mx-auto mt-9 max-w-md text-lg leading-relaxed text-white/85">{cierre.texto}</p>
        <div className="mt-12"><Boton href={enlaces.whatsapp}>Escríbeme por WhatsApp</Boton></div>
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 border-t border-white/15 px-6 py-10 sm:px-10 lg:px-16">
        <img src="/media/logo.webp" alt="FERCMKT" width={600} height={86} loading="lazy" className="h-auto w-28" />
        <nav aria-label="Redes sociales" className="flex gap-6 font-semibold">
          <a href={enlaces.instagram} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-lima">Instagram</a>
          <a href={enlaces.tiktok} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-lima">TikTok</a>
          <a href={enlaces.facebook} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-lima">Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
