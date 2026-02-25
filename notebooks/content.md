# 3 Case khi chat với Claude Code - Nó sẽ tự xử lý như thế nào?

> **Lưu ý:** Bạn chỉ cần chat bình thường, Claude sẽ **tự động quyết định** dùng Case nào. Không cần chỉ định skill hay agent.

---

## Case 1: Làm ngay (Simple Tasks)

### Khi nào Claude chọn cách này?

- Task đơn giản, rõ ràng
- Chỉ cần tạo/sửa 1-3 files
- Không cần architecture phức tạp
- Không cần design chuyên biệt

### Ví dụ

```
Bạn: "Tạo component Button với variants primary và secondary"

Claude: "Để tôi tạo cho bạn"

→ Tạo src/components/ui/Button.tsx
→ Done (không gọi gì thêm)
```

### Các ví dụ khác

- "Thêm function validateEmail vào utils"
- "Tạo page About với text đơn giản"
- "Fix typo trong header component"
- "Thay đổi màu button sang đỏ"

---

## Case 2: Gọi Skill (Workflow có sẵn)

### Khi nào Claude chọn cách này?

- Cần workflow/qui trình chuẩn
- Cần design chuyên nghiệp (UI/UX)
- Cần follow spec-driven development
- Task có quy trình lặp lại

### Skills hay được gọi

| Skill | Claude gọi khi |
|-------|----------------|
| `/ui-ux-pro-max` | Bạn cần UI/UX design chuyên nghiệp |
| `/opsx:new` | Bạn muốn bắt đầu change mới (OpenSpec) |
| `/opsx:apply` | Bạn muốn implement từ change |
| `/opsx:archive` | Bạn muốn archive change hoàn thành |
| `/opsx:verify` | Bạn muốn verify implementation |

### Ví dụ

```
Bạn: "Tạo landing page với glassmorphism style, animated, scroll effects,
     dark mode, responsive"

Claude: "Để tôi gọi UI/UX skill để design cho chuẩn"

→ Gọi Skill: ui-ux-pro-max
→ Skill phân tích và chọn:
   - Style: Glassmorphism
   - Palette: Dark theme với accent colors
   - Typography: Modern sans-serif
→ Skill trả về design system + code implementation
```

### Các ví dụ khác

- "Tạo dashboard với charts, dark mode toggle, glass cards"
- "Design form login với brutalism style"
- "Build navigation với neumorphism effect"
- "Tạo pricing table với gradient style"

---

## Case 3: Spawn Agent (Task phức tạp)

### Khi nào Claude chọn cách này?

- Project frontend hoàn chỉnh
- Multi-step, multi-files
- Cần architecture, testing, documentation
- Cần chuyên gia với personality riêng

### Agents hay được gọi

| Agent | Claude gọi khi |
|-------|----------------|
| `frontend-developer` | Build frontend app hoàn chỉnh |
| `task-decomposition-expert` | Break down task phức tạp |
| `Explore` | Khám phá codebase |
| `Plan` | Thiết kế implementation plan |
| `general-purpose` | Multi-step tasks |

### Ví dụ

```
Bạn: "Build complete React dashboard với:
     - Authentication (login/logout)
     - State management (Redux/Zustand)
     - API integration
     - Charts và data visualization
     - TypeScript
     - Testing >85%
     - Documentation
     - Deploy ready"

Claude: "Task này phức tạp, để tôi spawn frontend-developer agent"

→ Spawn Agent: frontend-developer
→ Agent đọc file cấu hình .claude/agents/frontend-developer.md
→ Agent thực thi theo workflow:
   1. Context gathering - hiểu project hiện tại
   2. Architecture design - thiết kế cấu trúc
   3. Development - code với TypeScript strict
   4. Testing - viết tests >85% coverage
   5. Documentation - Storybook, API docs
   6. Handoff - delivery đầy đủ
→ Agent return toàn bộ package
```

### Các ví dụ khác

- "Migrate từ jQuery sang Vue 3, giữ backend nguyên"
- "Build e-commerce frontend với cart, checkout, payment"
- "Tạo component library cho React + Vue + Angular"
- "Setup monorepo với multiple apps và shared packages"

---

## 📊 Decision Tree - Claude suy nghĩ như thế nào?

