## Context

**Trạng thái hiện tại:**
- Ứng dụng React 19 + TypeScript + Vite 8 với presentation slides
- Tất cả text được hardcode trong các slide components (chỉ tiếng Anh)
- Có 6 slides với nội dung presentation về Claude CLI
- Slide components nằm trong `src/components/Presentation/`
- Shared components: `NavButton`, `SlideIndicator`, `Terminal`, `CodeBlock`, `FileTree`, `TabBar`

**Ràng buộc:**
- Không được thay đổi visual design của slides
- Phải hỗ trợ 2 ngôn ngữ: English (en) và Vietnamese (vi)
- Language state được sync với URL query parameter (?lang=en|vi)
- Default language là English
- Button chuyển đổi ngôn ngữ nằm ở footer
- Translation files dùng YAML format

**Stakeholders:**
- Người dùng Việt Nam (cần Vietnamese translation)
- Presenter (cần chuyển đổi ngôn ngữ nhanh trong demo)
- Developer (cần dễ dàng thêm ngôn ngữ mới trong tương lai)

## Goals / Non-Goals

**Goals:**
- Implement I18n support cho English và Vietnamese
- Thêm language switcher button ở footer
- Sync ngôn ngữ với URL query parameter (?lang)
- Refactor existing components để sử dụng translation keys
- Dùng YAML format cho translation files
- Tạo structure cho phép dễ dàng thêm ngôn ngữ mới

**Non-Goals:**
- Translate toàn bộ nội dung phức tạp (chỉ focus trên UI strings)
- Thêm language detection từ browser settings
- Support cho RTL languages
- Language switching animation/transitions phức tạp

## Decisions

### I18n Library

**Quyết định:** Dùng `i18next`, `react-i18next` và `js-yaml` để parse YAML

**Lý do:**
- Industry standard cho React I18n
- TypeScript support tốt
- Namespace support cho tổ chức translations
- YAML format dễ đọc và maintain hơn JSON
- Active community và documentation

**Implementation:**
```bash
npm install i18next react-i18next js-yaml
npm install --save-dev @types/js-yaml
```

### URL State Management

**Quyết định:** Sử dụng URL query parameter `?lang=en|vi`

**Lý do:**
- Shareable links (có thể gửi link với ngôn ngữ cụ thể)
- Browser back/forward navigation hoạt động tự nhiên
- Không cần localStorage hoặc cookies
- SSR-friendly nếu cần trong tương lai

**URL Pattern:**
- `http://localhost:5173/?lang=en` - English
- `http://localhost:5173/?lang=vi` - Vietnamese
- `http://localhost:5173/` - Default (English)

### Translation File Structure

**Quyết định:** YAML files với namespace organization

**Lý do:**
- YAML dễ đọc và edit hơn JSON
- Support comments trong translation files
- Namespace separation (common, slides, etc.)
- Git-friendly (line-by-line diffs)

**Structure:**
```
src/locales/
├── en/
│   ├── common.yaml    # Shared UI strings (buttons, labels)
│   └── slides.yaml    # Slide-specific content
└── vi/
    ├── common.yaml
    └── slides.yaml
```

### Translation Key Convention

**Quyết định:** Dot notation với descriptive keys

**Examples:**
```yaml
common:
  next: "Next"
  previous: "Previous"
  slide: "Slide"

slide1:
  title: "PRESENT: CLAUDE CLI"
  subtitle: "The Future of CLI Development"
```

### Language Switcher Design

**Quyết định:** Button hiển thị current locale code (EN/VI) ở footer

**Position:** Bottom-right, bên cạnh hoặc gần slide indicators

**Styling:**
- Rounded button, primary color theme
- Hiển thị text: "EN" hoặc "VI"
- Hover state: show "Switch to Tiếng Việt" hoặc "Switch to English"
- Click: Toggle giữa en/vi và update URL

