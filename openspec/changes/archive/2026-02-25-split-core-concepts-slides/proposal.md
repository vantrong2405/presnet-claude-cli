## Why

Slide 4 hiện tại ("Khái niệm Cốt lõi") đang gộp 5 khái niệm quan trọng (MCP, Commands, Skills, Rules, Agents) vào một slide duy nhất. Điều này làm cho nội dung quá dày và khó đọc. Cần tách thành các slide riêng để mỗi khái niệm được trình bày chi tiết, dễ hiểu hơn.

## What Changes

- Tách Slide 4 hiện tại thành 5 slide riêng biệt, mỗi slide dành cho một khái niệm:
  - Slide 4A: MCP (Servers)
  - Slide 4B: Commands (Lệnh)
  - Slide 4C: Skills (Kỹ năng)
  - Slide 4D: Rules (Quy tắc)
  - Slide 4E: Agents (Tác vụ)
- Mỗi slide mới sẽ có:
  - Icon đại diện riêng
  - Màu sắc chủ đạo tương ứng
  - Mô tả chi tiết hơn về khái niệm
  - Ví dụ cụ thể (nếu có)
- Cập nhật số thứ tự slide từ Slide 5 trở đi
- Cập nhật navigation logic để điều hướng qua các slide mới

## Capabilities

### New Capabilities

- `split-core-concepts`: Tách 5 khái niệm cốt lõi thành các slide riêng biệt với layout và animation phù hợp

### Modified Capabilities

- `presentation-navigation`: Cập nhật navigation để hỗ trợ số lượng slide mới tăng từ 8 lên 12 slides

## Impact

- **Components affected**:
  - `src/components/Presentation/Slide4RulesSkills.tsx` - Sẽ được refactor hoặc thay thế bởi 5 components mới
  - `src/pages/Presentation/index.tsx` - Cập nhật danh sách slide
- **Translations affected**:
  - `src/locales/vi/slides.yaml` - Thêm translations cho 5 slide mới
  - `src/locales/en/slides.yaml` - Thêm English translations cho 5 slide mới
- **Total slides**: 8 → 12 slides
