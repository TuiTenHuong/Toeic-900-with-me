export const part6Sets = [
  {
    "setId": "p6-set-a",
    "passageTitle": "MEMO — Chuyển đổi hệ thống chấm công từ xa",
    "passageText": "To: All Operations Staff\nFrom: Internal Communications\nDate: October 14\nSubject: Transition to Biometric Timekeeping\n\nStarting November 1, all regional warehouses will replace keycard punch clocks with the upgraded VeraTime platform. Testing conducted at our Osaka facility demonstrated that the new system reduced payroll discrepancies by nearly 40 percent. [1] _______, executive leadership has approved its immediate deployment across every domestic site.\n\nBefore the cutover date, employees must enroll in the portal and verify their shift templates. [2] _______ Failure to complete enrollment by October 28 may temporarily delay access to the self-service leave calendar.",
    "questions": [
      {
        "id": "p6-01",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "Select the best transition word for blank [1].",
        "options": [
          {
            "key": "A",
            "text": "Conversely"
          },
          {
            "key": "B",
            "text": "Accordingly"
          },
          {
            "key": "C",
            "text": "Nevertheless"
          },
          {
            "key": "D",
            "text": "Incidentally"
          }
        ],
        "answer": "B",
        "keywords": [
          "reduced payroll discrepancies by nearly 40 percent",
          "approved its immediate deployment"
        ],
        "paraphraseMap": [
          {
            "source": "Accordingly",
            "target": "Consequently / As a result",
            "note": "Liên kết nhân – quả giữa kết quả thử nghiệm tích cực và quyết định triển khai rộng."
          }
        ],
        "explanation": "Đáp án đúng là B (Accordingly = do đó / theo như vậy). Thử nghiệm tại Osaka giúp giảm 40% sai sót bảng lương (nguyên nhân) → ban lãnh đạo phê duyệt triển khai trên toàn bộ chi nhánh nội địa (hệ quả). Conversely (ngược lại) và Nevertheless (tuy nhiên) đều mang nghĩa tương phản nên sai mạch logic. Incidentally (nhân tiện) dùng cho thông tin phụ, không dùng để nối kết luận chính."
      },
      {
        "id": "p6-02",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": [
          "Suy luận ngữ cảnh",
          "Paraphrase"
        ],
        "question": "Select the best sentence to insert into blank [2].",
        "options": [
          {
            "key": "A",
            "text": "The Osaka warehouse was originally constructed more than fifteen years ago."
          },
          {
            "key": "B",
            "text": "Dedicated kiosks will be staffed in each breakroom to assist anyone unfamiliar with the registration steps."
          },
          {
            "key": "C",
            "text": "Annual performance evaluations will instead be postponed until early January."
          },
          {
            "key": "D",
            "text": "Keycards will continue to be issued to all newly hired contractors indefinitely."
          }
        ],
        "answer": "B",
        "keywords": [
          "enroll in the portal",
          "registration steps",
          "Failure to complete enrollment"
        ],
        "paraphraseMap": [
          {
            "source": "enroll in the portal",
            "target": "registration steps",
            "note": "Câu chèn đúng luôn có chuỗi từ nối/paraphrase bám chặt cả câu trước lẫn câu sau."
          }
        ],
        "explanation": "Đáp án đúng là B. Câu trước yêu cầu nhân viên 'enroll in the portal'; câu sau cảnh báo nếu không hoàn tất 'enrollment' trước 28/10 sẽ bị chậm quyền truy cập. Chỉ có B kết nối liền mạch nhờ cụm paraphrase 'registration steps' (= enrollment) và nêu giải pháp hỗ trợ tại chỗ. D mâu thuẫn trực tiếp với câu đầu đoạn 1 ('replace keycard punch clocks'). A và C hoàn toàn lệch chủ đề."
      }
    ]
  },
  {
    "setId": "p6-set-b",
    "passageTitle": "EMAIL NỘI BỘ — Di dời máy chủ đám mây & cửa sổ bảo trì cuối tuần",
    "passageText": "To: All Engineering & Product Teams\nFrom: Cloud Infrastructure <infra@heliondata.com>\nDate: November 6\nSubject: Scheduled Core Database Migration — November 14–15\n\nNext weekend, our infrastructure group will migrate the primary customer-analytics cluster from the legacy Frankfurt data center to our redundant cloud environment. To [1] _______ potential service interruptions during peak business hours, the cutover will run exclusively between 11:00 p.m. Saturday and 5:00 a.m. Sunday.\n\nInternal dashboards and export jobs will remain read-only throughout that six-hour window. [2] _______, any automated reporting pipelines scheduled to write new records should be paused beforehand. [3] _______ Users experiencing authentication errors after 6:00 a.m. Sunday should clear their browser cache before contacting the on-call desk.\n\n[4] _______ final verification from the security lead, full write access will automatically resume without requiring manual action from product teams.",
    "questions": [
      {
        "id": "p6-03",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Từ vựng 900+", "Collocation"],
        "question": "Select the best word for blank [1].",
        "options": [
          { "key": "A", "text": "mitigate" },
          { "key": "B", "text": "escalate" },
          { "key": "C", "text": "prolong" },
          { "key": "D", "text": "fabricate" }
        ],
        "answer": "A",
        "keywords": ["_______ potential service interruptions", "exclusively between 11:00 p.m. Saturday and 5:00 a.m. Sunday"],
        "paraphraseMap": [
          {
            "source": "mitigate potential service interruptions",
            "target": "reduce / minimize possible downtime",
            "note": "Chuyển lịch sang ban đêm cuối tuần nhằm giảm thiểu gián đoạn dịch vụ."
          }
        ],
        "explanation": "Đáp án đúng là A (mitigate = giảm thiểu). B (escalate = làm leo thang), C (prolong = kéo dài), D (fabricate = bịa đặt/chế tạo) đều trái ngược hoàn toàn với mục đích bảo trì ngoài giờ."
      },
      {
        "id": "p6-04",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Từ nối nâng cao", "Suy luận ngữ cảnh"],
        "question": "Select the best transition word for blank [2].",
        "options": [
          { "key": "A", "text": "Nevertheless" },
          { "key": "B", "text": "Conversely" },
          { "key": "C", "text": "Consequently" },
          { "key": "D", "text": "Incidentally" }
        ],
        "answer": "C",
        "keywords": ["remain read-only", "should be paused beforehand"],
        "paraphraseMap": [
          {
            "source": "Consequently",
            "target": "As a result / Therefore",
            "note": "Vì hệ thống chỉ cho phép đọc (read-only) nên các luồng ghi dữ liệu tự động phải tạm dừng."
          }
        ],
        "explanation": "Đáp án đúng là C (Consequently = do đó). Quan hệ nhân–quả trực tiếp giữa câu trước ('read-only') và yêu cầu câu sau ('paused beforehand'). A và B mang nghĩa tương phản; D dùng cho ý phụ ngoài lề."
      },
      {
        "id": "p6-05",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Suy luận ngữ cảnh", "Paraphrase"],
        "question": "Select the best sentence to insert into blank [3].",
        "options": [
          { "key": "A", "text": "The Frankfurt office lease is up for renewal next spring." },
          { "key": "B", "text": "Please ensure all local code commits are backed up to the staging repository by 5:00 p.m. Friday." },
          { "key": "C", "text": "Legacy customer contracts will instead be renegotiated manually in January." },
          { "key": "D", "text": "Marketing webinars are scheduled every Tuesday afternoon." }
        ],
        "answer": "B",
        "keywords": ["paused beforehand", "backed up ... by 5:00 p.m. Friday", "Users experiencing authentication errors"],
        "paraphraseMap": [
          {
            "source": "beforehand ... by 5:00 p.m. Friday",
            "target": "hành động chuẩn bị trước khi bảo trì bắt đầu",
            "note": "Mạch thời gian chuẩn: chuẩn bị thứ Sáu → bảo trì đêm thứ Bảy → khắc phục sáng Chủ nhật."
          }
        ],
        "explanation": "Đáp án đúng là B. Câu chèn đúng giữ liền mạch hướng dẫn kỹ thuật trước giờ bảo trì (sao lưu mã nguồn chiều thứ Sáu), đứng gọn giữa yêu cầu tạm dừng pipeline và hướng dẫn xử lý lỗi sau 6:00 a.m. Chủ nhật. A, C, D lệch chủ đề hoàn toàn."
      },
      {
        "id": "p6-06",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Bẫy ngữ pháp", "Từ vựng 900+"],
        "question": "Select the best word for blank [4].",
        "options": [
          { "key": "A", "text": "Although" },
          { "key": "B", "text": "While" },
          { "key": "C", "text": "Whereas" },
          { "key": "D", "text": "Pending" }
        ],
        "answer": "D",
        "keywords": ["_______ final verification from the security lead"],
        "paraphraseMap": [
          {
            "source": "Pending + Noun phrase",
            "target": "Awaiting / Until ... is confirmed",
            "note": "Giới từ chuyên nghiệp đi thẳng với cụm danh từ."
          }
        ],
        "explanation": "Đáp án đúng là D (Pending = trong khi chờ). Sau chỗ trống là cụm danh từ 'final verification from the security lead' (không có mệnh đề S+V), nên loại cả 3 liên từ Although (A), While (B), Whereas (C)."
      }
    ]
  },
  {
    "setId": "p6-set-c",
    "passageTitle": "THÔNG BÁO CÔNG TY — Chính sách thẻ chi tiêu & hoàn phí công tác",
    "passageText": "NOTICE TO ALL TRAVELING PERSONNEL\nEffective Date: January 1\n\nFollowing our annual internal audit, Finance is introducing more [1] _______ documentation rules for corporate credit-card expenses. Beginning January 1, itemized digital receipts must be uploaded to the SpendFlow app within five business days of each transaction.\n\nWe recognize that international carriers occasionally issue delayed invoices. [2] _______, employees must attach a brief written explanation along with their booking confirmation whenever a final receipt is unavailable by the deadline. [3] _______\n\nPlease note that meal stipends will be issued directly on payroll [4] _______ of reimbursing individual restaurant slips under $25.",
    "questions": [
      {
        "id": "p6-07",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Từ vựng 900+", "Collocation"],
        "question": "Select the best word for blank [1].",
        "options": [
          { "key": "A", "text": "lenient" },
          { "key": "B", "text": "stringent" },
          { "key": "C", "text": "ambiguous" },
          { "key": "D", "text": "casual" }
        ],
        "answer": "B",
        "keywords": ["internal audit", "_______ documentation rules", "within five business days"],
        "paraphraseMap": [
          {
            "source": "stringent documentation rules",
            "target": "stricter recordkeeping requirements",
            "note": "Ngữ cảnh sau kiểm toán nội bộ luôn siết chặt quy định."
          }
        ],
        "explanation": "Đáp án đúng là B (stringent = nghiêm ngặt). Quy định phải nộp hóa đơn điện tử chi tiết trong 5 ngày làm việc sau kiểm toán cho thấy tiêu chuẩn chặt chẽ hơn. A (lenient = dễ dãi) và D (casual = xuề xòa) ngược nghĩa; C (ambiguous = mơ hồ) sai logic."
      },
      {
        "id": "p6-08",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Từ nối nâng cao", "Suy luận ngữ cảnh"],
        "question": "Select the best transition word for blank [2].",
        "options": [
          { "key": "A", "text": "Similarly" },
          { "key": "B", "text": "Therefore" },
          { "key": "C", "text": "Nevertheless" },
          { "key": "D", "text": "Otherwise" }
        ],
        "answer": "C",
        "keywords": ["occasionally issue delayed invoices", "must attach a brief written explanation"],
        "paraphraseMap": [
          {
            "source": "Nevertheless",
            "target": "Even so / Still",
            "note": "Thừa nhận ngoại lệ (hãng gửi hóa đơn trễ) NHƯNG vẫn yêu cầu nộp giải trình."
          }
        ],
        "explanation": "Đáp án đúng là C (Nevertheless = tuy nhiên, dù vậy). Hai câu đối lập nhẹ: dù thỉnh thoảng hãng vận chuyển phát hành hóa đơn trễ, nhân viên vẫn phải đính kèm giải trình và xác nhận đặt chỗ. A (tương tự), B (do đó), D (nếu không thì) đều lệch quan hệ logic."
      },
      {
        "id": "p6-09",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Suy luận ngữ cảnh", "Paraphrase"],
        "question": "Select the best sentence to insert into blank [3].",
        "options": [
          { "key": "A", "text": "Unexplained submissions past the cutoff may require division-director sign-off before reimbursement." },
          { "key": "B", "text": "International flights to Tokyo will now depart from Terminal 1 instead of Terminal 3." },
          { "key": "C", "text": "Corporate cards are printed in recycled dark-blue plastic." },
          { "key": "D", "text": "Finance encourages staff to retain paper receipts in filing cabinets for seven years." }
        ],
        "answer": "A",
        "keywords": ["brief written explanation", "Unexplained submissions past the cutoff", "reimbursement"],
        "paraphraseMap": [
          {
            "source": "written explanation ... deadline",
            "target": "unexplained submissions past the cutoff",
            "note": "Chốt lại hệ quả trực tiếp nếu thiếu giải trình khi trễ hạn."
          }
        ],
        "explanation": "Đáp án đúng là A. Câu A nối trực tiếp với câu trước ('brief written explanation' ↔ 'Unexplained submissions'; 'deadline' ↔ 'cutoff'). D mâu thuẫn vì chính sách mới dùng hóa đơn điện tử tải lên app. B và C lạc đề."
      },
      {
        "id": "p6-10",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Collocation", "Từ vựng 900+"],
        "question": "Select the best phrase for blank [4].",
        "options": [
          { "key": "A", "text": "in lieu" },
          { "key": "B", "text": "on account" },
          { "key": "C", "text": "in spite" },
          { "key": "D", "text": "in light" }
        ],
        "answer": "A",
        "keywords": ["issued directly on payroll _______ of reimbursing"],
        "paraphraseMap": [
          {
            "source": "in lieu of + V-ing",
            "target": "instead of + V-ing",
            "note": "Chi phụ cấp ăn uống thẳng qua bảng lương thay vì hoàn từng hóa đơn lẻ dưới $25."
          }
        ],
        "explanation": "Đáp án đúng là A (in lieu of = thay cho). B (on account of = bởi vì), C (in spite of = mặc dù), D (in light of = xét theo) đều không thể hiện ý thay thế giữa hai phương thức chi trả."
      }
    ]
  },
  {
    "setId": "p6-set-d",
    "passageTitle": "THÔNG CÁO BÁO CHÍ — Ra mắt đội xe tải điện chuỗi lạnh tại cảng Rotterdam",
    "passageText": "FOR IMMEDIATE RELEASE\n\nRotterdam — NordFreight Logistics today announced the launch of forty zero-emission refrigerated trucks serving maritime corridors across the Benelux region. The rollout follows [1] _______ client demand for traceable, low-carbon cold-chain transport over the past fiscal year.\n\n[2] _______ Powered by high-density lithium-iron packs, each vehicle maintains strict sub-zero cargo temperatures for up to 420 kilometers on a single charge. [3] _______, the fleet integrates live thermal telemetry that alerts dispatchers automatically if container doors remain unsealed.\n\nThe initiative is backed by a regional consortium [4] _______ three port authorities, two renewable-utility operators, and NordFreight's engineering subsidiary.",
    "questions": [
      {
        "id": "p6-11",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Từ vựng 900+", "Collocation"],
        "question": "Select the best word for blank [1].",
        "options": [
          { "key": "A", "text": "unanimous" },
          { "key": "B", "text": "unsolicited" },
          { "key": "C", "text": "unwarranted" },
          { "key": "D", "text": "unprecedented" }
        ],
        "answer": "D",
        "keywords": ["_______ client demand", "launch of forty zero-emission refrigerated trucks"],
        "paraphraseMap": [
          {
            "source": "unprecedented client demand",
            "target": "record-high demand",
            "note": "Collocation vàng cho thông cáo báo chí mở rộng quy mô."
          }
        ],
        "explanation": "Đáp án đúng là D (unprecedented = chưa từng có tiền lệ, kỷ lục). A (unanimous = nhất trí 100%, dùng cho vote), B (unsolicited = không mời mà gửi), C (unwarranted = vô căn cứ) đều không đi hợp với 'client demand'."
      },
      {
        "id": "p6-12",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Suy luận ngữ cảnh", "Paraphrase"],
        "question": "Select the best sentence to insert into blank [2].",
        "options": [
          { "key": "A", "text": "During a six-month trial last autumn, pilot vehicles cut per-route energy expenses by 34 percent." },
          { "key": "B", "text": "NordFreight plans to discontinue all refrigerated sea shipping before May." },
          { "key": "C", "text": "Office cafeterias at the port headquarters will install solar skylights in July." },
          { "key": "D", "text": "Diesel fuel taxes remained unchanged throughout neighboring provinces." }
        ],
        "answer": "A",
        "keywords": ["six-month trial", "pilot vehicles", "each vehicle maintains strict sub-zero"],
        "paraphraseMap": [
          {
            "source": "pilot vehicles cut per-route energy expenses",
            "target": "câu chuyển mượt từ nhu cầu → hiệu quả thử nghiệm → thông số kỹ thuật xe",
            "note": "Thông cáo báo chí thường chèn kết quả thử nghiệm ngay đầu đoạn mô tả kỹ thuật."
          }
        ],
        "explanation": "Đáp án đúng là A. Câu A kết nối trơn tru giữa lý do ra mắt (đoạn 1) và phần thông số vận hành từng xe ('each vehicle...') ở câu ngay sau. B trái ngược với ngữ cảnh hợp tác cảng biển; C và D lạc đề."
      },
      {
        "id": "p6-13",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Từ nối nâng cao", "Suy luận ngữ cảnh"],
        "question": "Select the best transition word for blank [3].",
        "options": [
          { "key": "A", "text": "Conversely" },
          { "key": "B", "text": "Furthermore" },
          { "key": "C", "text": "Instead" },
          { "key": "D", "text": "Nonetheless" }
        ],
        "answer": "B",
        "keywords": ["maintains strict sub-zero cargo temperatures", "integrates live thermal telemetry"],
        "paraphraseMap": [
          {
            "source": "Furthermore",
            "target": "Moreover / In addition",
            "note": "Bổ sung thêm một tính năng nổi bật thứ hai của đội xe."
          }
        ],
        "explanation": "Đáp án đúng là B (Furthermore = hơn nữa). Đoạn 2 liệt kê 2 ưu điểm cùng chiều: (1) giữ nhiệt âm tới 420 km/lần sạc, và (2) tích hợp cảm biến nhiệt trực tuyến. A, C, D đều mang nghĩa đối lập hoặc thay thế."
      },
      {
        "id": "p6-14",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Rút gọn mệnh đề", "Bẫy ngữ pháp"],
        "question": "Select the best word for blank [4].",
        "options": [
          { "key": "A", "text": "comprised" },
          { "key": "B", "text": "comprise" },
          { "key": "C", "text": "comprising" },
          { "key": "D", "text": "to comprise" }
        ],
        "answer": "C",
        "keywords": ["a regional consortium _______ three port authorities"],
        "paraphraseMap": [
          {
            "source": "consortium comprising ...",
            "target": "consortium which consists of ...",
            "note": "Không có 'of' ngay sau chỗ trống → rút gọn mệnh đề quan hệ chủ động V-ing."
          }
        ],
        "explanation": "Đáp án đúng là C (comprising). Đây là bẫy cực hay gặp: 'comprised' phải đi kèm 'OF', nhưng câu này đi thẳng vào danh từ 'three port authorities' nên phải dùng dạng chủ động rút gọn 'comprising'."
      }
    ]
  },
  {
    "setId": "p6-set-e",
    "passageTitle": "THƯ BÁO CHÍ — Cập nhật lịch họp báo & thẻ tác nghiệp Hội nghị Năng lượng Sạch",
    "passageText": "Dear Accredited Journalists,\n\nThank you for covering the upcoming Asia-Pacific Clean Energy Summit. Due to an unforeseen audio-routing fault in Press Hall A, our technical staff worked overnight to [1] _______ the mixing console before opening remarks begin.\n\nThe keynote briefing will still commence promptly at 9:00 a.m. on Tuesday. [2] _______, the afternoon media roundtable with minister-level delegates has been shifted from 2:00 p.m. to 3:15 p.m. to accommodate arriving flights. [3] _______\n\nSummit rules mandate that any request for dedicated camera-riser space [4] _______ through the press portal no later than Monday at noon.\n\nSincerely,\nMedia Relations Desk",
    "questions": [
      {
        "id": "p6-15",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Từ vựng 900+", "Paraphrase"],
        "question": "Select the best word for blank [1].",
        "options": [
          { "key": "A", "text": "rectify" },
          { "key": "B", "text": "defer" },
          { "key": "C", "text": "relinquish" },
          { "key": "D", "text": "obstruct" }
        ],
        "answer": "A",
        "keywords": ["audio-routing fault", "worked overnight to _______ the mixing console"],
        "paraphraseMap": [
          {
            "source": "rectify (a fault / console)",
            "target": "fix / correct / remedy",
            "note": "Từ vựng trang trọng hay dùng trong thư xin lỗi kỹ thuật/báo chí."
          }
        ],
        "explanation": "Đáp án đúng là A (rectify = khắc phục, sửa chữa dứt điểm lỗi). B (defer = trì hoãn), C (relinquish = từ bỏ quyền kiểm soát), D (obstruct = cản trở) đều sai nghĩa."
      },
      {
        "id": "p6-16",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Từ nối nâng cao", "Suy luận ngữ cảnh"],
        "question": "Select the best transition word for blank [2].",
        "options": [
          { "key": "A", "text": "Accordingly" },
          { "key": "B", "text": "Conversely" },
          { "key": "C", "text": "Moreover" },
          { "key": "D", "text": "For example" }
        ],
        "answer": "B",
        "keywords": ["will still commence promptly at 9:00 a.m.", "has been shifted from 2:00 p.m. to 3:15 p.m."],
        "paraphraseMap": [
          {
            "source": "Conversely",
            "target": "In contrast / By comparison",
            "note": "Tương phản rõ ràng giữa phiên sáng (giữ nguyên giờ) và phiên chiều (bị dời lịch)."
          }
        ],
        "explanation": "Đáp án đúng là B (Conversely = ngược lại). Câu trước giữ nguyên mốc 9:00 sáng ('still commence promptly'), câu sau lại dời mốc chiều ('has been shifted'), nên cần từ nối tương phản."
      },
      {
        "id": "p6-17",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Suy luận ngữ cảnh", "Paraphrase"],
        "question": "Select the best sentence to insert into blank [3].",
        "options": [
          { "key": "A", "text": "Reporters unable to remain on-site that late may submit questions in advance for the livestreamed Q&A." },
          { "key": "B", "text": "Hotel breakfast coupons are valid strictly between 6:30 a.m. and 9:00 a.m." },
          { "key": "C", "text": "Last year's summit focused primarily on offshore wind financing." },
          { "key": "D", "text": "The audio-routing console was purchased three years ago in Seoul." }
        ],
        "answer": "A",
        "keywords": ["shifted from 2:00 p.m. to 3:15 p.m.", "unable to remain on-site that late", "livestreamed Q&A"],
        "paraphraseMap": [
          {
            "source": "shifted ... to 3:15 p.m.",
            "target": "unable to remain on-site that late",
            "note": "Hỗ trợ thiết thực cho phóng viên bị ảnh hưởng do phiên chiều lùi giờ."
          }
        ],
        "explanation": "Đáp án đúng là A. Cụm 'remain on-site that late' bắt mạch chính xác vào việc bàn tròn chiều bị dời sang 3:15 p.m. ngay câu trước, đồng thời vẫn đúng đối tượng 'Accredited Journalists'. B, C, D đều lệch mạch."
      },
      {
        "id": "p6-18",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Câu giả định", "Bẫy ngữ pháp"],
        "question": "Select the best verb form for blank [4].",
        "options": [
          { "key": "A", "text": "submits" },
          { "key": "B", "text": "is submitted" },
          { "key": "C", "text": "was submitted" },
          { "key": "D", "text": "be submitted" }
        ],
        "answer": "D",
        "keywords": ["mandate that any request ... _______ through the press portal"],
        "paraphraseMap": [
          {
            "source": "mandate that + S + (should) be V3",
            "target": "thức giả định bị động",
            "note": "Sau 'mandate/stipulate/require that', động từ bị động luôn là 'be + V3'."
          }
        ],
        "explanation": "Đáp án đúng là D (be submitted). Động từ 'mandate that' kích hoạt thức giả định; vì chủ ngữ 'any request' chịu tác động (bị nộp), dạng chính xác là 'be submitted', không phải 'is submitted' (B)."
      }
    ]
  },
  {
    "setId": "p6-set-f",
    "passageTitle": "EMAIL NỘI BỘ — Cải tạo không gian làm việc xanh & luân chuyển chỗ ngồi",
    "passageText": "To: Downtown Studio Employees\nFrom: Workplace Experience Team\nDate: December 2\nSubject: Phase Two Acoustic & Green-Wall Renovation\n\nStarting Monday, contractors will install acoustic timber panels and indoor greenery across the East Mezzanine to create an environment more [1] _______ to uninterrupted collaboration. To avoid excessive [2] _______ to client video calls, drilling tasks will take place strictly before 8:30 a.m. and after 5:30 p.m.\n\nTeam members who normally occupy Desks E-10 through E-24 must relocate their monitors to the temporary pods on Floor 3 by Friday evening. [3] _______, those workstations will be covered in protective sheeting over the weekend and unavailable until December 18. [4] _______\n\nWarm regards,\nWorkplace Experience",
    "questions": [
      {
        "id": "p6-19",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Collocation", "Từ vựng 900+"],
        "question": "Select the best word for blank [1].",
        "options": [
          { "key": "A", "text": "conducive" },
          { "key": "B", "text": "compatible" },
          { "key": "C", "text": "contingent" },
          { "key": "D", "text": "comparable" }
        ],
        "answer": "A",
        "keywords": ["an environment more _______ to uninterrupted collaboration"],
        "paraphraseMap": [
          {
            "source": "conducive to",
            "target": "favorable for / supportive of",
            "note": "Collocation chuẩn xác cho môi trường làm việc: conducive TO + N."
          }
        ],
        "explanation": "Đáp án đúng là A (conducive to = tạo điều kiện thuận lợi cho). B đi với 'with' (tương thích), C đi với 'on' (phụ thuộc), D đi với 'to' nhưng nghĩa 'có thể so sánh ngang bằng', không hợp với mục tiêu cải tạo không gian."
      },
      {
        "id": "p6-20",
        "part": 6,
        "difficulty": "850-950",
        "trapTypes": ["Từ vựng 900+", "Paraphrase"],
        "question": "Select the best word for blank [2].",
        "options": [
          { "key": "A", "text": "disruption" },
          { "key": "B", "text": "incentive" },
          { "key": "C", "text": "compliance" },
          { "key": "D", "text": "expansion" }
        ],
        "answer": "A",
        "keywords": ["avoid excessive _______ to client video calls", "drilling tasks"],
        "paraphraseMap": [
          {
            "source": "disruption to client video calls",
            "target": "interruption / disturbance",
            "note": "Dời việc khoan đục sang ngoài giờ nhằm tránh làm gián đoạn cuộc gọi khách hàng."
          }
        ],
        "explanation": "Đáp án đúng là A (disruption = sự gián đoạn/quấy rầy). B (incentive = động lực/khuyến khích), C (compliance = sự tuân thủ), D (expansion = mở rộng) đều sai nghĩa."
      },
      {
        "id": "p6-21",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Từ nối nâng cao", "Suy luận ngữ cảnh"],
        "question": "Select the best transition word for blank [3].",
        "options": [
          { "key": "A", "text": "Conversely" },
          { "key": "B", "text": "Otherwise" },
          { "key": "C", "text": "Similarly" },
          { "key": "D", "text": "Nonetheless" }
        ],
        "answer": "B",
        "keywords": ["must relocate their monitors ... by Friday evening", "covered in protective sheeting over the weekend"],
        "paraphraseMap": [
          {
            "source": "Otherwise",
            "target": "If not / Or else",
            "note": "Cảnh báo hậu quả nếu không dọn màn hình trước tối thứ Sáu."
          }
        ],
        "explanation": "Đáp án đúng là B (Otherwise = nếu không thì). Câu trước yêu cầu di dời màn hình trước tối thứ Sáu; câu sau cảnh báo các bàn đó sẽ bị phủ bạt bảo vệ suốt cuối tuần và đóng đến 18/12."
      },
      {
        "id": "p6-22",
        "part": 6,
        "difficulty": "900-990",
        "trapTypes": ["Suy luận ngữ cảnh", "Paraphrase"],
        "question": "Select the best sentence to insert into blank [4].",
        "options": [
          { "key": "A", "text": "Parking spaces in the basement garage will be repainted in April." },
          { "key": "B", "text": "The company's annual report was released to shareholders last month." },
          { "key": "C", "text": "Desk assignments for the temporary pods are already posted on the facilities intranet page." },
          { "key": "D", "text": "All East Mezzanine windows were replaced five years ago." }
        ],
        "answer": "C",
        "keywords": ["temporary pods on Floor 3", "Desk assignments for the temporary pods"],
        "paraphraseMap": [
          {
            "source": "temporary pods on Floor 3",
            "target": "desk assignments for the temporary pods",
            "note": "Cung cấp thông tin tra cứu thiết yếu kết thúc email di dời chỗ ngồi."
          }
        ],
        "explanation": "Đáp án đúng là C. Kết email bằng việc chỉ nơi xem sơ đồ bàn tạm ('temporary pods') trên mạng nội bộ là cực kỳ mạch lạc và liên kết trực tiếp với cụm 'temporary pods on Floor 3' trong cùng đoạn. A, B, D hoàn toàn lạc chủ đề."
      }
    ]
  }
];
