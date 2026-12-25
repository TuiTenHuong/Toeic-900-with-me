# Kế hoạch xây dựng Web App ôn luyện TOEIC (Mục tiêu 910 → 950+)

## 1. Tổng quan dự án

- **Bản chất ứng dụng:** Web App miễn phí 100%, chạy hoàn toàn trên trình duyệt máy tính, không cần máy chủ (backend), không cần đăng ký tài khoản và không tốn phí duy trì.
  - **React:** Thư viện giúp xây dựng giao diện tương tác mượt mà (nhấn là phản hồi ngay, không phải tải lại cả trang).
  - **Vite:** Công cụ giúp khởi chạy và đóng gói ứng dụng nhanh, nhẹ.
  - **Tailwind CSS:** Bộ công cụ tạo kiểu dáng giúp giao diện gọn gàng, hiện đại và dễ chuyển đổi màu Sáng / Tối.
- **Trọng tâm ôn luyện:** Thiết kế riêng cho người đã từng đạt **910 điểm** — bỏ qua phần kiến thức căn bản, tập trung khôi phục phản xạ tốc độ và xử lý các bẫy khó ở ngưỡng **850–990**.
- **Cách lưu dữ liệu ngay trên máy (100% riêng tư):**
  - **LocalStorage** *(ngăn kéo nhỏ trong trình duyệt, đọc tức thì)*: Lưu các cài đặt nhẹ như giao diện Sáng / Tối, tốc độ nghe mặc định và tiến độ tổng quan.
  - **IndexedDB** *(kho lưu trữ lớn ngay trong trình duyệt)*: Lưu bộ đề tự nạp, file âm thanh MP3 cá nhân, Sổ tay Lỗi sai và hệ thống thẻ Flashcard ôn tập ngắt quãng.

> **Lưu ý về dữ liệu:** Mọi thông tin học tập chỉ nằm trên trình duyệt máy tính của bạn. Bạn có thể xuất (Export) ra file **JSON** *(định dạng file văn bản gọn nhẹ, có cấu trúc rõ ràng)* để sao lưu bất cứ lúc nào.

---

## 2. Kiến trúc thư mục (Dự kiến)

```text
toeic-950-app/
├── index.html                  # Trang web gốc để trình duyệt mở ứng dụng
├── package.json                # Danh sách các thư viện cần dùng (React, Tailwind...)
├── vite.config.js              # Cấu hình giúp ứng dụng chạy nhanh và gọn nhẹ
├── PLAN.md                     # Bản kế hoạch tổng thể này
└── src/                        # Toàn bộ mã nguồn ứng dụng
    ├── main.jsx                # Điểm khởi chạy ứng dụng
    ├── App.jsx                 # Khung chính kết nối Sidebar và các màn hình học
    ├── index.css               # Giao diện chung & màu sắc Dark/Light mode
    ├── components/             # Các thành phần giao diện dùng lại nhiều nơi
    │   ├── layout/             # Thanh điều hướng Sidebar, Header, nút đổi Sáng/Tối
    │   ├── listening/          # Trình phát Audio/Web Speech, bảng Transcript highlight
    │   ├── reading/            # Khung chia đôi màn hình, công cụ bôi vàng, đồng hồ tốc độ
    │   └── review/             # Thẻ Flashcard SRS, bảng Sổ tay Lỗi sai, nút Sao lưu
    ├── pages/                  # 4 màn hình chức năng chính
    │   ├── DashboardPage.jsx   # Tổng quan tiến độ, tốc độ phản xạ, điểm yếu từng Part
    │   ├── ListeningPage.jsx   # Phòng luyện Nghe (Listening Studio)
    │   ├── ReadingPage.jsx     # Phòng luyện Đọc chia đôi màn hình (Split-Screen)
    │   └── ReviewPage.jsx      # Sổ tay Lỗi sai, Flashcard SRS & Sao lưu dữ liệu
    ├── data/                   # Bộ câu hỏi mẫu định dạng JSON chuẩn độ khó 850–990
    │   ├── part2-indirect.json # Mẫu Part 2: câu trả lời gián tiếp, bẫy đồng âm
    │   ├── part3-4-implied.json# Mẫu Part 3–4: hàm ý người nói, bẫy paraphrase
    │   ├── part5-6-advanced.json# Mẫu Part 5–6: từ vựng nâng cao, collocations, bẫy ngữ pháp
    │   └── part7-passages.json # Mẫu Part 7: đoạn văn đơn/đôi/ba, suy luận chéo
    ├── storage/                # Quản lý lưu trữ dữ liệu trên máy người dùng
    │   ├── localStore.js       # Đọc/ghi cài đặt nhanh (LocalStorage)
    │   ├── indexedDb.js        # Đọc/ghi dữ liệu lớn: MP3, đề tự nạp, lỗi sai, SRS (IndexedDB)
    │   └── backupService.js    # Xuất (Export) & Nhập (Import) toàn bộ dữ liệu ra file JSON
    └── utils/                  # Các hàm hỗ trợ tính toán
        ├── speechEngine.js     # Điều khiển giọng đọc máy Web Speech API (1.0x–1.25x)
        ├── srsAlgorithm.js     # Công thức nhắc ôn tập ngắt quãng (Spaced Repetition)
        └── paceTracker.js      # Tính thời gian trung bình mỗi câu & cảnh báo tốc độ
```

