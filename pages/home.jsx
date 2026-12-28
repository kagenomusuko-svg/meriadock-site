import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />

      <main className="home-portada">
        <section className="hero-asociacion">
          <div className="hero-contenido">
            <img
              src="/ac_seal.png"
              alt=""
              className="hero-sello"
              width="648"
              height="648"
              fetchpriority="high"
            />
            <div>
              <h1 className="hero-nombre">
                <span className="hero-nombre-centro">Centro Multidisciplinario</span>{" "}
                <span className="hero-nombre-meriadock">Meriadock</span>{" "}
                <span className="hero-nombre-ac">Formación y Asesoría A.C.</span>
              </h1>
              <p className="hero-lema">
                «La fuerza interior nos impulsa, un pequeño apoyo de los demás nos bendice»
              </p>
            </div>
          </div>
        </section>

        <div className="home-main">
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
                      Organizamos trayectos formativos estructurados mediante el Instituto Politécnico Meriadock, con
                      contenidos, actividades, evaluación y acreditación, además de futuras propuestas y
                      colaboraciones académicas.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <div className="divider"></div>

          <section className="marcas-section" aria-label="Editorial e Instituto">
            <Link href="/publicaciones" className="marca-enlace">
              <img src="/editorial-logo-verde.svg" alt="Editorial Meriadock" className="marca-editorial" width="1180" height="332" />
            </Link>
            <Link href="/instituto-politecnico-meriadock" className="marca-enlace">
              <img src="/instituto-logo-verde.svg" alt="Instituto Politécnico Meriadock" className="marca-instituto" width="1604" height="604" />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
