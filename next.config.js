/** Archivo de configuración Next.js mínimo */
const aqorathOrigin = (
  process.env.AQORATH_ORIGIN ??
  process.env.AQORATH_TECHNOLOGY_ORIGIN
)?.replace(/\/$/, '');

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["images.unsplash.com", "cdn.sanity.io"]
  },
  async redirects() {
    return [
      // Dirección anterior del Instituto. No quitar: la usan los certificados
      // ya emitidos y los correos de recuperación de contraseña.
      { source: '/academia', destination: '/instituto-politecnico-meriadock', permanent: false },
      { source: '/academia/:path*', destination: '/instituto-politecnico-meriadock/:path*', permanent: false },
      {
        source: '/aviso-privacidad',
        destination: 'https://drive.google.com/file/d/1mKxdXj106k60bkj-gdV2Z853xdLtCjj1/view?usp=sharing',
        permanent: true,
      },
      {
        source: '/codigo-conducta',
        destination: 'https://drive.google.com/file/d/1Y5Rs_k7hA6lJV3v2367QdkUAAb-8BLSn/view?usp=sharing',
        permanent: true,
      }
    ];
  },
  async rewrites() {
    const routes = [
      {
        source: '/tecnologia/Prometeo',
        destination: 'https://prometeo-hilario-olveras-projects.vercel.app/tecnologia/Prometeo',
      },
      {
        source: '/tecnologia/Prometeo/:path*',
        destination: 'https://prometeo-hilario-olveras-projects.vercel.app/tecnologia/Prometeo/:path*',
      },

      {
        source: '/instituto-politecnico-meriadock',
        destination: 'https://meriadock-academy-six.vercel.app/instituto-politecnico-meriadock',
      },
      {
        source: '/instituto-politecnico-meriadock/:path*',
        destination: 'https://meriadock-academy-six.vercel.app/instituto-politecnico-meriadock/:path*',
      },
      {
        source: '/revisor',
        destination: 'https://dialogos-eleatas.vercel.app/dialogos-eleatas/revisor',
      },
      {
        source: '/revisor/:path*',
        destination: 'https://dialogos-eleatas.vercel.app/dialogos-eleatas/revisor/:path*',
      },
      {
        source: '/dialogos-eleatas',
        destination: 'https://dialogos-eleatas.vercel.app/dialogos-eleatas',
      },
      {
        source: '/dialogos-eleatas/:path*',
        destination: 'https://dialogos-eleatas.vercel.app/dialogos-eleatas/:path*',
      },
      {
        source: '/gaceta',
        destination: 'https://gaceta-hilario-olveras-projects.vercel.app/gaceta',
      },
      {
        source: '/gaceta/:path*',
        destination: 'https://gaceta-hilario-olveras-projects.vercel.app/gaceta/:path*',
      },
      {
        source: '/publicaciones',
        destination: 'https://publicaciones-sepia.vercel.app/publicaciones',
      },
      {
        source: '/publicaciones/:path*',
        destination: 'https://publicaciones-sepia.vercel.app/publicaciones/:path*',
      }
    ];

    if (aqorathOrigin) {
      routes.unshift(
        {
          source: '/tecnologia/aqorath',
          destination: aqorathOrigin + '/tecnologia/aqorath',
        },
        {
          source: '/tecnologia/aqorath/:path*',
          destination: aqorathOrigin + '/tecnologia/aqorath/:path*',
        }
      );
    }

    return routes;
  }
};

module.exports = nextConfig;
