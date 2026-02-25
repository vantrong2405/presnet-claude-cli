import type { FileNode, Slide, SlideConfig } from '@/types/presentation.types';

export const TOTAL_SLIDES = 13 as const;

export const SLIDE_CONFIGS: Record<Slide, SlideConfig> = {
  1: { id: 1, title: 'INTRODUCING: CLAUDE CLI', showSlideNumber: true },
  2: { id: 2, title: 'What is Claude CLI?', showSlideNumber: true },
  3: { id: 3, title: 'Claude CLI vs Cursor', showSlideNumber: true },
  4: { id: 4, title: 'MCP (Servers)', showSlideNumber: true },
  5: { id: 5, title: 'Commands', showSlideNumber: true },
  6: { id: 6, title: 'Skills', showSlideNumber: true },
  7: { id: 7, title: 'Rules', showSlideNumber: true },
  8: { id: 8, title: 'Agents', showSlideNumber: true },
  9: { id: 9, title: 'Hooks', showSlideNumber: true },
  10: { id: 10, title: 'Commands & Live Demo', showSlideNumber: true },
  11: { id: 11, title: 'Configuration & Project Structure', showSlideNumber: true },
  12: { id: 12, title: 'Advanced Demos', showSlideNumber: true },
  13: { id: 13, title: 'Thank You', showSlideNumber: false },
};

