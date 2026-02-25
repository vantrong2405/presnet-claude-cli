# PROPOSAL: PRESENT – CLAUDE CLI

## Objective

Introduce Claude CLI as a system-level Agent that operates independently of the IDE.

- Demonstrate why Claude CLI is **fast** – **flexible** – **suitable** for automation / SSH / server.
- Be honest about pros & cons, from a Tech Lead perspective.

---

## User Interface & Detailed Content

### SLIDE 1 — PRESENT: CLAUDE CLI

#### Content

**Title** (centered, large, bold):

```
PRESENT: CLAUDE CLI
```

**Meta** (smaller, below):

- Author: Đoàn Võ Văn Trọng
- Company: Tomosia

#### UI Layout

- **Background**: deep black (#0F0E0C)
- **Accent**: Claude orange (#D97757)
- **Bottom**: Laptop mockup with Terminal / Markdown block inside showing:

```
# Install Claude CLI
npx @anthropic-ai/claude-code
```

#### Purpose

- Position immediately: this is a CLI, not an IDE
- Show audience it's installable – runnable – real

---

### SLIDE 2 — What is Claude CLI?

#### Main Content

**Headline**:

```
Claude CLI là gì?
```

**Bullet points** (short – technical):

- Claude CLI is an AI Agent running in Terminal
- IDE-independent
- Operates directly on filesystem & system

**Key message**:

```
Nhanh hơn IDE vì:
- Không phụ thuộc UI
- Không bị giới hạn file đang mở
- Thực thi trực tiếp theo command
```

#### UI Layout

- **Left**: Text / Bullets
- **Right**: Terminal animation (light typing effect)

```bash
$ claude run build
$ claude fix errors
```

#### Purpose

- Explain concept clearly – briefly – no marketing
- Lead to IDE comparison

---

### SLIDE 3 — Comparison: Claude CLI vs Cursor

#### UI Layout

Two parallel columns with clear Pros / Cons highlights

| | |
|---|---|
| **Claude CLI** | **Cursor (IDE)** |
| | |
| **Pros** | **Pros** |
| - Runs in SSH / Server | - Strong UI for: |
| - No IDE needed |   - code review |
| - Fast (no UI state dependency) |   - approve / diff |
| - Works with entire project, not just current file | - Good for pair-programming |
| - Suitable for automation / agentic workflow | |
| | |
| **Cons** | **Limitations** |
| - Weaker in code review | - IDE-dependent |
| - No UI for: | - Not suitable for SSH / server |
|   - approve / reject | - Limited by currently open file context |
|   - direct visual comments | |
| - Harder for new devs to follow logic | |

**Closing message**:

> Claude CLI không thay thế IDE.
> Nó giải quyết những bài toán IDE không làm tốt.

---

### SLIDE 4 — Claude CLI Commands & Configuration

This slide is the technical core, styled like VS Code but running in web.

#### Overall UI

Split into 2 horizontal columns:

| Left: Markdown / File Tree | Right: Detail Panel |
|---|---|

#### LEFT SIDE — Markdown + File Structure

Display exact Claude Code config structure:

```
claude/
├─ rules/
│  └─ coding.md
├─ agents/
│  └─ test-agent.md
├─ skills/
│  └─ db.md
└─ CLAUDE.md
```

- Folder icons
- Clickable items
- Markdown displays in original format

#### RIGHT SIDE — Detail View (Dynamic)

**When clicking `rules/`**:

Show content explanation:

- **Rules là gì?**
  - Là tập luật ràng buộc hành vi của Claude
  - Giúp Claude làm đúng chuẩn team

- **Cách config rules**
  - Viết bằng Markdown
  - Áp dụng cho toàn project
  - Ưu tiên hơn prompt ngắn hạn

**When clicking `agents/`**:

Explain Sub-agent:

- **Mỗi agent = 1 vai trò:**
  - test agent
  - refactor agent
  - infra agent

**When clicking `skills/`**:

- **Skill là khả năng mở rộng**
  - Examples:
    - DB access
    - Git
    - CI/CD

#### Purpose

Show Tech Leads that:

- Claude CLI has structure
- It's controllable
- Not just AI talking randomly

---

## Summary for Audience

| Slide | Topic |
|-------|-------|
| **Slide 1** | Intro & real installation |
| **Slide 2** | What is Claude CLI, why it's fast |
| **Slide 3** | Straight comparison – no hiding weaknesses |
| **Slide 4** | Prove technical seriousness |
