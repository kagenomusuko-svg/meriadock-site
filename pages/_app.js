import '../styles/globals.css';
import Head from 'next/head'; // Importamos el componente Head

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      {/* Head global para toda la aplicación */}
      <Head>
        <title>Meriadock</title> {/* Aquí defines el nombre que aparece en la pestaña */}
        {/* Tipografía institucional */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
        />
        {/* Configuración del favicon */}
        {/* El mismo en todo el ecosistema; ?v=2 evita que se quede guardado el anterior */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
        {/* Respaldo para navegadores sin soporte de SVG */}
        <link rel="alternate icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
      </Head>
      {/* Renderizamos el resto de la página */}
      <Component {...pageProps} />
    </>
  );
}