// Real .claude structure from the project
export const FILE_TREE: FileNode[] = [
  {
    id: 'claude',
    name: '.claude',
    type: 'folder',
    isExpanded: true,
    path: '.claude',
    children: [
      {
        id: 'claude-agents',
        name: 'agents',
        type: 'folder',
        isExpanded: false,
        path: '.claude/agents',
        children: [
          { id: 'agent-frontend', name: 'frontend-developer.md', type: 'file', path: '.claude/agents/frontend-developer.md' },
          { id: 'agent-task', name: 'task-decomposition-expert.md', type: 'file', path: '.claude/agents/task-decomposition-expert.md' },
        ],
      },
      {
        id: 'claude-commands',
        name: 'commands',
        type: 'folder',
        isExpanded: true,
        path: '.claude/commands',
        children: [
          {
            id: 'opsx',
            name: 'opsx',
            type: 'folder',
            isExpanded: true,
            path: '.claude/commands/opsx',
            children: [
              { id: 'opsx-new', name: 'new.md', type: 'file', path: '.claude/commands/opsx/new.md' },
              { id: 'opsx-continue', name: 'continue.md', type: 'file', path: '.claude/commands/opsx/continue.md' },
              { id: 'opsx-apply', name: 'apply.md', type: 'file', path: '.claude/commands/opsx/apply.md' },
              { id: 'opsx-sync', name: 'sync.md', type: 'file', path: '.claude/commands/opsx/sync.md' },
              { id: 'opsx-verify', name: 'verify.md', type: 'file', path: '.claude/commands/opsx/verify.md' },
              { id: 'opsx-archive', name: 'archive.md', type: 'file', path: '.claude/commands/opsx/archive.md' },
              { id: 'opsx-ff', name: 'ff.md', type: 'file', path: '.claude/commands/opsx/ff.md' },
              { id: 'opsx-explore', name: 'explore.md', type: 'file', path: '.claude/commands/opsx/explore.md' },
              { id: 'opsx-onboard', name: 'onboard.md', type: 'file', path: '.claude/commands/opsx/onboard.md' },
              { id: 'opsx-bulk-archive', name: 'bulk-archive.md', type: 'file', path: '.claude/commands/opsx/bulk-archive.md' },
            ],
          },
        ],
      },
      {
        id: 'claude-skills',
        name: 'skills',
        type: 'folder',
        isExpanded: false,
        path: '.claude/skills',
        children: [
          {
            id: 'openspec-new-change',
            name: 'openspec-new-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-new-change',
            children: [
              { id: 'openspec-new-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-new-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-apply-change',
            name: 'openspec-apply-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-apply-change',
            children: [
              { id: 'openspec-apply-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-apply-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-continue-change',
            name: 'openspec-continue-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-continue-change',
            children: [
              { id: 'openspec-continue-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-continue-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-sync-specs',
            name: 'openspec-sync-specs',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-sync-specs',
            children: [
              { id: 'openspec-sync-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-sync-specs/SKILL.md' },
            ],
          },
          {
            id: 'openspec-verify-change',
            name: 'openspec-verify-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-verify-change',
            children: [
              { id: 'openspec-verify-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-verify-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-archive-change',
            name: 'openspec-archive-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-archive-change',
            children: [
              { id: 'openspec-archive-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-archive-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-bulk-archive-change',
            name: 'openspec-bulk-archive-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-bulk-archive-change',
            children: [
              { id: 'openspec-bulk-archive-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-bulk-archive-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-ff-change',
            name: 'openspec-ff-change',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-ff-change',
            children: [
              { id: 'openspec-ff-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-ff-change/SKILL.md' },
            ],
          },
          {
            id: 'openspec-explore',
            name: 'openspec-explore',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-explore',
            children: [
              { id: 'openspec-explore-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-explore/SKILL.md' },
            ],
          },
          {
            id: 'openspec-onboard',
            name: 'openspec-onboard',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/openspec-onboard',
            children: [
              { id: 'openspec-onboard-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/openspec-onboard/SKILL.md' },
            ],
          },
          {
            id: 'ui-ux-pro-max',
            name: 'ui-ux-pro-max',
            type: 'folder',
            isExpanded: false,
            path: '.claude/skills/ui-ux-pro-max',
            children: [
              { id: 'ui-ux-skill-md', name: 'SKILL.md', type: 'file', path: '.claude/skills/ui-ux-pro-max/SKILL.md' },
              { id: 'ui-ux-scripts', name: 'scripts/', type: 'folder', path: '.claude/skills/ui-ux-pro-max/scripts' },
              { id: 'ui-ux-data', name: 'data/', type: 'folder', path: '.claude/skills/ui-ux-pro-max/data' },
            ],
          },
        ],
      },
      {
        id: 'claude-settings',
        name: 'settings.local.json',
        type: 'file',
        path: '.claude/settings.local.json',
      },
    ],
  },
];

export const SLIDE_2_TERMINAL_LINES = [
  { type: 'prompt' as const, content: '~/dev/projects' },
  { type: 'command' as const, content: 'npx @anthropic-ai/claude-code' },
  { type: 'info' as const, content: '✓ Claude CLI v1.0 initialized' },
  { type: 'info' as const, content: '✓ Connected to Claude Sonnet 4.5' },
  { type: 'prompt' as const, content: '' },
  { type: 'info' as const, content: 'Type your message or /help for commands...' },
  { type: 'prompt' as const, content: '' },
];

export const COMPARISON_DATA = {
  claudeCLI: {
    title: 'Claude CLI',
    badge: 'Automation Native',
    description: 'System-level AI agent optimized for terminal-first workflows and remote infrastructure.',
    strengths: [
      'Full SSH/Server Compatibility (Headless)',
      'Blazing fast execution & response cycles',
      'Scriptable for CI/CD & pipeline automation',
      'Direct filesystem & system tool access',
    ],
    limitations: [
      'Lack of visual diff & code review UI',
      'Steep learning curve for non-terminal users',
    ],
  },
  cursor: {
    title: 'Cursor',
    badge: 'UI Focused',
    description: 'IDE-based AI assistant built as a fork of VS Code for integrated developer experiences.',
    strengths: [
      'Superior visual code review & diffing UI',
      'Rich pair-programming visuals & context',
      'Seamless VS Code extension ecosystem',
      'Low friction for daily frontend/UI work',
    ],
    limitations: [
      'Hard dependency on the IDE environment',
      'Limited utility for remote server/CLI automation',
    ],
  },
};

export const PRESENTATION_META = {
  author: 'Đoàn Võ Văn Trọng',
  company: 'Tomosia',
};

export const KEYBOARD_CONFIG = {
  next: ['ArrowRight', ' '],
  prev: ['ArrowLeft'],
  exit: ['Escape'],
} as const;
