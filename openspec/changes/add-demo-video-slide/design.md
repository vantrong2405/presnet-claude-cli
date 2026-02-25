## Context

**Trạng thái hiện tại:**
- Presentation đã có 4 slides (Hero, What Is, Comparison, VS Code Config)
- 2 video demo có sẵn trong `public/`:
  - `review-ui-ux.webm` (6.6MB) - Demo Subagent UI/UX Review
  - `ui-tester.webm` (22MB) - Demo UI Tester với MCP
- Design system đã established: dark background (#1f1613), primary color (#d97959), Inter font

**Ràng buộc:**
- Phải consistent visual style với 4 slides trước
- Video files khá lớn → cần optimize loading (lazy load, preload hint)
- Navigation phải support thêm slide thứ 5
- Slide counter phải update từ 4/4 → 5/5

**Stakeholders:**
- Presenter (Đoàn Võ Văn Trọng) - cần slide demo ấn tượng, video phải mượt
- Audience - cần hiểu rõ về Subagent và MCP qua demo

## Goals / Non-Goals

**Goals:**
- Tạo slide mới hiển thị 2 video demo side-by-side
- Mỗi video có tiêu đề và mô tả ngắn
- Video controls (play/pause, volume, fullscreen)
- Responsive layout (có thể stack trên màn nhỏ)
- Lazy load video để tránh impact initial load

**Non-Goals:**
- Video editing hoặc compression (dùng files có sẵn)
- Custom video player (dùng HTML5 video controls)
- Video preview thumbnails
- Auto-play (để user control)

## Decisions

### Layout Strategy

**Quyết định:** Two-column layout với video panels kiểu "terminal window"

**Lý do:**
- Consistent với Slide 2 (terminal style)
- Video panels có header bar giống terminal/code editor
- Mỗi column có title, video player, và mô tả ngắn

**Structure:**
```
┌─────────────────────────────────────────────────────┐
│  [Navigation Bar]                        5/5         │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │ Subagent Demo       │  │ MCP Demo            │  │
│  ├─────────────────────┤  ├─────────────────────┤  │
│  │                     │  │                     │  │
│  │   [Video Player]    │  │   [Video Player]    │  │
│  │                     │  │                     │  │
│  ├─────────────────────┤  ├─────────────────────┤  │
│  │ UI/UX Review Agent  │  │ UI Tester + MCP     │  │
│  └─────────────────────┘  └─────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Video Optimization

**Quyết định:** Lazy load với `loading="lazy"` + preload metadata

**Lý do:**
- Video files lớn (22MB + 6.6MB)
- Chỉ load khi scroll đến slide 5
- Preload metadata để display duration và controls

**Implementation:**
```tsx
<video
  loading="lazy"
  preload="metadata"
  controls
  className="w-full rounded-lg"
>
  <source src="/review-ui-ux.webm" type="video/webm" />
</video>
```

### Component Naming

**Quyết định:** `Slide5DemoVideos.tsx`

**Lý do:**
- Consistent với naming pattern (`Slide1Hero`, `Slide2WhatIs`, ...)
- Tên mô tả rõ nội dung slide

### Navigation Update

**Quyết định:** Update `Presentation.tsx` để include slide 5

**Changes:**
```tsx
// slides array
const slides = [
  Slide1Hero,
  Slide2WhatIs,
  Slide3Comparison,
  Slide4Config,
  Slide5DemoVideos, // NEW
]

// totalSlides = 5
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Video load chậm trên mạng chậm | Lazy load, thêm loading spinner |
| Video không play trên một số browsers | Check webm support, fallback message |
| Layout bị vỡ trên mobile | Responsive grid (1 col trên mobile) |
| File size lớn impact bandwidth | Lazy load, không preload toàn bộ |

## Component Architecture

```
src/
├── components/
│   ├── Presentation/
│   │   ├── Presentation.tsx          # UPDATE: Add Slide5DemoVideos
│   │   ├── Slide1Hero.tsx
│   │   ├── Slide2WhatIs.tsx
│   │   ├── Slide3Comparison.tsx
│   │   ├── Slide4Config.tsx
│   │   └── Slide5DemoVideos.tsx      # NEW
```

## Slide-Specific Details

### Slide 5 (Demo Videos)

**Layout:**
- Header giống Slide 2-4 (slide title, counter 5/5)
- Main content: 2 video panels side-by-side
- Footer: Dot indicators (5 dots)

**Video Panel:**
- Header bar với icon và title
- Video player với native controls
- Description text dưới video
- Border/glow effect consistent với design

**Colors:**
- Background: `#1f1613` (giống Slide 2-4)
- Panel border: `rgba(217, 121, 89, 0.3)` (primary color alpha)
- Header background: `rgba(217, 121, 89, 0.1)`

**Typography:**
- Title: Inter 600, 2xl
- Description: Inter 400, base, text-gray-300

**Responsive:**
- Desktop (>1024px): 2 columns side-by-side
- Tablet (768-1024px): Stack với gap
- Mobile (<768px): Single column, full width

## Video Content Mapping

| Video | Title | Description |
|-------|-------|-------------|
| `review-ui-ux.webm` | Subagent: UI/UX Review | Agent chuyên phân tích và review thiết kế UI/UX với khả năng phân tích hình ảnh |
| `ui-tester.webm` | MCP: UI Tester | Model Context Protocol kết nối với external tools để test UI tự động |

## Implementation Notes

- Dùng HTML5 `<video>` element với `controls`
- Không custom player (keep it simple)
- Consider thêm `poster` attribute nếu có thumbnail
- Mặc định paused, để user tự play
- Duration display: dùng `onLoadedMetadata` event
