import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* Láminas de la portada. Para agregar otra, basta con sumar un elemento:
   foto y logotipo van en /public; encuadre y encuadreMovil son object-position. */
const LAMINAS = [
  {
    href: "/instituto-politecnico-meriadock",
    nombre: "Instituto Politécnico Meriadock",
    foto: "/hero/instituto.webp",
    encuadre: "50% 26%",
    encuadreMovil: "90% 0%",
    logo: "/instituto-logo-plateado.svg",
    logoAncho: 1604,
    logoAlto: 604,
  },
  {
    href: "/publicaciones",
    nombre: "Editorial Meriadock",
    foto: "/hero/editorial-2.webp",
    encuadre: "50% 82%",
    encuadreMovil: "100% 0%",
    logo: "/editorial-logo-plateado.svg",
    logoAncho: 1180,
    logoAlto: 332,
  },
];

const SEGUNDOS = 7;

function Flecha({ hacia }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={hacia === "atras" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export default function HeroCarrusel({ laminas = LAMINAS }) {
  const pista = useRef(null);
  const [actual, setActual] = useState(0);
  const [detenido, setDetenido] = useState(false);
  const varias = laminas.length > 1;

  function ir(indice) {
    const el = pista.current;
    if (!el) return;
    const destino = (indice + laminas.length) % laminas.length;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: destino * el.clientWidth, behavior: quieto ? "auto" : "smooth" });
  }

  useEffect(() => {
    if (!varias || detenido) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reloj = setTimeout(() => ir(actual + 1), SEGUNDOS * 1000);
    return () => clearTimeout(reloj);
  }, [actual, detenido, varias]);

  return (
    <section
      className="hero-carrusel"
      aria-roledescription="carrusel"
      aria-label="Destacados"
      onPointerDown={() => setDetenido(true)}
      onFocus={() => setDetenido(true)}
      onMouseEnter={() => setDetenido(true)}
      onMouseLeave={() => setDetenido(false)}
    >
      <div
        ref={pista}
        className="hero-pista"
        onScroll={(e) => setActual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {laminas.map((lamina, i) => (
          <Link
            key={lamina.href}
            href={lamina.href}
            className="hero-lamina"
            style={{ "--encuadre": lamina.encuadre, "--encuadre-movil": lamina.encuadreMovil }}
          >
            <img src={lamina.foto} alt="" className="hero-foto" loading={i === 0 ? "eager" : "lazy"} />
            <span className="hero-cuadro">
              <img src={lamina.logo} alt={lamina.nombre} width={lamina.logoAncho} height={lamina.logoAlto} />
            </span>
          </Link>
        ))}
      </div>

      {varias && (
        <>
          <button type="button" className="hero-flecha hero-flecha-atras" aria-label="Lámina anterior" onClick={() => ir(actual - 1)}>
            <Flecha hacia="atras" />
          </button>
          <button type="button" className="hero-flecha hero-flecha-adelante" aria-label="Lámina siguiente" onClick={() => ir(actual + 1)}>
            <Flecha hacia="adelante" />
          </button>
          <div className="hero-puntos">
            {laminas.map((lamina, i) => (
              <button key={lamina.href} type="button" aria-label={`Ir a ${lamina.nombre}`} aria-current={i === actual} onClick={() => ir(i)} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
