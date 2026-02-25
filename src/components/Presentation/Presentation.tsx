import { AnimatePresence, motion } from 'framer-motion';
import { usePresentation } from '@/hooks/usePresentation';
import { Slide1Hero } from './Slide1Hero';
import { Slide2WhatIs } from './Slide2WhatIs';
import { Slide3Comparison } from './Slide5Comparison';
import { Slide4MCP } from './Slide4MCP';
import { Slide4Commands } from './Slide4Commands';
import { Slide4Skills } from './Slide4Skills';
import { Slide4Rules } from './Slide4Rules';
import { Slide4Agents } from './Slide4Agents';
import { Slide4Hooks } from './Slide4Hooks';
import { Slide5Commands as Slide10Commands } from './Slide3Commands';
import { Slide6Config as Slide11Config } from './Slide6Config';
import { Slide7DemoVideos as Slide12DemoVideos } from './Slide7DemoVideos';
import { Slide8ThankYou as Slide13ThankYou } from './Slide8ThankYou';

// Slide transition variants - smooth fade without white flash
const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 50 : -50,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction < 0 ? 50 : -50,
    scale: 0.98,
  }),
};

// Firefly particles data
const fireflies = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 3 + 2,
  delay: Math.random() * 2,
}));

function Fireflies() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {fireflies.map((fly) => (
        <motion.div
          key={fly.id}
          className="absolute rounded-full bg-primary"
          style={{
            left: `${fly.x}%`,
            top: `${fly.y}%`,
            width: fly.size,
            height: fly.size,
            boxShadow: '0 0 10px 2px rgba(217, 121, 87, 0.4), 0 0 20px 5px rgba(217, 121, 87, 0.2)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, -5, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: fly.duration,
            delay: fly.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function AmbientGlow() {
  return (
    <>
      {/* Top right glow */}
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px]"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      {/* Bottom left glow */}
      <motion.div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
      {/* Center subtle glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />
    </>
  );
}

export function Presentation() {
  const { currentSlide, goToNextSlide, goToPrevSlide, totalSlides, direction } = usePresentation();

  const renderSlide = () => {
    const props = {
      goToPrev: goToPrevSlide,
      goToNext: goToNextSlide,
      currentSlide,
      totalSlides,
    };

    switch (currentSlide) {
      case 1:
        return <Slide1Hero {...props} />;
      case 2:
        return <Slide2WhatIs {...props} />;
      case 3:
        return <Slide3Comparison {...props} />;
      case 4:
        return <Slide4MCP {...props} />;
      case 5:
        return <Slide4Commands {...props} />;
      case 6:
        return <Slide4Skills {...props} />;
      case 7:
        return <Slide4Rules {...props} />;
      case 8:
        return <Slide4Agents {...props} />;
      case 9:
        return <Slide4Hooks {...props} />;
      case 10:
        return <Slide10Commands {...props} />;
      case 11:
        return <Slide11Config {...props} />;
      case 12:
        return <Slide12DemoVideos {...props} />;
      case 13:
        return <Slide13ThankYou {...props} />;
      default:
        return <Slide1Hero {...props} />;
    }
  };

  return (
    <div className="presentation-container relative w-screen h-screen bg-background-dark overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute inset-0 -z-10">
        <AmbientGlow />
        <Fireflies />
      </div>

      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.35,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute inset-0"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
