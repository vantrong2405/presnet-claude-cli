## 1. Project Setup & Dependencies

- [ ] 1.1 Install i18next, react-i18next và js-yaml: `npm install i18next react-i18next js-yaml`
- [ ] 1.2 Cài đặt types cho TypeScript: `npm install --save-dev @types/js-yaml`

## 2. Tạo Cấu Trúc Folder & Files

- [ ] 2.1 Tạo `src/locales/` directory
- [ ] 2.2 Tạo `src/locales/en/` directory
- [ ] 2.3 Tạo `src/locales/vi/` directory
- [ ] 2.4 Tạo `src/i18n/` directory cho config và loader

## 3. I18n Configuration với YAML

- [ ] 3.1 Tạo `src/i18n/loader.ts` với YAML parsing utility
- [ ] 3.2 Tạo `src/i18n/config.ts` với i18next configuration
- [ ] 3.3 Configure supported languages: `en` (English), `vi` (Vietnamese)
- [ ] 3.4 Set default language to `en`
- [ ] 3.5 Configure fallback language to `en`
- [ ] 3.6 Cập nhật `vite.config.ts` để hỗ trợ YAML imports

## 4. Translation Files - English (en)

- [ ] 4.1 Tạo `src/locales/en/common.yaml` cho common translations
  - Navigation: "Next", "Previous", "Slide", etc.
  - Footer: "Language", author info
  - Language switcher labels
- [ ] 4.2 Tạo `src/locales/en/slides.yaml` cho slide content
  - Slide 1 (Hero): titles, descriptions
  - Slide 2 (What Is): headings, bullet points, terminal text
  - Slide 3 (Commands): headings, sections
  - Slide 4 (Comparison): Claude CLI vs Cursor content
  - Slide 5 (Config): VS Code interface text
  - Slide 6 (Thank You): closing message

## 5. Translation Files - Vietnamese (vi)

- [ ] 5.1 Tạo `src/locales/vi/common.yaml` với Vietnamese translations
- [ ] 5.2 Tạo `src/locales/vi/slides.yaml` với Vietnamese slide translations
- [ ] 5.3 Review translations for accuracy and natural phrasing
- [ ] 5.4 Test Vietnamese text width (có thể dài hơn English)

## 6. URL State Management Hook

- [ ] 6.1 Tạo `src/hooks/useLocaleFromUrl.ts` hook
- [ ] 6.2 Read `?lang=en|vi` from URL query params on mount
- [ ] 6.3 Update URL when language changes (use `window.history.pushState`)
- [ ] 6.4 Default to `en` if no lang param exists
- [ ] 6.5 Handle invalid lang values (fallback to `en`)

## 7. Language Switcher Component

- [ ] 7.1 Tạo `src/components/shared/LanguageSwitcher.tsx`
- [ ] 7.2 Design button hiển thị current locale (EN/VI)
- [ ] 7.3 Implement toggle functionality: en ↔ vi
- [ ] 7.4 Update URL query param khi clicked
- [ ] 7.5 Add hover và active states styling
- [ ] 7.6 Position: bottom-right footer area

## 8. Update main.tsx & Routing

- [ ] 8.1 Import i18n config vào `src/main.tsx`
- [ ] 8.2 Initialize i18n before render app
- [ ] 8.3 Wrap app với I18nextProvider (hoặc init global)

## 9. Refactor Slide Components cho Translations

- [ ] 9.1 Update `Slide1Hero.tsx` với `useTranslation()` hook
  - Replace hardcoded text với `t('slide1.title')`, `t('slide1.subtitle')`
  - Translate author và company info
- [ ] 9.2 Update `Slide2WhatIs.tsx` với translations
  - Heading, bullet points, terminal text
- [ ] 9.3 Update `Slide3Commands.tsx` với translations
- [ ] 9.4 Update `Slide4Comparison.tsx` với translations
  - Claude CLI vs Cursor sections
- [ ] 9.5 Update `Slide5Config.tsx` với translations
  - File tree, tabs, code editor text
- [ ] 9.6 Update `Slide6ThankYou.tsx` với translations

## 10. Update Shared Components

- [ ] 10.1 Update `NavButton.tsx` aria-labels (nếu cần translations)
- [ ] 10.2 Update `SlideIndicator.tsx` text → translations
- [ ] 10.3 Update `TabBar.tsx` tab labels → translations (nếu có)

## 11. Presentation Page Integration

- [ ] 11.1 Add `LanguageSwitcher` component to `PresentationPage.tsx` hoặc individual slides
- [ ] 11.2 Position switcher in footer (bottom-right)
- [ ] 11.3 Ensure switcher doesn't conflict với navigation buttons
- [ ] 11.4 Style switcher để phù hợp với existing design

## 12. Styling Consistency

- [ ] 12.1 Language switcher button styling matches theme (primary color, rounded, etc.)
- [ ] 12.2 Responsive design: switcher visible on all screen sizes
- [ ] 12.3 Accessibility: add aria-label cho language switcher
- [ ] 12.4 Test Vietnamese text không overflow layout

## 13. Testing

- [ ] 13.1 Test default language (en) loads without ?lang param
- [ ] 13.2 Test `?lang=en` URL loads English content
- [ ] 13.3 Test `?lang=vi` URL loads Vietnamese content
- [ ] 13.4 Test language switcher button toggles correctly
- [ ] 13.5 Test URL updates khi switcher clicked
- [ ] 13.6 Test all 6 slides display translations correctly
- [ ] 13.7 Test invalid `?lang=xx` falls back to `en`
- [ ] 13.8 Test navigation between slides maintains language
- [ ] 13.9 Test keyboard shortcuts work with i18n
- [ ] 13.10 Test YAML files load correctly

## 14. Build & Production Verification

- [ ] 14.1 Run `npm run build` - verify i18n doesn't break build
- [ ] 14.2 Verify YAML files are bundled correctly
- [ ] 14.3 Test `npm run preview` với I18n enabled
- [ ] 14.4 Verify language switching works in production build
- [ ] 14.5 Check bundle size impact of i18next + js-yaml

## 15. Documentation (Optional)

- [ ] 15.1 Update README.md với I18n usage instructions
- [ ] 15.2 Document how to add new languages in future
- [ ] 15.3 Document YAML translation file conventions
