export const part3Sets = [
  {
    "setId": "p3-set-a",
    "part": 3,
    "contextTitle": "Điều phối giao hàng tại kho trung tâm",
    "transcript": [
      {
        "speaker": "Man",
        "text": "Hi Elena, I just heard back from Crestwood Packaging. They offered us a 12 percent discount if we accept the entire shipment of shipping crates three days ahead of schedule."
      },
      {
        "speaker": "Woman",
        "text": "Hold on — our storage bay is already overflowing with the holiday catalog stock. Where would we even put forty extra pallets?"
      },
      {
        "speaker": "Man",
        "text": "Good point. The marketing team was supposed to clear out Section C on Friday, so maybe I can check whether they can pull that forward to tomorrow morning."
      },
      {
        "speaker": "Woman",
        "text": "Let's confirm that before signing anything. If Section C isn't vacated in time, the savings won't justify the overnight warehouse rental fee."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p3-01",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the woman mean when she says, \"our storage bay is already overflowing\"?",
        "options": [
          {
            "key": "A",
            "text": "She wants to cancel the order with Crestwood Packaging permanently."
          },
          {
            "key": "B",
            "text": "The facility currently lacks space to take an early delivery."
          },
          {
            "key": "C",
            "text": "A water pipe has leaked inside the distribution center."
          },
          {
            "key": "D",
            "text": "The marketing team damaged the holiday catalogs."
          }
        ],
        "answer": "B",
        "keywords": [
          "overflowing",
          "forty extra pallets",
          "ahead of schedule",
          "lacks space"
        ],
        "paraphraseMap": [
          {
            "source": "our storage bay is already overflowing",
            "target": "currently lacks space to take an early delivery",
            "note": "'Overflowing' (chật cứng/tràn ra) diễn tả việc không còn chỗ trống nhận lô hàng giao sớm."
          },
          {
            "source": "three days ahead of schedule",
            "target": "an early delivery",
            "note": "Cặp paraphrase kinh điển trong Part 3–4."
          }
        ],
        "explanation": "Đáp án đúng là B. Người phụ nữ phản đối nhận hàng sớm dù được giảm 12% vì kho đang đầy ứ hàng catalog dịp lễ. A sai vì họ không hủy vĩnh viễn mà còn đang cân nhắc điều kiện (Section C). C bẫy nghĩa đen của từ 'overflowing' (nước tràn). D suy diễn sai về marketing — đội marketing chỉ chưa dọn khu C thôi."
      },
      {
        "id": "p3-02",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What does the woman advise doing before finalizing the agreement?",
        "options": [
          {
            "key": "A",
            "text": "Negotiating a steeper discount with the supplier"
          },
          {
            "key": "B",
            "text": "Booking a temporary storage facility overnight"
          },
          {
            "key": "C",
            "text": "Verifying that a designated area will be emptied on time"
          },
          {
            "key": "D",
            "text": "Moving the holiday catalogs to the retail branch"
          }
        ],
        "answer": "C",
        "keywords": [
          "confirm that before signing anything",
          "Section C isn't vacated in time"
        ],
        "paraphraseMap": [
          {
            "source": "before signing anything",
            "target": "before finalizing the agreement",
            "note": "Ký kết tài liệu được nâng cấp thành hoàn tất thỏa thuận."
          },
          {
            "source": "Section C isn't vacated in time",
            "target": "a designated area will be emptied on time",
            "note": "'vacated' (để trống/giải phóng mặt bằng) ↔ 'emptied'."
          }
        ],
        "explanation": "Đáp án đúng là C. Câu cuối người phụ nữ nói: 'Let's confirm that before signing anything. If Section C isn't vacated in time, the savings won't justify the overnight warehouse rental fee.' Phương án B là bẫy đảo ngược ý: cô ấy muốn TRÁNH phải thuê kho qua đêm vì tốn phí. A và D không được nhắc tới."
      }
    ]
  },
  {
    "setId": "p3-set-b",
    "part": 3,
    "contextTitle": "Đặt phòng hội nghị cho hội thảo khách hàng",
    "transcript": [
      {
        "speaker": "Woman",
        "text": "David, we have thirty-eight attendees confirmed for next Thursday's client workshop, and the keynote presenter explicitly requested dual-screen projection."
      },
      {
        "speaker": "Man",
        "text": "I pulled up the room availability sheet. Let's make sure we avoid anything marked for maintenance, obviously."
      },
      {
        "speaker": "Woman",
        "text": "Right. And remember we'll need director-level sign-off if we reserve a space that triggers an external catering surcharge."
      },
      {
        "speaker": "Man",
        "text": "Okay, then let's go with the room that fits everyone and meets the AV spec without needing extra approval—I'll put a hold on it now."
      }
    ],
    "graphic": {
      "title": "Conference Room Availability — Next Thursday",
      "columns": [
        "Room",
        "Capacity",
        "Equipment",
        "Status / Notes"
      ],
      "rows": [
        [
          "Oak Suite",
          "30",
          "Dual-screen projection",
          "Available"
        ],
        [
          "Maple Hall",
          "50",
          "Dual-screen projection",
          "Under maintenance"
        ],
        [
          "Cedar Room",
          "45",
          "Dual-screen projection",
          "Available (No extra fee)"
        ],
        [
          "Birch Lounge",
          "60",
          "Single projector + mic",
          "Available (Catering surcharge)"
        ]
      ]
    },
    "questions": [
      {
        "id": "p3-03",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which room will the man most likely reserve?",
        "options": [
          {
            "key": "A",
            "text": "Oak Suite"
          },
          {
            "key": "B",
            "text": "Maple Hall"
          },
          {
            "key": "C",
            "text": "Cedar Room"
          },
          {
            "key": "D",
            "text": "Birch Lounge"
          }
        ],
        "answer": "C",
        "keywords": [
          "thirty-eight attendees",
          "dual-screen projection",
          "avoid maintenance",
          "no extra fee"
        ],
        "paraphraseMap": [
          {
            "source": "fits everyone and meets the AV spec",
            "target": "Capacity 45 (≥ 38) + Dual-screen projection",
            "note": "Phải kết hợp đồng thời 3 điều kiện từ audio đối chiếu sang bảng."
          }
        ],
        "explanation": "Đáp án đúng là C (Cedar Room). Loại từng phương án theo 4 tiêu chí trong đoạn hội thoại: Oak Suite sức chứa chỉ 30 (< 38 người). Maple Hall đang bảo trì ('Under maintenance'). Birch Lounge chỉ có 1 máy chiếu ('Single projector') lại kèm phụ phí catering. Chỉ duy nhất Cedar Room đạt đủ 45 chỗ, 2 màn chiếu, còn trống và không phát sinh phí."
      },
      {
        "id": "p3-04",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Hàm ý"
        ],
        "question": "When would additional authorization be required?",
        "options": [
          {
            "key": "A",
            "text": "If attendance exceeds fifty participants"
          },
          {
            "key": "B",
            "text": "If the chosen room incurs an outside food fee"
          },
          {
            "key": "C",
            "text": "If the workshop is rescheduled past Friday"
          },
          {
            "key": "D",
            "text": "If a technician must install extra monitors"
          }
        ],
        "answer": "B",
        "keywords": [
          "director-level sign-off",
          "external catering surcharge"
        ],
        "paraphraseMap": [
          {
            "source": "director-level sign-off",
            "target": "additional authorization",
            "note": "Phê duyệt cấp giám đốc ↔ sự ủy quyền/chấp thuận bổ sung."
          },
          {
            "source": "external catering surcharge",
            "target": "an outside food fee",
            "note": "'external' = 'outside', 'catering' = 'food', 'surcharge' = 'fee'."
          }
        ],
        "explanation": "Đáp án đúng là B. Cả cụm từ khóa đều bị paraphrase hoàn toàn sang từ đồng nghĩa gần gũi hơn ('external catering surcharge' → 'outside food fee'). Các phương án A, C, D đều đưa chi tiết nhiễu không có trong lời thoại."
      }
    ]
  },
  {
    "setId": "p3-set-c",
    "part": 3,
    "contextTitle": "Phỏng vấn kỹ thuật & lịch chạy sprint (3 người)",
    "transcript": [
      {
        "speaker": "Man 1",
        "text": "Thanks for hopping on, both of you. We have three finalists for the senior data-engineer role, and HR asked if we can squeeze all panel interviews in before Thursday."
      },
      {
        "speaker": "Woman",
        "text": "Before Thursday? Our migration sprint freezes on Wednesday afternoon, and we're still debugging two pipeline bottlenecks."
      },
      {
        "speaker": "Man 2",
        "text": "I could take the live coding round for one candidate on Tuesday morning so you two aren't pulled off the sprint at the same time."
      },
      {
        "speaker": "Woman",
        "text": "That actually helps a lot. If we stagger the slots across Tuesday and Friday, nobody loses an entire focus day."
      },
      {
        "speaker": "Man 1",
        "text": "Great, I'll reply to HR right after this call and propose pushing at least one panel to Friday morning."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p3-05",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the woman imply when she says, \"Our migration sprint freezes on Wednesday afternoon\"?",
        "options": [
          {
            "key": "A",
            "text": "The company has canceled its hiring budget for data engineers."
          },
          {
            "key": "B",
            "text": "Her team has tight engineering deadlines early this week."
          },
          {
            "key": "C",
            "text": "The office heating system will be shut down on Wednesday."
          },
          {
            "key": "D",
            "text": "All candidates must complete an unpaid trial project first."
          }
        ],
        "answer": "B",
        "keywords": [
          "migration sprint freezes",
          "Wednesday afternoon",
          "debugging two pipeline bottlenecks"
        ],
        "paraphraseMap": [
          {
            "source": "migration sprint freezes on Wednesday afternoon",
            "target": "tight engineering deadlines early this week",
            "note": "'sprint freeze' = mốc khóa mã nguồn/chốt tính năng, cho thấy nhóm đang rất gấp."
          }
        ],
        "explanation": "Đáp án đúng là B. Người phụ nữ thốt lên 'Before Thursday?' rồi nêu hạn khóa sprint thứ Tư và 2 lỗi đường ống đang gỡ để ngầm báo lịch đầu tuần quá căng, khó dồn hết phỏng vấn. A và D không có trong lời thoại. C bẫy nghĩa đen từ 'freezes'."
      },
      {
        "id": "p3-06",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What does Man 2 offer to do?",
        "options": [
          {
            "key": "A",
            "text": "Ask HR to recruit external interviewers"
          },
          {
            "key": "B",
            "text": "Fix both pipeline bottlenecks by Tuesday evening"
          },
          {
            "key": "C",
            "text": "Notify the finalists that the role has been filled"
          },
          {
            "key": "D",
            "text": "Conduct a technical screening session for one applicant"
          }
        ],
        "answer": "D",
        "keywords": [
          "take the live coding round",
          "one candidate",
          "Tuesday morning"
        ],
        "paraphraseMap": [
          {
            "source": "take the live coding round for one candidate",
            "target": "conduct a technical screening session for one applicant",
            "note": "'candidate' ↔ 'applicant'; 'live coding round' ↔ 'technical screening session'."
          }
        ],
        "explanation": "Đáp án đúng là D. Người đàn ông thứ 2 chủ động nhận phụ trách vòng lập trình trực tiếp cho 1 ứng viên sáng thứ Ba để 2 đồng nghiệp không bị kéo ra khỏi sprint cùng lúc. Các phương án A, B, C đều suy diễn sai nội dung."
      },
      {
        "id": "p3-07",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Hàm ý"
        ],
        "question": "What will Man 1 probably do immediately after the conversation?",
        "options": [
          {
            "key": "A",
            "text": "Book a larger conference room for Friday"
          },
          {
            "key": "B",
            "text": "Cancel the Tuesday morning coding session"
          },
          {
            "key": "C",
            "text": "Update the recruiting team on a revised interview schedule"
          },
          {
            "key": "D",
            "text": "Approve overtime pay for the migration team"
          }
        ],
        "answer": "C",
        "keywords": [
          "reply to HR right after this call",
          "propose pushing at least one panel to Friday"
        ],
        "paraphraseMap": [
          {
            "source": "reply to HR ... propose pushing at least one panel to Friday",
            "target": "update the recruiting team on a revised interview schedule",
            "note": "'HR' ↔ 'recruiting team'; 'pushing ... to Friday' ↔ 'revised interview schedule'."
          }
        ],
        "explanation": "Đáp án đúng là C. Câu chốt của Man 1 nói rõ ngay sau cuộc gọi sẽ phản hồi HR để đề xuất dời ít nhất 1 buổi hội đồng sang sáng thứ Sáu."
      }
    ]
  },
  {
    "setId": "p3-set-d",
    "part": 3,
    "contextTitle": "Nâng cấp gói lưu trữ đám mây doanh nghiệp",
    "transcript": [
      {
        "speaker": "Woman",
        "text": "Noah, our video analytics team just hit 92 percent of our cloud storage quota, and the client contract explicitly requires at least 99.9 percent uptime."
      },
      {
        "speaker": "Man",
        "text": "Yikes — let's pull up the vendor's updated pricing tiers before finance locks the Q4 budget tomorrow."
      },
      {
        "speaker": "Woman",
        "text": "Right. We currently need roughly 18 terabytes to have comfortable breathing room next year. Keep an eye on the monthly cap though — anything above $1,500 triggers a formal tender."
      },
      {
        "speaker": "Man",
        "text": "Got it. Only one option fits both our capacity and SLA without forcing a three-week bidding process. I'll send the upgrade request over to procurement now."
      }
    ],
    "graphic": {
      "title": "Cloud Hosting Subscription Tiers",
      "columns": [
        "Tier",
        "Storage",
        "Uptime SLA",
        "Monthly Fee"
      ],
      "rows": [
        [
          "Starter",
          "10 TB",
          "99.5%",
          "$680"
        ],
        [
          "Growth",
          "20 TB",
          "99.9%",
          "$1,350"
        ],
        [
          "Enterprise",
          "50 TB",
          "99.99%",
          "$2,400"
        ],
        [
          "Archive Plus",
          "25 TB",
          "99.0%",
          "$920"
        ]
      ]
    },
    "questions": [
      {
        "id": "p3-08",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which subscription tier will the man most likely request?",
        "options": [
          {
            "key": "A",
            "text": "Starter"
          },
          {
            "key": "B",
            "text": "Archive Plus"
          },
          {
            "key": "C",
            "text": "Enterprise"
          },
          {
            "key": "D",
            "text": "Growth"
          }
        ],
        "answer": "D",
        "keywords": [
          "18 terabytes",
          "99.9 percent uptime",
          "above $1,500"
        ],
        "paraphraseMap": [
          {
            "source": "18 TB + 99.9% uptime + under $1,500",
            "target": "Growth (20 TB | 99.9% | $1,350)",
            "note": "Phải lọc đồng thời 3 điều kiện trên bảng giá."
          }
        ],
        "explanation": "Đáp án đúng là D (Growth). Loại từng phương án: Starter chỉ có 10 TB (< 18 TB) và 99.5% uptime. Archive Plus đủ dung lượng (25 TB) và rẻ nhưng uptime chỉ 99.0%. Enterprise vượt $1,500 ($2,400) nên phải đấu thầu 3 tuần. Chỉ Growth đáp ứng cả 3 điều kiện."
      },
      {
        "id": "p3-09",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the woman imply when she mentions a \"formal tender\"?",
        "options": [
          {
            "key": "A",
            "text": "Choosing an expensive plan would significantly delay the upgrade."
          },
          {
            "key": "B",
            "text": "The vendor is offering a promotional discount above $1,500."
          },
          {
            "key": "C",
            "text": "Finance requires written feedback from video analytics clients."
          },
          {
            "key": "D",
            "text": "The team should negotiate directly with Archive Plus."
          }
        ],
        "answer": "A",
        "keywords": [
          "above $1,500 triggers a formal tender",
          "three-week bidding process"
        ],
        "paraphraseMap": [
          {
            "source": "triggers a formal tender",
            "target": "three-week bidding process / significantly delay",
            "note": "Đấu thầu chính thức tốn thêm 3 tuần trong khi hạn chốt ngân sách là ngày mai."
          }
        ],
        "explanation": "Đáp án đúng là A. Câu sau của Noah củng cố hàm ý: 'without forcing a three-week bidding process'. Do ngân sách Q4 khóa ngay ngày mai, vượt trần $1,500 sẽ khiến nâng cấp bị trì hoãn nghiêm trọng."
      },
      {
        "id": "p3-10",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "Why is the conversation taking place urgently today?",
        "options": [
          {
            "key": "A",
            "text": "A client complained about lost video files."
          },
          {
            "key": "B",
            "text": "The current hosting vendor is shutting down this week."
          },
          {
            "key": "C",
            "text": "The finance department is finalizing next quarter's budget tomorrow."
          },
          {
            "key": "D",
            "text": "An audit discovered unauthorized logins on the portal."
          }
        ],
        "answer": "C",
        "keywords": [
          "finance locks the Q4 budget tomorrow"
        ],
        "paraphraseMap": [
          {
            "source": "finance locks the Q4 budget tomorrow",
            "target": "finalizing next quarter's budget tomorrow",
            "note": "'locks' ↔ 'finalizing'; 'Q4' ↔ 'next quarter'."
          }
        ],
        "explanation": "Đáp án đúng là C. Noah nhắc rõ cần chốt gói trước khi phòng tài chính khóa ngân sách quý 4 vào ngày mai. Các phương án A, B, D đều bịa thêm sự cố."
      }
    ]
  },
  {
    "setId": "p3-set-e",
    "part": 3,
    "contextTitle": "Tranh chấp bảo hành thiết bị đo tại phòng thí nghiệm",
    "transcript": [
      {
        "speaker": "Man",
        "text": "Dr. Patel, the precision scale in Lab 2 keeps drifting by two milligrams after every reset. I ran the standard calibration routine twice, and nothing changed."
      },
      {
        "speaker": "Woman",
        "text": "Seriously? We just renewed the manufacturer's extended warranty last month. Did you mention the warranty code when you logged the ticket?"
      },
      {
        "speaker": "Man",
        "text": "I did, and their rep told me wear-and-tear parts aren't covered unless a certified technician verified the initial setup."
      },
      {
        "speaker": "Woman",
        "text": "Oh, that's rich — their own engineer signed the commissioning checklist when it was installed! Dig up that PDF and forward it to me before I call their regional director."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p3-11",
        "difficulty": "900-990",
        "trapTypes": [
          "Thái độ",
          "Hàm ý"
        ],
        "question": "What does the woman mean when she says, \"Oh, that's rich\"?",
        "options": [
          {
            "key": "A",
            "text": "She believes the extended warranty is unusually expensive."
          },
          {
            "key": "B",
            "text": "She finds the vendor's excuse ironic and unreasonable."
          },
          {
            "key": "C",
            "text": "She is pleased with the representative's fast response."
          },
          {
            "key": "D",
            "text": "She thinks the lab should buy a higher-grade precision scale."
          }
        ],
        "answer": "B",
        "keywords": [
          "Oh, that's rich",
          "their own engineer signed the commissioning checklist"
        ],
        "paraphraseMap": [
          {
            "source": "Oh, that's rich",
            "target": "finds the vendor's excuse ironic and unreasonable",
            "note": "Thành ngữ mỉa mai trong tiếng Anh khi nghe một lý do vô lý/tự mâu thuẫn."
          }
        ],
        "explanation": "Đáp án đúng là B. 'That's rich' là thành ngữ mỉa mai thái độ bức xúc: nhà cung cấp từ chối bảo hành vì đòi kỹ thuật viên chứng nhận lắp đặt, trong khi chính kỹ sư của HỌ đã ký biên bản nghiệm thu! A bẫy nghĩa đen từ 'rich' (đắt/giàu)."
      },
      {
        "id": "p3-12",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "Why did the vendor initially question the warranty claim?",
        "options": [
          {
            "key": "A",
            "text": "It claimed proof of approved installation was required for coverage."
          },
          {
            "key": "B",
            "text": "The scale was moved to an unauthorized laboratory."
          },
          {
            "key": "C",
            "text": "The extended contract had expired two months ago."
          },
          {
            "key": "D",
            "text": "Dr. Patel forgot to submit the standard calibration logs."
          }
        ],
        "answer": "A",
        "keywords": [
          "certified technician verified the initial setup"
        ],
        "paraphraseMap": [
          {
            "source": "certified technician verified the initial setup",
            "target": "proof of approved installation was required",
            "note": "'initial setup' ↔ 'installation'; 'verified' ↔ 'proof of approved'."
          }
        ],
        "explanation": "Đáp án đúng là A. Đại diện hãng viện cớ linh kiện hao mòn chỉ được bảo hành nếu kỹ thuật viên được chứng nhận đã kiểm tra khâu lắp đặt ban đầu. Phương án C sai vì bảo hành vừa gia hạn tháng trước."
      },
      {
        "id": "p3-13",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "What does the woman ask the man to do next?",
        "options": [
          {
            "key": "A",
            "text": "Order a replacement scale from a different supplier"
          },
          {
            "key": "B",
            "text": "Locate and send her the signed installation record"
          },
          {
            "key": "C",
            "text": "Recalibrate the equipment a third time"
          },
          {
            "key": "D",
            "text": "Schedule a conference call with Lab 1"
          }
        ],
        "answer": "B",
        "keywords": [
          "Dig up that PDF and forward it to me",
          "commissioning checklist"
        ],
        "paraphraseMap": [
          {
            "source": "Dig up that PDF and forward it to me",
            "target": "locate and send her the signed installation record",
            "note": "'dig up' = tìm lại; 'commissioning checklist' = biên bản nghiệm thu lắp đặt."
          }
        ],
        "explanation": "Đáp án đúng là B. Bà Patel yêu cầu anh tìm lại file PDF biên bản nghiệm thu có chữ ký kỹ sư hãng và chuyển tiếp cho bà trước khi bà gọi giám đốc khu vực."
      }
    ]
  },
  {
    "setId": "p3-set-f",
    "part": 3,
    "contextTitle": "Thuê gian hàng hội chợ thương mại",
    "transcript": [
      {
        "speaker": "Man",
        "text": "Mei, the organizer just sent the remaining booth inventory for next month's GreenBuild Expo. Since we're running live induction-heater demos, high-voltage power is non-negotiable."
      },
      {
        "speaker": "Woman",
        "text": "Definitely. And remember last year we got stuck next to the loading bay — zero foot traffic! So I'd really like to be near the main entrance or atrium this time."
      },
      {
        "speaker": "Man",
        "text": "Fair enough. Let's also stay under $3,200 so we still have budget left for printed samples."
      },
      {
        "speaker": "Woman",
        "text": "Wait — the corner booth checks every single box, right? Let's lock it in before another exhibitor grabs it."
      }
    ],
    "graphic": {
      "title": "GreenBuild Expo — Remaining Booths",
      "columns": [
        "Booth #",
        "Location",
        "Power Hookup",
        "Fee"
      ],
      "rows": [
        [
          "B-104",
          "Main Atrium (Corner)",
          "220V High-voltage",
          "$2,950"
        ],
        [
          "B-118",
          "Main Entrance",
          "110V Standard",
          "$2,600"
        ],
        [
          "B-209",
          "Loading Bay Corridor",
          "220V High-voltage",
          "$2,100"
        ],
        [
          "B-302",
          "Main Atrium (Center)",
          "220V High-voltage",
          "$3,600"
        ]
      ]
    },
    "questions": [
      {
        "id": "p3-14",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. Which booth do the speakers decide to reserve?",
        "options": [
          {
            "key": "A",
            "text": "B-104"
          },
          {
            "key": "B",
            "text": "B-118"
          },
          {
            "key": "C",
            "text": "B-209"
          },
          {
            "key": "D",
            "text": "B-302"
          }
        ],
        "answer": "A",
        "keywords": [
          "high-voltage power",
          "main entrance or atrium",
          "under $3,200",
          "corner booth"
        ],
        "paraphraseMap": [
          {
            "source": "220V + near atrium + under $3,200 + corner",
            "target": "B-104 (Main Atrium (Corner) | 220V | $2,950)",
            "note": "Kết hợp 4 tiêu chí trực tiếp từ lời thoại sang bảng."
          }
        ],
        "explanation": "Đáp án đúng là A (B-104). B-118 chỉ có điện 110V. B-209 cạnh khu bốc dỡ hàng ('Loading Bay'). B-302 giá $3,600 vượt mức $3,200. Chỉ duy nhất B-104 đạt đủ 220V, sảnh chính, góc đẹp và giá $2,950."
      },
      {
        "id": "p3-15",
        "difficulty": "850-950",
        "trapTypes": [
          "Hàm ý",
          "Ý định"
        ],
        "question": "Why does the woman mention last year's booth location?",
        "options": [
          {
            "key": "A",
            "text": "To request a refund from the event organizer"
          },
          {
            "key": "B",
            "text": "To justify avoiding low-visibility spots this year"
          },
          {
            "key": "C",
            "text": "To praise the quick unloading process at the expo"
          },
          {
            "key": "D",
            "text": "To recommend canceling the live product demonstrations"
          }
        ],
        "answer": "B",
        "keywords": [
          "stuck next to the loading bay",
          "zero foot traffic"
        ],
        "paraphraseMap": [
          {
            "source": "zero foot traffic",
            "target": "low-visibility spots",
            "note": "Lượng người qua lại bằng không ↔ vị trí ít khách ghé thăm."
          }
        ],
        "explanation": "Đáp án đúng là B. Cô ấy nhắc trải nghiệm tệ năm ngoái (kẹt cạnh cửa bốc hàng, không có khách vãng lai) để giải thích vì sao năm nay phải chọn gian hàng gần cổng chính hoặc sảnh trung tâm."
      },
      {
        "id": "p3-16",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What does the man want to preserve budget for?",
        "options": [
          {
            "key": "A",
            "text": "Hiring extra booth attendants"
          },
          {
            "key": "B",
            "text": "Upgrading hotel rooms for executives"
          },
          {
            "key": "C",
            "text": "Shipping heavy display tables"
          },
          {
            "key": "D",
            "text": "Producing physical marketing materials"
          }
        ],
        "answer": "D",
        "keywords": [
          "budget left for printed samples"
        ],
        "paraphraseMap": [
          {
            "source": "printed samples",
            "target": "physical marketing materials",
            "note": "Mẫu in thử ↔ ấn phẩm quảng bá vật lý."
          }
        ],
        "explanation": "Đáp án đúng là D. Người đàn ông muốn giữ mức phí thuê gian dưới $3,200 để còn ngân sách in ấn tài liệu mẫu ('printed samples')."
      }
    ]
  },
  {
    "setId": "p3-set-g",
    "part": 3,
    "contextTitle": "Thỏa thuận tiến độ in bao bì tái chế",
    "transcript": [
      {
        "speaker": "Woman",
        "text": "Hi Carlos, I'm calling about the 10,000 recycled paperboard cartons for our skincare relaunch. Your plant mentioned the custom soy ink won't arrive until Wednesday."
      },
      {
        "speaker": "Man",
        "text": "Yes, sorry about that — our regional supplier shorted the shipment. I can still guarantee the full 10,000 units by next Friday if you don't mind missing the retail preview on Tuesday."
      },
      {
        "speaker": "Woman",
        "text": "Missing the Tuesday preview really isn't an option. What if you run a partial batch of 1,500 cartons using standard matte ink over the weekend?"
      },
      {
        "speaker": "Man",
        "text": "That's workable! Let me check the press schedule and email you a revised unit quote within the hour."
      }
    ],
    "graphic": null,
    "questions": [
      {
        "id": "p3-17",
        "difficulty": "900-990",
        "trapTypes": [
          "Hàm ý",
          "Paraphrase"
        ],
        "question": "What does the woman mean when she says, \"Missing the Tuesday preview really isn't an option\"?",
        "options": [
          {
            "key": "A",
            "text": "She insists on having samples ready before Tuesday's event."
          },
          {
            "key": "B",
            "text": "The retail preview has already been canceled."
          },
          {
            "key": "C",
            "text": "She prefers standard ink for all future product lines."
          },
          {
            "key": "D",
            "text": "The plant must refund her entire deposit immediately."
          }
        ],
        "answer": "A",
        "keywords": [
          "isn't an option",
          "Tuesday preview",
          "partial batch of 1,500 cartons"
        ],
        "paraphraseMap": [
          {
            "source": "Missing the Tuesday preview really isn't an option",
            "target": "insists on having samples ready before Tuesday's event",
            "note": "'not an option' = không thể chấp nhận phương án bỏ lỡ."
          }
        ],
        "explanation": "Đáp án đúng là A. Cô nhấn mạnh tuyệt đối không thể lỡ buổi giới thiệu với nhà bán lẻ vào thứ Ba, nên ngay sau đó đề xuất in trước 1 lô nhỏ 1,500 hộp bằng mực thường cuối tuần."
      },
      {
        "id": "p3-18",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Từ vựng 900+"
        ],
        "question": "What caused the potential production delay?",
        "options": [
          {
            "key": "A",
            "text": "A breakdown on the main cutting machine"
          },
          {
            "key": "B",
            "text": "Staff shortages over the holiday weekend"
          },
          {
            "key": "C",
            "text": "A last-minute logo change by the client"
          },
          {
            "key": "D",
            "text": "An incomplete delivery of specialty ink"
          }
        ],
        "answer": "D",
        "keywords": [
          "custom soy ink",
          "regional supplier shorted the shipment"
        ],
        "paraphraseMap": [
          {
            "source": "shorted the shipment (of custom soy ink)",
            "target": "an incomplete delivery of specialty ink",
            "note": "'shorted the shipment' = giao thiếu hàng so với đơn đặt."
          }
        ],
        "explanation": "Đáp án đúng là D. Nhà cung cấp khu vực giao thiếu lô mực đậu nành chuyên dụng ('custom soy ink')."
      },
      {
        "id": "p3-19",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase"
        ],
        "question": "What does the man promise to send within an hour?",
        "options": [
          {
            "key": "A",
            "text": "An updated cost estimate for the order"
          },
          {
            "key": "B",
            "text": "Tracking numbers for the soy ink supplier"
          },
          {
            "key": "C",
            "text": "Photographs of finished matte cartons"
          },
          {
            "key": "D",
            "text": "An invitation to tour the printing plant"
          }
        ],
        "answer": "A",
        "keywords": [
          "email you a revised unit quote within the hour"
        ],
        "paraphraseMap": [
          {
            "source": "revised unit quote",
            "target": "updated cost estimate",
            "note": "Báo giá đơn vị cập nhật ↔ ước tính chi phí mới."
          }
        ],
        "explanation": "Đáp án đúng là A. Carlos hứa kiểm tra lịch máy in và gửi email báo giá cập nhật trong vòng 1 tiếng tới."
      }
    ]
  },
  {
    "setId": "p3-set-h",
    "part": 3,
    "contextTitle": "Điều chỉnh lịch bảo trì hệ thống điều hòa tòa nhà",
    "transcript": [
      {
        "speaker": "Man",
        "text": "Tessa, did facilities post the HVAC duct-cleaning schedule? Our client focus groups are on the fourth floor of the East Wing, and we can't afford hammering noise during sessions."
      },
      {
        "speaker": "Woman",
        "text": "They did — and good news, it's split across three days so not everyone gets disrupted at once. Check the fourth-floor East Wing slot before you book the caterer."
      },
      {
        "speaker": "Man",
        "text": "Wait, I thought they already finished the West Wing last week? Anyway, if the East Wing fourth floor is offline, I'll shift Thursday's client interview room right now."
      },
      {
        "speaker": "Woman",
        "text": "Smart move. Just make sure you email participants the updated room number before 4 p.m. today so nobody wanders onto the wrong floor."
      }
    ],
    "graphic": {
      "title": "HVAC Duct-Cleaning Schedule",
      "columns": [
        "Day",
        "Wing / Floor",
        "Hours",
        "Status"
      ],
      "rows": [
        [
          "Tuesday",
          "West Wing — Floors 1–3",
          "8:00 AM – 12:00 PM",
          "Completed"
        ],
        [
          "Wednesday",
          "East Wing — Floors 1–2",
          "9:00 AM – 1:00 PM",
          "Scheduled"
        ],
        [
          "Thursday",
          "East Wing — Floors 3–4",
          "1:00 PM – 5:00 PM",
          "Scheduled"
        ],
        [
          "Friday",
          "Lobby & Mezzanine",
          "6:00 PM – 9:00 PM",
          "Tentative"
        ]
      ]
    },
    "questions": [
      {
        "id": "p3-20",
        "difficulty": "900-990",
        "trapTypes": [
          "Bảng biểu",
          "Paraphrase"
        ],
        "question": "Look at the graphic. When will maintenance affect the man's focus group space?",
        "options": [
          {
            "key": "A",
            "text": "Tuesday morning"
          },
          {
            "key": "B",
            "text": "Wednesday morning"
          },
          {
            "key": "C",
            "text": "Thursday afternoon"
          },
          {
            "key": "D",
            "text": "Friday evening"
          }
        ],
        "answer": "C",
        "keywords": [
          "fourth floor of the East Wing",
          "East Wing — Floors 3–4",
          "1:00 PM – 5:00 PM"
        ],
        "paraphraseMap": [
          {
            "source": "East Wing — Floors 3–4 (Thursday, 1:00 PM – 5:00 PM)",
            "target": "Thursday afternoon",
            "note": "Đối chiếu đúng cả tên tòa (East Wing) và số tầng (floor 4)."
          }
        ],
        "explanation": "Đáp án đúng là C (Thursday afternoon). Phòng focus group ở tầng 4 tòa Đông (East Wing, Floor 4). Tra bảng thấy 'East Wing — Floors 3–4' làm vào thứ Năm từ 1:00 PM đến 5:00 PM (chiều thứ Năm)."
      },
      {
        "id": "p3-21",
        "difficulty": "850-950",
        "trapTypes": [
          "Paraphrase",
          "Ý định"
        ],
        "question": "What does the woman advise the man to do before 4 p.m. today?",
        "options": [
          {
            "key": "A",
            "text": "Cancel the catering order for Wednesday"
          },
          {
            "key": "B",
            "text": "Inform attendees about a venue change"
          },
          {
            "key": "C",
            "text": "Reschedule maintenance for Friday night"
          },
          {
            "key": "D",
            "text": "Escort the contractors to the West Wing"
          }
        ],
        "answer": "B",
        "keywords": [
          "email participants the updated room number before 4 p.m."
        ],
        "paraphraseMap": [
          {
            "source": "email participants the updated room number",
            "target": "inform attendees about a venue change",
            "note": "'participants' ↔ 'attendees'; 'updated room number' ↔ 'venue change'."
          }
        ],
        "explanation": "Đáp án đúng là B. Cô dặn anh gửi email số phòng mới cho người tham dự trước 4 giờ chiều nay để họ không đi nhầm tầng."
      },
      {
        "id": "p3-22",
        "difficulty": "850-950",
        "trapTypes": [
          "Bảng biểu",
          "Hàm ý"
        ],
        "question": "According to the graphic and conversation, what is true about the West Wing work?",
        "options": [
          {
            "key": "A",
            "text": "It is still waiting for final approval."
          },
          {
            "key": "B",
            "text": "It will take place after regular office hours."
          },
          {
            "key": "C",
            "text": "It was canceled due to loud noise complaints."
          },
          {
            "key": "D",
            "text": "It has already been finished."
          }
        ],
        "answer": "D",
        "keywords": [
          "West Wing — Floors 1–3",
          "Completed"
        ],
        "paraphraseMap": [
          {
            "source": "Completed",
            "target": "already been finished",
            "note": "Trạng thái 'Completed' trên bảng khớp với suy nghĩ của người đàn ông."
          }
        ],
        "explanation": "Đáp án đúng là D. Trên bảng, dòng Tuesday (West Wing — Floors 1–3) ghi rõ trạng thái 'Completed' (đã hoàn tất). Phương án B là bẫy vì khung ngoài giờ (6–9 PM) là của Lobby & Mezzanine."
      }
    ]
  }
];
