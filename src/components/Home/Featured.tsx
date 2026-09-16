import { Producto } from '@/interfaces/producto';
import Link from 'next/link';
import Image from 'next/image';

interface FeaturedProps {
    featured: Producto[]
}

const TINTS = ['#F18700', '#F3B300', '#BDD24D', '#964091', '#3973B9'];

const BLOB_PATH = 'M46.7,-63.3C59.3,-54.6,67.3,-39.5,71.6,-23.6C75.9,-7.7,76.5,9,71.1,23.7C65.7,38.4,54.3,51.1,40.4,60.2C26.5,69.3,10.1,74.8,-6.6,74.9C-23.3,75,-46.6,69.7,-60.9,57.6C-75.2,45.5,-80.5,26.6,-80.6,8.2C-80.7,-10.2,-75.6,-28.1,-65.1,-41.6C-54.6,-55.1,-38.7,-64.2,-22.4,-70.5C-6.1,-76.8,10.6,-80.3,25.9,-76.5C41.2,-72.7,55.1,-61.6,46.7,-63.3Z';

const Featured = ({featured}: FeaturedProps) => {
  return (
    <>
    <h2 className="text-center md:text-left mb-8">LOS MIMADOS</h2>
    <div className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3">
    {featured.map((item, i) => (
        <div key={item.id} className="w-[240px] shrink-0 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md sm:w-auto">
          <div className="relative flex h-56 items-center justify-center overflow-hidden bg-creamSoft">
            <svg className="pointer-events-none absolute h-40 w-40 opacity-30" viewBox="-100 -100 200 200" aria-hidden="true">
              <path d={BLOB_PATH} fill={TINTS[i % TINTS.length]} />
            </svg>
            <Image src={item.image} alt={item.nombre} width={180} height={180} className="relative max-h-[85%] object-contain" />
          </div>
          <div className="p-5 text-center">
            <h4 className="text-xl font-semibold text-primary">{item.nombre}</h4>
            <p className="mt-1 text-sm text-inkSoft">{item.descripcion}</p>
            <p className="mt-3 text-lg font-bold text-purpleMain">$ {item.preciosPorLocal?.local1?.toFixed(2)}</p>
          </div>
        </div>
    ))}
    </div>
    <div className="text-center mt-12">
    <Link href="/carta" className="inline-flex items-center rounded-full bg-purpleMain px-8 py-3 text-lg font-bold text-white shadow-md transition hover:bg-purpleDark">
        Ver toda la carta
    </Link>
    </div>
    </>
  )
}

export default Featured
