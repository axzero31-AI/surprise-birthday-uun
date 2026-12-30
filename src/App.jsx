import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BirthdayCake from './components/BirthdayCake.jsx';
import BirthdayCalendar from './components/BirthdayCalendar.jsx';
import ConfigEditor from './components/ConfigEditor.jsx';
import ConfettiCanvas from './components/ConfettiCanvas.jsx';
import FloatingCustomizeButton from './components/FloatingCustomizeButton.jsx';
import GiftReveal from './components/GiftReveal.jsx';
import FinalSurprise from './components/FinalSurprise.jsx';
import WishStarFlight from './components/WishStarFlight.jsx';
import HeroSection from './components/HeroSection.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import { fireFireworks } from './utils/fireFireworks.js';
import LoveLetter from './components/LoveLetter.jsx';
import MemoryGallery from './components/MemoryGallery.jsx';
import MusicControl from './components/MusicControl.jsx';
import MemoryFilm from './components/MemoryFilm.jsx';
import UniverseUun from './components/UniverseUun.jsx';
import ReasonsSection from './components/ReasonsSection.jsx';
import { DEFAULT_CONFIG } from './data/birthdayConfig.js';
import { fireConfetti } from './utils/fireConfetti.js';
import MusicBox from './utils/MusicBox.js';

const SLIDES = [
  { title: 'Selamat Ulang Tahun', hint: 'Ucapan spesial & kue ulang tahun' },
  { title: 'Tanggal Spesial', hint: 'Satu hari yang selalu dirayakan' },
  { title: 'Buka Kado', hint: 'Buket bunga bermakna & boneka kecil' },
  { title: 'Alasan Sayang', hint: 'Pesan kecil dari hati' },
  { title: 'Kenangan', hint: 'Album momen manis' },
  { title: 'Surat Untukmu', hint: 'Pesan dari hati' },
  { title: 'Kado Pamungkas', hint: 'Satu kejutan terakhir' },
];

