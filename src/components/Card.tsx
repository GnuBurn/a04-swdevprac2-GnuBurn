import Image from 'next/image'

export default function Card( {venueName, imgSrc} : { venueName: string, imgSrc: string } ) {
  return (
    <div className="min-w-60 flex-1 overflow-hidden rounded-lg border border-emerald-950/10 bg-white shadow-lg shadow-emerald-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <Image src={imgSrc}
        alt='Product Picture'
        fill={true}
        className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="px-5 py-4 text-base font-bold text-emerald-950">{venueName}</div>
    </div>
  );
}