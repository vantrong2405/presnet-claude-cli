## Why

Cần port các slide presentation HTML/Tailwind có sẵn sang React application. 4 file HTML slides trong `notebooks/stitch/` thể hiện một presentation design hoàn chỉnh nhưng tồn tại dưới dạng static HTML files. Chuyển sang React sẽ cho phép:
- Single-page application với dynamic slide navigation
- Reusable components cho consistent styling
- State management cho interactive elements (file tree, tabs)
- Dễ dàng deploy và maintain

## What Changes

- Port 4 static HTML slides sang React components
- Tích hợp Tailwind CSS v4 vào existing Vite build (thay thế CDN)
- Thêm Google Fonts (Inter, JetBrains Mono) và react-icons
- Implement slide state management và navigation
- Tạo VS Code-style interactive file tree cho Slide 4
- Thêm keyboard navigation (arrow keys, escape, space)

## Capabilities

### New Capabilities

- `presentation-ui`: React-based slide deck porting HTML/Tailwind design với 4 slides (Hero, What-is, Comparison, VS Code Config), keyboard navigation, và interactive elements

### Modified Capabilities

None (đây là feature mới)

## Impact

- **Dependencies**: Thêm Tailwind CSS v4 (via npm), react-icons
- **New Components**: Presentation wrapper, 4 slide components, reusable UI elements (Terminal, CodeBlock, FileTree, TabBar)
- **Build Config**: Cập nhật vite.config.ts cho Tailwind v4 plugin
- **Fonts**: Inter (display), JetBrains Mono (code)
- **Colors**: primary (#d97959), background-dark (#0F0E0C, #1f1613), background-light (#f8f6f6)
- **New Folders**: `src/pages/Presentation/`, `src/hooks/`, `src/constants/`, `src/types/`, `src/styles/`

## Reference Design

Slide designs được định nghĩa trong `notebooks/stitch/`:
- `slide_1:_intro_-_present_claude_cli/code.html` - Hero với laptop mockup
- `slide_2:_what_is_claude_cli?/code.html` - Two-column với terminal
- `slide_3:_claude_cli_vs_cursor/code.html` - Comparison layout
- `slide_4:_commands_&_configuration/code.html` - VS Code-style với file tree
