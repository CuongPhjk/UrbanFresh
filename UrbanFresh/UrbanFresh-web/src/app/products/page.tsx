import React from 'react';

const features = [
  {
    title: "Combo Mua sắm thông minh (Smart Combos)",
    icon: "🛒",
    problem: "Người nội trợ mất quá nhiều thời gian suy nghĩ 'hôm nay ăn gì', 'cần mua bao nhiêu gia vị cho đủ tháng'. Việc nhặt từng món lắt nhắt gây mệt mỏi và dễ quên món.",
    solution: "Hệ thống cung cấp sẵn các gói combo thiết yếu (VD: Combo tạp hóa 1 tuần, Combo gia vị). Khách hàng chỉ cần 1 chạm 'Thêm tất cả vào giỏ' và có thể tùy chỉnh món dễ dàng.",
    benefit: "Tiết kiệm ít nhất 15-20 phút lựa chọn đồ mỗi lần mua sắm. Tiết kiệm trung bình 5-10% chi phí so với mua lẻ nhờ chính sách giá ưu đãi combo minh bạch."
  },
  {
    title: "Cảnh báo Hạn sử dụng (Fresh-Check)",
    icon: "🛡️",
    problem: "Khách hàng mua online thường lo lắng bị giao hàng cận date, hàng tồn kho (đặc biệt là thực phẩm khô, gia vị, đồ hộp).",
    solution: "Ngay trên trang chi tiết sản phẩm và trong giỏ hàng, hệ thống hiển thị rõ thông tin Lô hàng và Hạn sử dụng thực tế (VD: 'HSD còn 12 tháng').",
    benefit: "Giảm thiểu tối đa sự nghi ngờ, mang lại 100% sự an tâm khi mua sắm online. Đảm bảo đúng thông điệp 'Tươi mới mỗi ngày'."
  },
  {
    title: "Giao hàng hỏa tốc & Live Tracking",
    icon: "🚀",
    problem: "Cần gấp gia vị hoặc đồ gia dụng bị hỏng nhưng không thể bỏ dở công việc để chạy ra cửa hàng, lo lắng không biết khi nào shipper tới.",
    solution: "Tùy chọn 'Giao Hỏa Tốc (2H)'. Bản đồ Live Tracking hiển thị vị trí Shipper đang di chuyển và đếm ngược thời gian dự kiến nhận hàng theo thời gian thực.",
    benefit: "Giải quyết nhu cầu khẩn cấp trong vòng dưới 120 phút. Tiết kiệm 100% thời gian đi lại và xếp hàng thanh toán tại siêu thị."
  },
  {
    title: "Lọc theo Nhu cầu sống (Lifestyle Filters)",
    icon: "🎯",
    problem: "Quá nhiều sản phẩm trên sàn khiến khách hàng bị 'ngợp'. Khó tìm được đồ phù hợp với hoàn cảnh riêng (người độc thân, gia đình có trẻ nhỏ).",
    solution: "Bên cạnh bộ lọc truyền thống, hệ thống bổ sung bộ lọc 'Lifestyle': Dành cho người độc thân, Nấu ăn Eat clean/Diet, Đồ gia dụng nhỏ gọn...",
    benefit: "Rút ngắn 50% thời gian từ lúc tìm kiếm đến lúc quyết định mua hàng. Sản phẩm được cá nhân hóa trúng đích giúp chốt đơn nhanh hơn."
  },
  {
    title: "Ví Điểm thưởng tự động (Auto-Rewards)",
    icon: "💰",
    problem: "Thẻ thành viên dễ mất, quên số điểm mình có. Các bước nhập mã voucher thủ công phức tạp dễ gây ức chế và tạo cảm giác 'ưu đãi ảo'.",
    solution: "Giao dịch tự động tích điểm vào Ví. Ở bước thanh toán, hệ thống tự động gợi ý quy đổi điểm và dò tìm, áp dụng mã Freeship tốt nhất.",
    benefit: "Tiết kiệm 2-3 phút tại bước checkout. Tăng 30% tỷ lệ quay lại mua hàng nhờ hệ thống điểm thưởng rõ ràng, dễ dùng và thiết thực."
  }
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-20">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-24 px-6 text-center shadow-lg relative overflow-hidden">
        {/* Abstract shapes for background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-400 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-emerald-900 blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight drop-shadow-md">
            Tính Năng Vượt Trội
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto font-light leading-relaxed">
            Khám phá cách UrbanFresh thiết kế lại toàn bộ trải nghiệm đi chợ để mang lại sự thảnh thơi tối đa cho gia đình bạn.
          </p>
        </div>
      </section>

      {/* Features Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 space-y-24">
        {features.map((feat, index) => (
          <div 
            key={index} 
            className={`flex flex-col lg:flex-row gap-0 lg:gap-8 items-stretch bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 overflow-hidden transition-all hover:shadow-2xl hover:shadow-emerald-900/10 hover:-translate-y-1 duration-300 border border-gray-100 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Visual Icon Area */}
            <div className="lg:w-1/3 bg-gradient-to-br from-gray-50 to-gray-100 p-12 flex flex-col justify-center items-center text-center border-b lg:border-b-0 border-gray-100 relative group overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <span className="text-8xl mb-6 transform group-hover:scale-110 transition-transform duration-500 drop-shadow-sm">{feat.icon}</span>
              <h2 className="text-2xl font-bold text-gray-800 leading-tight">{feat.title}</h2>
            </div>
            
            {/* Content Area */}
            <div className="lg:w-2/3 p-8 lg:p-12 flex flex-col justify-center">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Problem Box */}
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 text-rose-500 mb-4">
                    <div className="bg-rose-100 p-2 rounded-full">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    </div>
                    <h3 className="font-bold text-lg tracking-wide uppercase">Vấn Đề</h3>
                  </div>
                  <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-100 flex-1">
                    <p className="text-gray-600 leading-relaxed">
                      {feat.problem}
                    </p>
                  </div>
                </div>

                {/* Solution Box */}
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 text-emerald-600 mb-4">
                    <div className="bg-emerald-100 p-2 rounded-full">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <h3 className="font-bold text-lg tracking-wide uppercase">Giải Pháp</h3>
                  </div>
                  <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 flex-1">
                    <p className="text-gray-600 leading-relaxed">
                      {feat.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Benefit Box */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100 flex gap-5 items-start shadow-inner">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-orange-500 flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-orange-700 mb-2 uppercase tracking-wide">Lợi Ích Mang Lại</h3>
                  <p className="text-gray-800 font-medium leading-relaxed">
                    {feat.benefit}
                  </p>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
      
      {/* CTA Section */}
      <div className="max-w-4xl mx-auto mt-24 text-center px-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Trải Nghiệm Mua Sắm Khác Biệt Ngay Hôm Nay</h2>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-12 rounded-full transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 text-lg">
          Bắt Đầu Mua Sắm
        </button>
      </div>
    </div>
  );
}
