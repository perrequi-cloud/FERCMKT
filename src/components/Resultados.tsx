import type React from 'react';
import { marcas, resultados } from '../data/contenido';
import { Contador } from './piezas';

export function Resultados() {
  return (
    <section aria-label="Resultados y marcas" className="pt-16 lg:pt-24">
      <dl className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-10 lg:grid-cols-[1.35fr_1fr_1.1fr] lg:gap-8">
        {resultados.map((r) => (
          <div key={r.texto} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-[19rem] text-lg leading-snug text-balance text-white/85">
              {r.texto}
              <span className="mt-1 block text-base text-gris">{r.marca}</span>
            </dt>
            <dd className="titulo text-[clamp(4.4rem,20vw,7rem)] text-lima lg:text-[clamp(5rem,8.6vw,8.6rem)]">
              <Contador valor={r.valor} decimales={r.decimales} antes={r.antes} despues={r.despues} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="marcas bordes mt-16 overflow-hidden lg:mt-24">
        <ul className="corre" style={{ '--dur': '45s' } as React.CSSProperties}>
          {[...marcas, ...marcas].map(([id, nombre], i) => (
            <li key={id + i} aria-hidden={i >= marcas.length} className="mr-12 flex h-20 w-32 shrink-0 items-center justify-center sm:mr-20 sm:w-40">
              <img src={`/media/marcas/${id}.webp`} alt={i < marcas.length ? nombre : ''} loading="lazy" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
