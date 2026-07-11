import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrackSection } from './components/TrackSection';
import { MentorSection } from './components/MentorSection';
import { ConversionSection } from './components/ConversionSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-base">
      <Header />
      <main>
        <HeroSection />
        <TrackSection />
        <MentorSection />
        <ConversionSection />
      </main>
      <Footer />
    </div>
  );
}
