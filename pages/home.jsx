import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
import academiaBanner from "../Slider Academia.png";
import { useEffect, useRef, useState } from "react";

const publications = [

  {
    id: "reivindicacion-ontologica-del-ego-caos",
    title: "Caos",
    subtitle: "El abismo del ego y la doble mediación",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601474",
    description:
      "Una ontología del ego como acontecimiento de determinación: el colapso de la posibilidad, la doble mediación y la responsabilidad.",
    coverUrl: "/publicaciones/libros/caos/portada.png",
    readerUrl: "/publicaciones/libros/caos/caos",
  },
  {
    id: "afrodita-areia-volumen-I",
    title: "Afrodita Areia",
    subtitle: "Sobre la pasión",
    volume: "Volumen I",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    description:
      "Una ontología materialista de la determinación que piensa la pasión como fuerza anterior al sujeto consciente y recorre su desarrollo desde el caos hasta el ego.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-I",
  },
  {
    id: "afrodita-areia-volumen-II",
    title: "Afrodita Areia",
    subtitle: "Ágape",
    volume: "Volumen II",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601149",
    description:
      "Una ontología de las formas que adopta la voluntad al orientarse hacia la alteridad: Eros, Deimos, Anteros, Fobos, Potós y Harmonía.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada-volumen-II.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-II",
  },
  {
    id: "afrodita-areia-volumen-III",
    title: "Afrodita Areia",
    subtitle: "Damasén",
    volume: "Volumen III",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19596275",
    description:
      "Una ontología del límite de la autodeterminación causal: Damasén y Peribea como figuras del Aego, del vínculo colapsado y de su escala colectiva.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada-volumen-III.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-III",
  },
  {
    id: "afrodita-areia-volumen-IV",
    title: "Afrodita Areia",
    subtitle: "Areópago",
    volume: "Volumen IV",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601192",
    description:
      "Una ontología de la imputación causal, la jerarquía entre diseño y ejecución y el daño que el dolo deja sin autor visible.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada-volumen-IV.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-IV",
  },
  {
    id: "afrodita-areia-volumen-V",
    title: "Afrodita Areia",
    subtitle: "Caelus",
    volume: "Volumen V",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601228",
    description:
      "Una teoría de escalas sobre el Estado, la soberanía, el contrato fiscal y la emergencia de la voluntad colectiva.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada-volumen-V.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-V",
  },
  {
    id: "afrodita-areia-volumen-VI",
    title: "Afrodita Areia",
    subtitle: "Nikomachos",
    volume: "Volumen VI",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.22931825",
    description:
      "Una ontología del ser, la dignidad y la responsabilidad: el límite de la predicación cuando el juicio pretende agotar al agente.",
    coverUrl: "/publicaciones/libros/afrodita-areia/portada-volumen-VI.png",
    readerUrl: "/publicaciones/libros/afrodita-areia/volumen-VI",
  },
  {
    id: "reivindicacion-ontologica-del-ego-telar-de-las-moiras",
    title: "El telar de las Moiras",
    subtitle: "Ontología de la autodeterminación causal",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601876",
    description:
      "Una exploración ontológica de la autodeterminación causal, el ego, la libertad y la responsabilidad.",
    coverUrl: "/publicaciones/libros/telar-de-las-moiras/portada.png",
    readerUrl: "/publicaciones/libros/telar-de-las-moiras/telar-de-las-moiras",
  },
  {
    id: "reivindicacion-ontologica-del-ego-dilema-de-aquiles",
    title: "El dilema de Aquiles",
    subtitle: "O la disociación del ego",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601694",
    description:
      "Una ontología de la disociación del ego, la gloria prestada, la caída y el retorno a la autodeterminación causal.",
    coverUrl: "/publicaciones/libros/dilema-de-aquiles/portada.png",
    readerUrl: "/publicaciones/libros/dilema-de-aquiles/dilema-de-aquiles",
  },

  {
    id: "reivindicacion-ontologica-del-ego-juego-de-las-mascaras",
    title: "El juego de las máscaras",
    subtitle: "O la disforia de la identidad",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.19601758",
    description:
      "Una ontología de la máscara, la disforia de la identidad, el duelo, la rendición y la recuperación del ego genuino.",
    coverUrl: "/publicaciones/libros/juego-de-las-mascaras/portada.png",
    readerUrl: "/publicaciones/libros/juego-de-las-mascaras/juego-de-las-mascaras",
  },
  {
    id: "esclavitud-por-alineacion",
    title: "La esclavitud por alineación",
    subtitle: "",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.23249086",
    description:
      "Examina cómo los marcos de inteligibilidad y legitimidad pueden convertir el reconocimiento en una condición de ajuste y clausurar la posibilidad de disputar sus criterios.",
    coverUrl: "/publicaciones/libros/esclavitud-por-alineacion/portada.png",
    readerUrl: "/publicaciones/libros/esclavitud-por-alineacion/esclavitud-por-alineacion",
  },

  {
    id: "contrato-fiscal-kratos",
    title: "El Contrato Fiscal",
    subtitle: "Kratos",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.23173189",
    description:
      "Estudia la vida del contrato fiscal como estructura ontológica de la relación entre el soberano y el Estado: su renovación, sus umbrales de deterioro, las formas de captura y las vías de exigencia y restauración de la segunda mediación colectiva.",
    coverUrl:
      "/covers/kratos.jpg",
    readerUrl: "/publicaciones/libros/contrato-fiscal-kratos/kratos",
  },
  {
    id: "contrato-fiscal-eris",
    title: "El Contrato Fiscal",
    subtitle: "Eris",
    volume: "Tratado ontológico",
    author: "Miguel Hilario Olvera Aguilar",
    year: 2026,
    doi: "10.5281/zenodo.23198619",
    description:
      "Una auditoría histórica y comparada del contractualismo, el liberalismo, el materialismo histórico, la anarquía y la revolución.",
    coverUrl:
      "/publicaciones/libros/contrato-fiscal-eris/portada.png",
    readerUrl: "/publicaciones/libros/contrato-fiscal-eris/eris",
  },

];

