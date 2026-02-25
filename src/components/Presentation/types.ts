export interface SlideProps {
  goToPrev: () => void;
  goToNext: () => void;
  currentSlide?: number;
  totalSlides?: number;
}
