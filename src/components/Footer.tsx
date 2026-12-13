import { SLEME_CONTACT } from '../data/villaData';

export function Footer() {
  return (
    <footer className="border-t border-[#E4E2DC] bg-[#F8F8F6] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E4E2DC]">
          <div className="md:col-span-5">
            <div className="font-editorial text-2xl font-semibold text-[#181A18]">
              {SLEME_CONTACT.brandName}
            </div>
            <p className="mt-2 text-sm text-[#545852] max-w-sm leading-relaxed">
              {SLEME_CONTACT.address}, Gorski kotar
            </p>
            <p className="mt-1.5 text-xs text-[#545852]">
              {SLEME_CONTACT.rating} · Dozvoljeni kućni ljubimci · Besplatan parking
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <div className="font-semibold text-[#181A18]">Navigacija</div>
            <ul className="space-y-1.5 text-[#545852]">
              <li>
                <a href="#o-kuci" className="hover:text-[#181A18] transition-colors">
                  O kući
                </a>
              </li>
              <li>
                <a href="#prostori" className="hover:text-[#181A18] transition-colors">
                  Raspored prostorija
                </a>
              </li>
              <li>
                <a href="#galerija" className="hover:text-[#181A18] transition-colors">
                  Galerija i video
                </a>
              </li>
              <li>
                <a href="#sadrzaji" className="hover:text-[#181A18] transition-colors">
                  Oprema i izleti
                </a>
              </li>
              <li>
                <a href="#rezervacija" className="hover:text-[#181A18] transition-colors">
                  Rezervacije
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <div className="font-semibold text-[#181A18]">
              Rezervacije i kontakt ({SLEME_CONTACT.hostName})
            </div>
            <div className="space-y-1.5 text-[#545852] tabular-nums">
              <div>
                <a
                  href={SLEME_CONTACT.phoneHref}
                  className="hover:text-[#181A18] transition-colors"
                >
                  Mob: {SLEME_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${SLEME_CONTACT.email}`}
                  className="hover:text-[#181A18] transition-colors"
                >
                  {SLEME_CONTACT.email}
                </a>
              </div>
              <div className="text-xs text-[#545852] pt-0.5">
                {SLEME_CONTACT.channels}
              </div>
              <div className="pt-1">
                <a
                  href={SLEME_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#2C4434] hover:underline"
                >
                  Otvori lokaciju na Google Kartama
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#545852]">
          <span>© 2026 {SLEME_CONTACT.brandName}. Sva prava pridržana.</span>
          <span>Sleme Skradsko kbr. 9 · Općina Skrad</span>
        </div>
      </div>
    </footer>
  );
}
