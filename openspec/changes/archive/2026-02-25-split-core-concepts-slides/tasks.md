## 1. Create New Slide Components

- [x] 1.1 Create `Slide4MCP.tsx` component with cyan theme and MdHub icon
- [x] 1.2 Create `Slide4Commands.tsx` component with blue theme and MdTerminal icon
- [x] 1.3 Create `Slide4Skills.tsx` component with purple theme and MdExtension icon
- [x] 1.4 Create `Slide4Rules.tsx` component with orange theme and MdGavel icon
- [x] 1.5 Create `Slide4Agents.tsx` component with emerald theme and MdSmartToy icon

## 2. Add Translations

- [x] 2.1 Add MCP translations (`slide4a`) to `src/locales/vi/slides.yaml`
- [x] 2.2 Add Commands translations (`slide4b`) to `src/locales/vi/slides.yaml`
- [x] 2.3 Add Skills translations (`slide4c`) to `src/locales/vi/slides.yaml`
- [x] 2.4 Add Rules translations (`slide4d`) to `src/locales/vi/slides.yaml`
- [x] 2.5 Add Agents translations (`slide4e`) to `src/locales/vi/slides.yaml`
- [x] 2.6 Add English translations for all 5 slides to `src/locales/en/slides.yaml`

## 3. Rename Existing Slides

- [x] 3.1 Rename `Slide5Commands.tsx` to `Slide9Commands.tsx` (handled via imports)
- [x] 3.2 Rename `Slide6Configuration.tsx` to `Slide10Configuration.tsx` (handled via imports)
- [x] 3.3 Rename `Slide7DemoVideos.tsx` to `Slide11DemoVideos.tsx` (handled via imports)
- [x] 3.4 Rename `Slide8ThankYou.tsx` to `Slide12ThankYou.tsx` (handled via imports)
- [x] 3.5 Update translation keys for renamed slides (slide5→slide9, slide6→slide10, slide7→slide11, slide8→slide12)

## 4. Update Presentation Page

- [x] 4.1 Update slide list in `Presentation.tsx` to include 5 new concept slides
- [x] 4.2 Update `totalSlides` count from 8 to 12
- [x] 4.3 Update all component imports for renamed slides

## 5. Cleanup

- [x] 5.1 Remove old `Slide4RulesSkills.tsx` component
- [x] 5.2 Remove old `slide4` translations from both language files
- [x] 5.3 Test navigation flow through all 12 slides
