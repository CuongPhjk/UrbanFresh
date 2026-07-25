"use client";

import React, { useState } from 'react';

const segments = [
  {
    id: "homemaker",
    name: "Bà Nội Trợ",
    icon: "👩‍🍳",
    role: "Người quản lý ngân sách mua sắm, chăm lo từng bữa ăn và không gian sống cho gia đình nhỏ (3-4 người).",
    painPoints: [
      "Mất quá nhiều thời gian mỗi ngày để vắt óc nghĩ 'hôm nay ăn gì', 'hôm nay hết gia vị gì'.",
      "Tay xách nách mang nặng nề khi đi siêu thị/chợ.",
      "Ám ảnh với việc mua phải hàng tồn kho, hàng cận date (đặc biệt là đồ hộp, gia vị, sữa)."
    ],
    solutions: [
      "Tính năng Smart Combos cung cấp sẵn các gói đồ ăn/tạp hóa theo tuần, chỉ 1 click là đủ nguyên liệu.",
      "Tính năng Fresh-Check hiển thị rõ rành rành Lô hàng & Hạn sử dụng ngay trên App, mang lại cảm giác an tâm tuyệt đối."
    ],
    story: "Chị Lan (35 tuổi) đang đau đầu chuẩn bị bữa tối thì nhớ ra hết dầu ăn và nước mắm. Chị mở app UrbanFresh, chọn ngay 'Combo Gia Vị Tiêu Chuẩn'. Nhãn Fresh-Check báo rõ HSD còn dài, chị an tâm chốt đơn. Chọn giao Hỏa tốc, đúng 1 tiếng rưỡi sau shipper giao tận cửa, chị vừa kịp thời gian nấu bữa tối ấm cúng."
  },
  {
    id: "students",
    name: "Sinh viên / Độc thân",
    icon: "🎓",
    role: "Sống một mình hoặc ở trọ cùng bạn, không gian hẹp, ngân sách có hạn, ít kỹ năng bếp núc.",
    painPoints: [
      "Ngân sách eo hẹp, nhạy cảm với phí ship.",
      "Chỗ ở nhỏ nên không thể mua đồ gia dụng size lớn hoặc mua sỉ số lượng nhiều.",
      "Vào app thấy quá nhiều món không phù hợp, khó tìm đồ lặt vặt (nồi mini, chảo nhỏ, mì gói lẻ)."
    ],
    solutions: [
      "Bộ lọc Lifestyle Filters (Lọc đồ cho người độc thân / nhà trọ nhỏ) giúp hiển thị đúng sản phẩm vừa vặn.",
      "Ví Điểm thưởng tự động (Auto-Rewards): Tích điểm dù chỉ mua đơn nhỏ, tự động gợi ý mã Freeship để chốt đơn mà không xót tiền ship."
    ],
    story: "Nam (SV năm 3) vừa chuyển trọ cần mua 1 nồi cơm điện mini. Nam dùng bộ lọc 'Cho người độc thân' trên UrbanFresh. App tự động áp dụng điểm tích lũy và mã Freeship. Nam chốt đơn siêu rẻ mà không phải đi xe buýt ra siêu thị điện máy vác về."
  },
  {
    id: "large-family",
    name: "Gia đình đông người",
    icon: "🏡",
    role: "Gia đình 5-7 người (có ông bà, trẻ nhỏ). Nhu cầu tiêu thụ nhu yếu phẩm cực kỳ lớn và liên tục.",
    painPoints: [
      "Mua sắm lỉnh kỉnh khối lượng siêu lớn (bao gạo 10kg, lốc 30 cuộn giấy, thùng sữa...). Đi siêu thị phải có người đi cùng để vác đồ.",
      "Nhu yếu phẩm hết rất nhanh, thường xuyên phát sinh tình huống 'thiếu đồ đột xuất' trong nhà."
    ],
    solutions: [
      "Chính sách Diamond Home Membership: Cung cấp Freeship không giới hạn cho mọi đơn hàng (Giải quyết bài toán mua nhiều lần, mua khối lượng nặng).",
      "Live Tracking (Theo dõi đơn 2H): Giao gạo, giao giấy vệ sinh siêu tốc mà không làm gián đoạn sinh hoạt."
    ],
    story: "Nhà bác Minh cuối tuần hết sạch giấy vệ sinh, gạo và nước rửa bát. Bác gái bật UrbanFresh, bấm 'Mua lại đơn hàng tháng trước'. Là hạng Diamond, đơn 15kg được miễn phí ship. Bác thong thả ngồi uống trà xem TV đợi đồ giao tận cửa sau 45 phút."
  },
  {
    id: "office-worker",
    name: "Dân văn phòng",
    icon: "💼",
    role: "Đi làm từ sáng đến tối, có thu nhập khá nhưng cực kỳ thiếu thời gian. Quan tâm đến sức khỏe và chất lượng sống.",
    painPoints: [
      "7h tối đi làm về siêu thị thường hết thực phẩm ngon, chợ đã đóng cửa.",
      "Cuối tuần chỉ muốn nghỉ ngơi xả stress, không muốn ra ngoài xếp hàng mua đồ đông đúc.",
      "Cần quy trình mua sắm 'chạm-là-xong', không lằng nhằng rắc rối."
    ],
    solutions: [
      "Giao diện UI gọn gàng, tính năng Auto-Rewards tự động trừ điểm và áp voucher mà không cần thao tác tay.",
      "Hỗ trợ Hẹn giờ giao hàng (Kết hợp Live Tracking) vào khung giờ tan tầm."
    ],
    story: "Anh Huy (32 tuổi) 5h30 chiều tan ca, chợt nhớ cuối tuần muốn tổ chức BBQ. Ngồi trên taxi, anh chốt nhanh 'Combo Tiệc Nướng' và 1 chiếc bếp nướng điện. Mọi voucher tự động nhảy, thanh toán FaceID trong 5s. Anh hẹn 'Giao lúc 6h30 tối'. Về đến sảnh chung cư lấy đồ và thảnh thơi chuẩn bị ăn nướng."
  }
];

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState(segments[0].id);
  const currentSegment = segments.find(s => s.id === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-20">
       {/* Header Section */}
       <section className="bg-gradient-to-br from-emerald-600 to-teal-800 text-white py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-20 w-80 h-80 bg-emerald-900 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-md">Giải Pháp Cho Mọi Khách Hàng</h1>
          <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto font-light leading-relaxed">
            Dù bạn là ai, UrbanFresh luôn có giải pháp công nghệ thấu hiểu và giải quyết trọn vẹn mọi nỗi vất vả trong mua sắm thường ngày của bạn.
          </p>
        </div>
       </section>
       
       <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12">
         {/* Tabs Navigation */}
         <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {segments.map(seg => (
              <button 
                key={seg.id}
                onClick={() => setActiveTab(seg.id)}
                className={`flex items-center gap-2 px-6 py-4 rounded-full font-semibold transition-all duration-300 shadow-sm ${
                  activeTab === seg.id 
                  ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20 scale-105 shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 border border-gray-200 hover:-translate-y-0.5'
                }`}
              >
                <span className="text-2xl">{seg.icon}</span>
                <span className="tracking-wide">{seg.name}</span>
              </button>
            ))}
         </div>

         {/* Content Area */}
         {currentSegment && (
           <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 p-8 md:p-14 border border-emerald-50 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
             
             {/* Role Information */}
             <div className="text-center mb-12 pb-10 border-b border-gray-100">
                <span className="text-7xl mb-6 block drop-shadow-sm">{currentSegment.icon}</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{currentSegment.name}</h2>
                <p className="text-gray-500 max-w-3xl mx-auto italic text-lg leading-relaxed">
                  "{currentSegment.role}"
                </p>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Pain Points Box */}
                <div className="bg-gradient-to-b from-rose-50/50 to-white rounded-3xl p-8 border border-rose-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 text-rose-500 mb-6">
                    <div className="bg-rose-100 p-2 rounded-full">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-wide">Nỗi Đau Gặp Phải</h3>
                  </div>
                  <ul className="space-y-5">
                    {currentSegment.painPoints.map((point, idx) => (
                      <li key={idx} className="flex gap-4 text-gray-700 items-start">
                        <span className="text-rose-400 font-bold text-xl leading-none mt-0.5">•</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions Box */}
                <div className="bg-gradient-to-b from-emerald-50/50 to-white rounded-3xl p-8 border border-emerald-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 text-emerald-600 mb-6">
                    <div className="bg-emerald-100 p-2 rounded-full">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-wide">Giải Pháp UrbanFresh</h3>
                  </div>
                  <ul className="space-y-5">
                    {currentSegment.solutions.map((point, idx) => (
                      <li key={idx} className="flex gap-4 text-gray-700 items-start">
                        <span className="text-emerald-500 font-bold text-xl leading-none mt-0.5">✓</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
             </div>

             {/* User Story Box */}
             <div className="mt-12 bg-gradient-to-br from-amber-50 to-orange-50/30 rounded-3xl p-8 md:p-10 border border-orange-100 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110 group-hover:-rotate-12">
                  <span className="text-9xl">📖</span>
                </div>
                <div className="relative z-10 flex items-center gap-3 mb-4">
                  <div className="bg-white p-2 rounded-xl shadow-sm text-orange-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-orange-800 uppercase tracking-wide">Câu chuyện mua sắm mẫu</h3>
                </div>
                <p className="text-gray-800 leading-relaxed font-medium relative z-10 text-lg italic">
                  "{currentSegment.story}"
                </p>
             </div>
           </div>
         )}
       </div>
    </div>
  );
}
