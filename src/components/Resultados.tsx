import { resultados } from '../data/contenido';
import { Contador } from './piezas';
import { Marcas } from './Marcas';

export function Resultados() {
  return (
    <section aria-label="Resultados y marcas" className="pt-20 lg:pt-36">
      <dl className="mx-auto grid max-w-[1400px] gap-10 px-6 sm:px-10 lg:px-16 lg:grid-cols-[1.1fr_1fr_1.15fr] lg:gap-16">
        {resultados.map((r) => (
          <div key={r.texto} className="flex flex-col-reverse justify-end">
            <dt className="mt-4 max-w-[19rem] text-lg leading-relaxed text-balance text-white/85">
              {r.texto}
              <span className="mt-2 block text-base text-gris">{r.marca}</span>
            </dt>
            <dd className="titulo text-[clamp(4.4rem,20vw,7rem)] text-lima lg:text-[clamp(4.5rem,7vw,7.2rem)]">
              <Contador valor={r.valor} decimales={r.decimales} antes={r.antes} despues={r.despues} />
            </dd>
          </div>
        ))}
      </dl>
      <Marcas />
    </section>
  );
}
