import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { SLEME_CONTACT } from '../data/villaData';

interface SubmittedInquiry {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  adults: number;
  children: number;
  withPet: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  message: string;
}

const STORAGE_KEY = 'sleme_last_inquiry';

function formatCroatianDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}.${m}.${y}.`;
}

function calculateNights(startIso: string, endIso: string): number {
  if (!startIso || !endIso || endIso <= startIso) return 0;
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function BookingSection() {
  const todayIso = '2026-12-13';
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [adults, setAdults] = useState(4);
  const [children, setChildren] = useState(2);
  const [withPet, setWithPet] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubmittedInquiry;
        if (parsed && parsed.checkIn && parsed.checkOut) {
          setSubmitted(parsed);
        }
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const nightsCount = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!checkIn) {
      nextErrors.checkIn = 'Odaberite datum dolaska.';
    }
    if (!checkOut) {
      nextErrors.checkOut = 'Odaberite datum odlaska.';
    } else if (checkIn && checkOut <= checkIn) {
      nextErrors.checkOut = 'Datum odlaska mora biti nakon datuma dolaska.';
    }

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Unesite ime i prezime.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Unesite ispravnu adresu e-pošte.';
    }
    if (phone.trim().length < 6) {
      nextErrors.phone = 'Unesite kontakt broj telefona.';
    }
    if (adults + children > 10) {
      nextErrors.guests = 'Maksimalan kapacitet kuće je 10 osoba.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const inquiry: SubmittedInquiry = {
      reference: `SL-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      adults,
      children,
      withPet,
      checkIn,
      checkOut,
      nights: nightsCount,
      message: message.trim(),
    };

    setSubmitted(inquiry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
    } catch {
      // ignore
    }
  };

  const resetInquiry = () => {
    setSubmitted(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const buildMailtoHref = (inq: SubmittedInquiry) => {
    const subject = encodeURIComponent(
      `Upit za rezervaciju - Kuća za odmor Sleme (${formatCroatianDate(inq.checkIn)} - ${formatCroatianDate(inq.checkOut)})`
    );
    const body = encodeURIComponent(
      `Pozdrav Davorine,\n\nŠaljem upit za boravak u Kući za odmor „Sleme“:\n- Željeni termin: ${formatCroatianDate(inq.checkIn)} – ${formatCroatianDate(inq.checkOut)} (${inq.nights} noćenja)\n- Broj osoba: ${inq.adults} odraslih, ${inq.children} djece\n- Kućni ljubimac: ${inq.withPet ? 'Da' : 'Ne'}\n- Ime i prezime: ${inq.fullName}\n- Telefon: ${inq.phone}\n- E-pošta: ${inq.email}\n${inq.message ? `- Napomena: ${inq.message}\n` : ''}\nHvala!`
    );
    return `mailto:${SLEME_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = (inq: SubmittedInquiry) => {
    const text = encodeURIComponent(
      `Pozdrav Davorine, zanima nas boravak u Kući za odmor Sleme u terminu od ${formatCroatianDate(inq.checkIn)} do ${formatCroatianDate(inq.checkOut)} (${inq.nights} noćenja), za ${inq.adults} odraslih i ${inq.children} djece${inq.withPet ? ' (s kućnim ljubimcem)' : ''}.${inq.message ? ` Napomena: ${inq.message}` : ''}`
    );
    return `${SLEME_CONTACT.whatsappHref}?text=${text}`;
  };

  return (
    <section id="rezervacija" className="py-16 sm:py-24 border-t border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E2DC]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#545852]">
              Rezervacije i kontakt
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181A18] tracking-tight [text-wrap:balance]">
              Pošaljite upit za željeni termin izravno domaćinu
            </h2>
          </div>

          <p className="text-sm text-[#545852] max-w-md">
            Cijena boravka i raspoloživost dogovaraju se izravno s vlasnikom ovisno o terminu, broju noćenja i broju osoba.
          </p>
        </div>

        {/* Direct Host Contact Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <a
            href={SLEME_CONTACT.phoneHref}
            className="bg-white border border-[#E4E2DC] hover:border-[#2C4434] rounded-xl p-5 flex items-center gap-4 transition-colors"
          >
            <span className="w-11 h-11 rounded-lg bg-[#F0EFEA] text-[#2C4434] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs text-[#545852]">
                Mobitel · {SLEME_CONTACT.hostName}
              </div>
              <div className="mt-0.5 text-base font-semibold text-[#181A18] tabular-nums">
                {SLEME_CONTACT.phoneDisplay}
              </div>
            </div>
          </a>

          <a
            href={`mailto:${SLEME_CONTACT.email}`}
            className="bg-white border border-[#E4E2DC] hover:border-[#2C4434] rounded-xl p-5 flex items-center gap-4 transition-colors"
          >
            <span className="w-11 h-11 rounded-lg bg-[#F0EFEA] text-[#2C4434] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-[#545852]">E-pošta za rezervacije</div>
              <div className="mt-0.5 text-base font-semibold text-[#181A18] truncate">
                {SLEME_CONTACT.email}
              </div>
            </div>
          </a>

          <a
            href={SLEME_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-[#E4E2DC] hover:border-[#2C4434] rounded-xl p-5 flex items-center gap-4 transition-colors"
          >
            <span className="w-11 h-11 rounded-lg bg-[#F0EFEA] text-[#2C4434] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs text-[#545852]">Brze poruke</div>
              <div className="mt-0.5 text-base font-semibold text-[#181A18]">
                WhatsApp · Viber · Messenger
              </div>
            </div>
          </a>
        </div>

        {/* 2-Column Booking Summary Info + Inquiry Form */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Useful Info Before Booking */}
          <div className="lg:col-span-5 bg-[#F0EFEA]/70 border border-[#E4E2DC] rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#181A18]">
                Što je uključeno u boravak
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545852]">
                Navedite datume koji vas zanimaju i broj osoba, a Davorin će vam povratno potvrditi slobodne termine i poslati ponudu.
              </p>
            </div>

            <div className="border-t border-[#DFDDD6] pt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#545852]">Kapacitet objekta</span>
                <span className="font-medium text-[#181A18] tabular-nums">
                  Do 10 osoba (4 sobe)
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#545852]">Vanjska drvena kupka</span>
                <span className="font-medium text-[#181A18]">
                  U ponudi cijelu godinu
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#545852]">Objekt za druženje</span>
                <span className="font-medium text-[#181A18]">
                  Kamin, roštilj, peka, drva
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#545852]">Kućni ljubimci</span>
                <span className="font-medium text-[#181A18]">Dozvoljeni</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#545852]">Parking</span>
                <span className="font-medium text-[#181A18]">
                  Besplatan za više vozila
                </span>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form with Custom Date Selection */}
          <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#2C4434]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Sažetak upita je spreman</span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl font-medium text-[#181A18]">
                    Hvala vam, {submitted.fullName}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#545852]">
                    Upit oznake{' '}
                    <span className="font-semibold text-[#181A18] tabular-nums">
                      {submitted.reference}
                    </span>{' '}
                    je pripremljen. Možete ga odmah poslati domaćinu Davorinu putem WhatsAppa ili e-pošte jednim klikom.
                  </p>
                </div>

                <div className="border-y border-[#E4E2DC] py-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#545852]">Željeni termin</span>
                    <span className="font-medium text-[#181A18] tabular-nums">
                      {formatCroatianDate(submitted.checkIn)} –{' '}
                      {formatCroatianDate(submitted.checkOut)} ({submitted.nights} noći)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#545852]">Broj osoba</span>
                    <span className="font-medium text-[#181A18] tabular-nums">
                      {submitted.adults} odraslih
                      {submitted.children > 0
                        ? `, ${submitted.children} djece`
                        : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#545852]">Kućni ljubimac</span>
                    <span className="font-medium text-[#181A18]">
                      {submitted.withPet ? 'Da' : 'Ne'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsappHref(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2C4434] hover:bg-[#213428] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Pošalji na WhatsApp</span>
                  </a>

                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#181A18] border border-[#D8D5CD] hover:border-[#2C4434] rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Pošalji e-poštom</span>
                  </a>

                  <button
                    type="button"
                    onClick={resetInquiry}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#545852] hover:text-[#181A18] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Izmijeni upit</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-editorial text-2xl font-medium text-[#181A18]">
                    Upit za boravak
                  </h3>
                  <p className="mt-1 text-xs text-[#545852]">
                    Unesite željene datume dolaska i odlaska te kontakt podatke.
                  </p>
                </div>

                {/* Date inputs for requested stay */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-checkin"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Željeni datum dolaska
                    </label>
                    <input
                      id="booking-checkin"
                      type="date"
                      min={todayIso}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors tabular-nums"
                    />
                    {errors.checkIn && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.checkIn}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-checkout"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Željeni datum odlaska
                    </label>
                    <input
                      id="booking-checkout"
                      type="date"
                      min={checkIn || todayIso}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors tabular-nums"
                    />
                    {errors.checkOut && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.checkOut}</p>
                    )}
                  </div>
                </div>

                {nightsCount > 0 && (
                  <div className="text-xs font-medium text-[#2C4434] bg-[#F0EFEA] rounded-lg px-3.5 py-2 tabular-nums">
                    Odabrani boravak: {formatCroatianDate(checkIn)} –{' '}
                    {formatCroatianDate(checkOut)} ({nightsCount}{' '}
                    {nightsCount === 1 ? 'noćenje' : 'noćenja'})
                  </div>
                )}

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-[#181A18] mb-1.5"
                  >
                    Ime i prezime
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Vaše ime i prezime"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Adresa e-pošte
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ime@primjer.hr"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Broj mobitela
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="091 / 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-adults"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Odrasli
                    </label>
                    <select
                      id="booking-adults"
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-children"
                      className="block text-sm font-medium text-[#181A18] mb-1.5"
                    >
                      Djeca
                    </label>
                    <select
                      id="booking-children"
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors tabular-nums"
                    >
                      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {errors.guests && (
                  <p className="text-xs text-[#B91C1C]">{errors.guests}</p>
                )}

                <label className="flex items-center gap-3 text-sm text-[#181A18] cursor-pointer select-none py-1">
                  <input
                    type="checkbox"
                    checked={withPet}
                    onChange={(e) => setWithPet(e.target.checked)}
                    className="w-4 h-4 accent-[#2C4434] rounded"
                  />
                  <span>Dolazimo s kućnim ljubimcem (dozvoljeni u objektu)</span>
                </label>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-sm font-medium text-[#181A18] mb-1.5"
                  >
                    Fleksibilni termini ili dodatne napomene (neobavezno)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Primjer: odgovara nam i vikend nakon, trebamo putni krevetić ili pripremu drvene kupke..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border border-[#D8D5CD] rounded-lg focus:outline-none focus:border-[#2C4434] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-medium text-white bg-[#2C4434] hover:bg-[#213428] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C4434]"
                >
                  Pripremi upit za rezervaciju
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