---

## 3. Kế hoạch triển khai theo 4 giai đoạn

### Giai đoạn 1: Khung giao diện & Bộ dữ liệu mẫu (Mức độ 850–990)

- **Mục tiêu:** Dựng xong bộ khung ứng dụng trực quan, dễ dùng và chuẩn bị sẵn nguồn câu hỏi mẫu chất lượng cao ở mức khó 850–990.
- **Tính năng chi tiết:**
  - **Khung giao diện:**
    - **Sidebar điều hướng:** Chuyển nhanh giữa 4 khu vực: Dashboard, Listening Studio, Reading Split-Screen và Ôn tập / Sao lưu.
    - **Dashboard tổng quan:** Hiển thị mục tiêu **950+**, tổng số câu đã luyện, tỉ lệ đúng theo từng Part, tốc độ trả lời trung bình và danh sách lỗi cần ôn trong ngày.
    - **Chế độ Sáng / Tối (Dark/Light mode):** Tự động lưu lựa chọn của bạn, tối ưu độ tương phản để đọc lâu không mỏi mắt.
  - **Bộ dữ liệu mẫu (JSON) chất lượng cao 850–990:**
    - **Part 2:** Câu trả lời gián tiếp *(indirect responses)*, bẫy lặp từ/đồng âm, câu hỏi đuôi và câu trần thuật.
    - **Part 3 & 4:** Câu hỏi hàm ý *(“What does the speaker imply when saying...”)*, bẫy diễn đạt lại *(paraphrase)* và câu hỏi kết hợp biểu đồ/lịch trình.
    - **Part 5 & 6:** Từ vựng thương mại nâng cao, cụm từ cố định *(collocations)*, giới từ/liên từ dễ nhầm và điền câu phù hợp ngữ cảnh.
    - **Part 7:** Đoạn đọc đơn/đôi/ba với bẫy suy luận *(inference)*, đối chiếu chéo nhiều văn bản và từ đồng nghĩa theo ngữ cảnh.
    - Mỗi câu đều kèm giải thích ngắn gọn lý do đúng/sai và gắn nhãn loại bẫy (ví dụ: `Paraphrase`, `Hàm ý`, `Từ vựng 900+`).
- **Kết quả sau giai đoạn 1:** Bạn mở được ứng dụng với giao diện hoàn chỉnh, xem Dashboard, đổi Sáng/Tối mượt mà và có sẵn kho đề mẫu chuẩn 850–990 để sẵn sàng luyện tập.

---

### Giai đoạn 2: Listening Studio (Phòng luyện Nghe chuyên sâu)

- **Mục tiêu:** Tái tạo môi trường luyện nghe tốc độ cao để khôi phục phản xạ nghe – hiểu và nhận diện bẫy paraphrase.
- **Tính năng chi tiết:**
  - **2 chế độ phát âm thanh linh hoạt:**
    1. **Giọng đọc máy tích hợp (Web Speech API):** *(tính năng đọc văn bản thành tiếng có sẵn trên trình duyệt, không cần tải file âm thanh)*. Cho phép chỉnh tốc độ từ **1.0x đến 1.25x** để rèn phản xạ nhanh hơn phòng thi thật, hỗ trợ đổi giọng đọc (Anh–Mỹ, Anh–Anh, Anh–Úc).
    2. **Nạp đề cá nhân từ máy tính:** Nút chọn file âm thanh **MP3** + file đề **JSON** từ máy tính (kèm sẵn file JSON mẫu để bạn dễ tự tạo hoặc nhờ AI tạo thêm đề); dữ liệu được lưu trong IndexedDB để lần sau học tiếp không phải tải lại.
  - **Công cụ phân tích sau khi làm bài:**
    - Nút **Ẩn / Hiện Transcript** *(lời thoại)* để bạn tự kiểm tra lại những đoạn nghe chưa rõ.
    - **Highlight từ khóa tự động:** Tô sáng cụm từ chứa đáp án và cặp từ paraphrase giữa lời thoại với phương án đúng.
    - Thanh tua nhanh tiến/lùi 5 giây và chế độ nghe lại từng câu.
- **Kết quả sau giai đoạn 2:** Bạn luyện nghe được ngay bằng bộ đề mẫu 850–990 hoặc tự nạp bộ đề MP3 ngoài (như ETS, Hacker) để luyện tốc độ 1.0x–1.25x kèm transcript highlight.

---

### Giai đoạn 3: Reading Split-Screen chuẩn thi máy tính

