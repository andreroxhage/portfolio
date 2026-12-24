import localFont from 'next/font/local';
import { LightStage } from './light/LightStage';
import { AiApps } from './sections/AiApps';
import { Anonymize } from './sections/Anonymize';
import { Finale, Footer } from './sections/Finale';
import { Hero } from './sections/Hero';
import { NameThemOnce } from './sections/NameThemOnce';
import { OnYourMac } from './sections/OnYourMac';
import { Projects } from './sections/Projects';
import { Questions } from './sections/Questions';
import { WhoSaidWhat } from './sections/WhoSaidWhat';

// Special Gothic, slightly wide, Latin letters only. Its licence lies beside it.
const title = localFont({
  src: './fonts/special-gothic.woff2',
  weight: '580',
  display: 'swap',
  variable: '--font-title',
  adjustFontFallback: false,
});

// Every section has a scene with the same data-scene name in light/scenes/.
export function LandingPage() {
  return (
    <LightStage>
      <div className={`tl-page ${title.variable}`}>
        <main>
          <Hero />
          <WhoSaidWhat />
          <NameThemOnce />
          <Projects />
          <OnYourMac />
          <Anonymize />
          <AiApps />
          <Questions />
          <Finale />
        </main>
        <Footer />
      </div>
    </LightStage>
  );
}
