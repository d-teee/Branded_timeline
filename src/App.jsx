import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollToPlugin from 'gsap/ScrollToPlugin';

import ThemeProvider from './components/ThemeProvider/ThemeProvider';
import Hero from './components/Hero/Hero';
import NavBar from './components/NavBar/NavBar';
import Timeline from './components/Timeline/Timeline';
import Footer from './components/Footer/Footer';
import LottiePlayer from './components/LottiePlayer/LottiePlayer';

import config from './config/site.config';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function App() {
  const { theme, hero, navigation, entries, footer, globalBackground } = config;
  const animationSetting = theme.animations;

  return (
    <ThemeProvider config={config}>
      <div style={{ position: 'relative', minHeight: '100vh' }}>

        {/* Global ambient background behind the timeline */}
        {globalBackground?.type && globalBackground.type !== 'none' && globalBackground.src && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            {globalBackground.type === 'lottie' && (
              <LottiePlayer
                src={globalBackground.src}
                mode="background"
                loop={globalBackground.loop !== false}
                autoplay={globalBackground.autoplay !== false}
                speed={globalBackground.speed || 1}
              />
            )}
            {globalBackground.type === 'image' && (
              <img
                src={globalBackground.src}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            {globalBackground.type === 'video' && (
              <video
                src={globalBackground.src}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>
        )}

        {/* Page content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <NavBar navigation={navigation} animationSetting={animationSetting} />
          <main>
            <Hero hero={hero} animationSetting={animationSetting} />
            <Timeline entries={entries} animationSetting={animationSetting} />
          </main>
          <Footer footer={footer} />
        </div>

      </div>
    </ThemeProvider>
  );
}
