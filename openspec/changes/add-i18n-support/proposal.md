## Why

Ứng dụng hiện tại chỉ hỗ trợ tiếng Anh, nhưng cần mở rộng sang tiếng Việt (vi) để phục vụ người dùng trong nước. Việc thêm I18n sẽ cho phép:
- Người dùng chuyển đổi ngôn ngữ dễ dàng thông qua UI
- Đa dạng hóa người dùng và cải thiện accessibility
- Lưu trữ preference ngôn ngữ trong URL state (shareable links)
- Mở rộng cho các ngôn ngữ khác trong tương lai
- Dùng YAML format cho translations để dễ maintain

## What Changes

- Thêm I18n support cho tiếng Anh (en) và tiếng Việt (vi)
- Tạo language switcher button ở footer
- Sử dụng URL query parameter (?lang=en hoặc ?lang=vi) để quản lý state
- Default ngôn ngữ là tiếng Anh (en)
- Translation files dùng YAML format thay vì JSON
- Chuẩn bị codebase để dễ dàng thêm ngôn ngữ mới

## Capabilities

### New Capabilities

- `i18n-provider`: Context provider để quản lý ngôn ngữ toàn ứng dụng
- `language-switcher`: Footer button component để chuyển đổi ngôn ngữ
- `url-lang-state`: Custom hook để sync ngôn ngữ với URL query params
- `yaml-translations`: YAML-based translation files với comments support
- `i18n-yaml-loader`: Custom loader để parse YAML files tại build time

### Modified Capabilities

- `presentation-ui`: Bổ sung translation keys vào existing slide components
- `app-routing`: Cập nhật để đọc và sync ?lang query parameter

## Impact

- **Dependencies**: Thêm i18next, react-i18next, js-yaml
- **New Folders**: `src/i18n/` (config, loader), `src/locales/` (en/, vi/ với .yaml files)
- **New Components**: `LanguageSwitcher.tsx` trong footer
- **New Hooks**: `useLocaleFromUrl.ts` để quản lý ngôn ngữ từ URL
- **URL Pattern**: Thêm `?lang=en|vi` query param vào URL
- **Default Language**: `en` (English)
- **Translation Files**: YAML format (.yaml) thay vì JSON
- **Translation Keys**: Cần refactor existing text trong slides sang translation keys

## Reference Design

- Language switcher: Button ở góc dưới cùng footer, hiển thị current locale (EN/VI)
- URL state: `http://localhost:5173/?lang=en` hoặc `http://localhost:5173/?lang=vi`
- Khi click switcher: Toggle giữa en/vi và cập nhật URL query param
- Component nhận language từ context và hiển thị text tương ứng
- YAML files support comments để giải thích context
