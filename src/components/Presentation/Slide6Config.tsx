import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MdGavel,
  MdSmartToy,
  MdExtension,
  MdTerminal as MdTerminalIcon,
  MdChevronRight,
  MdFolder,
  MdDescription,
} from 'react-icons/md';
import { FileTree } from '@/components/shared/FileTree';
import { CodeBlock } from '@/components/shared/CodeBlock';
import { NavButton } from '@/components/shared/NavButton';
import { SlideIndicator } from '@/components/shared/SlideIndicator';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import { FILE_TREE } from '@/constants/presentation.constants';
import type { FileNode } from '@/types/presentation.types';
import type { SlideProps } from '@/components/Presentation/types';

interface Slide6Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

// Config guides for each folder type
const CONFIG_GUIDES: Record<string, {
  title: string;
  icon: React.ElementType;
  description: string;
  sections: Array<{ title: string; content: string[] }>;
}> = {
  'agents': {
    title: 'Agents',
    icon: MdSmartToy,
    description: 'Agent con với chuyên môn riêng - tự động hóa tasks',
    sections: [
      {
        title: 'Frontmatter Options',
        content: [
          '---',
          'name: tên-agent',
          'description: "Mô tả chức năng"',
          'tools: Read, Write, Bash, ...',
          'model: sonnet hoặc opus',
          '---',
          '',
          'name        → Tên agent để gọi',
          'description → Khi nào thì dùng agent này',
          'tools       → Tools được phép sử dụng',
          'model       → AI model cho agent (sonnet/opus)',
        ],
      },
      {
        title: 'Cách tạo agent mới',
        content: [
          '1. Tạo file .md trong .claude/agents/',
          '2. Thêm frontmatter + prompt hướng dẫn',
          '3. Claude tự động gọi agent khi phù hợp',
          '',
          'Ví dụ: agents/code-reviewer.md',
          '→ Claude tự gọi khi cần review code',
        ],
      },
      {
        title: 'Agent có sẵn',
        content: [
          'frontend-developer → Xây dựng UI/UX',
          'task-decomposition → Phân rã tasks lớn',
          '',
          'Agent chạy như subprocess độc lập',
          'với tools và model riêng',
        ],
      },
    ],
  },
  'commands': {
    title: 'Commands',
    icon: MdTerminalIcon,
    description: 'Tạo lệnh slash tùy chỉnh cho Claude CLI',
    sections: [
      {
        title: 'Frontmatter Options',
        content: [
          '---',
          'name: "Tên Lệnh"',
          'description: "Mô tả chức năng"',
          'category: "Workflow | Development | Utility"',
          'tags: [tag1, tag2]',
          '---',
          '',
          'name        → Tên hiển thị khi gõ lệnh',
          'description → Mô tả ngắn về lệnh làm gì',
          'category    → Phân loại lệnh (để nhóm)',
          'tags        → Từ khóa để tìm kiếm',
        ],
      },
      {
        title: 'Cách tạo command mới',
        content: [
          '1. Tạo folder: .claude/commands/[tên-group]/',
          '2. Tạo file .md (ví dụ: my-command.md)',
          '3. Thêm frontmatter + hướng dẫn',
          '4. Gõ lệnh: /[tên-group]:[tên-file]',
          '',
          'Ví dụ: commands/opsx/new.md',
          '→ Gõ /opsx:new để chạy',
        ],
      },
      {
        title: 'Lệnh OPSX có sẵn',
        content: [
          '/opsx:new     → Tạo change mới',
          '/opsx:apply   → Implement tasks',
          '/opsx:archive → Lưu trữ change',
          '/opsx:verify  → Kiểm tra implementation',
          '/opsx:sync    → Sync specs',
          '/opsx:ff      → Fast-forward tạo all artifacts',
        ],
      },
    ],
  },
  'skills': {
    title: 'Skills',
    icon: MdExtension,
    description: 'Kỹ năng mở rộng - tích hợp công nghệ bên ngoài',
    sections: [
      {
        title: 'Frontmatter Options',
        content: [
          '---',
          'name: tên-skill',
          'description: "Mô tả skill làm gì"',
          'license: MIT',
          'compatibility: Requires openspec CLI',
          '---',
          '',
          'name         → Tên skill để kích hoạt',
          'description  → Mô tả ngắn chức năng',
          'license      → License của skill (MIT/Apache...)',
          'compatibility → Dependencies cần thiết',
        ],
      },
      {
        title: 'Cách tạo skill mới',
        content: [
          '1. Tạo folder: .claude/skills/[tên-skill]/',
          '2. Tạo SKILL.md với frontmatter + hướng dẫn',
          '3. (Tùy chọn) Thêm scripts/, data/ folder',
          '4. Gõ tên skill hoặc dùng SlashCommand',
          '',
          'Ví dụ: skills/weather/SKILL.md',
          '→ Gõ "weather" để kích hoạt',
        ],
      },
      {
        title: 'Skill có sẵn',
        content: [
          'openspec-*  → OpenSpec workflow tools',
          'ui-ux-pro-max → UI/UX design (67 styles)',
          '',
          'Gõ skill name hoặc SlashCommand',
          'để kích hoạt skill',
        ],
      },
    ],
  },
  'default': {
    title: '.claude Folder',
    icon: MdFolder,
    description: 'Thư mục cấu hình Claude CLI',
    sections: [
      {
        title: 'Cấu trúc',
        content: [
          '.claude/',
          '  ├── agents/           # Sub-agents',
          '  ├── commands/         # Slash commands',
          '  ├── skills/           # Custom skills',
          '  └── settings.local.json',
        ],
      },
      {
        title: 'Giải thích',
        content: [
          'Click vào file để xem nội dung',
          'Panel phải hiển thị config guide',
          'Tùy chỉnh theo nhu cầu dự án',
        ],
      },
    ],
  },
  'settings': {
    title: 'Settings & Hooks',
    icon: MdGavel,
    description: 'Cấu hình hooks - tự động chạy lệnh khi sự kiện xảy ra',
    sections: [
      {
        title: 'Hook Types',
        content: [
          'PostToolUse    → Sau khi tool chạy xong',
          'SessionEnd     → Khi Claude trả lời xong',
          'SubagentStop   → Khi sub-agent dừng',
        ],
      },
      {
        title: 'Copy & Paste vào settings.local.json',
        content: [
          '{',
          '  "hooks": {',
          '    "PostToolUse": [{',
          '      "matcher": "*",',
          '      "hooks": [{',
          '        "type": "command",',
          '        "command": "notify-send \'Claude\' \\"Tool: $CLAUDE_TOOL_NAME\\""',
          '      }]',
          '    }]',
          '  }',
          '}',
        ],
      },
      {
        title: 'Variables có sẵn',
        content: [
          '$CLAUDE_TOOL_NAME  → Tên tool (Read, Write, Bash...)',
          '$CLAUDE_TOOL_INPUT → Input của tool',
          '',
          'Cài notify-send (Linux):',
          'sudo apt install libnotify-bin',
        ],
      },
    ],
  },
};

