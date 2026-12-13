import { ArrowRight, MapPin } from 'lucide-react';
import { SLEME_CONTACT, SLEME_IMAGES, SLEME_SPECS } from '../data/villaData';
import { VillaImage } from './VillaImage';

export function HeroSection() {
  return (
    <section id="vrh" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Two-column architectural hero split with equal-height stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Typographic hierarchy */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-sm font-medium text-[#545852] flex flex-wrap items-center gap-2">
                <span>Sleme Skradsko kbr. 9</span>
                <span aria-hidden="true">·</span>
                <span>Općina Skrad</span>
                <span aria-hidden="true">·</span>
                <span>***</span>
              </p>

              <h1 className="mt-5 font-editorial font-medium text-[#181A18] tracking-tight leading-[1.06] text-[clamp(2.35rem,4vw,3.75rem)] [text-wrap:balance]">
                Obiteljski odmor u miru Gorskog kotara
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#545852] max-w-lg">
                Kuća za odmor „Sleme“ pruža 160 m² udobnog prostora za do 10 osoba, vanjsku drvenu kupku dostupnu cijele godine, zaseban objekt za druženje s kaminom i pekom te prostrano dvorište u kojem su dobrodošli i kućni ljubimci.
              </p>
            </div>

            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#rezervacija"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#2C4434] hover:bg-[#213428] transition-colors rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4434]"
              >
                <span>Provjeri termin i pošalji upit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={SLEME_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2.5 px-1 text-sm font-medium text-[#181A18] hover:text-[#2C4434] underline underline-offset-4 decoration-[#C8C5BC] hover:decoration-[#2C4434] transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#2C4434]" aria-hidden="true" />
                <span>Google Maps lokacija</span>
              </a>
            </div>
          </div>

          {/* Right column: Dominant 16:9 visual anchor */}
          <div className="lg:col-span-7">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[460px] rounded-xl overflow-hidden bg-[#ECEAE4]">
              <VillaImage
                src={SLEME_IMAGES.heroHouse}
                alt="Kuća za odmor Sleme izvana okružena zelenim travnjakom, s natkrivenom terasom i vanjskom drvenom kupkom"
                title="Kuća za odmor Sleme"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column specification strip below the split */}
        <div
          id="o-kuci"
          className="mt-10 sm:mt-14 pt-8 border-t border-[#E4E2DC] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {SLEME_SPECS.map((spec) => (
            <div key={spec.label} className="space-y-1.5">
              <div className="text-xs font-medium text-[#545852]">{spec.label}</div>
              <div className="font-editorial text-2xl sm:text-[26px] font-medium text-[#181A18] tabular-nums leading-tight">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
