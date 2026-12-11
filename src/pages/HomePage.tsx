import React, { lazy, Suspense, useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { CustomerReviewsSection } from '../components/CustomerReviewsSection';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { FoodCourtSection } from '../components/FoodCourtSection';
import { Footer } from '../components/Footer';
import { GallerySection } from '../components/GallerySection';
import { GamesSection } from '../components/GamesSection';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ProprietorMessage } from '../components/ProprietorMessage';
import type { GalleryPhoto, GameId } from '../types';

const BookingModal = lazy(() =>
  import('../components/BookingModal').then((mod) => ({ default: mod.BookingModal }))
);

const LightboxModal = lazy(() =>
  import('../components/LightboxModal').then((mod) => ({ default: mod.LightboxModal }))
);

export const HomePage: React.FC = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedGameId, setSelectedGameId] = useState<GameId>('box-cricket');
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number | null;
  }>({
    photos: [],
    index: null,
  });

  const handleOpenBooking = (gameId: GameId = 'box-cricket') => {
    setSelectedGameId(gameId);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090B0D] text-white">
      <Header onBookNow={() => handleOpenBooking('box-cricket')} />

      <main>
        <HeroSection onBookGame={() => handleOpenBooking('box-cricket')} />
        <AboutSection />
        <ProprietorMessage />
        <GamesSection onSelectGame={(gameId) => handleOpenBooking(gameId)} />
        <FoodCourtSection />
        <GallerySection
          onOpenLightbox={(photos, startIndex) =>
            setLightboxState({ photos, index: startIndex })
          }
        />
        <CustomerReviewsSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />

      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            key={selectedGameId}
            isOpen={bookingOpen}
            initialGameId={selectedGameId}
            onClose={() => setBookingOpen(false)}
          />
        </Suspense>
      )}

      {lightboxState.index !== null && (
        <Suspense fallback={null}>
          <LightboxModal
            photos={lightboxState.photos}
            currentIndex={lightboxState.index}
            onClose={() => setLightboxState({ photos: [], index: null })}
            onNavigate={(nextIndex) =>
              setLightboxState((prev) => ({ ...prev, index: nextIndex }))
            }
          />
        </Suspense>
      )}
    </div>
  );
};
