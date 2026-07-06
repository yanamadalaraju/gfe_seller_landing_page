import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Star, TrendingUp, ShieldCheck, Globe2, X, Pause } from 'lucide-react';
import { FLOATING_ICONS } from '../constants';
import { scrollToContact } from '../utils/scroll';

// Import your video and image from assets
import heroVideo from '../assets/9.mp4';
import heroImage from '../assets/export.jpg';

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openVideo = useCallback(() => {
    setVideoOpen(true);
    setIsPlaying(true);
    setIsLoading(true);
    // Play video when modal opens
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(error => {
          console.log('Autoplay failed:', error);
          setIsPlaying(false);
        });
      }
    }, 100);
  }, []);

  const closeVideo = useCallback(() => {
    setVideoOpen(false);
    setIsPlaying(false);
    setIsLoading(true);
    // Pause video when closing
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  }, [isPlaying]);

  // Handle video load
  const handleVideoLoaded = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Handle video error
  const handleVideoError = useCallback(() => {
    setIsLoading(false);
    console.error('Video failed to load');
  }, []);

  // Handle video end
  const handleVideoEnd = useCallback(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideo();
      if (e.key === ' ' && videoOpen) {
        e.preventDefault();
        togglePlay();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [videoOpen, closeVideo, togglePlay]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden gradient-mesh pt-28 pb-20 lg:pt-36 lg:pb-28"
      aria-label="Hero"
    >
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.35]" />
      {/* Glow blobs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-10 h-80 w-80 rounded-full bg-accent-400/15 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-soft ring-1 ring-brand-100 backdrop-blur"
            >
              <span className="flex h-2 w-2 rounded-full bg-brand-500" />
              Trusted by 250,000+ sellers worldwide
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Sell Your Products to{' '}
              <span className="gradient-text">Global Buyers</span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } },
              }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600"
            >
              Join the world's leading export marketplace. Connect with verified
              importers, respond to real-time RFQs, and unlock shipment
              intelligence to grow your cross-border sales.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <button type="button" onClick={scrollToContact} className="btn-primary group">
                Become a Seller
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button type="button" onClick={openVideo} className="btn-secondary group">
                <Play className="h-4 w-4 text-brand-600" />
                Watch Demo
              </button>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.6, delay: 0.35 } },
              }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-600" />
                Verified buyers only
              </span>
              <span className="flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-brand-600" />
                190+ countries
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-brand-600" />
                4.9/5 seller rating
              </span>
            </motion.div>
          </motion.div>

          {/* Right: clickable image with play button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-lg"
          >
            <HeroImage onPlay={openVideo} />
          </motion.div>
        </div>
      </div>

      {/* Video modal with local video */}
      <VideoModal 
        open={videoOpen} 
        onClose={closeVideo} 
        isPlaying={isPlaying}
        isLoading={isLoading}
        togglePlay={togglePlay}
        videoRef={videoRef}
        onLoaded={handleVideoLoaded}
        onError={handleVideoError}
        onEnded={handleVideoEnd}
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Clickable hero image with play button                               */
/* ------------------------------------------------------------------ */
function HeroImage({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="relative aspect-square">
      <motion.button
        type="button"
        onClick={onPlay}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="group relative h-full w-full overflow-hidden rounded-3xl shadow-2xl shadow-brand-600/30 ring-1 ring-slate-200/60"
        aria-label="Play video: See how TradeBridge works"
      >
        {/* Image from assets */}
        <img
          src={heroImage}
          alt="TradeBridge seller platform preview"
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            // Fallback if image fails to load
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop';
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />

        {/* Play button */}
        <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-2xl backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
          <Play className="relative h-8 w-8 fill-brand-600 text-brand-600 transition-transform duration-300 group-hover:scale-110" />
        </span>

        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
              <Globe2 className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-bold">Watch the 2-min demo</span>
          </div>
        </div>
      </motion.button>

      {/* Floating mini-cards */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -left-2 top-12 rounded-2xl bg-white p-3 shadow-card ring-1 ring-slate-200/70 sm:-left-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">+38% Orders</div>
            <div className="text-[10px] text-slate-500">This quarter</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -right-2 bottom-16 rounded-2xl bg-white p-3 shadow-card ring-1 ring-slate-200/70 sm:-right-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50">
            <ShieldCheck className="h-5 w-5 text-brand-600" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">Verified Buyer</div>
            <div className="text-[10px] text-slate-500">New RFQ received</div>
          </div>
        </div>
      </motion.div>

      {/* Floating icons */}
      {FLOATING_ICONS.map((fi) => (
        <motion.div
          key={fi.id}
          animate={{ y: [0, -12, 0], opacity: [0.7, 1, 0.7] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: fi.delay,
          }}
          className={`absolute ${fi.className} hidden sm:block`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-card ring-1 ring-slate-200/70">
            <fi.icon className="h-5 w-5 text-brand-600" />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Video modal with local video                                       */
/* ------------------------------------------------------------------ */
interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  togglePlay: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  onLoaded: () => void;
  onError: () => void;
  onEnded: () => void;
}

function VideoModal({ 
  open, 
  onClose, 
  isPlaying, 
  isLoading,
  togglePlay,
  videoRef,
  onLoaded,
  onError,
  onEnded
}: VideoModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="TradeBridge demo video"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />

          {/* Modal content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Video container */}
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10">
              {/* Loading indicator */}
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
                </div>
              )}

              <video
                ref={videoRef}
                className="h-full w-full"
                controls={false}
                playsInline
                onClick={togglePlay}
                onLoadedData={onLoaded}
                onError={onError}
                onEnded={onEnded}
                poster={heroImage}
              >
                <source src={heroVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Custom play/pause overlay */}
              {!isPlaying && !isLoading && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/40"
                  aria-label="Play video"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-2xl backdrop-blur transition-transform hover:scale-110">
                    <Play className="h-10 w-10 fill-brand-600 text-brand-600" />
                  </div>
                </button>
              )}

              {/* Control bar - bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      className="text-white hover:text-white/80 transition-colors"
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6" />
                      )}
                    </button>
                    <span className="text-sm text-white/80">
                      {isLoading ? 'Loading...' : isPlaying ? 'Playing...' : 'Paused'}
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}