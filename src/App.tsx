import { Menu } from './components/Menu';
import { Portada } from './components/Portada';
import { Resultados } from './components/Resultados';
import { Proyectos } from './components/Proyectos';
import { Servicios, SobreMi } from './components/Servicios';
import { Cierre, Precio, Preguntas } from './components/Final';

export default function App() {
  return (
    <>
      <Menu />
      <main>
        <Portada />
        {/* Todo lo demás sube por encima de la portada */}
        <div className="relative z-10 rounded-t-[2rem] bg-fondo lg:rounded-t-[3rem]">
          <Resultados />
          <Proyectos />
          <Servicios />
          <SobreMi />
          <Precio />
          <Preguntas />
          <Cierre />
        </div>
      </main>
    </>
  );
}
