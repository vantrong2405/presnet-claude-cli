## 1. Project Setup & Configuration

- [x] 1.1 Install Tailwind CSS v4: `npm install tailwindcss @tailwindcss/vite`
- [x] 1.2 Install react-icons: `npm install react-icons`
- [x] 1.3 Thêm tailwindcss() plugin vào `vite.config.ts`
- [x] 1.4 Cấu hình `src/styles/index.css` với `@import "tailwindcss"` và `@theme` directive
- [x] 1.5 Thêm Google Fonts vào `index.html`: Inter (300-700) và JetBrains Mono (400-500)

## 2. Tạo Cấu Trúc Folder

- [x] 2.1 Tạo `src/components/Presentation/` directory
- [x] 2.2 Tạo `src/components/shared/` directory
- [x] 2.3 Tạo `src/pages/Presentation/` directory
- [x] 2.4 Tạo `src/hooks/` directory
- [x] 2.5 Tạo `src/constants/` directory
- [x] 2.6 Tạo `src/types/` directory
- [x] 2.7 Tạo `src/styles/` directory (nếu chưa có)

## 3. Constants & Types

- [x] 3.1 Tạo `src/types/presentation.types.ts` với Slide, SlideState, FileNode interfaces
- [x] 3.2 Tạo `src/constants/presentation.constants.ts` với slide data, colors, config

## 4. Custom Hook

- [x] 4.1 Tạo `src/hooks/usePresentation.ts` với slide state logic
- [x] 4.2 Implement goToNextSlide(), goToPrevSlide() với boundary checks
- [x] 4.3 Implement keyboard event listeners (ArrowLeft, ArrowRight, Space, Escape)

## 5. Shared Components

- [x] 5.1 Tạo `src/components/shared/NavButton.tsx` circular navigation button
- [x] 5.2 Tạo `src/components/shared/Terminal.tsx` reusable terminal window
- [x] 5.3 Tạo `src/components/shared/CodeBlock.tsx` code display với syntax colors
- [x] 5.4 Tạo `src/components/shared/SlideIndicator.tsx` cho slide counter và dots

## 6. Slide 1 - Hero Component

- [x] 6.1 Tạo `src/components/Presentation/Slide1Hero.tsx` với title "PRESENT: CLAUDE CLI"
- [x] 6.2 Thêm laptop mockup với terminal hiển thị `npx @anthropic-ai/claude-code`
- [x] 6.3 Implement ambient background glows (800x600px primary/10, 96x96px primary/5)
- [x] 6.4 Thêm dot grid pattern background (radial-gradient, 40px spacing)
- [x] 6.5 Thêm footer với Author "Đoàn Võ Văn Trọng" và Company "Tomosia"
- [x] 6.6 Thêm navigation buttons (bottom-left) và slide indicators (bottom-right)

## 7. Slide 2 - What Is Component

- [x] 7.1 Tạo `src/components/Presentation/Slide2WhatIs.tsx` với heading "Claude CLI là gì?"
- [x] 7.2 Tạo top nav bar với logo (terminal icon) và "SLIDE 02 / 04" counter
- [x] 7.3 Thêm left column với 3 bullet points (icons từ react-icons/md)
- [x] 7.4 Thêm right column với terminal window hiển thị command history
- [x] 7.5 Implement terminal output với colored icons (green check, blue info, yellow warning)
- [x] 7.6 Thêm bottom banner "NHANH HƠN IDE" với 3 benefits
- [x] 7.7 Thêm navigation buttons (bottom-right)

## 8. Slide 3 - Comparison Component

- [x] 8.1 Tạo `src/components/Presentation/Slide3Comparison.tsx` với heading "Claude CLI vs Cursor"
- [x] 8.2 Thêm header với slide info "Slide 03 // Comparative Analysis"
- [x] 8.3 Tạo left column (Claude CLI) với gradient border (from-primary/30)
- [x] 8.4 Tạo right column (Cursor) với neutral styling
- [x] 8.5 Thêm Strengths và Limitations sections cho mỗi column
- [x] 8.6 Thêm footer với quote và dot indicators (3 dots)
- [x] 8.7 Thêm grid pattern background (24px spacing)

## 9. Slide 4 - VS Code Config Component

- [x] 9.1 Tạo `src/components/Presentation/Slide4Config.tsx` với VS Code frame (aspect-video ratio)
- [x] 9.2 Tạo title bar với traffic light buttons và "Slide 04 // Commands & Configuration"
- [x] 9.3 Tạo `src/components/shared/FileTree.tsx` component với folder/file structure
- [x] 9.4 Implement file tree state (expanded folders, selected file)
- [x] 9.5 Tạo `src/components/shared/TabBar.tsx` component với open file tabs
- [x] 9.6 Tạo code editor area với line numbers
- [x] 9.7 Thêm right panel với Rules, Sub-Agents, System Skills sections
- [x] 9.8 Thêm status bar với branch "main*" và "Claude CLI: ACTIVE"

## 10. Interactive Elements (Slide 4)

- [x] 10.1 Implement file tree expand/collapse functionality
- [x] 10.2 Thêm click handlers cho file tree items
- [x] 10.3 Implement tab switching (click tab → show file content)
- [x] 10.4 Thêm active state styling cho selected file và tab

## 11. Main Presentation Container

- [x] 11.1 Tạo `src/components/Presentation/Presentation.tsx` với slide state
- [x] 11.2 Import và render tất cả slide components
- [x] 11.3 Implement slide transition rendering
- [x] 11.4 Sử dụng usePresentation hook cho logic

## 12. Page & Routing

- [x] 12.1 Tạo `src/pages/Presentation/PresentationPage.tsx` page wrapper
- [x] 12.2 Tạo hoặc cập nhật `src/routes.tsx` với presentation route
- [x] 12.3 Cập nhật `src/App.tsx` để sử dụng routes

## 13. Integration & Testing

- [x] 13.1 Thêm dark mode class vào html element
- [ ] 13.2 Test tất cả 4 slides render đúng
- [ ] 13.3 Test keyboard navigation giữa các slides
- [ ] 13.4 Verify visual fidelity so với reference HTML files
- [ ] 13.5 Test desktop (>= 1024px) - verify two-column layouts
- [ ] 13.6 Test tablet (768px - 1023px) - verify scaling
- [ ] 13.7 Test mobile (< 768px) - verify single-column layout

## 14. Build & Deployment

- [x] 14.1 Run `npm run build` và verify không có Tailwind purging issues
- [x] 14.2 Verify tất cả custom Tailwind classes được include trong build
- [ ] 14.3 Test production build với `npm run preview`
- [ ] 14.4 Verify fonts và icons load đúng trong production