export default function App() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [started, setStarted] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [musicOn, setMusicOn] = useState(false);
  const [musicLevel, setMusicLevel] = useState(0);
  const [nightMode, setNightMode] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [blowing, setBlowing] = useState(false);
  const [wish, setWish] = useState('');
  const [wishFlight, setWishFlight] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');
  const [giftOpened, setGiftOpened] = useState(false);
  const [openedFlowers, setOpenedFlowers] = useState({});
  const [openedMessages, setOpenedMessages] = useState({});
  const [allMessagesOpened, setAllMessagesOpened] = useState(false);
  const [finaleOpened, setFinaleOpened] = useState(false);
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [universeOpen, setUniverseOpen] = useState(false);

  const canvasRef = useRef(null);
  const musicRef = useRef(null);
  const blowTimerRef = useRef(null);
  const touchStartRef = useRef(null);
  const pointerGlowRef = useRef(null);
  const loopCountRef = useRef(0);

  useEffect(() => {
    musicRef.current = new MusicBox();
    return () => {
      musicRef.current?.stop();
      if (blowTimerRef.current) clearTimeout(blowTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!started || !musicOn) {
      setMusicLevel(0);
      return undefined;
    }
    let frameId;
    let lastUpdate = 0;
    loopCountRef.current = musicRef.current?.loopCount ?? 0;
    const sampleMusic = (now) => {
      if (now - lastUpdate > 55) {
        lastUpdate = now;
        const box = musicRef.current;
        setMusicLevel(box?.getLevel() ?? 0);
        if (box && box.loopCount > loopCountRef.current) {
          loopCountRef.current = box.loopCount;
          fireFireworks(canvasRef.current, 850, 0.3);
        }
      }
      frameId = requestAnimationFrame(sampleMusic);
    };
    frameId = requestAnimationFrame(sampleMusic);
    return () => cancelAnimationFrame(frameId);
  }, [musicOn, started]);

  useEffect(() => {
    if (countdown === null) return undefined;
    const timer = setTimeout(() => {
      if (countdown < 3) {
        setCountdown((value) => value + 1);
      } else {
        setCountdown(null);
        setStarted(true);
        fireFireworks(canvasRef.current, 5600);
        musicRef.current?.start();
        setMusicOn(Boolean(musicRef.current?.isPlaying));
      }
    }, 850);
    return () => clearTimeout(timer);
  }, [countdown]);

  const goToSlide = useCallback((targetSlide) => {
    if (targetSlide < 0 || targetSlide >= SLIDES.length || targetSlide === activeSlide) return;
    setSlideDirection(targetSlide > activeSlide ? 'next' : 'previous');
    setActiveSlide(targetSlide);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSlide]);

  useEffect(() => {
    if (!started) return undefined;
    const handleNavigationKey = (event) => {
      if (showEditor || (wishMade && !wish)) return;
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
      if (event.key === 'ArrowRight' && activeSlide < SLIDES.length - 1) goToSlide(activeSlide + 1);
      if (event.key === 'ArrowLeft' && activeSlide > 0) goToSlide(activeSlide - 1);
    };
    window.addEventListener('keydown', handleNavigationKey);
    return () => window.removeEventListener('keydown', handleNavigationKey);
  }, [activeSlide, goToSlide, showEditor, started, wish, wishMade]);

  const handleSwipeStart = (event) => {
    touchStartRef.current = event.touches[0].clientX;
  };

  const handleSwipeEnd = (event) => {
    if (touchStartRef.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartRef.current;
    touchStartRef.current = null;
    if (wishMade && !wish) return;
    if (Math.abs(distance) < 70) return;
    goToSlide(distance < 0 ? activeSlide + 1 : activeSlide - 1);
  };

  const movePointerGlow = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches || !pointerGlowRef.current) return;
    pointerGlowRef.current.style.transform = `translate3d(${event.clientX - 170}px, ${event.clientY - 170}px, 0)`;
    pointerGlowRef.current.style.opacity = '1';
  };

  const updateConfig = (field, value) => {
    setConfig((currentConfig) => ({ ...currentConfig, [field]: value }));
  };

  const toggleMusic = () => {
    const playing = musicRef.current.toggle();
    setMusicOn(playing);
  };

  const duckMusic = useCallback(() => musicRef.current?.fadeTo(.22, 1), []);
  const restoreMusic = useCallback(() => musicRef.current?.fadeTo(1, 1.4), []);
  const closeFilm = () => {
    window.speechSynthesis?.cancel();
    setFilmPlaying(false);
    restoreMusic();
  };

  const handleOpenSurprise = () => {
    if (countdown !== null || started) return;
    musicRef.current?.init();
    setCountdown(1);
  };

  const handleSendLove = () => fireConfetti(canvasRef.current, 1200);
  const allFlowersOpened = Object.values(openedFlowers).filter(Boolean).length === 9;
  const handleGiftOpen = () => {
    setGiftOpened(true);
    fireConfetti(canvasRef.current, 1800);
  };
  const handleOpenFlower = (index) => setOpenedFlowers((current) => ({ ...current, [index]: true }));
  const handleRevealAllFlowers = () => setOpenedFlowers(Object.fromEntries(Array.from({ length: 9 }, (_, index) => [index, true])));
  const handleToggleMessage = (index) => setOpenedMessages((current) => ({ ...current, [index]: !current[index] }));
  const handleSetAllMessages = (open) => setOpenedMessages(Object.fromEntries(config.reasons.map((_, index) => [index, open])));
  const handleOpenFinale = () => {
    setFinaleOpened(true);
    fireConfetti(canvasRef.current, 6200, ['#fef3c7', '#fbbf24', '#f59e0b', '#fff7ed', '#f9a8d4']);
  };

  const handleBlowCandles = () => {
    if (!candlesLit || wishMade) return;
    setCandlesLit(false);
    setBlowing(true);
    fireConfetti(canvasRef.current, 3200);
    blowTimerRef.current = setTimeout(() => {
      setBlowing(false);
      setWishMade(true);
    }, 2200);
  };

  const handleSaveWish = (text) => {
    setWish(text);
    setWishFlight(true);
    setCandlesLit(false);
    setWishMade(true);
    fireConfetti(canvasRef.current, 3200);
  };

  const handleRelight = () => {
    if (blowTimerRef.current) clearTimeout(blowTimerRef.current);
    blowTimerRef.current = null;
    setCandlesLit(true);
    setBlowing(false);
    setWishMade(false);
    setWish('');
    setWishFlight(false);
  };

  return (
    <>
      <ConfettiCanvas ref={canvasRef} />
      {filmPlaying && (
        <MemoryFilm
          partnerName={config.partnerName}
          wish={wish}
          polaroids={config.polaroids}
          futureLetter={config.futureLetter}
          onClose={closeFilm}
          onVoiceStart={duckMusic}
          onVoiceEnd={restoreMusic}
        />
      )}
      {universeOpen && (
        <UniverseUun
          partnerName={config.partnerName}
          polaroids={config.polaroids}
          wish={wish}
          onClose={() => setUniverseOpen(false)}
        />
      )}
      {wishFlight && <WishStarFlight onDone={() => setWishFlight(false)} />}
      {started && (
        <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-white/5" aria-hidden="true">
          <div className="h-full bg-gradient-to-r from-pink-400 via-fuchsia-300 to-amber-200 shadow-[0_0_14px_rgba(244,114,182,.8)] transition-[width] duration-700 ease-out" style={{ width: `${((activeSlide + 1) / SLIDES.length) * 100}%` }} />
        </div>
      )}

      {!started ? (
        <IntroScreen partnerName={config.partnerName} countdown={countdown} onOpen={handleOpenSurprise} />
      ) : (
        <div className={`space-theme relative min-h-screen w-full overflow-x-hidden pb-28 ${nightMode ? 'cinematic-night' : ''} ${finaleOpened ? 'future-sky-dimmed' : ''}`} onPointerMove={movePointerGlow} onPointerLeave={() => { if (pointerGlowRef.current) pointerGlowRef.current.style.opacity = '0'; }}>
          <div ref={pointerGlowRef} className="pointer-glow" aria-hidden="true" />
          <header className="sticky top-0 z-40 px-4 py-3 flex items-center justify-between max-w-5xl mx-auto">
            <MusicControl
              partnerName={config.partnerName}
              musicOn={musicOn}
              musicLevel={musicLevel}
              nightMode={nightMode}
              onToggleNight={() => setNightMode((value) => !value)}
              onToggle={toggleMusic}
            />
          </header>

          <main
            className="mx-auto flex min-h-[calc(100svh-10.5rem)] max-w-5xl items-center px-5 pb-5 pt-7 sm:min-h-[calc(100svh-11rem)]"
            onTouchStart={handleSwipeStart}
            onTouchEnd={handleSwipeEnd}
          >
            <div key={activeSlide} className={`slide-page slide-page-${slideDirection} w-full`}>
              <div className="mb-5 text-center">
                <p className="mt-1 text-sm text-pink-100/50">{SLIDES[activeSlide].hint}</p>
              </div>
              {activeSlide === 0 && (
                <div className="space-y-8">
                  <HeroSection config={config} onSendLove={handleSendLove} />
                  <BirthdayCake
                    candlesLit={candlesLit}
                    wishMade={wishMade}
                    blowing={blowing}
                    wish={wish}
                    musicLevel={musicLevel}
                    onBlowCandles={handleBlowCandles}
                    onSaveWish={handleSaveWish}
                    onRelight={handleRelight}
                  />
                </div>
              )}
              {activeSlide === 1 && <BirthdayCalendar />}
              {activeSlide === 2 && (
                <GiftReveal
                  isOpen={giftOpened}
                  openedFlowers={openedFlowers}
                  onOpen={handleGiftOpen}
                  onOpenFlower={handleOpenFlower}
                  onRevealAllFlowers={handleRevealAllFlowers}
                />
              )}
              {activeSlide === 3 && (
                <ReasonsSection
                  reasons={config.reasons}
                  flippedCards={openedMessages}
                  onToggleCard={handleToggleMessage}
                  onSetAllCards={handleSetAllMessages}
                  onAllMessagesOpened={() => setAllMessagesOpened(true)}
                />
              )}
              {activeSlide === 4 && <MemoryGallery polaroids={config.polaroids} />}
              {activeSlide === 5 && <LoveLetter text={config.letterText} senderName={config.senderName} onVoiceStart={duckMusic} onVoiceEnd={restoreMusic} />}
              {activeSlide === 6 && (
                <FinalSurprise
                  partnerName={config.partnerName}
                  wishSaved={Boolean(wish.trim())}
                  wish={wish}
                  futureLetter={config.futureLetter}
                  polaroids={config.polaroids}
                  flowersOpened={allFlowersOpened}
                  messagesOpened={allMessagesOpened}
                  isOpened={finaleOpened}
                  musicLevel={musicLevel}
                  onVoiceStart={duckMusic}
                  onVoiceEnd={restoreMusic}
                  onPlayFilm={() => setFilmPlaying(true)}
                  onPlayUniverse={() => setUniverseOpen(true)}
                  onOpen={handleOpenFinale}
                />
              )}
            </div>
          </main>

          <nav aria-label="Navigasi kejutan" className="slide-navigation mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 pb-5">
            <button type="button" onClick={() => goToSlide(activeSlide - 1)} disabled={activeSlide === 0} className="slide-nav-button">
              <ChevronLeft className="h-4 w-4" /><span className="hidden sm:inline">Sebelumnya</span>
            </button>
            <div className="flex items-center gap-2" aria-label={`Slide ${activeSlide + 1} dari ${SLIDES.length}`}>
              {SLIDES.map((slide, index) => (
                <button key={slide.title} type="button" aria-label={`Buka slide ${index + 1}: ${slide.title}`} aria-current={activeSlide === index ? 'step' : undefined} onClick={() => goToSlide(index)} className={`slide-dot ${activeSlide === index ? 'slide-dot-active' : ''}`} />
              ))}
            </div>
            <button type="button" onClick={() => goToSlide(activeSlide === SLIDES.length - 1 ? 0 : activeSlide + 1)} className="slide-nav-button slide-nav-next">
              <span>{activeSlide === SLIDES.length - 1 ? 'Ulangi' : 'Lanjut'}</span><ChevronRight className="h-4 w-4" />
            </button>
          </nav>

          <FloatingCustomizeButton onClick={() => setShowEditor(true)} />
          {showEditor && (
            <ConfigEditor
              config={config}
              onChange={updateConfig}
              onClose={() => setShowEditor(false)}
            />
          )}
        </div>
      )}
    </>
  );
}
