## ADDED Requirements

### Requirement: Port HTML slides sang React components
Hệ thống PHẢI port 4 HTML slides từ `notebooks/stitch/` sang React components sử dụng Tailwind CSS.

#### Scenario: Slide 1 Hero component
- **KHI** user xem slide 1
- **THÌ** hệ thống hiển thị title "PRESENT: CLAUDE CLI" với primary color accent
- **THÌ** laptop mockup với terminal hiển thị `npx @anthropic-ai/claude-code` command
- **THÌ** ambient background glows (800x600px và 96x96px circles) được render
- **THÌ** dot grid pattern background (40px spacing) được hiển thị
- **THÌ** Author "Đoàn Võ Văn Trọng" và Company "Tomosia" hiển thị trong footer

#### Scenario: Slide 2 What Is component
- **KHI** user xem slide 2
- **THÌ** hệ thống hiển thị heading "Claude CLI là gì?"
- **THÌ** left column hiển thị 3 bullet points với icons (terminal, cloud_off, folder_open)
- **THÌ** right column hiển thị terminal window với `claude run build` và `claude fix errors` commands
- **THÌ** bottom banner hiển thị "NHANH HƠN IDE" với 3 benefits
- **THÌ** top nav hiển thị logo và "SLIDE 02 / 04" counter

#### Scenario: Slide 3 Comparison component
- **KHI** user xem slide 3
- **THÌ** hệ thống hiển thị heading "Claude CLI vs Cursor"
- **THÌ** left column (Claude CLI) có gradient border với primary color
- **THÌ** right column (Cursor) có neutral styling
- **THÌ** mỗi column hiển thị Strengths và Limitations sections
- **THÌ** footer hiển thị quote "Claude CLI không thay thế IDE..."
- **THÌ** dot indicators hiển thị 3 dots (dot giữa filled)

#### Scenario: Slide 4 VS Code Config component
- **KHI** user xem slide 4
- **THÌ** hệ thống hiển thị VS Code-style frame với title bar
- **THÌ** left sidebar hiển thị file tree (Claude_Project > .claude > rules/agents/skills)
- **THÌ** tab bar hiển thị open files (coding.md active, config.yaml)
- **THÌ** code editor hiển thị coding.md với line numbers
- **THÌ** right panel hiển thị Rules, Sub-Agents, và System Skills sections
- **THÌ** status bar hiển thị branch "main*" và "Claude CLI: ACTIVE"

### Requirement: Tích hợp Tailwind CSS
Hệ thống PHẢI cấu hình Tailwind CSS v4 qua npm (không CDN) với custom colors và fonts.

