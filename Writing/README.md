# Writing — luyện Việt → Anh

Bộ skill dùng thư viện gốc, ra đoạn Việt theo chủ đề đa dạng và chấm bài Anh.
Bắt đầu: đọc AGENTS.md, rồi skills/vi-en-writing-coach/SKILL.md.

## Cách gọi

- “Writing hôm nay” / “Cho anh một đoạn Việt để viết sang Anh.”
- “Chấm đoạn này cho bài WR-YYYY-MM-DD-01: …”
- “Nhắc anh vài lỗi cần nhớ từ bài hôm qua.”
- “Cho anh xem bản tham khảo của bài …”
- “Xem tiến độ writing” / “Hôm nay viết chủ đề khoa học.”

Mặc định mức 1: bài Anh dự kiến 50–70 từ, 6–8 gợi ý, khoảng 5 ý và 2–3 từ trọng tâm.
Theo yêu cầu ngày 27/11/2026: **mỗi ngày một bài, làm và chấm một lần rồi kết thúc**,
đạt hay chưa đạt đều không phải viết lại. Ngày sau chọn đoạn mới, chủ đề/tình huống mới;
các lỗi được gài ôn tự nhiên trong bài mới. Bài cũ chưa nộp cũng không buộc phải làm lại
khi sang ngày mới. Hỏi thêm về nhận xét hoặc xin bản mẫu vẫn được, không tính thành bài mới.
Đạt: đủ ít nhất 80% ý, ít nhất 70% mục từ nội dung trong kho dùng đúng,
rõ ràng ít nhất 3/4, các ý cốt lõi được giữ đúng và không có mâu thuẫn làm đổi nghĩa.
Đây là tiêu chí luyện tập riêng, không phải điểm thi hay chứng nhận CEFR.

## Cấu trúc

- skills/: skill điều phối và sáu vai trò.
- references/: tiêu chí chấm, từ vựng, cấp độ, quy trình và hồ sơ.
- config/: ngưỡng, mức học, chủ đề, từ chức năng và biến thể bất quy tắc.
- templates/: mẫu dữ liệu và cách trình bày; không phải bài đã giao.
- scripts/writing.mjs: công cụ Node, dùng thư viện chuẩn, không cần cài package.
- state/: trạng thái khởi tạo và nhật ký thật; banks/ tạo khi chụp kho từ.
- sessions/: tự tạo khi giao bài, mỗi bài giữ đề, bản tham khảo và các lần nộp.
- tests/: kiểm tra độc lập, không tạo dữ liệu học giả.

## Công cụ

Chạy từ thư mục gốc dự án, Node 20 trở lên:

```powershell
node Writing/scripts/writing.mjs bank --terms portable,portability,supporter
node Writing/scripts/writing.mjs topic --seed first-writing
node Writing/scripts/writing.mjs snapshot
node Writing/scripts/writing.mjs tokens --lesson Writing/drafts/lesson.json --text Writing/drafts/reference.txt
node Writing/scripts/writing.mjs check --lesson Writing/drafts/lesson.json --text Writing/drafts/reference.txt --assessment Writing/drafts/reference-assessment.json --preflight
node Writing/scripts/writing.mjs issue --lesson Writing/drafts/lesson.json --text Writing/drafts/reference.txt --assessment Writing/drafts/reference-assessment.json
node Writing/scripts/writing.mjs record --id WR-YYYY-MM-DD-01 --text Writing/drafts/submission.txt --assessment Writing/drafts/assessment.json
node Writing/scripts/writing.mjs model --id WR-YYYY-MM-DD-01
node Writing/scripts/writing.mjs progress
node Writing/scripts/writing.mjs close --id WR-YYYY-MM-DD-01 --reason "Người học muốn bỏ qua bài này"
node Writing/scripts/writing.mjs validate-skills
node --test Writing/tests/writing.test.mjs
node Writing/tests/live-bank-check.mjs
```

Đường dẫn drafts trong ví dụ do người ra đề tạo từ templates và điền bằng dữ liệu thật.
Xóa cờ template_only trong bản sao khi đã điền đủ; các mẫu chưa điền không thể được giao bài.
tokens trả các token cần đối chiếu. Teacher hoàn thành sổ đối chiếu rồi check tính điểm.
issue chặn đề chưa qua kiểm tra và chặn bài thứ hai trong cùng ngày. record giữ nguyên
văn bài nộp, chấm một lần rồi kết thúc kể cả khi chưa đạt, cập nhật tiến độ Writing
và không sửa dữ liệu Quick. model ghi nhận việc xem mẫu, không mở lại bài đã chấm.
Tự chấm ngữ nghĩa, từ loại, lỗi và độ mạch lạc vẫn là nhiệm vụ của teacher.

Nguồn công cụ: skill-creator dùng để thiết kế cấu trúc. Trên máy này Python chỉ là
Windows App alias, nên dùng validate-skills bằng Node để kiểm tra frontmatter/name,
liên kết và scaffold, cùng các bài kiểm tra hành vi của công cụ.

Skill nằm đúng Writing theo yêu cầu; root AGENTS.md dẫn tới bộ này.
Không cần sao chép vào thư mục skill toàn cục.