const publicationsOrigin = "https://publicaciones-sepia.vercel.app";

function PublicationCover({ item }) {
  const [failed, setFailed] = useState(false);
  const original = item.coverUrl;
  const isPublicationAsset = original.startsWith("/publicaciones/libros/");
  const source = !failed && isPublicationAsset
    ? `${publicationsOrigin}${original}`
    : original;

  return (
    <Image
      src={source}
      alt={`Portada de ${item.title}: ${item.subtitle}`}
      className={`publication-cover${item.id === "reivindicacion-ontologica-del-ego-telar-de-las-moiras" ? " publication-cover-telar" : ""}`}
      fill
      sizes="(max-width: 768px) 210px, 238px"
      quality={80}
      loading="lazy"
      unoptimized={failed}
      onError={() => setFailed(true)}
    />
  );
}

export default function Home() {
  const [bannerFailed, setBannerFailed] = useState(false);
  const publicationTrackRef = useRef(null);
  const [publicationScroll, setPublicationScroll] = useState({ canScrollLeft: false, canScrollRight: true });

  useEffect(() => {
    const track = publicationTrackRef.current;
    if (!track) return undefined;

    const updateControls = () => {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setPublicationScroll({
        canScrollLeft: track.scrollLeft > 1,
        canScrollRight: maxScrollLeft - track.scrollLeft > 1,
      });
    };

    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    return () => {
      track.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, []);

  const movePublications = (direction) => {
    const track = publicationTrackRef.current;
    if (!track) return;
    const firstCard = track.querySelector(".publication-card-link");
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <>
      <Header />

      <main className="home-main">
        <section className="slider-principal" aria-label="Destacados">
          <Link href="/academia" className="home-slider-slide">
            <Image
              src={academiaBanner}
              alt="Academia Meriadock"
              className="home-slider-image"
              sizes="(max-width: 778px) calc(100vw - 32px), 746px"
              quality={82}
              priority
              fetchPriority="high"
              unoptimized={bannerFailed}
              onError={() => setBannerFailed(true)}
            />
          </Link>
        </section>

        <div className="divider"></div>

        <section className="about-section">
          <div className="about-grid">
            <div className="about-column">
              <h3>Quiénes somos</h3>
              <p>
                Somos una organización de la sociedad civil que desarrolla iniciativas sociales,
                educativas, científicas y tecnológicas. Reunimos distintas disciplinas y experiencias
                para crear proyectos de formación, trabajo comunitario, investigación y desarrollo de
                herramientas, tanto de manera propia como en colaboración con otras instituciones y
                comunidades.
              </p>
            </div>

            <div className="about-column">
              <h3>Qué hacemos</h3>
              <ul className="axes-list">
                <li className="axes-item">
                  <strong>
                    <Link href="/ejes/desarrollo-social-comunitario">Desarrollo social y comunitario</Link>
                  </strong>
                  <p>
                    Desarrollamos programas de trabajo directo con comunidades y grupos específicos,
                    desde talleres socioemocionales en secundarias hasta formación práctica en oficios
                    y habilidades técnicas.
                  </p>
                </li>
                <li className="axes-item">
                  <strong>
                    <Link href="/ejes/investigacion-desarrollo">Investigación y desarrollo</Link>
                  </strong>
                  <p>
                    Producimos, examinamos y difundimos conocimiento mediante proyectos editoriales y
                    otras iniciativas que permiten someter ideas, problemas y modelos a revisión
                    rigurosa.
                  </p>
                </li>
                <li className="axes-item">
                  <strong>
                    <Link href="/ejes/educacion-formacion">Educación y formación</Link>
                  </strong>
                  <p>
                    Organizamos trayectos formativos estructurados mediante Academia Meriadock, con
                    contenidos, actividades, evaluación y acreditación, además de futuras propuestas y
                    colaboraciones académicas.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="divider"></div>

        <section className="publications-section">
          <h2 className="section-title">Publicaciones</h2>

          <div className="carousel-container publication-carousel-container">
            <button
              type="button"
              className="publication-carousel-control publication-carousel-control-left"
              aria-label="Desplazar publicaciones a la izquierda"
              onClick={() => movePublications(-1)}
              disabled={!publicationScroll.canScrollLeft}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="publication-carousel-control publication-carousel-control-right"
              aria-label="Desplazar publicaciones a la derecha"
              onClick={() => movePublications(1)}
              disabled={!publicationScroll.canScrollRight}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div
              className="carousel-track publication-carousel-track"
              ref={publicationTrackRef}
              tabIndex={0}
              aria-label="Carrusel de publicaciones"
            >
              {publications.map((item) => (
                <Link
                  key={item.id}
                  href={item.readerUrl}
                  className="publication-card-link"
                  aria-label={`Leer ${item.title}: ${item.subtitle}`}
                >
                  <article className="publication-card">
                    <div className={`publication-cover-wrap${
                      item.id === "reivindicacion-ontologica-del-ego-telar-de-las-moiras"
                        ? " publication-cover-wrap-telar"
                        : ""
                    }`}>
                      <PublicationCover item={item} />
                    </div>

                    <div className="publication-card-content">
                      <span className="publication-volume">{item.volume}</span>
                      <h4>{item.title}</h4>
                      <p className="publication-subtitle">{item.subtitle}</p>
                      <p className="publication-description">{item.description}</p>
                      <div className="publication-meta">
                        <span>{item.author}</span>
                        <span>{item.year}</span>
                        {item.doi && <span>DOI {item.doi}</span>}
                      </div>
                      
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
