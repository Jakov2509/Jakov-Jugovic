import { ExternalLink, MapPin } from 'lucide-react';
import {
  AMENITY_GROUPS,
  RECREATION_DISTANCES,
  SIGHTS_DISTANCES,
  SLEME_CONTACT,
  SLEME_IMAGES,
} from '../data/villaData';
import { VillaImage } from './VillaImage';

export function AmenitiesAndLocation() {
  return (
    <section
      id="sadrzaji"
      className="py-16 sm:py-24 border-t border-[#E4E2DC] bg-[#F0EFEA]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Oprema i razonoda */}
        <div className="max-w-2xl pb-10 border-b border-[#E4E2DC]">
          <p className="text-sm font-medium text-[#545852]">Oprema i razonoda</p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181A18] tracking-tight [text-wrap:balance]">
            Potpuno opremljena kuća za obitelji, djecu i ljubimce
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {AMENITY_GROUPS.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-base font-semibold text-[#181A18] pb-3 border-b border-[#D8D5CD]">
                {group.title}
              </h3>
              <ul className="space-y-3 text-[15px] text-[#545852]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2C4434] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Znamenitosti i rekreacija u blizini */}
        <div
          id="lokacija"
          className="mt-16 pt-14 border-t border-[#E4E2DC] space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#545852]">
                  Lokacija · Sleme Skradsko kbr. 9
                </p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181A18]">
                  Znamenitosti, vidikovci i sanjkališta na dohvat ruke
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#545852]">
                  Smještena u mirnom mjestu Sleme Skradsko u Općini Skrad, kuća je idealno polazište za šetnju do Zelenog Vira, obilazak goranskih muzeja, vožnju električnim biciklima ili zimsko sanjkanje.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={SLEME_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#181A18] bg-white border border-[#D8D5CD] hover:border-[#2C4434] hover:text-[#2C4434] rounded-lg transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#2C4434]" aria-hidden="true" />
                  <span>Otvori točnu lokaciju na Google Kartama</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure className="relative h-64 sm:h-72 rounded-xl overflow-hidden bg-[#ECEAE4]">
                <VillaImage
                  src={SLEME_IMAGES.zeleniVir}
                  alt="Slap Zeleni Vir udaljen 4 kilometra od Kuće za odmor Sleme"
                  title="Slap Zeleni Vir"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="text-xs text-white/80">4 km od kuće</div>
                  <div className="text-sm font-semibold">Slap Zeleni Vir</div>
                </figcaption>
              </figure>

              <figure className="relative h-64 sm:h-72 rounded-xl overflow-hidden bg-[#ECEAE4]">
                <VillaImage
                  src={SLEME_IMAGES.vrazjiProlaz}
                  alt="Drvene staze kroz kanjon Vražji prolaz u Skradu"
                  title="Kanjon Vražji prolaz"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="text-xs text-white/80">4 km od kuće</div>
                  <div className="text-sm font-semibold">Kanjon Vražji prolaz</div>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Znamenitosti */}
            <div>
              <h4 className="text-base font-semibold text-[#181A18] pb-3 border-b border-[#D8D5CD]">
                Prirodne znamenitosti, muzeji i vidikovci
              </h4>
              <div className="divide-y divide-[#E4E2DC] border-b border-[#E4E2DC]">
                {SIGHTS_DISTANCES.map((item) => (
                  <div
                    key={item.place}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#181A18]">
                        {item.place}
                      </div>
                      <div className="text-xs text-[#545852] mt-0.5">{item.note}</div>
                    </div>
                    <div className="text-sm font-semibold text-[#181A18] shrink-0 tabular-nums">
                      {item.distance}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rekreacija */}
            <div>
              <h4 className="text-base font-semibold text-[#181A18] pb-3 border-b border-[#D8D5CD]">
                Rekreacija, sanjkališta i zimski sportovi
              </h4>
              <div className="divide-y divide-[#E4E2DC] border-b border-[#E4E2DC]">
                {RECREATION_DISTANCES.map((item) => (
                  <div
                    key={item.place}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#181A18]">
                        {item.place}
                      </div>
                      <div className="text-xs text-[#545852] mt-0.5">{item.note}</div>
                    </div>
                    <div className="text-sm font-semibold text-[#181A18] shrink-0 tabular-nums">
                      {item.distance}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
