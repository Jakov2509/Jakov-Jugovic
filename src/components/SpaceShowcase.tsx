import { useState } from 'react';
import { SLEME_SPACES, type VillaSpace } from '../data/villaData';
import { VillaImage } from './VillaImage';

type SpaceFilter = 'sve' | VillaSpace['category'];

const FILTER_OPTIONS: { id: SpaceFilter; label: string }[] = [
  { id: 'sve', label: 'Sve cjeline' },
  { id: 'prizemlje', label: 'Prizemlje' },
  { id: 'kat', label: '1. kat' },
  { id: 'eksterijer', label: 'Kupka i druženje' },
];

export function SpaceShowcase() {
  const [filter, setFilter] = useState<SpaceFilter>('sve');
  const [selectedId, setSelectedId] = useState<string>(SLEME_SPACES[0].id);

  const visibleSpaces =
    filter === 'sve'
      ? SLEME_SPACES
      : SLEME_SPACES.filter((space) => space.category === filter);

  const activeSpace =
    visibleSpaces.find((s) => s.id === selectedId) ?? visibleSpaces[0];

  const handleFilterChange = (nextFilter: SpaceFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'sve'
        ? SLEME_SPACES
        : SLEME_SPACES.filter((space) => space.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="prostori"
      className="py-16 sm:py-24 border-t border-[#E4E2DC] bg-[#F0EFEA]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4E2DC]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#545852]">Raspored i prostori</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#181A18] tracking-tight [text-wrap:balance]">
              Prizemlje, kat, drvena kupka i prostor za druženje
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtriraj prostore kuće"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E5DE] rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2C4434] ${
                    isActive
                      ? 'bg-white text-[#181A18] shadow-xs'
                      : 'text-[#545852] hover:text-[#181A18]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Numbered list of spaces */}
          <div className="lg:col-span-5 divide-y divide-[#E4E2DC] border-b border-[#E4E2DC]">
            {visibleSpaces.map((space) => {
              const isSelected = activeSpace?.id === space.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedId(space.id)}
                  className={`w-full text-left py-5 px-4 transition-colors cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-[#2C4434] ${
                    isSelected
                      ? 'bg-white border border-[#E4E2DC]'
                      : 'hover:bg-white/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-semibold text-[#181A18]">
                      <span className="font-editorial text-xl text-[#2C4434] mr-2 tabular-nums">
                        {space.number}
                      </span>
                      {space.title}
                    </h3>
                    <span className="text-xs font-medium text-[#545852] tabular-nums whitespace-nowrap shrink-0">
                      {space.area}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#545852]">
                    <span>{space.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{space.capacity}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Space Detailed View */}
          {activeSpace && (
            <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl overflow-hidden">
              <div className="aspect-[4/3] sm:aspect-[16/10] bg-[#ECEAE4] overflow-hidden">
                <VillaImage
                  src={activeSpace.image}
                  alt={activeSpace.imageAlt}
                  title={activeSpace.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#545852]">
                  <span>{activeSpace.categoryLabel}</span>
                  <span className="tabular-nums">
                    {activeSpace.area} · {activeSpace.capacity}
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#181A18]">
                  {activeSpace.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-[#545852]">
                  {activeSpace.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#E4E2DC] grid grid-cols-1 gap-y-2.5 text-sm text-[#181A18]">
                  {activeSpace.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2C4434] shrink-0"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
