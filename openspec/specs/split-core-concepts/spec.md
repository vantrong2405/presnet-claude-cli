# Split Core Concepts

## Purpose

The presentation should display separate slides for each core concept (MCP, Commands, Skills, Rules, Agents) with distinct visual themes and detailed information, instead of a single consolidated slide.

## Requirements

### Requirement: Five individual concept slides
The presentation SHALL display five separate slides for core concepts (MCP, Commands, Skills, Rules, Agents) instead of a single consolidated slide.

#### Scenario: Navigate through concept slides
- **WHEN** user advances from Slide 3 to Slide 4
- **THEN** system displays MCP (Servers) slide
- **AND** user can navigate through 5 concept slides (4A, 4B, 4C, 4D, 4E)
- **AND** after Slide 4E, user advances to Slide 9 (formerly Slide 5)

### Requirement: MCP slide with cyan theme
The MCP slide SHALL display with cyan color scheme, MdHub icon, and detailed Model Context Protocol information.

#### Scenario: View MCP slide
- **WHEN** user navigates to Slide 4A
- **THEN** system displays MCP (Servers) title
- **AND** shows MdHub icon in cyan color
- **AND** displays description: "Model Context Protocol - Tiêu chuẩn kết nối Claude với các công cụ và dữ liệu bên ngoài"
- **AND** includes examples of MCP use cases (databases, APIs, services)

### Requirement: Commands slide with blue theme
The Commands slide SHALL display with blue color scheme, MdTerminal icon, and detailed command information.

#### Scenario: View Commands slide
- **WHEN** user navigates to Slide 4B
- **THEN** system displays Commands (Lệnh) title
- **AND** shows MdTerminal icon in blue color
- **AND** displays description about system commands and slash commands
- **AND** includes common command examples (/init, /clear, /opsx:new)

### Requirement: Skills slide with purple theme
The Skills slide SHALL display with purple color scheme, MdExtension icon, and detailed skills information.

#### Scenario: View Skills slide
- **WHEN** user navigates to Slide 4C
- **THEN** system displays Skills (Kỹ năng) title
- **AND** shows MdExtension icon in purple color
- **AND** displays description about external framework integration
- **AND** includes examples (openspec, ui-ux)

### Requirement: Rules slide with orange theme
The Rules slide SHALL display with orange color scheme, MdGavel icon, and detailed rules information.

#### Scenario: View Rules slide
- **WHEN** user navigates to Slide 4D
- **THEN** system displays Rules (Quy tắc) title
- **AND** shows MdGavel icon in orange color
- **AND** displays description about project constitution via CLAUDE.md
- **AND** explains coding style and process enforcement

### Requirement: Agents slide with emerald theme
The Agents slide SHALL display with emerald color scheme, MdSmartToy icon, and detailed agents information.

#### Scenario: View Agents slide
- **WHEN** user navigates to Slide 4E
- **THEN** system displays Agents (Tác vụ) title
- **AND** shows MdSmartToy icon in emerald color
- **AND** displays description about specialized sub-agents
- **AND** includes examples (Frontend, Backend, Security agents)

### Requirement: Renumbered existing slides
Slides 5-8 SHALL be renumbered to 9-12 to accommodate the new concept slides.

#### Scenario: Navigate to slides after concept slides
- **WHEN** user completes all 5 concept slides
- **THEN** next slide is Slide 9 (Commands & Demo, formerly Slide 5)
- **AND** navigation shows correct slide numbers (9/12, 10/12, 11/12, 12/12)