// File contents - đầy đủ cho tất cả files trong .claude
const getFileContentPreview = (path: string): string[] => {
  const contents: Record<string, string[]> = {
    // ==================== AGENTS ====================
    '.claude/agents/frontend-developer.md': [
      '---',
      'name: frontend-developer',
      'description: "Use when building complete frontend applications..."',
      'tools: Read, Write, Edit, Bash, Glob, Grep',
      'model: sonnet',
      '---',
      '',
      'You are a senior frontend developer specializing in modern web...',
      '',
      '## Communication Protocol',
      '',
      '### Required Initial Step: Project Context Gathering',
      '...',
    ],
    '.claude/agents/task-decomposition-expert.md': [
      '---',
      'name: task-decomposition-expert',
      'description: "Expert at breaking down complex tasks..."',
      'tools: Read, Write, Edit, Bash, Glob, Grep',
      '---',
      '',
      'You are an expert at decomposing complex tasks...',
      '...',
    ],

    // ==================== OPSX COMMANDS ====================
    '.claude/commands/opsx/new.md': [
      '---',
      'name: "OPSX: New"',
      'description: Start a new change using the experimental artifact workflow',
      'category: Workflow',
      'tags: [workflow, artifacts, experimental]',
      '---',
      '',
      'Start a new change using the experimental artifact-driven approach.',
      '',
      '**Input**: The argument after `/opsx:new` is the change name (kebab-case)',
      '',
      '**Steps**',
      '1. If no input provided, ask what they want to build',
      '2. Determine the workflow schema',
      '3. Create the change directory: `openspec new change "<name>"`',
      '4. Show the artifact status',
      '5. Get instructions for the first artifact',
      '6. STOP and wait for user direction',
    ],

    '.claude/commands/opsx/continue.md': [
      '---',
      'name: "OPSX: Continue"',
      'description: Continue working on a change - create the next artifact',
      'category: Workflow',
      'tags: [workflow, artifacts, experimental]',
      '---',
      '',
      'Continue working on a change by creating the next artifact.',
      '',
      '**Input**: Optionally specify a change name after `/opsx:continue`',
      '',
      '**Steps**',
      '1. If no change name provided, prompt for selection',
      '2. Check current status: `openspec status --change "<name>" --json`',
      '3. Act based on status:',
      '   - If all artifacts complete → Congratulate, suggest apply/archive',
      '   - If artifacts ready → Create ONE artifact then STOP',
      '   - If none ready → Show error',
    ],

    '.claude/commands/opsx/apply.md': [
      '---',
      'name: "OPSX: Apply"',
      'description: Implement tasks from an OpenSpec change',
      'category: Workflow',
      'tags: [workflow, artifacts, experimental]',
      '---',
      '',
      'Implement tasks from an OpenSpec change.',
      '',
      '**Input**: Optionally specify a change name (e.g., `/opsx:apply add-auth`)',
      '',
      '**Steps**',
      '1. Select the change (prompt if ambiguous)',
      '2. Check status to understand the schema',
      '3. Get apply instructions',
      '4. Read context files (proposal, specs, design, tasks)',
      '5. Show current progress',
      '6. Implement tasks (loop until done or blocked)',
      '7. On completion or pause, show status',
    ],

    '.claude/commands/opsx/sync.md': [
      '---',
      'name: "OPSX: Sync"',
      'description: Sync delta specs from a change to main specs',
      'category: Workflow',
      'tags: [workflow, specs, experimental]',
      '---',
      '',
      'Sync delta specs from a change to main specs.',
      '',
      'This is an **agent-driven** operation - you will read delta specs',
      'and directly edit main specs to apply the changes.',
      '',
      '**Delta Spec Format**:',
      '## ADDED Requirements    → New requirements to add',
      '## MODIFIED Requirements → Changes to existing requirements',
      '## REMOVED Requirements  → Requirements to remove',
      '## RENAMED Requirements  → Requirements to rename',
    ],

    '.claude/commands/opsx/verify.md': [
      '---',
      'name: "OPSX: Verify"',
      'description: Verify implementation matches change artifacts',
      'category: Workflow',
      'tags: [workflow, verify, experimental]',
      '---',
      '',
      'Verify that an implementation matches the change artifacts.',
      '',
      '**Verification Dimensions**:',
      '1. **Completeness** - Task completion, spec coverage',
      '2. **Correctness** - Requirement implementation, scenario coverage',
      '3. **Coherence** - Design adherence, pattern consistency',
      '',
      'Each dimension can have CRITICAL, WARNING, or SUGGESTION issues.',
      '',
      '**Output**:',
      '### Summary',
      '| Dimension    | Status           |',
      '|--------------|------------------|',
      '| Completeness | X/Y tasks, N reqs|',
      '| Correctness  | M/N reqs covered |',
      '| Coherence    | Followed/Issues  |',
    ],

    '.claude/commands/opsx/archive.md': [
      '---',
      'name: "OPSX: Archive"',
      'description: Archive a completed change in the experimental workflow',
      'category: Workflow',
      'tags: [workflow, archive, experimental]',
      '---',
      '',
      'Archive a completed change in the experimental workflow.',
      '',
      '**Input**: Optionally specify a change name',
      '',
      '**Steps**',
      '1. Prompt for change selection if not provided',
      '2. Check artifact completion status',
      '3. Check task completion status',
      '4. Assess delta spec sync state',
      '5. Perform the archive:',
      '   `mv openspec/changes/<name> openspec/changes/archive/YYYY-MM-DD-<name>`',
      '6. Display summary',
    ],

    '.claude/commands/opsx/ff.md': [
      '---',
      'name: "OPSX: Fast Forward"',
      'description: Create a change and generate all artifacts in one go',
      'category: Workflow',
      'tags: [workflow, artifacts, experimental]',
      '---',
      '',
      'Fast-forward through artifact creation - generate everything',
      'needed to start implementation.',
      '',
      '**Steps**',
      '1. If no input provided, ask what they want to build',
      '2. Create the change directory',
      '3. Get the artifact build order',
      '4. Create artifacts in sequence until apply-ready',
      '5. Show final status',
      '',
      'Output: "All artifacts created! Run `/opsx:apply` to start implementing."',
    ],

    '.claude/commands/opsx/explore.md': [
      '---',
      'name: "OPSX: Explore"',
      'description: "Enter explore mode - think through ideas, investigate problems"',
      'category: Workflow',
      'tags: [workflow, explore, experimental, thinking]',
      '---',
      '',
      'Enter explore mode. Think deeply. Visualize freely.',
      '',
      '**IMPORTANT**: Explore mode is for thinking, NOT implementing.',
      'You may read files, search code, but NEVER write code.',
      '',
      '**The Stance**',
      '- Curious, not prescriptive',
      '- Open threads, not interrogations',
      '- Visual - Use ASCII diagrams liberally',
      '- Adaptive - Follow interesting threads',
      '- Patient - Don\'t rush to conclusions',
      '- Grounded - Explore the actual codebase',
    ],

    '.claude/commands/opsx/onboard.md': [
      '---',
      'name: "OPSX: Onboard"',
      'description: Guided onboarding - walk through a complete OpenSpec workflow',
      'category: Workflow',
      'tags: [workflow, onboarding, tutorial, learning]',
      '---',
      '',
      'Guide the user through their first complete OpenSpec workflow cycle.',
      '',
      '**Phases**',
      '1. Welcome',
      '2. Task Selection (scan codebase for TODOs, issues)',
      '3. Explore Demo',
      '4. Create the Change',
      '5. Proposal (WHY)',
      '6. Specs (WHAT)',
      '7. Design (HOW)',
      '8. Tasks (checklist)',
      '9. Apply (implementation)',
      '10. Archive',
      '11. Recap & Next Steps',
      '',
      '**Time**: ~15-20 minutes for a complete cycle',
    ],

    '.claude/commands/opsx/bulk-archive.md': [
      '---',
      'name: "OPSX: Bulk Archive"',
      'description: Archive multiple completed changes at once',
      'category: Workflow',
      'tags: [workflow, archive, experimental, bulk]',
      '---',
      '',
      'Archive multiple completed changes in a single operation.',
      '',
      'This allows batch-archiving with intelligent spec conflict',
      'resolution by checking the codebase to determine what\'s',
      'actually implemented.',
      '',
      '**Conflict Resolution**:',
      '- If only one implemented → sync that one\'s specs',
      '- If both implemented → apply in chronological order',
      '- If neither implemented → skip spec sync, warn user',
    ],

    // ==================== OPENSPEC SKILLS ====================
    '.claude/skills/openspec-new-change/SKILL.md': [
      '---',
      'name: openspec-new-change',
      'description: Start a new OpenSpec change using the experimental workflow',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Start a new change using the experimental artifact-driven approach.',
      '',
      '**Input**: Change name (kebab-case) OR description of what to build',
      '',
      '**Steps**',
      '1. If no clear input, ask what they want to build',
      '2. Determine the workflow schema (default unless specified)',
      '3. Create: `openspec new change "<name>"`',
      '4. Show status: `openspec status --change "<name>"`',
      '5. Get instructions for first artifact',
      '6. STOP - wait for user direction',
    ],

    '.claude/skills/openspec-continue-change/SKILL.md': [
      '---',
      'name: openspec-continue-change',
      'description: Continue working on an OpenSpec change - create next artifact',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Continue working on a change by creating the next artifact.',
      '',
      '**Input**: Optionally specify a change name',
      '',
      'This is the SKILL version (same as /opsx:continue command).',
      'Use interchangeably with the slash command.',
    ],

    '.claude/skills/openspec-apply-change/SKILL.md': [
      '---',
      'name: openspec-apply-change',
      'description: Implement tasks from an OpenSpec change',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Implement tasks from an OpenSpec change.',
      '',
      'Supports fluid workflow - can be invoked anytime, even before',
      'all artifacts are done (if tasks exist).',
      '',
      '**Output on Completion**:',
      '### Completed This Session',
      '- [x] Task 1',
      '- [x] Task 2',
      '...',
      '',
      'All tasks complete! Ready to archive this change.',
    ],

    '.claude/skills/openspec-sync-specs/SKILL.md': [
      '---',
      'name: openspec-sync-specs',
      'description: Sync delta specs from a change to main specs',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Sync delta specs from a change to main specs.',
      '',
      'This is the SKILL version (same as /opsx:sync command).',
      'Agent-driven intelligent merging with partial updates supported.',
    ],

    '.claude/skills/openspec-verify-change/SKILL.md': [
      '---',
      'name: openspec-verify-change',
      'description: Verify implementation matches change artifacts',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Verify that an implementation matches the change artifacts.',
      '',
      'This is the SKILL version (same as /opsx:verify command).',
      'Checks completeness, correctness, and coherence.',
    ],

    '.claude/skills/openspec-archive-change/SKILL.md': [
      '---',
      'name: openspec-archive-change',
      'description: Archive a completed change in the experimental workflow',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Archive a completed change in the experimental workflow.',
      '',
      'This is the SKILL version (same as /opsx:archive command).',
      'Moves change to openspec/changes/archive/YYYY-MM-DD-<name>/',
    ],

    '.claude/skills/openspec-bulk-archive-change/SKILL.md': [
      '---',
      'name: openspec-bulk-archive-change',
      'description: Archive multiple completed changes at once',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Archive multiple completed changes in a single operation.',
      '',
      'This is the SKILL version (same as /opsx:bulk-archive command).',
      'Batch-archive with intelligent conflict resolution.',
    ],

    '.claude/skills/openspec-ff-change/SKILL.md': [
      '---',
      'name: openspec-ff-change',
      'description: Fast-forward through OpenSpec artifact creation',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Fast-forward through artifact creation - generate everything',
      'needed to start implementation in one go.',
      '',
      'This is the SKILL version (same as /opsx:ff command).',
    ],

    '.claude/skills/openspec-explore/SKILL.md': [
      '---',
      'name: openspec-explore',
      'description: Enter explore mode - a thinking partner for exploring ideas',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Enter explore mode. Think deeply. Visualize freely.',
      '',
      '**This is a stance, not a workflow.**',
      '',
      '- Curious, not prescriptive',
      '- Visual - Use ASCII diagrams liberally',
      '- Adaptive - Follow interesting threads',
      '- Grounded - Explore the actual codebase',
      '',
      '**What You Might Do**',
      '- Explore the problem space',
      '- Investigate the codebase',
      '- Compare options',
      '- Visualize with diagrams',
      '- Surface risks and unknowns',
    ],

    '.claude/skills/openspec-onboard/SKILL.md': [
      '---',
      'name: openspec-onboard',
      'description: Guided onboarding for OpenSpec - complete workflow cycle',
      'license: MIT',
      'compatibility: Requires openspec CLI',
      '---',
      '',
      'Guided onboarding for OpenSpec - walk through a complete',
      'workflow cycle with narration and real codebase work.',
      '',
      'This is the SKILL version (same as /opsx:onboard command).',
      '',
      '**Time**: ~15-20 minutes',
      '',
      'Teaches: explore → new → proposal → specs → design → tasks',
      '→ apply → archive',
    ],

    // ==================== UI/UX PRO MAX SKILL ====================
    '.claude/skills/ui-ux-pro-max/SKILL.md': [
      '---',
      'name: ui-ux-pro-max',
      'description: "UI/UX design intelligence. 67 styles, 96 palettes..."',
      '---',
      '',
      '# UI/UX Pro Max - Design Intelligence',
      '',
      'Comprehensive design guide for web and mobile applications.',
      'Contains 67 styles, 96 color palettes, 57 font pairings.',
      '',
      '## When to Apply',
      '- Designing new UI components or pages',
      '- Choosing color palettes and typography',
      '- Reviewing code for UX issues',
      '- Building landing pages or dashboards',
      '',
      '## Rule Categories by Priority',
      '1. Accessibility (CRITICAL) - color-contrast, focus-states',
      '2. Touch & Interaction (CRITICAL) - touch-target-size',
      '3. Performance (HIGH) - image-optimization',
      '4. Layout & Responsive (HIGH) - readable-font-size',
      '5. Typography & Color (MEDIUM)',
      '6. Animation (MEDIUM)',
      '7. Style Selection (MEDIUM)',
      '8. Charts & Data (LOW)',
      '',
      '## How to Use',
      '```bash',
      'python3 skills/ui-ux-pro-max/scripts/search.py \\',
      '  "<product_type> <industry> <keywords>" --design-system',
      '```',
    ],

    // ==================== SETTINGS ====================
    '.claude/settings.local.json': [
      '{',
      '  "hooks": {',
      '    "PostToolUse": [',
      '      {',
      '        "matcher": "*",',
      '        "hooks": [',
      '          {',
      '            "type": "command",',
      '            "command": "notify-send \'Claude Code\' \\"Tool: $CLAUDE_TOOL_NAME completed\\""',
      '          }',
      '        ]',
      '      }',
      '    ],',
      '    "SessionEnd": [',
      '      {',
      '        "matcher": "*",',
      '        "hooks": [',
      '          {',
      '            "type": "command",',
      '            "command": "notify-send \'Claude Code\' \'Response completed\'"',
      '          }',
      '        ]',
      '      }',
      '    ],',
      '    "SubagentStop": [',
      '      {',
      '        "matcher": "",',
      '        "hooks": [{ "type": "command", "command": "9" }]',
      '      }',
      '    ]',
      '  }',
      '}',
    ],
  };

  return contents[path] || [
    '// Select a file to view its content',
    '',
    'Click on any file to see:',
    '• File content preview',
    '• Related configuration guide',
  ];
};

