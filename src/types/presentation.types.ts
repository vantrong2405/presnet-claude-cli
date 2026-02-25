export type Slide = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

export interface SlideState {
  currentSlide: Slide;
  totalSlides: number;
}

export interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  children?: FileNode[];
  isExpanded?: boolean;
  path: string;
}

export interface Tab {
  id: string;
  name: string;
  path: string;
  isActive: boolean;
}

export interface TerminalLine {
  type: 'command' | 'success' | 'info' | 'warning' | 'prompt' | 'user' | 'assistant';
  content: string;
}

export interface SlideConfig {
  id: Slide;
  title: string;
  showSlideNumber: boolean;
}