**Implementation:**
```tsx
<LanguageSwitcher />
// Renders: [ EN ]  hoặc  [ VI ]
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Vietnamese translations có thể dài hơn English | Test UI overflow, dùng `truncate` và `wrap` classes |
| Translation keys bị desync | TypeScript validation với i18next TypeScript definitions |
| URL state complexity với existing routing | Simple query param parsing, không conflict với path routing |
| Bundle size tăng từ i18next + js-yaml (~20KB) | Acceptable trade-off cho I18n support |
| YAML parsing runtime overhead | Negligible for small translation files |

## Component Architecture

```
src/
├── i18n/
│   ├── config.ts                 # i18next configuration
│   └── loader.ts                 # YAML file loader utility
├── locales/
│   ├── en/
│   │   ├── common.yaml           # Common UI strings
│   │   └── slides.yaml           # All slide content
│   └── vi/
│       ├── common.yaml           # Vietnamese common strings
│       └── slides.yaml           # Vietnamese slide content
├── hooks/
│   └── useLocaleFromUrl.ts       # URL query param sync
├── components/
│   ├── shared/
│   │   └── LanguageSwitcher.tsx  # Footer language button
│   └── Presentation/
│       ├── Slide1Hero.tsx        # Updated with useTranslation()
│       ├── Slide2WhatIs.tsx      # Updated with useTranslation()
│       ├── Slide3Commands.tsx    # Updated with useTranslation()
│       ├── Slide4Comparison.tsx  # Updated with useTranslation()
│       ├── Slide5Config.tsx      # Updated with useTranslation()
│       └── Slide6ThankYou.tsx    # Updated with useTranslation()
└── main.tsx                      # Wrap with I18nextProvider
```

## YAML Loader Utility

```ts
// src/i18n/loader.ts
import yaml from 'js-yaml';

export async function loadYamlFile(path: string) {
  const response = await fetch(path);
  const text = await response.text();
  return yaml.load(text);
}

export function loadYamlFileSync(content: string) {
  return yaml.load(content);
}
```

## i18next Configuration

```ts
// src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { loadYamlFileSync } from './loader';
import enCommonContent from '../locales/en/common.yaml?raw';
import enSlidesContent from '../locales/en/slides.yaml?raw';
import viCommonContent from '../locales/vi/common.yaml?raw';
import viSlidesContent from '../locales/vi/slides.yaml?raw';

const enCommon = loadYamlFileSync(enCommonContent) as Record<string, string>;
const enSlides = loadYamlFileSync(enSlidesContent) as Record<string, string>;
const viCommon = loadYamlFileSync(viCommonContent) as Record<string, string>;
const viSlides = loadYamlFileSync(viSlidesContent) as Record<string, string>;

const resources = {
  en: {
    common: enCommon,
    slides: enSlides,
  },
  vi: {
    common: viCommon,
    slides: viSlides,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',           // default language
    fallbackLng: 'en',   // fallback if translation missing
    defaultNS: 'common', // default namespace
    ns: ['common', 'slides'],
    interpolation: {
      escapeValue: false, // React already escapes
    },
  });

export default i18n;
```

## URL State Hook

```ts
// src/hooks/useLocaleFromUrl.ts
import { useEffect } from 'react';
import i18n from '../i18n/config';

export function useLocaleFromUrl() {
  useEffect(() => {
    // Read ?lang from URL on mount
    const params = new URLSearchParams(window.location.search);
    const lang = params.get('lang');

    if (lang === 'en' || lang === 'vi') {
      i18n.changeLanguage(lang);
    }
  }, []);

  const setLocale = (locale: 'en' | 'vi') => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    window.history.pushState({}, '', url);
    i18n.changeLanguage(locale);
  };

  return { currentLocale: i18n.language as 'en' | 'vi', setLocale };
}
```

## Translation Key Examples

### Common Keys (common.yaml)
```yaml
# Navigation
next: "Next"
previous: "Previous"
slide: "Slide"

# Footer
language: "Language"
author: "Đoàn Võ Văn Trọng"
company: "Tomosia"

# Language switcher
switchToEnglish: "Switch to English"
switchToVietnamese: "Chuyển sang Tiếng Việt"
```

### Slide Keys (slides.yaml)
```yaml
# Slide 1 - Hero
slide1:
  title: "PRESENTATION"
  topic: "Claude CLI"
  subtitle: "AI Command Line Interface"
  presenter_label: "Presenter:"
  company_label: "Company:"
  team_label: "Team:"

# Slide 2 - What Is
slide2:
  title: "What is Claude CLI?"
  # ... more keys

# Other slides...
```

## Vietnamese Translation Considerations

- Natural Vietnamese phrasing cho professional presentation
- Technical terms giữ nguyên English (CLI, AI, React, TypeScript, GitHub)
- Test width overflow (Vietnamese text thường dài hơn English ~20-30%)
- Dùng phù hợp tone (formal nhưng không quá cứng nhắc)

## Vite Config for YAML Imports

```ts
// vite.config.ts - cần cấu hình để import YAML as raw text
export default defineConfig({
  // ... existing config
  assetsInclude: ['**/*.yaml'],
});
```

## Open Questions

**Q: Should we use browser language detection?**
A: No - keep it simple với default English và manual switcher

**Q: Should language persist in localStorage?**
A: No - URL state is sufficient, shareable links work better

**Q: What about number/date formatting?**
A: Not needed cho this project (only UI text translations)
