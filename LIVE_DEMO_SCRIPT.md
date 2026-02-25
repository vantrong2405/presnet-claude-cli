# 🎯 Claude CLI Presentation - Live Demo Script

Tài liệu này tổng hợp toàn bộ kịch bản và các câu lệnh cần thiết để Boss demo trực tiếp. Boss chỉ cần **Copy & Paste** theo từng bước.

---

## 🛠 Chuẩn bị trước demo
1. Mở Terminal (ITerm2 hoặc VS Code Terminal).
2. Tạo một folder rác để demo: `mkdir demo-claude && cd demo-claude`
3. Đảm bảo đã cài Claude CLI: `export ANTHROPIC_API_KEY='your-key-here'` (nếu chưa cấu hình).

---

## 🚀 FLOW DEMO CHI TIẾT

### BƯỚC 1: Khởi tạo Project (`/init`)
*Mục tiêu: Show khả năng tự quét codebase và tạo file cấu hình.*

```bash
claude
```
*(Trong giao diện Claude)*:
```bash
/init
```
> **Nói:** "Claude CLI sẽ tự động quét toàn bộ cấu trúc thư mục của bạn để hiểu ngữ cảnh dự án trước khi bắt đầu."

---

### BƯỚC 2: Giải quyết Task thực tế
*Mục tiêu: Show khả năng viết code và quản lý file.*

**Câu lệnh yêu cầu:**
```text
Hãy tạo một server ExpressJS đơn giản có 1 route GET /health trả về status "ok". Sau đó viết một file script test bằng curl để kiểm tra route này.
```

---

### BƯỚC 3: Quản lý Context (`/compact`)
*Mục tiêu: Show cách tiết kiệm Token và dọn dẹp lịch sử.*

> Boss hãy chat vài câu linh tinh, sau đó chạy:

```bash
/compact
```
> **Nói:** "Khi hội thoại quá dài, /compact giúp tóm tắt lại những gì đã làm, giúp tiết kiệm Token và duy trì sự ổn định cho AI."

---

### BƯỚC 4: Tìm kiếm thông minh (`grep`, `glob`)
*Mục tiêu: Show các Tool mà Claude có thể sử dụng trực tiếp trên máy Boss.*

**Câu lệnh yêu cầu:**
```text
Hãy tìm xem trong dự án này có file nào đang sử dụng port 3000 không?
```

---

### BƯỚC 5: Agentic Workflow (Dùng Agent con)
*Mục tiêu: Đây là phần "Wow" nhất. Show sub-agents.*

**Câu lệnh yêu cầu:**
```text
Sử dụng một sub-agent chuyên về review code để đánh giá file server.js vừa tạo. Hãy tập trung vào vấn đề bảo mật và performance.
```

---

### BƯỚC 6: Demo MCP (Model Context Protocol)
*Mục tiêu: Show khả năng kết nối với thế giới bên ngoài (Google Search, Playwright...).*

**Câu lệnh yêu cầu (Cần cài MCP Playwright):**
```text
Sử dụng Playwright để truy cập vào trang google.com, chụp ảnh màn hình và cho tôi biết tiêu đề của trang web đó là gì.
```

---

## 🧹 Dọn dẹp sau Demo

```bash
/clear
```
*(Thoát Claude CLI)*:
```bash
exit
```

---

## 💡 Mẹo cho Boss:
- **Phím tắt:** Sử dụng `Tab` để autocomplete lệnh và đường dẫn file trong Claude CLI cực nhanh.
- **Dừng AI:** Nếu AI đang viết code "quá đà", nhấn `Ctrl + C` để ngắt lệnh ngay lập tức.
- **Multi-line:** Nếu muốn paste một đoạn prompt dài nhiều dòng, hãy gõ `"""` (ba dấu nháy) trước và sau đoạn đó.

---
**CHÚC BOSS CÓ MỘT BUỔI PRESENT THÀNH CÔNG RỰC RỠ!** 🚀
