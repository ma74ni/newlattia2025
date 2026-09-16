import Image from 'next/image'
import Link from 'next/link'

const Banner = () => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b from-yellowMain to-creamSoft">
      <svg
        className="pointer-events-none absolute -right-16 -top-20 hidden opacity-50 md:block"
        width="320"
        height="320"
        viewBox="-100 -100 200 200"
        aria-hidden="true"
      >
        <path
          d="M46.7,-63.3C59.3,-54.6,67.3,-39.5,71.6,-23.6C75.9,-7.7,76.5,9,71.1,23.7C65.7,38.4,54.3,51.1,40.4,60.2C26.5,69.3,10.1,74.8,-6.6,74.9C-23.3,75,-46.6,69.7,-60.9,57.6C-75.2,45.5,-80.5,26.6,-80.6,8.2C-80.7,-10.2,-75.6,-28.1,-65.1,-41.6C-54.6,-55.1,-38.7,-64.2,-22.4,-70.5C-6.1,-76.8,10.6,-80.3,25.9,-76.5C41.2,-72.7,55.1,-61.6,46.7,-63.3Z"
          fill="#F18700"
        />
      </svg>

      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4">
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-10">
          <Image
            src="/assets/images/banners/lattia-1.svg"
            alt="Lattia chart 1"
            width={286}
            height={364}
            priority
            className="h-[130px] w-auto shrink-0 object-contain md:h-[240px] lg:h-[280px]"
          />
          <div className="max-w-xl text-center text-purpleMain">
            <h2 className="font-nerko text-3xl leading-tight md:text-5xl lg:text-6xl">HOLA! SOY LATTIA</h2>
            <p className="mt-2 text-sm md:text-base lg:text-lg">
              Te doy la bienvenida con una gran sonrisa y mucho cariño. <br />
              Aquí cada producto se prepara de forma artesanal, con amor y pensado para compartir momentos especiales en familia.<br />
              ¡Ven, recorre el menú y déjate sorprender por nuestros sabores más queridos!
            </p>
          </div>
        </div>

        <Link
          href="/carta"
          className="btn-candy mt-1 gap-2 px-6 py-2.5 text-sm md:px-7 md:py-3 md:text-base"
        >
          Ver la carta
        </Link>
      </div>
    </div>
  )
}

export default Banner
