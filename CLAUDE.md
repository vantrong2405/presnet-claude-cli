# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**IMPORTANT: Communicate in Vietnamese. Always greet "Hello bé tập coding" before starting any task.**

## Communication Rules

- **Communicate in Vietnamese**: All explanations, comments, and user-facing text MUST be in Vietnamese
- **Code in English**: All code (variable names, function names, class names, comments in code, etc.) MUST be in English
- **Exceptions**: Only user-facing UI text can be in Vietnamese/Vietnamese-English bilingual via i18n

## Common Agent Mistakes to Avoid

When implementing tasks, watch out for these frequent mistakes:

1. **Not reading files before editing** - ALWAYS use `Read` tool before `Edit` to understand existing code context
2. **Wrong color values** - When user asks for specific colors (e.g., "xanh lá"), use correct Tailwind classes (`text-green-400`, NOT `text-teal` or similar)
3. **Forgetting to verify changes** - After editing, ALWAYS check the result (browser, screenshot, or build test)
4. **Making assumptions** - When requirements are unclear, use `AskUserQuestion` tool instead of guessing
5. **Over-engineering** - Keep changes minimal and focused on what was requested. Don't add "improvements" unless asked
6. **Missing context** - When using subagents, provide full context including previous conversation, file paths, and specific requirements
7. **Not using parallel operations** - When multiple independent operations exist, run them in a single message for better performance
8. **Ignoring TypeScript errors** - After code changes, run `npm run build` to catch type errors early

## Development Commands

- `npm run dev` - Start Vite dev server with HMR
- `npm run build` - TypeScript type check then build for production
- `npm run lint` - Run ESLint on the codebase
- `npm run preview` - Preview production build locally

## Tech Stack

- **React 19** with TypeScript
- **Vite 8** (beta) as bundler/dev server
- **React Compiler** enabled via `babel-plugin-react-compiler` (impacts dev & build performance)
- **Tailwind CSS v4** with `@tailwindcss/vite` plugin
- **OpenSpec** - Spec-driven development workflow with artifact-based changes

## Project Structure

```
|-- src/
    |-- apis/               # API function definitions
    |-- assets/             # Static assets (images, fonts, icons, etc.)
    |-- components/         # React components
    |   |-- Presentation/   # Presentation slide components
    |   |-- shared/         # Shared components
    |   |-- ui/             # Base UI components (Button, Input, etc.)
    |-- constants/          # Constants files
    |-- types/              # TypeScript type definitions
    |-- hooks/              # Custom hooks
    |-- layouts/            # Layout components
    |-- pages/              # Project pages
    |   |-- Presentation/   # Presentation page
    |-- lib/                # External library configs
    |-- providers/          # Providers (theme, store, etc.)
    |-- schemas/            # Validation schemas (zod, yup, ...)
    |-- stores/             # State management (Redux, MobX, etc.)
    |-- styles/             # Global CSS or SCSS
    |-- utils/              # Common utility functions
    |-- App.tsx             # Root component
    |-- routes.tsx          # Router definitions
    |-- main.tsx            # Application entry point
```

## OpenSpec Workflow

This project uses OpenSpec's experimental artifact-driven workflow for changes. Available commands:

- `/opsx:new` or `openspec-new-change` skill - Start a new change
- `/opsx:continue` or `openspec-continue-change` skill - Create next artifact in a change
- `/opsx:apply` or `openspec-apply-change` skill - Implement tasks from a change
- `/opsx:sync` or `openspec-sync-specs` skill - Sync delta specs to main specs
- `/opsx:verify` or `openspec-verify-change` skill - Verify implementation before archiving
- `/opsx:archive` or `openspec-archive-change` skill - Archive a completed change
- `/opsx:ff` or `openspec-ff-change` skill - Fast-forward through artifact creation
- `/opsx:explore` or `openspec-explore` skill - Explore mode for thinking through ideas

The default schema is `spec-driven`, which typically follows: proposal → tasks → implementation → verification.

## TypeScript Configuration

- Strict mode enabled
- Unused locals/parameters checked
- JSX uses `react-jsx` transform (no import needed)
- Module resolution: bundler mode for Vite

## Coding Conventions

### Components
- Use functional components with hooks
- Named exports for components, default exports for pages
- Component files use PascalCase: `Presentation.tsx`, `Slide1Hero.tsx`

### File Naming
- Components: `PascalCase.tsx`
- Hooks: `useCamelCase.ts`
- Utils: `camelCase.ts`
- Types: `PascalCase.types.ts`
- Constants: `UPPER_CASE.ts` or `camelCase.constants.ts`

### Imports Order
1. React imports
2. Third-party libraries
3. Internal components (relative)
4. Shared components
5. Utils, hooks, types
6. CSS/Styles

### State Management
- Prefer local state with `useState`
- Complex state use `useReducer`
- Global state in `src/stores/`

### Styling
- Use Tailwind CSS utilities
- Custom styles in `src/styles/`
- Component-specific styles use inline or Tailwind classes

### Error Handling
- Wrap async operations with try-catch
- Display clear error messages to users
- Log errors for debugging (console.error or logging service)

## Tool Usage Preferences

**ALWAYS prioritize using MCP tools and subagents over direct operations:**

### MCP Tools Priority
- Use **browser MCP tools** (`mcp__playwright__*`) for web automation, testing, and scraping
- Use **web reader MCP** (`mcp__web_reader__webReader`, `mcp__web-search-prime__webSearchPrime`) for fetching web content
- Use **image analysis MCP** (`mcp__zai-mcp-server__*`, `mcp__4_5v_mcp__*`) for image/video analysis
- Use **UI/UX MCP** (`ui-ux-pro-max` skill) for UI design tasks

### Subagent Priority
- Use **Task tool with subagent_type** for complex multi-step operations
- Use **Explore agent** (`subagent_type=Explore`) for codebase exploration and research
- Use **general-purpose agent** for multi-step tasks requiring autonomous execution
- Use **frontend-developer agent** for React/Next.js/Vue/Angular tasks
- Use **Plan agent** for architectural design and implementation planning

### When to Use Direct Tools vs Subagents
| Task Type | Approach |
|-----------|----------|
| Search file patterns | Use `Glob` tool directly |
| Search code content | Use `Grep` tool directly |
| Read specific files | Use `Read` tool directly |
| Edit known files | Use `Edit` tool directly |
| Explore codebase | Use `Task` with `Explore` agent |
| Complex refactoring | Use `Task` with `general-purpose` agent |
| UI/UX design | Use `ui-ux-pro-max` skill |
| OpenSpec workflow | Use `/opsx:*` slash commands |

### Parallel Execution
- Launch multiple independent operations in a single message when possible
- Use `run_in_background: true` for long-running tasks
- Retrieve results with `TaskOutput` when needed
