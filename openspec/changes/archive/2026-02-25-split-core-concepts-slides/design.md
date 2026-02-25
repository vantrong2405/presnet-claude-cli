## Context

Hiện tại Slide 4 (`Slide4RulesSkills.tsx`) hiển thị 5 khái niệm cốt lõi trong một grid layout 2 cột. Mỗi khái niệm chỉ có 2-3 dòng mô tả ngắn. Tổng số slide hiện tại là 8.

**Current state:**
- `Slide4RulesSkills.tsx`: Component duy nhất render 5 concepts
- Grid layout `grid-cols-1 md:grid-cols-2` với 5 items
- Translations trong `slides.yaml` phần `slide4`

**Constraints:**
- Phải giữ nguyên animation style và design language hiện tại
- Không được ảnh hưởng đến các slide khác (Slide 1-3, 5-8)
- Cần renumber slides từ 5→9, 6→10, 7→11, 8→12

## Goals / Non-Goals

**Goals:**
- Tạo 5 slide components riêng biệt, mỗi slide tập trung vào một khái niệm
- Mỗi slide có thêm chi tiết: ví dụ cụ thể, use cases, hoặc mini demo
- Giữ nguyên color scheme và icon mapping hiện tại
- Navigation mượt qua các slide mới

**Non-Goals:**
- Thay đổi design system hoặc animation framework
- Sửa nội dung của các slide khác (1-3, 5-8 hiện tại)
- Thêm tính năng mới ngoài việc tách slide

## Decisions

### 1. Component Structure

Tạo 5 components riêng theo pattern `<Slide4{ConceptName}.tsx>`:

```
src/components/Presentation/
├── Slide4MCP.tsx          # MCP (Servers) - Cyan, MdHub
├── Slide4Commands.tsx     # Commands (Lệnh) - Blue, MdTerminal
├── Slide4Skills.tsx       # Skills (Kỹ năng) - Purple, MdExtension
├── Slide4Rules.tsx        # Rules (Quy tắc) - Orange, MdGavel
├── Slide4Agents.tsx       # Agents (Tác vụ) - Emerald, MdSmartToy
```

**Rationale:** Tách components cho phép mỗi slide có layout riêng biệt nếu cần (ví dụ: MCP slide có thể thêm diagram, Commands slide có thể thêm table).

**Alternative considered:** Giữ một component với props - nhưng sẽ bị limit về flexibility.

### 2. Slide Numbering Strategy

Rename existing components để reflect new numbering:

| Old | New | Component |
|-----|-----|-----------|
| Slide 4 | Slide 4-8 | 5 new components |
| Slide 5 | Slide 9 | `Slide5Commands.tsx` → `Slide9Commands.tsx` |
| Slide 6 | Slide 10 | `Slide6Configuration.tsx` → `Slide10Configuration.tsx` |
| Slide 7 | Slide 11 | `Slide7DemoVideos.tsx` → `Slide11DemoVideos.tsx` |
| Slide 8 | Slide 12 | `Slide8ThankYou.tsx` → `Slide12ThankYou.tsx` |

**Rationale:** Đơn giản, dễ track. Component name khớp với slide number.

### 3. Translation Structure

Mỗi concept sẽ có riêng section trong `slides.yaml`:

```yaml
# Slide 4A - MCP
slide4a:
  title: "MCP (Servers)"
  subtitle: "Model Context Protocol"
  description: "..."
  example: "..."

# Slide 4B - Commands
slide4b:
  title: "Commands (Lệnh)"
  ...
```

**Rationale:** Flexibility cho translations, mỗi slide có thể có thêm fields riêng.

### 4. Layout Design cho mỗi slide

Mỗi slide mới sẽ follow pattern:
- Header: Icon + Title + Subtitle
- Main content: Description chi tiết + Examples/Use cases
- Bottom: Tip quote hoặc key takeaway
- Navigation: Prev/Next buttons

**Special considerations:**
- **MCP slide**: Có thể thêm mini diagram hiển thị connection flow
- **Commands slide**: Có thể thêm table các常用 commands
- **Agents slide**: Có thể thêm list các agent types với icons

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Tăng số lượng slide có thể làm presentation bị dài | Thêm auto-play hoặc quick-skip navigation option |
| Renumbering có thể gây confusion với existing references | Keep old component names as aliases hoặc comment |
| 5 new components = more code to maintain | Extract shared logic vào custom hook `useConceptSlide` |

## Migration Plan

1. Create 5 new slide components
2. Add translations to `slides.yaml`
3. Update `Presentation/index.tsx` với new slide order
4. Rename existing Slide 5-8 components
5. Update all imports and references
6. Test navigation flow
7. Delete old `Slide4RulesSkills.tsx`