- **Mục tiêu:** Mô phỏng sát trải nghiệm làm bài Reading trên máy tính thật và kiểm soát chặt tốc độ từng câu.
- **Tính năng chi tiết:**
  - **Giao diện chia đôi màn hình (Split-Screen):**
    - Cột trái hiển thị bài đọc (có thanh chuyển tab mượt cho bài đọc đôi/ba).
    - Cột phải hiển thị câu hỏi và các phương án trả lời.
    - Hai cột **cuộn độc lập**, không bị kéo trôi lẫn nhau khi tra cứu thông tin.
  - **Công cụ bôi vàng (Highlight) trực tiếp:**
    - Quét chuột chọn bất kỳ chữ hoặc câu nào trong bài đọc để **tô vàng đánh dấu** (bấm lại để xóa), giúp khoanh vùng dẫn chứng khi đọc lướt.
  - **Đồng hồ đo tốc độ trung bình mỗi câu (Pace Tracker):**
    - Đếm thời gian tổng cả bài và tính **thời gian trung bình/câu** theo thời gian thực.
    - So sánh với mốc chuẩn 950+ để nhắc nhịp kịp thời (ví dụ: Part 5 ≤ 25 giây/câu, Part 6 ≤ 35 giây/câu, Part 7 ≤ 55 giây/câu).
- **Kết quả sau giai đoạn 3:** Bạn làm bài Reading như thi máy tính thật, kiểm soát được nhịp độ từng câu và rèn thói quen khoanh vùng dẫn chứng bằng bút highlight.

---

### Giai đoạn 4: Sổ tay Lỗi sai tự động + Flashcard SRS + Sao lưu dữ liệu

- **Mục tiêu:** Khép kín chu trình ôn tập để không lặp lại lỗi cũ và bảo vệ toàn bộ dữ liệu học tập lâu dài.
- **Tính năng chi tiết:**
  - **Sổ tay Lỗi sai tự động (Error Log):**
    - Tự động gom mọi câu làm sai và các câu bạn chủ động gắn cờ “Phân vân / Cần xem lại”.
    - Cho phép lọc theo từng Part hoặc theo dạng bẫy (`Paraphrase`, `Gián tiếp`, `Hàm ý`, `Từ vựng`), xem lại giải thích và làm lại nhanh đúng những câu từng sai.
  - **Flashcard ôn tập ngắt quãng (SRS – Spaced Repetition System):** *(phương pháp nhắc ôn thông minh: từ khó nhắc lại sớm, từ đã nhớ lâu thì giãn ngày nhắc)*
    - Chuyển từ vựng nâng cao, cụm paraphrase hoặc câu sai thành thẻ 2 mặt (Mặt trước: câu hỏi/từ khóa — Mặt sau: nghĩa, bẫy, ví dụ).
    - Sau mỗi thẻ, bạn chọn mức độ nhớ (**Quên / Khó / Tốt / Dễ**); ứng dụng tự tính ngày nhắc ôn tiếp theo (ví dụ: 1 ngày → 3 ngày → 7 ngày → 14 ngày...).
  - **Sao lưu & Khôi phục dữ liệu (Export / Import JSON):**
    - **Nút Export:** Tải toàn bộ dữ liệu học tập (lịch sử làm bài, Sổ tay Lỗi sai, Flashcard SRS, cài đặt) thành 1 file `.json` lưu về máy tính.
    - **Nút Import:** Nạp lại file `.json` khi đổi máy tính, đổi trình duyệt hoặc sau khi xóa lịch sử trình duyệt để không bao giờ mất tiến độ.
- **Kết quả sau giai đoạn 4:** Hoàn thiện vòng tròn ôn tập khép kín: **Luyện đề → Phân tích bẫy → Ghi nhận lỗi sai → Ôn ngắt quãng → Sao lưu an toàn**.

---

## 4. Tóm tắt lộ trình & Quy cách làm việc

| Giai đoạn | Trọng tâm chính | Bạn nhận được gì |
| :--- | :--- | :--- |
| **Giai đoạn 1** | Khung giao diện + Bộ đề mẫu JSON (850–990) | Mở được app hoàn chỉnh về giao diện, Dashboard, Sáng/Tối và kho đề mẫu chuẩn khó |
| **Giai đoạn 2** | Listening Studio (Web Speech + MP3/JSON) | Phòng luyện nghe tốc độ 1.0x–1.25x, ẩn/hiện transcript và highlight từ khóa |
| **Giai đoạn 3** | Reading Split-Screen chuẩn thi máy tính | Chia đôi cuộn độc lập, bôi vàng văn bản và đồng hồ đo tốc độ mỗi câu |
| **Giai đoạn 4** | Sổ tay Lỗi sai + Flashcard SRS + Sao lưu | Ôn tập ngắt quãng đúng điểm yếu và Export/Import toàn bộ dữ liệu ra JSON |

- **Quy cách triển khai:** Ứng dụng sẽ được xây dựng lần lượt theo từng giai đoạn. Xong mỗi giai đoạn, bạn có thể mở dùng thử ngay trên máy tính để kiểm tra cảm giác sử dụng và góp ý chỉnh sửa trước khi chuyển sang giai đoạn tiếp theo.
