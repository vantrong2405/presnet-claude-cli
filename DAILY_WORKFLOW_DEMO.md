# 🛠 Daily Workflow - Claude CLI (Kịch bản Demo Thực tế)

Tài liệu này tập trung vào cách sử dụng Claude CLI trong công việc hàng ngày, giúp Boss show được sự hỗ trợ mạnh mẽ của AI trong luồng làm việc thực tế.

---

## 📅 FLOW 1: Bắt đầu ngày mới (Context Preparation)
*Mục tiêu: Show cách Claude hiểu dự án chỉ sau 1 lệnh.*

1. **Check status dự án:**
```bash
claude
```
*(Trong Claude)*:
```text
Dự án này đang ở trạng thái nào? Có lỗi lint hay TODO nào chưa giải quyết không?
```

2. **Dọn dẹp Context cũ:**
```text
/clear
```

---

## 🛠 FLOW 2: Sửa bug nhanh (The "Fix-it" Loop)
*Mục tiêu: Show khả năng đọc log, tìm file và sửa code cực nhanh.*

1. **Giả lập lỗi (Dành cho Boss):** Hãy cố tình xóa 1 dấu ngoặc hoặc đổi tên biến trong code. Sau đó chạy build/dev để lấy log lỗi.
2. **Yêu cầu Claude sửa:**
```text
Tôi đang gặp lỗi này khi chạy npm run dev: [Dán log lỗi vào đây]. Hãy tìm file gây lỗi và sửa nó giúp tôi.
```
> **Điểm nhấn:** Claude sẽ tự dùng `grep` tìm file, `read` nội dung và `edit` để sửa.

---

## 🧠 FLOW 3: Giải thích Code khó (Reverse Engineering)
*Mục tiêu: Dùng cho lúc tiếp nhận dự án mới hoặc đọc code của đồng nghiệp.*

1. **Yêu cầu giải thích:**
```text
Hãy giải thích kiến trúc của module [Tên module/File]. Nó tương tác với các thành phần khác như thế nào? Vẽ sơ đồ ASCII cho tôi dễ hình dung.
```

---

## 🚀 FLOW 4: Tạo tính năng mới (Feature Implementation)
*Mục tiêu: Show sự kết hợp giữa kiến thức AI và file hệ thống.*

1. **Yêu cầu code:**
```text
Bổ sung một API endpoint mới để [Mô tả tính năng, ví dụ: lưu log người dùng]. Hãy tuân thủ đúng pattern đang có trong project.
```
> **Nói:** "Claude sẽ nhìn vào các file hiện có để áp dụng đúng Coding Convention của dự án mà không cần giải thích nhiều."

---

## 🧪 FLOW 5: Viết Unit Test & Review (The Quality Guard)
*Mục tiêu: Hoàn tất công việc trong ngày.*

1. **Viết test:**
```text
Viết unit test cho file tôi vừa sửa. Đảm bảo độ bao phủ các trường hợp biên.
```

2. **Tự Review lại:**
```text
Trước khi tôi commit, hãy giả làm một Senior Developer và review lại toàn bộ thay đổi của tôi trong session này. Có điểm nào cần tối ưu không?
```

---

## 💡 Các lệnh "Cứu cánh" hằng ngày:
- **Khi AI viết sai:** `Dừng lại, bạn đang hiểu sai ý tôi. Module này cần dùng thư viện X thay vì Y.`
- **Khi muốn tiết kiệm Token:** `/compact` (Dùng sau mỗi 30-45p làm việc liên tục).
- **Khi muốn copy code ra ngoài:** `/copy` (Claude sẽ copy phản hồi cuối cùng vào clipboard cho Boss).

---
**Lời nhắn:** Demo theo workflow này sẽ khiến mọi người thấy Claude CLI thực sự là một "cộng sự" (Partner) chứ không chỉ là một công cụ chat bình thường. Chúc Boss tỏa sáng! 🌟
