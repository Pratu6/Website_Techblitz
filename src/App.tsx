import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CareersSection } from './components/CareersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { HERO_BACKDROP_IMAGE, type ServiceCategoryId } from './data/siteData';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const stored = localStorage.getItem('tb-theme');
      return stored === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<'all' | ServiceCategoryId>(
    'all'
  );
  const [activeInsightId, setActiveInsightId] = useState<string | null>(null);
  const [prefilledService, setPrefilledService] = useState('');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const { scrollYProgress } = useScroll();
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tb-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const scrollToContactWith = (serviceTitle: string, messageText: string) => {
    setPrefilledService(serviceTitle);
    setPrefilledMessage(messageText);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestService = (serviceTitle: string, subServices: string[]) => {
    const msg =
      subServices.length > 0
        ? `I am interested in ${serviceTitle}: ${subServices.join(', ')}.`
        : `I would like to discuss ${serviceTitle} for our team.`;
    scrollToContactWith(serviceTitle, msg);
  };

  const handleApplyRole = (roleTitle: string) => {
    scrollToContactWith('Careers', `I would like to apply for the ${roleTitle} position.`);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fixed Transparent Photographic Home Wallpaper: Deeper Darks + Brighter Architectural Lights */}
      <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none bg-[#03040d]" aria-hidden="true">
        {!heroImgFailed && (
          <motion.img
            src={HERO_BACKDROP_IMAGE.src}
            alt={HERO_BACKDROP_IMAGE.alt}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            style={{ scale: bgScale }}
            className="h-full w-full object-cover object-center will-change-transform brightness-[0.82] contrast-[1.28] saturate-[1.28]"
          />
        )}
      </div>

      {/* Crisp Dark Vignette + Subtle Luminous Highlight Scrim (avoids milky haze while ensuring text contrast) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 pointer-events-none transition-colors duration-300 bg-gradient-to-b from-white/75 via-[#f4f5fb]/72 to-[#eceef8]/85 dark:from-[#040511]/68 dark:via-[#050716]/42 dark:to-[#040511]/82"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 pointer-events-none hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 24% 44%, rgba(4, 5, 16, 0.56) 0%, transparent 72%), radial-gradient(ellipse 45% 40% at 72% 38%, rgba(255, 10, 92, 0.14) 0%, transparent 65%)',
        }}
      />
      <div className="wallpaper-backdrop opacity-20 dark:opacity-25 mix-blend-soft-light" aria-hidden="true" />
      <div className="wallpaper-grid opacity-55" aria-hidden="true" />

      <Navbar
        onSelectServiceCategory={(catId) => setSelectedServiceCategory(catId)}
        onSelectInsight={(insightId) => setActiveInsightId(insightId)}
      />

      <main>
        <HeroSection
          onExploreServices={() =>
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
          }
          onContactClick={() =>
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }
          onSelectServiceCategory={(catId) => setSelectedServiceCategory(catId)}
        />

        <ServicesSection
          selectedCategory={selectedServiceCategory}
          onSelectCategory={setSelectedServiceCategory}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onRequestService={handleRequestService}
        />

        <InsightsSection
          activeInsightId={activeInsightId}
          onSelectInsight={setActiveInsightId}
          onRequestInsightFollowup={scrollToContactWith}
        />

        <CareersSection onApplyRole={handleApplyRole} />

        <AboutSection />

        <ContactSection
          prefilledService={prefilledService}
          prefilledMessage={prefilledMessage}
        />

        <ReviewsSection />
      </main>

      <Footer />
    </div>
  );
}
