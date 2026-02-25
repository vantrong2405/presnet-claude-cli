import { useState, useEffect, useCallback } from 'react';
import type { Slide } from '@/types/presentation.types';
import { TOTAL_SLIDES } from '@/constants/presentation.constants';

type KeyboardKey = 'ArrowRight' | ' ' | 'ArrowLeft' | 'Escape';

interface UsePresentationReturn {
  currentSlide: Slide;
  totalSlides: number;
  direction: number;
  goToNextSlide: () => void;
  goToPrevSlide: () => void;
  goToSlide: (slide: Slide) => void;
}

export function usePresentation(): UsePresentationReturn {
  const [currentSlide, setCurrentSlide] = useState<Slide>(1);
  const [direction, setDirection] = useState(0);
  const [prevSlide, setPrevSlide] = useState(1);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev < TOTAL_SLIDES) {
        setDirection(1);
        setPrevSlide(prev);
        return (prev + 1) as Slide;
      }
      return prev;
    });
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev > 1) {
        setDirection(-1);
        setPrevSlide(prev);
        return (prev - 1) as Slide;
      }
      return prev;
    });
  }, []);

  const goToSlide = useCallback((slide: Slide) => {
    setDirection(slide > prevSlide ? 1 : -1);
    setPrevSlide(currentSlide);
    setCurrentSlide(slide);
  }, [currentSlide, prevSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key as KeyboardKey;
      if (key === 'ArrowRight' || key === ' ') {
        e.preventDefault();
        goToNextSlide();
      } else if (key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevSlide();
      } else if (key === 'Escape') {
        e.preventDefault();
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide]);

  return {
    currentSlide,
    totalSlides: TOTAL_SLIDES,
    direction,
    goToNextSlide,
    goToPrevSlide,
    goToSlide,
  };
}