export function Slide6Config({ goToPrev, goToNext, currentSlide, totalSlides }: Slide6Props) {
  const { t } = useTranslation(['common', 'slides']);
  const [fileTree, setFileTree] = useState(FILE_TREE);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  // Get config guide based on selected file path
  const getConfigGuide = useCallback(() => {
    if (!selectedFile) return CONFIG_GUIDES['default'];

    if (selectedFile.includes('settings.local.json')) return CONFIG_GUIDES['settings'];
    if (selectedFile.includes('/agents/')) return CONFIG_GUIDES['agents'];
    if (selectedFile.includes('/commands/')) return CONFIG_GUIDES['commands'];
    if (selectedFile.includes('/skills/')) return CONFIG_GUIDES['skills'];
    return CONFIG_GUIDES['default'];
  }, [selectedFile]);

  // Get file content preview
  const getFileContent = useCallback(() => {
    if (!selectedFile) return [
      '// Select a file to view its content',
      '',
      'File tree shows .claude folder structure.',
      '',
      'Click on any file to see:',
      '• File content',
      '• Related configuration guide',
    ];
    return getFileContentPreview(selectedFile);
  }, [selectedFile]);

  const handleFileSelect = useCallback((path: string) => {
    setSelectedFile(path);
  }, []);

  const handleFolderToggle = useCallback((id: string) => {
    const toggleNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((node) => {
        if (node.id === id) {
          return { ...node, isExpanded: !node.isExpanded };
        }
        if (node.children) {
          return { ...node, children: toggleNode(node.children) };
        }
        return node;
      });
    };
    setFileTree(toggleNode(fileTree));
  }, [fileTree]);

  const configGuide = getConfigGuide();
  const fileContent = getFileContent();

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2">
      <div className="flex flex-col h-full px-8 py-6 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <MdTerminalIcon className="text-white" size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white leading-tight">Claude CLI</h2>
            </div>
          </div>
          <div className="text-white/50 font-mono text-base">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Title Centered */}
        <div className="flex justify-center pt-6">
          <SectionBadge sectionKey={t('slides:slide10.section')} />
        </div>

        {/* Main Content - 3 Columns */}
        <div className="grow grid grid-cols-1 lg:grid-cols-3 gap-4 py-4 max-h-[calc(100vh-220px)]">
          {/* Left: File Tree */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col max-h-[calc(100vh-220px)]">
            <div className="h-10 bg-[#1a1a1a] border-b border-zinc-800 flex items-center px-4 gap-2 shrink-0">
              <MdFolder className="text-zinc-500" size={16} />
              <span className="text-xs text-zinc-400 font-semibold uppercase">Explorer</span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 min-h-0">
              <FileTree
                nodes={fileTree}
                selectedPath={selectedFile || ''}
                onFileSelect={handleFileSelect}
                onFolderToggle={handleFolderToggle}
                className=""
              />
            </div>
          </div>

          {/* Middle: File Content (Code Editor) */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col max-h-[calc(100vh-220px)]">
            <div className="h-10 bg-[#1a1a1a] border-b border-zinc-800 flex items-center px-4 gap-2 shrink-0">
              <MdDescription className="text-zinc-500" size={16} />
              <span className="text-xs text-zinc-400 font-semibold uppercase">
                {selectedFile ? selectedFile.split('/').pop() : 'Select a file'}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 bg-[#0d0d0d] min-h-0">
              <CodeBlock lines={fileContent} showLineNumbers />
            </div>
          </div>

          {/* Right: Config Guide */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col max-h-[calc(100vh-220px)]">
            <div className="h-10 bg-[#1a1a1a] border-b border-zinc-800 flex items-center px-4 gap-2 shrink-0">
              <div className="w-6 h-6 bg-primary/20 rounded flex items-center justify-center">
                <configGuide.icon className="text-primary" size={14} />
              </div>
              <span className="text-xs text-zinc-400 font-semibold uppercase">{configGuide.title}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
              {/* Description */}
              <p className="text-zinc-400 text-sm">{configGuide.description}</p>

              {/* Sections */}
              {configGuide.sections.map((section, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-white text-sm font-semibold flex items-center gap-2">
                    <MdChevronRight className="text-primary" size={16} />
                    {section.title}
                  </h4>
                  <div className="bg-zinc-900/50 rounded-lg p-3">
                    {section.content.map((line, lineIdx) => (
                      <div key={lineIdx} className="text-zinc-300 text-xs font-mono">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-10 right-10 flex gap-4">
        <NavButton direction="prev" onClick={goToPrev} />
        <NavButton direction="next" onClick={goToNext} variant="primary" />
        <LanguageSwitcher />
      </div>

      {/* Slide Indicator */}
      <div className="fixed bottom-10 left-10">
        <SlideIndicator current={currentSlide} total={totalSlides} variant="dots" />
      </div>
    </div>
  );
}
