import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* Láminas de la portada. Para agregar otra, basta con sumar un elemento:
   foto y logotipo van en /public; encuadre y encuadreMovil son object-position.
   Una lámina con `versiones` es una imagen ya compuesta (con su texto dentro):
   se muestra completa, sin cuadro, y sólo es enlace si tiene href. */
const LAMINAS = [
  {
    nombre: "¡Felices fiestas! Te desea el equipo de Meriadock",
    hasta: "2027-01-07T00:00:00-06:00", // se retira sola después del Día de Reyes
    foto: "/hero/fiestas-ancha.webp",
    versiones: [
      { media: "(max-width: 768px)", src: "/hero/fiestas-telefono.webp" },
      { media: "(max-width: 949px)", src: "/hero/fiestas.webp" },
    ],
    fondo: "#10270f",
    encuadre: "50% 40%",
    encuadreMovil: "50% 50%",
  },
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

/** Las que tienen fecha `hasta` dejan de mostrarse en ese momento. */
export const laminasVigentes = (ahora) =>
  LAMINAS.filter(({ hasta }) => !hasta || ahora < Date.parse(hasta));

const SEGUNDOS = 6;

function Flecha({ hacia }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={hacia === "atras" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export default function HeroCarrusel({ laminas }) {
  const pista = useRef(null);
  const [actual, setActual] = useState(0);
  const [enPausa, setEnPausa] = useState(false);
  const [toques, setToques] = useState(0);
  const varias = laminas.length > 1;

  function ir(indice) {
    const el = pista.current;
    if (!el) return;
    const destino = (indice + laminas.length) % laminas.length;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: destino * el.clientWidth, behavior: quieto ? "auto" : "smooth" });
  }

  useEffect(() => {
    // Al tocarlo, la cuenta empieza de nuevo; sólo el botón de pausa lo detiene.
    if (!varias || enPausa) return;
    const reloj = setTimeout(() => ir(actual + 1), SEGUNDOS * 1000);
    return () => clearTimeout(reloj);
  }, [actual, enPausa, toques, varias]);

  return (
    <section
      className="hero-carrusel"
      aria-roledescription="carrusel"
      aria-label="Destacados"
      onPointerDown={() => setToques((n) => n + 1)}
      onKeyDown={() => setToques((n) => n + 1)}
    >
      <div
        ref={pista}
        className="hero-pista"
        onScroll={(e) => setActual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {laminas.map((lamina, i) => {
          const Lamina = lamina.href ? Link : "div";
          return (
            <Lamina
              key={lamina.nombre}
              {...(lamina.href && { href: lamina.href })}
              className="hero-lamina"
              style={{
                "--encuadre": lamina.encuadre,
                "--encuadre-movil": lamina.encuadreMovil,
                background: lamina.fondo,
              }}
            >
              <picture>
                {lamina.versiones?.map((v) => <source key={v.src} media={v.media} srcSet={v.src} />)}
                <img
                  src={lamina.foto}
                  alt={lamina.logo ? "" : lamina.nombre}
                  className={lamina.versiones ? "hero-foto hero-foto-completa" : "hero-foto"}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </picture>
              {lamina.logo && (
                <span className="hero-cuadro">
                  <img src={lamina.logo} alt={lamina.nombre} width={lamina.logoAncho} height={lamina.logoAlto} />
                </span>
              )}
            </Lamina>
          );
        })}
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
              <button key={lamina.nombre} type="button" aria-label={`Ir a ${lamina.nombre}`} aria-current={i === actual} onClick={() => ir(i)} />
            ))}
            <button type="button" className="hero-pausa" aria-label={enPausa ? "Reanudar el movimiento" : "Pausar el movimiento"} onClick={() => setEnPausa((p) => !p)}>
              <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
                <path d={enPausa ? "M2.5 1v10l8-5z" : "M2 1h3v10H2zM7 1h3v10H7z"} />
              </svg>
            </button>
          </div>
        </>
      )}
    </section>
  );
}