```
Bạn chat request
        ↓
   Claude phân tích
        ↓
┌─────────────────────────────────┐
│  1. Task đơn giản? (1-3 files)  │
│     YES → Case 1 (Làm ngay)     │
│     NO  → Tiếp tục              │
└─────────────────────────────────┘
        ↓
┌─────────────────────────────────┐
│  2. Cần workflow/ design spec?   │
│     YES → Case 2 (Gọi Skill)     │
│     NO  → Tiếp tục              │
└─────────────────────────────────┘
        ↓
┌─────────────────────────────────┐
│  3. Task phức tạp, multi-step?  │
│     YES → Case 3 (Spawn Agent)   │
└─────────────────────────────────┘
```

---

## 🎯 Tóm lại

| Case | Complexity | Files | Claude làm gì |
|------|-----------|-------|--------------|
| **1. Làm ngay** | Đơn giản | 1-3 | Code trực tiếp |
| **2. Gọi Skill** | Medium | Nhiều | Gọi workflow có sẵn |
| **3. Spawn Agent** | Phức tạp | Nhiều | Gọi chuyên gia |

### Bạn chỉ cần:

1. **Mô tả requirement** của bạn
2. **Chat bình thường** - không cần chỉ định case
3. Claude sẽ **tự động quyết định** Case phù hợp

### Claude dựa vào gì để quyết định?

- ✨ Complexity của task
- ✨ Context project hiện tại
- ✨ Tools và capabilities có sẵn
- ✨ Best practices cho task type

---

## 💬 Các ví dụ thực tế

### Example 1: Case 1
```
Bạn: "Thêm function formatCurrency vào utils"

→ Claude làm ngay, viết function, done.
```

### Example 2: Case 2
```
Bạn: "Tạo portfolio page với minimalist style, smooth animations"

→ Claude gọi ui-ux-pro-max skill
→ Skill design và generate code
```

### Example 3: Case 3
```
Bạn: "Build social media dashboard với real-time updates,
     user authentication, admin panel, analytics charts"

→ Claude spawn frontend-developer agent
→ Agent làm full lifecycle từ architecture đến deployment
```

---

**Nhớ:** Bạn chỉ cần chat, Claude sẽ lo phần còn lại! 🚀



# color tokens
@import "tailwindcss";
@plugin "tailwindcss-animate";

/* Base theme variables - Default to Blue-Dark theme (Figma style) */
:root {
  --background: 222 47% 11%;
  --foreground: 0 0% 100%;
  --card: 222 47% 11%;
  --card-foreground: 0 0% 100%;
  --popover: 222 47% 11%;
  --popover-foreground: 0 0% 100%;
  --primary: 230 100% 70%;
  --primary-foreground: 0 0% 100%;
  --secondary: 222 47% 20%;
  --secondary-foreground: 0 0% 100%;
  --muted: 222 47% 15%;
  --muted-foreground: 215 20% 65%;
  --accent: 230 100% 65%;
  --accent-foreground: 0 0% 100%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 222 47% 20%;
  --input: 222 47% 20%;
  --ring: 230 100% 70%;
  --chart-1: 12 76% 61%;
  --chart-2: 173 58% 39%;
  --chart-3: 197 37% 24%;
  --chart-4: 43 74% 66%;
  --chart-5: 27 87% 67%;
  --radius: 0.5rem;
  --sidebar: 222 47% 11%;
  --sidebar-foreground: 0 0% 100%;
  --sidebar-primary: 230 100% 70%;
  --sidebar-primary-foreground: 0 0% 100%;
  --sidebar-accent: 222 47% 15%;
  --sidebar-accent-foreground: 0 0% 100%;
  --sidebar-border: 222 47% 20%;
  --sidebar-ring: 230 100% 70%;
}

