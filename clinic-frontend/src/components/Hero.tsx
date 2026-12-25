import { Link } from 'react-router'
import { getPhoto } from '../utils/photos'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-center text-white">
      <img
        src={getPhoto('hero')}
        alt=""
        width={1800}
        height={1200}
        fetchPriority="high"
        className="absolute inset-0 h-120 w-full object-cover object-[62%_50%] md:h-full md:object-[50%_55%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink/15 from-25% to-ink to-66% md:from-ink-deep/62 md:from-0% md:to-ink-deep/74 md:to-100%" />
      <div className="relative mx-auto grid min-h-170 content-end justify-items-center px-4 pt-18 pb-24 md:min-h-[min(680px,82vh)] md:content-center md:pb-30">
        <h1 className="hero-heading max-w-[8em]">Healthy teeth, happy smile.</h1>
        <p className="my-7 flex w-[min(560px,80vw)] items-center gap-5 text-[15px] before:flex-1 before:border-t before:border-dotted before:border-[#cfd5d7] after:flex-1 after:border-t after:border-dotted after:border-[#cfd5d7]">
          Dental clinic and implant center
        </p>
        <p className="max-w-[34em] text-lg">
          Implants, braces, root canal treatment and everyday dental care in Basundhara, Kathmandu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link to="/book" className="btn">
            Book now
          </Link>
          <Link to="/about" className="btn-ghost">
            Visit the clinic
          </Link>
        </div>
      </div>
    </section>
  )
}
