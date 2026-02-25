## Context

**Trạng thái hiện tại:**
- Dự án React 19 + TypeScript + Vite 8 với cấu trúc folder chuẩn
- 4 file HTML slides với Tailwind CSS (CDN) có sẵn trong `notebooks/stitch/`
- Slides dùng Google Fonts (Inter, JetBrains Mono) và Material Icons
- Mỗi slide là HTML standalone với design hoàn chỉnh

**Ràng buộc:**
- Phải port design HTML chính xác (giữ nguyên visual)
- Phải tích hợp Tailwind CSS v4 qua npm (không dùng CDN)
- React Compiler đang enabled (cân nhắc cho animations/transitions)
- Dark mode là mode chính của presentation

**Stakeholders:**
- Presenter (Đoàn Võ Văn Trọng) - cần presentation tin cậy, pixel-perfect
- Audience (Tech Leads) - mong đợi presentation chuyên nghiệp

## Goals / Non-Goals

**Goals:**
- Port 4 HTML slides sang React components
- Tích hợp Tailwind CSS v4 vào Vite build
- Implement slide navigation với keyboard support
- Tạo file tree tương tác cho Slide 4 (kiểu VS Code)
- Match đúng styling từ HTML reference files

**Non-Goals:**
- Design mới (dùng HTML làm source of truth)
- Slide editor hoặc builder
- Export functionality
- Presenter notes

## Decisions

### Tailwind CSS Integration

**Quyết định:** Dùng `@tailwindcss/vite` (Tailwind v4) với Vite plugin (không CDN)

**Lý do:**
- Tailwind v4 mới nhất với native Vite integration
- Không cần separate PostCSS config
- Setup đơn giản hơn (không cần tailwind.config.js)
- HTML files chỉ dùng CDN để prototyping

**Implementation:**
```bash
npm install tailwindcss @tailwindcss/vite
```

### Font Strategy

**Quyết định:** Dùng Google Fonts qua `<link>` trong index.html (giống HTML files)

**Lý do:**
- Đơn giản, tin cậy
- Không cần logic thêm
- Nhất quán với reference HTML

**Fonts:**
- Inter: 300, 400, 500, 600, 700 (display text)
- JetBrains Mono: 400, 500 (code)

### Icons

**Quyết định:** Dùng `react-icons` (Material Design icons từ `react-icons/md`)

**Lý do:**
- Tree-shakeable (chỉ import icons dùng)
- TypeScript support built-in
- Không phụ thuộc CDN
- Dùng như React components

### Component Structure

**Quyết định:** Port mỗi HTML slide sang React component riêng

**Lý do:**
- Mỗi slide có layout riêng (không có shared wrapper pattern)
- Dễ maintain visual fidelity
- Reusable sub-components cho common patterns (Terminal, CodeBlock)

### State Management

**Quyết định:** React useState cho slide index, useState cho file tree selection

**Lý do:**
- State đơn giản (currentSlide, selectedFile)
- Local trong Presentation component
- React Compiler sẽ optimize

### Navigation

**Quyết định:** Keyboard + on-screen circular buttons (matching HTML)

**Keys:**
- ArrowRight / Space → Next slide
- ArrowLeft → Previous slide
- Escape → Exit presentation

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Tailwind v4 CSS-first config migration | Dùng `@theme` directive trong index.css, verify build |
| React Compiler có thể xung đột với Tailwind classes | Test CSS class purging, dùng stable class names |
| Font loading FOUC | Preload fonts trong index.html head |

## Component Architecture (Theo cấu trúc dự án)

```
src/
├── components/
│   ├── Presentation/
│   │   ├── Presentation.tsx       # Main container, slide state, navigation
│   │   ├── Slide1Hero.tsx         # Port của slide_1 HTML
│   │   ├── Slide2WhatIs.tsx       # Port của slide_2 HTML
│   │   ├── Slide3Comparison.tsx   # Port của slide_3 HTML
│   │   └── Slide4Config.tsx       # Port của slide_4 HTML (VS Code style)
│   └── shared/
│       ├── Terminal.tsx           # Reusable terminal window component
│       ├── CodeBlock.tsx          # Code display với syntax colors
│       ├── FileTree.tsx           # VS Code-style file tree
│       ├── TabBar.tsx             # VS Code-style tab bar
│       └── NavButton.tsx          # Circular prev/next buttons
├── pages/
│   └── Presentation/
│       └── PresentationPage.tsx   # Page component wrapper
├── hooks/
│   └── usePresentation.ts         # Custom hook cho presentation logic
├── constants/
│   └── presentation.constants.ts  # Slide data, config
├── types/
│   └── presentation.types.ts      # TypeScript types cho presentation
├── styles/
│   └── index.css                  # Tailwind v4 với @theme
├── App.tsx
├── routes.tsx
└── main.tsx
```

## Tailwind Configuration

```css
/* src/styles/index.css - Tailwind v4 CSS-first config */
@import "tailwindcss";

@theme {
  --color-primary: #d97959;
  --color-background-light: #f8f6f6;
  --color-background-dark: #0f0e0c;  /* Slide 1 */
  --color-background-dark-2: #1f1613; /* Slides 2-4 */

  --font-display: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --radius-default: 0.25rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;
}
```

```ts
/* vite.config.ts - Tailwind v4 Vite plugin */
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [tailwindcss(), react()],
})
```

## Slide-Specific Details

### Slide 1 (Hero)
- Laptop mockup với terminal
- Ambient background glows (blur circles)
- Dot grid pattern background
- Navigation buttons (bottom-left)
- Slide indicators (bottom-right)

### Slide 2 (What Is)
- Top nav bar với logo và slide counter
- Two-column layout (content left, terminal right)
- Bottom highlight banner (primary color)
- Terminal với animated cursor pulse

### Slide 3 (Comparison)
- Header với slide info
- Two comparison columns (gradient border trên Claude CLI side)
- Footer với quote và dot indicators
- Grid pattern background

### Slide 4 (VS Code Config)
- VS Code frame layout (title bar, sidebar, editor, status bar)
- File tree với expand/collapse
- Tab bar cho open files
- Code editor với line numbers
- Right panel với details (Rules, Sub-Agents, Skills)

## Open Questions

None - design được fully specified bởi reference HTML files
