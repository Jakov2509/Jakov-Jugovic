import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#o-kuci', label: 'O kući' },
  { href: '#prostori', label: 'Raspored' },
  { href: '#galerija', label: 'Galerija' },
  { href: '#sadrzaji', label: 'Oprema i izleti' },
  { href: '#rezervacija', label: 'Rezervacija' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#vrh"
          className="font-editorial text-2xl font-semibold tracking-tight text-[#181A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2C4434] rounded-sm"
        >
          Kuća za odmor Sleme
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Glavna navigacija"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#545852]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#181A18] hover:underline underline-offset-4 decoration-[#2C4434]/50 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2C4434] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rezervacija"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#2C4434] hover:bg-[#213428] transition-colors rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4434]"
          >
            Pošalji upit
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Zatvori izbornik' : 'Otvori izbornik'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4E2DC] text-[#181A18] hover:bg-[#F0EFEA] transition-colors focus-visible:outline-2 focus-visible:outline-[#2C4434]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[#E4E2DC] bg-[#F8F8F6] px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 text-base font-medium text-[#181A18] hover:bg-[#F0EFEA] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#rezervacija"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-medium text-white bg-[#2C4434] hover:bg-[#213428] rounded-lg transition-colors"
            >
              Pošalji upit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
