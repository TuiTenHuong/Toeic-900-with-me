export const part4Sets = [
  {
    "setId": "p4-set-a",
    "part": 4,
    "contextTitle": "Thư thoại cập nhật tiến độ ra mắt sản phẩm",
    "transcript": [
      {
        "speaker": "Speaker (Voicemail)",
        "text": "Hi Priya, this is Marcus calling from quality assurance. We completed the final stress test on the portable scanner this morning, and the battery housing is still running slightly warmer than our safety benchmark."
      },
      {
        "speaker": "Speaker (Voicemail)",
        "text": "I know the marketing team wants to freeze the launch brochure by Friday, and frankly, we've already pushed the deadline back twice. So I'm reluctant to hold things up again without discussing options with you first."
      },
      {
        "speaker": "Speaker (Voicemail)",
        "text": "Could you look over the attached thermal log before our 3 p.m. sync? We need to decide whether to ship a minor firmware throttle or bring in the hardware vendor for a quick casing redesign."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p4-01",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the speaker imply when he says, \"we've already pushed the deadline back twice\"?",
        "options": [
          {
            "key": "A",
            "text": "Further delays would be undesirable for the project."
          },
          {
            "key": "B",
            "text": "The scanner is guaranteed to launch ahead of schedule."
          },
          {
            "key": "C",
            "text": "The marketing team forgot to print the brochure."
          },
          {
            "key": "D",
            "text": "Quality assurance should be exempted from final testing."
          }
        ],
        "answer": "A",
        "keywords": [
          "pushed the deadline back twice",
          "reluctant to hold things up again"
        ],
        "paraphraseMap": [
          {
            "source": "we've already pushed the deadline back twice",
            "target": "Further delays would be undesirable",
            "note": "'push the deadline back' = trì hoãn hạn chót; câu sau củng cố thái độ ngại làm chậm tiến độ thêm lần nữa."
          }
        ],
        "explanation": "Đáp án đúng là A. Cụm 'pushed back twice' + câu tiếp theo 'reluctant to hold things up again' cho thấy người nói không muốn dự án lại bị dời lịch thêm một lần nữa. B ngược nghĩa hoàn toàn. C và D bóp méo thông tin."
      },
      {
        "id": "p4-02",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What does the speaker ask the listener to do before the afternoon meeting?",
        "options": [
          {
            "key": "A",
            "text": "Approve the final version of the brochure"
          },
          {
            "key": "B",
            "text": "Contact the hardware vendor to cancel the order"
          },
          {
            "key": "C",
            "text": "Review temperature test data that was sent"
          },
          {
            "key": "D",
            "text": "Reschedule the 3 p.m. sync until Friday"
          }
        ],
        "answer": "C",
        "keywords": [
          "look over",
          "attached thermal log",
          "before our 3 p.m. sync"
        ],
        "paraphraseMap": [
          {
            "source": "look over the attached thermal log",
            "target": "Review temperature test data that was sent",
            "note": "'thermal log' (nhật ký nhiệt độ) ↔ 'temperature test data'."
          }
        ],
        "explanation": "Đáp án đúng là C. 'Look over' = 'review', 'thermal log' = 'temperature test data', 'attached' = 'that was sent'. A bẫy từ 'brochure' (của đội marketing). B sai vì họ chỉ đang cân nhắc nhờ nhà cung cấp thiết kế lại vỏ máy. D sai mốc thời gian."
      }
    ]
  },
  {
    "setId": "p4-set-b",
    "part": 4,
    "contextTitle": "Thông báo điều chỉnh lịch trình hội thảo chuyên môn",
    "transcript": [
      {
        "speaker": "Speaker (Announcement)",
        "text": "Good morning, everyone, and welcome to the Annual Architecture Symposium. Before we break for coffee, please note one adjustment to today's schedule."
      },
      {
        "speaker": "Speaker (Announcement)",
        "text": "Due to a sudden air-conditioning malfunction in the West Pavilion, the panel discussion originally slated for 11:00 a.m. will be relocated to Auditorium A."
      },
      {
        "speaker": "Speaker (Announcement)",
        "text": "Please also note that seating in the front two rows is reserved exclusively for accredited journalists and keynote panelists—attendees with standard passes are welcome to take any remaining seats starting from row three."
      }
    ],
    "graphic": {
      "title": "Symposium Morning Schedule",
      "columns": [
        "Time",
        "Session",
        "Original Location"
      ],
      "rows": [
        [
          "9:30 AM",
          "Opening Remarks",
          "Auditorium A"
        ],
        [
          "10:15 AM",
          "Sustainable Urban Timber",
          "Gallery B"
        ],
        [
          "11:00 AM",
          "Smart Grid Retrofit Panel",
          "West Pavilion"
        ],
        [
          "12:00 PM",
          "Networking Lunch",
          "Garden Terrace"
        ]
      ]
    },
    "questions": [
      {
        "id": "p4-03",
        "difficulty": "850-950",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which session has been moved to a different venue?",
        "options": [
          {
            "key": "A",
            "text": "Opening Remarks"
          },
          {
            "key": "B",
            "text": "Sustainable Urban Timber"
          },
          {
            "key": "C",
            "text": "Smart Grid Retrofit Panel"
          },
          {
            "key": "D",
            "text": "Networking Lunch"
          }
        ],
        "answer": "C",
        "keywords": [
          "11:00 a.m.",
          "West Pavilion",
          "relocated to Auditorium A"
        ],
        "paraphraseMap": [
          {
            "source": "originally slated for 11:00 a.m. ... relocated",
            "target": "Smart Grid Retrofit Panel",
            "note": "'slated for' = 'scheduled for'; phải tra khung giờ 11:00 AM trên bảng để lấy tên phiên."
          }
        ],
        "explanation": "Đáp án đúng là C. Trong audio người nói không đọc tên phiên mà chỉ nói 'the panel discussion originally slated for 11:00 a.m.' tại 'West Pavilion'. Đối chiếu với bảng: đó chính là 'Smart Grid Retrofit Panel'. Opening Remarks (A) là bẫy vì nằm ở Auditorium A (nơi được chuyển ĐẾN)."
      },
      {
        "id": "p4-04",
        "difficulty": "900-990",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "Who is permitted to sit in the first two rows during the moved session?",
        "options": [
          {
            "key": "A",
            "text": "General ticket holders who arrive early"
          },
          {
            "key": "B",
            "text": "Approved media representatives and featured speakers"
          },
          {
            "key": "C",
            "text": "Members of the facilities maintenance crew"
          },
          {
            "key": "D",
            "text": "Students visiting from the architecture school"
          }
        ],
        "answer": "B",
        "keywords": [
          "reserved exclusively",
          "accredited journalists",
          "keynote panelists"
        ],
        "paraphraseMap": [
          {
            "source": "accredited journalists",
            "target": "approved media representatives",
            "note": "'accredited' (được công nhận/cấp thẻ) ↔ 'approved'."
          },
          {
            "source": "keynote panelists",
            "target": "featured speakers",
            "note": "Diễn giả chính/tham luận ↔ 'featured speakers'."
          }
        ],
        "explanation": "Đáp án đúng là B. Lưu ý từ 'exclusively' (dành riêng cho). General ticket holders (A) chính là 'attendees with standard passes' — nhóm này chỉ được ngồi từ hàng ghế thứ 3 trở về sau."
      }
    ]
  },
  {
    "setId": "p4-set-c",
    "part": 4,
    "contextTitle": "Họp nội bộ hướng dẫn sau cập nhật phần mềm tính cước",
    "transcript": [
      {
        "speaker": "Speaker (Team Lead)",
        "text": "Good morning, support team. As you probably noticed when logging in today, our billing platform rolled out version 4.2 overnight. The good news is invoice generation is noticeably faster."
      },
      {
        "speaker": "Speaker (Team Lead)",
        "text": "However, a handful of legacy enterprise accounts are temporarily showing duplicate tax lines. Frankly, I'd rather we catch those manually than let an upset CFO call our hotline."
      },
      {
        "speaker": "Speaker (Team Lead)",
        "text": "So until the engineering team deploys a patch around 2 p.m., please pause all automated email statements for accounts created before 2022 and flag any odd totals in the shared tracker."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p4-05",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the speaker imply when saying, \"I'd rather we catch those manually than let an upset CFO call our hotline\"?",
        "options": [
          {
            "key": "A",
            "text": "The company plans to replace the support hotline with email only."
          },
          {
            "key": "B",
            "text": "Preventing billing errors from reaching clients is a top priority."
          },
          {
            "key": "C",
            "text": "Customers are no longer allowed to speak with team leads."
          },
          {
            "key": "D",
            "text": "The engineering team will stop deploying software updates."
          }
        ],
        "answer": "B",
        "keywords": [
          "catch those manually",
          "upset CFO",
          "duplicate tax lines"
        ],
        "paraphraseMap": [
          {
            "source": "catch those manually than let an upset CFO call",
            "target": "preventing billing errors from reaching clients is a top priority",
            "note": "Thà tốn công kiểm tra thủ công còn hơn để khách hàng lớn nhận hóa đơn sai."
          }
        ],
        "explanation": "Đáp án đúng là B. Người trưởng nhóm nhấn mạnh ưu tiên kiểm soát nội bộ trước khi hóa đơn lỗi (trùng dòng thuế) gửi đến tay giám đốc tài chính của khách hàng. Các phương án A, C, D đều suy diễn lệch."
      },
      {
        "id": "p4-06",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "Which accounts are affected by the temporary glitch?",
        "options": [
          {
            "key": "A",
            "text": "Only trial accounts opened this morning"
          },
          {
            "key": "B",
            "text": "Accounts with overdue balances"
          },
          {
            "key": "C",
            "text": "All individual consumer subscriptions"
          },
          {
            "key": "D",
            "text": "Certain older corporate clients"
          }
        ],
        "answer": "D",
        "keywords": [
          "legacy enterprise accounts",
          "created before 2022"
        ],
        "paraphraseMap": [
          {
            "source": "legacy enterprise accounts",
            "target": "older corporate clients",
            "note": "'legacy' = hệ thống/khách hàng đời cũ; 'enterprise' = doanh nghiệp lớn."
          }
        ],
        "explanation": "Đáp án đúng là D. 'A handful of legacy enterprise accounts' (một số tài khoản doanh nghiệp lâu năm, tạo trước năm 2022) bị hiển thị trùng dòng thuế."
      },
      {
        "id": "p4-07",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "What are listeners instructed to do until 2 p.m.?",
        "options": [
          {
            "key": "A",
            "text": "Reinstall version 4.1 on every workstation"
          },
          {
            "key": "B",
            "text": "Issue full refunds to every enterprise client"
          },
          {
            "key": "C",
            "text": "Hold automated billing emails for affected customers and log anomalies"
          },
          {
            "key": "D",
            "text": "Transfer all incoming calls directly to engineering"
          }
        ],
        "answer": "C",
        "keywords": [
          "pause all automated email statements",
          "flag any odd totals",
          "shared tracker"
        ],
        "paraphraseMap": [
          {
            "source": "flag any odd totals in the shared tracker",
            "target": "log anomalies",
            "note": "'odd totals' (số tổng bất thường) ↔ 'anomalies'."
          }
        ],
        "explanation": "Đáp án đúng là C. Tạm dừng gửi sao kê tự động cho tài khoản trước 2022 và ghi nhận các số tổng bất thường vào bảng theo dõi chung cho tới khi có bản vá lúc 2 giờ chiều."
      }
    ]
  },
  {
    "setId": "p4-set-d",
    "part": 4,
    "contextTitle": "Thư thoại điều phối bến xuất hàng chuỗi lạnh",
    "transcript": [
      {
        "speaker": "Speaker (Voicemail)",
        "text": "Hi Derek, this is Elena at the cold-chain dispatch office. We just received an alert that the refrigeration trailer carrying our chilled vaccines was delayed on Highway 9 and won't pull in for another forty minutes."
      },
      {
        "speaker": "Speaker (Voicemail)",
        "text": "Because the carrier enforces a strict afternoon cutoff, we cannot miss their loading window. Let's reassign the bay with the earliest departure cutoff to prioritize this shipment as soon as the truck clears the gate."
      },
      {
        "speaker": "Speaker (Voicemail)",
        "text": "Oh, and please notify the customs broker right away — we can't afford to leave temperature-sensitive cargo baking on the tarmac if documentation isn't stamped in advance."
      }
    ],
    "graphic": {
      "title": "Afternoon Cold-Chain Dispatch Docks",
      "columns": [
        "Dock",
        "Cargo Type",
        "Cutoff Time",
        "Carrier"
      ],
      "rows": [
        [
          "Dock A",
          "Fresh Produce",
          "2:30 PM",
          "NorthStar Freight"
        ],
        [
          "Dock B",
          "Chilled Vaccines",
          "1:15 PM",
          "BioExpress Air"
        ],
        [
          "Dock C",
          "Dairy Products",
          "3:00 PM",
          "Valley Haulers"
        ],
        [
          "Dock D",
          "Frozen Seafood",
          "4:15 PM",
          "Pacific Cold"
        ]
      ]
    },
    "questions": [
      {
        "id": "p4-08",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which dock has the earliest cutoff time and must be prioritized?",
        "options": [
          {
            "key": "A",
            "text": "Dock A"
          },
          {
            "key": "B",
            "text": "Dock D"
          },
          {
            "key": "C",
            "text": "Dock C"
          },
          {
            "key": "D",
            "text": "Dock B"
          }
        ],
        "answer": "D",
        "keywords": [
          "chilled vaccines",
          "earliest departure cutoff",
          "1:15 PM",
          "BioExpress Air"
        ],
        "paraphraseMap": [
          {
            "source": "chilled vaccines + earliest departure cutoff",
            "target": "Dock B (1:15 PM | BioExpress Air)",
            "note": "Kết hợp loại hàng hóa và mốc giờ chốt sớm nhất trên bảng."
          }
        ],
        "explanation": "Đáp án đúng là D (Dock B). Lô hàng được nói đến là 'chilled vaccines' và có hạn chốt sớm nhất trong cả 4 bến (1:15 PM — BioExpress Air)."
      },
      {
        "id": "p4-09",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Thái độ"
        ],
        "question": "What does the speaker imply when saying, \"we can't afford to leave temperature-sensitive cargo baking on the tarmac\"?",
        "options": [
          {
            "key": "A",
            "text": "Delays in paperwork could spoil valuable medical inventory."
          },
          {
            "key": "B",
            "text": "The airport runway is scheduled for resurfacing today."
          },
          {
            "key": "C",
            "text": "Vaccines must be shipped exclusively by sea freight."
          },
          {
            "key": "D",
            "text": "The dispatch office lost its outdoor thermometer."
          }
        ],
        "answer": "A",
        "keywords": [
          "temperature-sensitive cargo",
          "baking on the tarmac",
          "documentation isn't stamped"
        ],
        "paraphraseMap": [
          {
            "source": "baking on the tarmac",
            "target": "exposed to heat / could spoil",
            "note": "Cách nói giàu hình ảnh diễn tả nguy cơ hỏng hàng lạnh nếu phải nằm chờ lâu."
          }
        ],
        "explanation": "Đáp án đúng là A. Nếu hồ sơ hải quan không đóng dấu kịp, lô vắc-xin nhạy nhiệt sẽ phải nằm ngoài sân bay dưới nắng nóng và hỏng mất."
      },
      {
        "id": "p4-10",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "What action is Derek asked to take immediately?",
        "options": [
          {
            "key": "A",
            "text": "Cancel the BioExpress Air flight"
          },
          {
            "key": "B",
            "text": "Inspect the fresh produce at Dock A"
          },
          {
            "key": "C",
            "text": "Contact the customs agent to prepare clearance documents"
          },
          {
            "key": "D",
            "text": "Drive to Highway 9 to meet the delayed driver"
          }
        ],
        "answer": "C",
        "keywords": [
          "notify the customs broker right away",
          "documentation isn't stamped in advance"
        ],
        "paraphraseMap": [
          {
            "source": "notify the customs broker right away",
            "target": "contact the customs agent to prepare clearance documents",
            "note": "'customs broker' ↔ 'customs agent'."
          }
        ],
        "explanation": "Đáp án đúng là C. Elena yêu cầu Derek báo ngay cho đại lý hải quan để đóng dấu giấy tờ trước khi xe cập bến."
      }
    ]
  },
  {
    "setId": "p4-set-e",
    "part": 4,
    "contextTitle": "Bản tin kinh doanh về dự án hồi sinh khu thương mại",
    "transcript": [
      {
        "speaker": "Speaker (Radio Report)",
        "text": "Welcome back to Harbor City Business Weekly. The long-awaited revitalization of the Old Foundry District has cleared its final zoning hurdle, paving the way for forty boutique retail storefronts and a pedestrian plaza."
      },
      {
        "speaker": "Speaker (Radio Report)",
        "text": "Two years ago, nearly half of those brick warehouses sat empty, so seeing twelve local cafés sign multi-year leases before the paint is even dry speaks volumes about investor confidence."
      },
      {
        "speaker": "Speaker (Radio Report)",
        "text": "Small-business owners interested in subsidized corner units should submit concept sketches to the municipal development office by June 20—details and floor specs are posted on our station's Web site."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p4-11",
        "difficulty": "900-990",
        "trapTypes": [
          "Ý định",
          "Hàm ý"
        ],
        "question": "Why does the speaker mention that twelve cafés signed leases \"before the paint is even dry\"?",
        "options": [
          {
            "key": "A",
            "text": "To warn listeners about unsafe construction fumes"
          },
          {
            "key": "B",
            "text": "To emphasize strong early demand for the revitalized district"
          },
          {
            "key": "C",
            "text": "To criticize landlords for rushing renovation work"
          },
          {
            "key": "D",
            "text": "To announce a free coffee festival this weekend"
          }
        ],
        "answer": "B",
        "keywords": [
          "before the paint is even dry",
          "speaks volumes about investor confidence"
        ],
        "paraphraseMap": [
          {
            "source": "before the paint is even dry / speaks volumes",
            "target": "emphasize strong early demand",
            "note": "Thành ngữ báo chí chỉ việc khách đã tranh thủ ký thuê ngay cả khi dự án chưa xong hẳn."
          }
        ],
        "explanation": "Đáp án đúng là B. Cụm 'before the paint is even dry' + 'speaks volumes about investor confidence' nhằm nhấn mạnh sức hút và niềm tin rất cao của nhà đầu tư đối với khu phố mới."
      },
      {
        "id": "p4-12",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What milestone did the Old Foundry District recently achieve?",
        "options": [
          {
            "key": "A",
            "text": "It replaced all brick warehouses with glass towers."
          },
          {
            "key": "B",
            "text": "It filled all forty retail storefronts."
          },
          {
            "key": "C",
            "text": "It opened an underground subway line."
          },
          {
            "key": "D",
            "text": "It received final land-use approval."
          }
        ],
        "answer": "D",
        "keywords": [
          "cleared its final zoning hurdle"
        ],
        "paraphraseMap": [
          {
            "source": "cleared its final zoning hurdle",
            "target": "received final land-use approval",
            "note": "'zoning hurdle' = rào cản quy hoạch/sử dụng đất."
          }
        ],
        "explanation": "Đáp án đúng là D. 'Cleared its final zoning hurdle' nghĩa là vượt qua cửa ải phê duyệt quy hoạch đất đai cuối cùng. Phương án B sai vì mới chỉ có 12 quán cà phê ký hợp đồng."
      },
      {
        "id": "p4-13",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "How can small-business owners apply for subsidized corner spaces?",
        "options": [
          {
            "key": "A",
            "text": "By calling the radio station directly"
          },
          {
            "key": "B",
            "text": "By bidding at a live auction at the plaza"
          },
          {
            "key": "C",
            "text": "By turning in design ideas to a city office before June 20"
          },
          {
            "key": "D",
            "text": "By paying a non-refundable application fee in person"
          }
        ],
        "answer": "C",
        "keywords": [
          "submit concept sketches",
          "municipal development office",
          "by June 20"
        ],
        "paraphraseMap": [
          {
            "source": "concept sketches to the municipal development office",
            "target": "design ideas to a city office",
            "note": "'municipal' = thuộc chính quyền thành phố."
          }
        ],
        "explanation": "Đáp án đúng là C. Chủ doanh nghiệp nhỏ cần nộp bản phác thảo ý tưởng ('concept sketches') cho văn phòng phát triển đô thị trước ngày 20/6."
      }
    ]
  },
  {
    "setId": "p4-set-f",
    "part": 4,
    "contextTitle": "Hướng dẫn tham quan nhà máy lắp ráp robot",
    "transcript": [
      {
        "speaker": "Speaker (Tour Guide)",
        "text": "Welcome to Crest Robotics, everyone! Before we step inside, please keep your laminated visitor badges visible at all times and slip on the protective eyewear located in the lobby bin."
      },
      {
        "speaker": "Speaker (Tour Guide)",
        "text": "One quick itinerary change: the zone dedicated to precision laser welding is currently running an unscheduled calibration test, so we'll bypass it today for safety reasons."
      },
      {
        "speaker": "Speaker (Tour Guide)",
        "text": "Instead, we'll spend twenty extra minutes watching our autonomous warehouse carts navigate live obstacles—trust me, that's usually the crowd favorite anyway!"
      }
    ],
    "graphic": {
      "title": "Crest Robotics — Plant Tour Zones",
      "columns": [
        "Zone",
        "Floor",
        "Showcase",
        "Access Note"
      ],
      "rows": [
        [
          "Zone A",
          "1st Floor",
          "Autonomous Warehouse Carts",
          "Open to Public"
        ],
        [
          "Zone B",
          "2nd Floor",
          "Precision Laser Welding",
          "Safety Glasses Required"
        ],
        [
          "Zone C",
          "2nd Floor",
          "Packaging Arm Prototypes",
          "Escort Required"
        ],
        [
          "Zone D",
          "3rd Floor",
          "AI Simulation Control Lab",
          "No Photography"
        ]
      ]
    },
    "questions": [
      {
        "id": "p4-14",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which tour zone will the group skip today?",
        "options": [
          {
            "key": "A",
            "text": "Zone A"
          },
          {
            "key": "B",
            "text": "Zone D"
          },
          {
            "key": "C",
            "text": "Zone C"
          },
          {
            "key": "D",
            "text": "Zone B"
          }
        ],
        "answer": "D",
        "keywords": [
          "precision laser welding",
          "bypass it today"
        ],
        "paraphraseMap": [
          {
            "source": "precision laser welding ... bypass it",
            "target": "Zone B (skip today)",
            "note": "'bypass' ↔ 'skip'; tra đúng mục Showcase trên bảng."
          }
        ],
        "explanation": "Đáp án đúng là D (Zone B). Hướng dẫn viên báo bỏ qua ('bypass') khu hàn laser chính xác do kiểm tra hiệu chuẩn đột xuất — đối chiếu bảng chính là Zone B."
      },
      {
        "id": "p4-15",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What are visitors required to wear during the tour?",
        "options": [
          {
            "key": "A",
            "text": "Steel-toed boots and hard hats"
          },
          {
            "key": "B",
            "text": "Identification passes and safety glasses"
          },
          {
            "key": "C",
            "text": "Disposable gloves and ear plugs"
          },
          {
            "key": "D",
            "text": "Company-issued jackets"
          }
        ],
        "answer": "B",
        "keywords": [
          "laminated visitor badges",
          "protective eyewear"
        ],
        "paraphraseMap": [
          {
            "source": "protective eyewear",
            "target": "safety glasses",
            "note": "Từ vựng an toàn lao động quen thuộc ở Part 4."
          }
        ],
        "explanation": "Đáp án đúng là B. Khách phải đeo thẻ tham quan dễ nhìn thấy ('laminated visitor badges') và kính bảo hộ ('protective eyewear')."
      },
      {
        "id": "p4-16",
        "difficulty": "850-950",
        "trapTypes": [
          "Hàm ý",
          "Thái độ"
        ],
        "question": "What does the speaker imply about Zone A?",
        "options": [
          {
            "key": "A",
            "text": "Most tour groups find it especially engaging."
          },
          {
            "key": "B",
            "text": "It is normally restricted to senior engineers."
          },
          {
            "key": "C",
            "text": "Photography is strictly forbidden inside."
          },
          {
            "key": "D",
            "text": "It will permanently close next month."
          }
        ],
        "answer": "A",
        "keywords": [
          "autonomous warehouse carts",
          "usually the crowd favorite anyway"
        ],
        "paraphraseMap": [
          {
            "source": "usually the crowd favorite anyway",
            "target": "most tour groups find it especially engaging",
            "note": "Thành ngữ chỉ khu vực được đông đảo khách tham quan yêu thích nhất."
          }
        ],
        "explanation": "Đáp án đúng là A. Người dẫn đoàn trấn an du khách rằng khu xe tự hành kho (Zone A) thường lại là điểm được thích nhất. Phương án C là bẫy vì 'No Photography' thuộc về Zone D."
      }
    ]
  },
  {
    "setId": "p4-set-g",
    "part": 4,
    "contextTitle": "Thông báo nhân sự về chính sách làm việc kết hợp (Hybrid)",
    "transcript": [
      {
        "speaker": "Speaker (HR Manager)",
        "text": "Hi everyone, thanks for joining this quick town hall. Starting next month, we're moving to a standardized hybrid model requiring three in-office days per week for all headquarters staff."
      },
      {
        "speaker": "Speaker (HR Manager)",
        "text": "That said, we're not in the business of counting minutes at the turnstile if you have a doctor's appointment or a school pickup—just coordinate transparently with your direct lead."
      },
      {
        "speaker": "Speaker (HR Manager)",
        "text": "Team managers must enter each department's anchor days into the HR portal by next Wednesday so facilities can allocate desk pods and commuter passes equitably."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p4-17",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the speaker imply by saying, \"we're not in the business of counting minutes at the turnstile\"?",
        "options": [
          {
            "key": "A",
            "text": "Security gates will be removed from the lobby."
          },
          {
            "key": "B",
            "text": "Employees will still have reasonable scheduling flexibility."
          },
          {
            "key": "C",
            "text": "Attendance records are no longer tracked for payroll."
          },
          {
            "key": "D",
            "text": "Remote work is completely prohibited for everyone."
          }
        ],
        "answer": "B",
        "keywords": [
          "not in the business of counting minutes",
          "doctor's appointment",
          "coordinate transparently"
        ],
        "paraphraseMap": [
          {
            "source": "not ... counting minutes at the turnstile",
            "target": "reasonable scheduling flexibility",
            "note": "Công ty không soi mói từng phút chấm công nếu nhân viên trao đổi rõ ràng khi có việc cá nhân."
          }
        ],
        "explanation": "Đáp án đúng là B. Cách nói ẩn dụ 'counting minutes at the turnstile' (đếm từng phút ở cổng quẹt thẻ) nhằm trấn an nhân viên rằng công ty vẫn giữ sự linh hoạt hợp lý cho các lịch cá nhân như khám bệnh hay đón con."
      },
      {
        "id": "p4-18",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What are team managers required to submit by next Wednesday?",
        "options": [
          {
            "key": "A",
            "text": "Signed parking contracts for remote workers"
          },
          {
            "key": "B",
            "text": "Annual performance evaluations"
          },
          {
            "key": "C",
            "text": "Their group's designated in-office days"
          },
          {
            "key": "D",
            "text": "Reimbursement receipts for home-office chairs"
          }
        ],
        "answer": "C",
        "keywords": [
          "enter each department's anchor days into the HR portal"
        ],
        "paraphraseMap": [
          {
            "source": "anchor days",
            "target": "designated in-office days",
            "note": "'anchor days' là thuật ngữ HR chỉ các ngày cố định bắt buộc lên văn phòng."
          }
        ],
        "explanation": "Đáp án đúng là C. Trưởng nhóm phải nhập các 'anchor days' (ngày lên văn phòng cố định) của phòng ban lên cổng HR trước thứ Tư tuần tới."
      },
      {
        "id": "p4-19",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "Why does facilities need the scheduling information in advance?",
        "options": [
          {
            "key": "A",
            "text": "To verify internet speeds in employee homes"
          },
          {
            "key": "B",
            "text": "To reduce the number of elevators operating on Fridays"
          },
          {
            "key": "C",
            "text": "To plan next year's company holiday retreat"
          },
          {
            "key": "D",
            "text": "To distribute workspaces and transit benefits fairly"
          }
        ],
        "answer": "D",
        "keywords": [
          "allocate desk pods and commuter passes equitably"
        ],
        "paraphraseMap": [
          {
            "source": "allocate desk pods and commuter passes equitably",
            "target": "distribute workspaces and transit benefits fairly",
            "note": "'equitably' ↔ 'fairly'; 'commuter passes' ↔ 'transit benefits'."
          }
        ],
        "explanation": "Đáp án đúng là D. Cả câu đều paraphrase trực tiếp: 'allocate' → 'distribute', 'desk pods' → 'workspaces', 'commuter passes' → 'transit benefits', 'equitably' → 'fairly'."
      }
    ]
  },
  {
    "setId": "p4-set-h",
    "part": 4,
    "contextTitle": "Thông báo điều chỉnh lịch workshop ngày hội việc làm",
    "transcript": [
      {
        "speaker": "Speaker (Event Coordinator)",
        "text": "Attention, career fair guests! A quick update to our afternoon workshop lineup: unfortunately, Ms. Alvarez's flight was held on the runway in Chicago, so she won't make it in time for her originally scheduled session."
      },
      {
        "speaker": "Speaker (Event Coordinator)",
        "text": "Rather than canceling outright, we're moving her talk to 4:00 p.m. in the same room. I know it's not ideal for anyone racing out early, and we truly appreciate your patience."
      },
      {
        "speaker": "Speaker (Event Coordinator)",
        "text": "In the meantime, feel free to visit the résumé-review booths outside Hall B, where senior recruiters will offer fifteen-minute feedback slots free of charge."
      }
    ],
    "graphic": {
      "title": "Career Fair — Afternoon Workshops",
      "columns": [
        "Time",
        "Workshop",
        "Room",
        "Speaker"
      ],
      "rows": [
        [
          "1:00 PM",
          "Portfolio Storytelling",
          "Room 201",
          "Mr. Okafor"
        ],
        [
          "2:00 PM",
          "Mastering Technical Interviews",
          "Room 204",
          "Ms. Alvarez"
        ],
        [
          "3:00 PM",
          "Negotiating Compensation",
          "Room 202",
          "Dr. Chen"
        ],
        [
          "4:00 PM",
          "Open Networking Mixer",
          "Grand Lobby",
          "All Guests"
        ]
      ]
    },
    "questions": [
      {
        "id": "p4-20",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which workshop has been moved to 4:00 p.m.?",
        "options": [
          {
            "key": "A",
            "text": "Portfolio Storytelling"
          },
          {
            "key": "B",
            "text": "Mastering Technical Interviews"
          },
          {
            "key": "C",
            "text": "Negotiating Compensation"
          },
          {
            "key": "D",
            "text": "Open Networking Mixer"
          }
        ],
        "answer": "B",
        "keywords": [
          "Ms. Alvarez",
          "moving her talk to 4:00 p.m."
        ],
        "paraphraseMap": [
          {
            "source": "Ms. Alvarez's ... talk",
            "target": "Mastering Technical Interviews (Room 204)",
            "note": "Trong audio chỉ nêu tên diễn giả, phải tra bảng để lấy tên hội thảo."
          }
        ],
        "explanation": "Đáp án đúng là B (Mastering Technical Interviews). Cô Alvarez phụ trách workshop 'Mastering Technical Interviews' lúc 2:00 PM tại Room 204; do chuyến bay trễ nên chuyển sang 4:00 PM cùng phòng."
      },
      {
        "id": "p4-21",
        "difficulty": "850-950",
        "trapTypes": [
          "Thái độ",
          "Hàm ý"
        ],
        "question": "What does the speaker acknowledge about the schedule change?",
        "options": [
          {
            "key": "A",
            "text": "It may inconvenience guests who planned to depart before four."
          },
          {
            "key": "B",
            "text": "It will double the registration fee for afternoon attendees."
          },
          {
            "key": "C",
            "text": "It allows Ms. Alvarez to lead two workshops simultaneously."
          },
          {
            "key": "D",
            "text": "It guarantees everyone a one-on-one meeting with Dr. Chen."
          }
        ],
        "answer": "A",
        "keywords": [
          "not ideal for anyone racing out early",
          "appreciate your patience"
        ],
        "paraphraseMap": [
          {
            "source": "not ideal for anyone racing out early",
            "target": "may inconvenience guests who planned to depart before four",
            "note": "'racing out early' = phải về sớm; 'not ideal' = gây bất tiện."
          }
        ],
        "explanation": "Đáp án đúng là A. Điều phối viên thừa nhận lịch dời sang 4 giờ chiều không lý tưởng cho những ai dự định rời sớm, và cảm ơn sự kiên nhẫn của khách."
      },
      {
        "id": "p4-22",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "What complimentary activity is available while attendees wait?",
        "options": [
          {
            "key": "A",
            "text": "Shuttle tours of the Chicago campus"
          },
          {
            "key": "B",
            "text": "Printed salary surveys at the ticket desk"
          },
          {
            "key": "C",
            "text": "Headshot photography sessions in Room 201"
          },
          {
            "key": "D",
            "text": "Brief consultations to evaluate job applications"
          }
        ],
        "answer": "D",
        "keywords": [
          "résumé-review booths",
          "fifteen-minute feedback slots",
          "free of charge"
        ],
        "paraphraseMap": [
          {
            "source": "résumé-review booths ... fifteen-minute feedback slots",
            "target": "brief consultations to evaluate job applications",
            "note": "'free of charge' ↔ 'complimentary'; 'résumé-review' ↔ 'evaluate job applications'."
          }
        ],
        "explanation": "Đáp án đúng là D. Trong lúc chờ, khách có thể ghé các gian sửa CV bên ngoài Hall B để nhận tư vấn miễn phí 15 phút từ các nhà tuyển dụng cấp cao."
      }
    ]
  }
];
