/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AmenitiesAndLocation } from './components/AmenitiesAndLocation';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpaceShowcase } from './components/SpaceShowcase';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#181A18]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SpaceShowcase />
        <GallerySection />
        <AmenitiesAndLocation />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