/* Light Mode Themes */
:root[data-theme='red-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 350 85% 42%;
  --primary-foreground: 210 40% 98%;
  --accent: 352 77% 57%;
  --accent-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

:root[data-theme='blue-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 230 100% 70%;
  --primary-foreground: 0 0% 100%;
  --accent: 230 100% 65%;
  --accent-foreground: 0 0% 100%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

:root[data-theme='green-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 158 64% 38%;
  --primary-foreground: 210 40% 98%;
  --accent: 142 76% 36%;
  --accent-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

:root[data-theme='purple-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 262 83% 58%;
  --primary-foreground: 210 40% 98%;
  --accent: 263 70% 50%;
  --accent-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

:root[data-theme='orange-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 25 95% 53%;
  --primary-foreground: 210 40% 98%;
  --accent: 20 90% 48%;
  --accent-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

:root[data-theme='pink-light'] {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 330 81% 60%;
  --primary-foreground: 210 40% 98%;
  --accent: 340 82% 52%;
  --accent-foreground: 210 40% 98%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 0 0% 30%;
  --border: 214.3 31.8% 91.4%;
}

/* Dark Mode Themes */
:root[data-theme='red-dark'] {
  --background: 222 47% 11%;
  --foreground: 0 0% 100%;
  --card: 222 47% 11%;
  --card-foreground: 0 0% 100%;
  --primary: 0 72% 54%;
  --primary-foreground: 210 40% 98%;
  --accent: 0 72% 50%;
  --accent-foreground: 210 40% 98%;
  --muted: 222 47% 15%;
  --muted-foreground: 215 20% 65%;
  --border: 222 47% 20%;
}

:root[data-theme='blue-dark'] {
  --background: 222 47% 11%;
  --foreground: 0 0% 100%;
  --card: 222 47% 11%;
  --card-foreground: 0 0% 100%;
  --primary: 230 100% 70%;
  --primary-foreground: 0 0% 100%;
  --accent: 230 100% 65%;
  --accent-foreground: 0 0% 100%;
  --muted: 222 47% 15%;
  --muted-foreground: 215 20% 65%;
  --border: 222 47% 20%;
}

:root[data-theme='green-dark'] {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 7.5%;
  --card-foreground: 210 40% 98%;
  --primary: 158 64% 45%;
  --primary-foreground: 210 40% 98%;
  --accent: 158 64% 50%;
  --accent-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --border: 217.2 32.6% 17.5%;
}

:root[data-theme='purple-dark'] {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 7.5%;
  --card-foreground: 210 40% 98%;
  --primary: 263 70% 58%;
  --primary-foreground: 210 40% 98%;
  --accent: 262 83% 55%;
  --accent-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --border: 217.2 32.6% 17.5%;
}

:root[data-theme='orange-dark'] {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 7.5%;
  --card-foreground: 210 40% 98%;
  --primary: 25 95% 55%;
  --primary-foreground: 210 40% 98%;
  --accent: 20 90% 50%;
  --accent-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --border: 217.2 32.6% 17.5%;
}

:root[data-theme='pink-dark'] {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 7.5%;
  --card-foreground: 210 40% 98%;
  --primary: 340 82% 60%;
  --primary-foreground: 210 40% 98%;
  --accent: 330 81% 55%;
  --accent-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --border: 217.2 32.6% 17.5%;
}

@theme {
  /* Dynamic mapped variables for Tailwind v4 */
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));

  /* Fonts */
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Transitions & Animations */
  --animate-pulse-slow: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  @keyframes flow {
    0% { background-position: 0% 50%; }
    100% { background-position: 100% 50%; }
  }

  @keyframes scan {
    0% { top: 0%; opacity: 0; }
    10% { opacity: 0.5; }
    90% { opacity: 0.5; }
    100% { top: 100%; opacity: 0; }
  }

  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
}

@utility glass-panel {
  background: hsla(var(--background) / 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid hsla(var(--primary) / 0.2);
}

@utility scanline {
  width: 100%;
  height: 2px;
  background: hsla(var(--primary) / 0.3);
  position: absolute;
  animation: scan 4s linear infinite;
  top: 0;
  left: 0;
  opacity: 0.5;
  pointer-events: none;
}

@utility animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

@layer base {
  * {
    border-color: hsl(var(--border) / 0.1);
    outline-color: hsl(var(--ring) / 0.5);
    transition-property: background-color, border-color, color, fill, stroke;
    transition-duration: 600ms;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  html {
    background-color: hsl(var(--background));
    color: hsl(var(--foreground));
  }
  body {
    @apply bg-background text-foreground font-display overflow-hidden;
  }
}

/* GPU-accelerated transforms */
@layer utilities {
  .will-change-transform { will-change: transform; }
  .will-change-opacity { will-change: opacity; }
  .will-change-auto { will-change: auto; }

  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .animate-fade-in { animation: none; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