#### Scenario: Tailwind configuration
- **KHI** project được build
- **THÌ** hệ thống sử dụng `@tailwindcss/vite` plugin
- **THÌ** custom colors được định nghĩa: primary (#d97959), background-dark (#0F0E0C, #1f1613), background-light (#f8f6f6)
- **THÌ** custom fonts được cấu hình: Inter (display), JetBrains Mono (mono)
- **THÌ** custom border radius values match reference HTML

#### Scenario: CSS purging
- **KHI** production build được tạo
- **THÌ** unused Tailwind classes được remove
- **THÌ** chỉ used classes từ slide components được include

### Requirement: Tích hợp Google Fonts và Icons
Hệ thống PHẢI load fonts qua Google Fonts CDN và icons qua `react-icons`.

#### Scenario: Font loading
- **KHI** application loads
- **THÌ** Inter font weights (300, 400, 500, 600, 700) được load
- **THÌ** JetBrains Mono weights (400, 500) được load

#### Scenario: Icons usage
- **KHI** components cần icons
- **THÌ** hệ thống import từ `react-icons/md` (Material Design)
- **THÌ** icon names match reference HTML (ChevronLeft, ChevronRight, Terminal, etc.)

### Requirement: Navigate giữa slides
Hệ thống PHẢI cung cấp keyboard và on-screen navigation controls.

#### Scenario: Navigate với keyboard
- **KHI** user nhấn ArrowRight hoặc Space key
- **THÌ** hệ thống advances tới next slide với transition
- **KHI** user nhấn ArrowLeft key
- **THÌ** hệ thống goes to previous slide với transition
- **KHI** user nhấn Escape key
- **THÌ** hệ thống exits full-screen presentation mode

#### Scenario: Navigate với on-screen controls
- **KHI** user click circular prev button (bottom-left trên slide 1, bottom-right trên others)
- **THÌ** hệ thống goes to previous slide
- **KHI** user click circular next button (với primary background)
- **THÌ** hệ thống advances tới next slide
- **KHI** user ở trên first slide
- **THÌ** prev button bị visually disabled hoặc hidden

#### Scenario: Slide indicators
- **KHI** user xem bất kỳ slide nào
- **THÌ** slide counter hiển thị current position (e.g., "01 / 24", "02 / 04")
- **THÌ** dot indicators reflect current slide position

### Requirement: Interactive file tree trên Slide 4
Hệ thống PHẢI cung cấp clickable file tree với state management.

#### Scenario: Click file tree items
- **KHI** user click "coding.md" trong file tree
- **THÌ** tab bar hiển thị coding.md như active tab
- **THÌ** code editor hiển thị coding.md content với syntax highlighting
- **KHI** user click folder icons (rules, agents, skills)
- **THÌ** folder expands/collapses để show child items

#### Scenario: Tab bar navigation
- **KHI** user click tab trong tab bar
- **THÌ** code editor switches để show selected file content
- **THÌ** active tab có primary border-top

### Requirement: Display terminal components
Hệ thống PHẢI render terminal window components với correct styling.

#### Scenario: Terminal window trên Slide 1
- **KHI** terminal được display trên slide 1
- **THÌ** window hiển thị macOS-style buttons (red, amber, green circles)
- **THÌ** window title hiển thị "zsh — claude-code"
- **THÌ** content hiển thị prompt với path và `npx @anthropic-ai/claude-code` command
- **THÌ** cursor pulse animation được shown

#### Scenario: Terminal window trên Slide 2
- **KHI** terminal được display trên slide 2
- **THÌ** window hiển thị command history với `claude run build` và output
- **THÌ** success messages hiển thị green checkmarks
- **THÌ** info messages hiển thị blue "i" icons
- **THÌ** warning messages hiển thị yellow triangle icons
- **THÌ** cursor có pulse animation

### Requirement: Apply visual effects và animations
Hệ thống PHẢI render background effects matching reference HTML.

#### Scenario: Ambient background glows
- **KHI** slide 1 được displayed
- **THÌ** large primary/10 glow circle (800x600px) được centered với 120px blur
- **THÌ** smaller primary/5 glow circle (96x96px) được positioned top-right với 100px blur

#### Scenario: Background patterns
- **KHI** slide 1 hoặc 3 được displayed
- **THÌ** dot grid pattern (radial-gradient) được render với 40px spacing (slide 1) hoặc 24px spacing (slide 3)
- **KHI** slide 2 được displayed
- **THÌ** không có background pattern (solid color)

### Requirement: Responsive layout
Hệ thống PHẢI adapt layouts cho different viewport sizes.

#### Scenario: Desktop viewing (>= 1024px)
- **KHI** viewport width >= 1024px
- **THÌ** two-column layouts display side-by-side
- **THÌ** slide content sử dụng full max-w-7xl container
- **THÌ** VS Code layout maintains aspect-video ratio

#### Scenario: Tablet viewing (768px - 1023px)
- **KHI** viewport width giữa 768px và 1023px
- **THÌ** two-column layouts có thể stack hoặc scale
- **THÌ** font sizes scale sử dụng md: breakpoints

#### Scenario: Mobile viewing (< 768px)
- **KHI** viewport width < 768px
- **THÌ** single-column layout được used
- **THÌ** VS Code sidebar có thể collapse hoặc move
- **THÌ** navigation remains accessible

### Requirement: Slide transitions
Hệ thống PHẢI cung cấp smooth transitions giữa slides.

#### Scenario: Slide transition
- **KHI** user navigates giữa slides
- **THÌ** transition completes trong khoảng 300ms
- **THÌ** new slide renders completely trước khi transition ends
- **KHI** transition completes
- **THÌ** không có layout shift xảy ra
