## Implementation Tasks

### 1. Create Slide5DemoVideos Component

**File:** `src/components/Presentation/Slide5DemoVideos.tsx`

**Tasks:**
- [x] Create component file với React + TypeScript
- [x] Define props interface (nếu cần, có thể empty)
- [x] Implement two-column grid layout (responsive)
- [x] Create `VideoPanel` sub-component cho từng video
- [x] Add video 1: `review-ui-ux.webm` với title "Subagent: UI/UX Review"
- [x] Add video 2: `ui-tester.webm` với title "MCP: UI Tester"
- [x] Add description text cho từng video
- [x] Style panel headers với primary color tint
- [x] Apply rounded corners, border glow effect
- [x] Add responsive breakpoints (mobile: 1 col, desktop: 2 cols)

**Acceptance Criteria:**
- [x] Component render được 2 video side-by-side trên desktop
- [x] Videos có native controls (play/pause, volume, fullscreen)
- [x] Lazy load enabled để optimize performance
- [x] Visual style consistent với các slide trước

### 2. Update Presentation Component

**File:** `src/components/Presentation/Presentation.tsx`

**Tasks:**
- [x] Import `Slide5DemoVideos`
- [x] Add `Slide5DemoVideos` vào `slides` array
- [x] Update `totalSlides` từ 4 → 5
- [x] Verify navigation buttons work với slide 5
- [x] Verify keyboard navigation (arrow keys) đến slide 5
- [x] Update dot indicators để show 5 dots

**Acceptance Criteria:**
- [x] Có thể navigate từ slide 4 → slide 5
- [x] Slide counter hiển thị "5/5" khi ở slide 5
- [x] Dot indicators có 5 dots, dot 5 active khi ở slide 5
- [x] Keyboard arrows work đến slide 5

### 3. Update Types (nếu cần)

**File:** `src/types/presentation.types.ts`

**Tasks:**
- [x] Review nếu có hardcoded slide count
- [x] Update type definitions nếu cần

### 4. Update Constants (nếu cần)

**File:** `src/constants/presentation.constants.ts`

**Tasks:**
- [x] Review nếu có slide metadata
- [x] Update constants nếu cần

### 5. Verify & Test

**Tasks:**
- [x] Test navigation: slide 1 → 2 → 3 → 4 → 5
- [x] Test backward navigation: slide 5 → 4 → 3 ...
- [x] Test keyboard navigation (arrows, space)
- [x] Test video play/pause controls
- [x] Test responsive layout trên mobile viewport
- [x] Verify lazy load (network tab trong devtools)
- [x] Test video load time trên slow connection (throttling)

**Acceptance Criteria:**
- [x] All navigation paths work
- [x] Videos play correctly
- [x] Layout không bị vỡ trên mobile
- [x] Lazy load hoạt động (video chỉ load khi scroll đến)

## Files to Modify

| File | Action | Description |
|------|--------|-------------|
| `src/components/Presentation/Slide5DemoVideos.tsx` | CREATE | New slide component |
| `src/components/Presentation/Presentation.tsx` | MODIFY | Add slide 5 to slides array |
| `src/types/presentation.types.ts` | REVIEW | Update nếu cần |
| `src/constants/presentation.constants.ts` | REVIEW | Update nếu cần |

## Dependencies

- **Design artifacts:** `design.md` (layout, styling)
- **Video files:** `public/review-ui-ux.webm`, `public/ui-tester.webm`

## Definition of Done

- [x] Slide6DemoVideos component created với 2 video panels
- [x] Presentation updated để support 7 slides (demo is slide 6)
- [x] Navigation works correctly (forward, backward, keyboard)
- [x] Slide counter shows "06/07" on slide 6
- [x] Videos play/pause correctly
- [x] Lazy load enabled and working
- [x] Responsive layout works on mobile
- [x] No TypeScript errors
- [x] No visual inconsistencies với các slide trước
