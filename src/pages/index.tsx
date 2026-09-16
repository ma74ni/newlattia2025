//import { Articulo } from '@/interfaces/articulo';
import { Producto } from '@/interfaces/producto';
import Head from 'next/head';
import Image from 'next/image';
import productos from '@/data/mockProducts.json';
import articulo from '@/data/mockArticle.json';
import HomeCarousel from '@/components/Home/HomeCarousel';
import Featured from '@/components/Home/Featured';
import ConfettiOnLoad from '@/components/ConfettiOnLoad';
import ArticleBlog from '@/components/Home/ArticleBlog';

const SOCIAL_LINKS = [
  'https://facebook.com/heladoslattia.ec',
  'https://instagram.com/heladoslattia.ec',
  'https://tiktok.com/@heladoslattia.ec',
];

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'IceCreamShop',
      '@id': 'https://heladerialattia.com/#quito',
      name: 'Heladería Lattia - Quito',
      image: 'https://heladerialattia.com/assets/images/og-image.jpg',
      url: 'https://heladerialattia.com',
      telephone: '+593983766954',
      priceRange: '$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hoppe Norton y Rother, esquina',
        addressLocality: 'Quito',
        addressCountry: 'EC',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -0.25455479999999997,
        longitude: -78.51785009999999,
      },
      hasMap: 'https://maps.app.goo.gl/tgiy3sUL7oD7vRRF7',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '11:00',
          closes: '19:00',
        },
      ],
      sameAs: SOCIAL_LINKS,
    },
    {
      '@type': 'IceCreamShop',
      '@id': 'https://heladerialattia.com/#sangolqui',
      name: 'Heladería Lattia - Sangolquí',
      image: 'https://heladerialattia.com/assets/images/og-image.jpg',
      url: 'https://heladerialattia.com',
      telephone: '+593983766954',
      priceRange: '$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Subsuelo 1, River Mall',
        addressLocality: 'Sangolquí',
        addressCountry: 'EC',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -0.3239585105549343,
        longitude: -78.45006587864584,
      },
      hasMap: 'https://maps.app.goo.gl/GnaMphpjLKGd28e59',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ],
          opens: '10:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday'],
          opens: '10:00',
          closes: '19:00',
        },
      ],
      sameAs: SOCIAL_LINKS,
    },
  ],
};

export default function Home() {

  const showFeatured = true;
  const showBlog = false;

  /*   const mostrarSabiasQue = false;
  const mostrarLinea = false; */


  const productosTyped: Producto[] = productos as Producto[];
  //const articuloTyped: Articulo = articulo as Articulo;

  const destacados: Producto[] = productosTyped.filter((p) => p.destacado);

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </Head>
      <ConfettiOnLoad />
      <section className="bg-gradient-to-b from-orangeMain to-yellowMain rounded-t-lg">
        <HomeCarousel />
      </section>
      {showFeatured && (
        <section className="w-[90%] mx-auto py-12">
          <Featured featured={destacados} />
        </section>
      )}

      {showBlog && (
        <section className="w-[90%] mx-auto pb-12">
          <ArticleBlog titleSection='DEL BLOG' article={articulo}/>
      </section>
    )}
      <section>
      <div className="flex flex-col md:flex-row w-full overflow-hidden">
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-yellowMain to-creamSoft px-6 py-10 text-center md:items-start md:px-14 md:py-14 md:text-left">
          <svg
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-30 md:h-56 md:w-56"
            viewBox="-100 -100 200 200"
            aria-hidden="true"
          >
            <path
              d="M46.7,-63.3C59.3,-54.6,67.3,-39.5,71.6,-23.6C75.9,-7.7,76.5,9,71.1,23.7C65.7,38.4,54.3,51.1,40.4,60.2C26.5,69.3,10.1,74.8,-6.6,74.9C-23.3,75,-46.6,69.7,-60.9,57.6C-75.2,45.5,-80.5,26.6,-80.6,8.2C-80.7,-10.2,-75.6,-28.1,-65.1,-41.6C-54.6,-55.1,-38.7,-64.2,-22.4,-70.5C-6.1,-76.8,10.6,-80.3,25.9,-76.5C41.2,-72.7,55.1,-61.6,46.7,-63.3Z"
              fill="#F18700"
            />
          </svg>
          <div className="relative mb-4 flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#964091" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.5 6.5l2 2M15.5 15.5l2 2M6.5 17.5l2-2M15.5 8.5l2-2" />
            </svg>
            <h2 className="font-nerko text-purpleMain text-xl md:text-[35px] font-bold m-0">SABÍAS QUÉ...</h2>
          </div>
          <div className="relative flex flex-col items-center gap-4 md:flex-row md:items-start">
            <Image
              src="/assets/images/banners/lattia-2.svg"
              alt="Lattia chart 2"
            width={257}
            height={263}
              className="w-[200px] md:w-[257px]"
            />
            <p className="text-purpleDark text-base md:text-[20px] max-w-xs text-left">
              Todos nuestros productos<br />
              son elaborados de forma<br />
              artesanal.
            </p>
          </div>
        </div>
        <div className="patron flex-1 bg-purpleMain p-6 md:p-10"></div>
      </div>
    </section>
    </>
  );
}
