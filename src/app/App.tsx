import { Toaster } from './components/ui/sonner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { Clients } from './components/Clients';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Privacy } from './components/Privacy';
import { Footer } from './components/Footer';
import { Cursor } from './components/Cursor';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CookieBanner } from './components/CookieBanner';

export default function App() {
  return (
    <div className="min-h-screen text-white lg:cursor-none" style={{ background: 'var(--color-midnight-canvas)', color: 'var(--color-frost-glow)' }}>
      <ScrollProgress />
      <Cursor />
      <FloatingWhatsApp />
      <CookieBanner />
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <Pricing />
      <Clients />
      <FAQ />
      <Contact />
      <Privacy />
      <Footer />
      <Toaster
        theme="dark"
        position="bottom-left"
        toastOptions={{
          style: {
            background: '#111111',
            border: '1px solid #1F1F1F',
            color: '#FFFFFF',
          },
        }}
      />
    </div>
  );
}
