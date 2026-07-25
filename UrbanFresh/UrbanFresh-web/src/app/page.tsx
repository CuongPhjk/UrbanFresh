import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      {/* 1. Hero Section (Từ home.md) */}
      <section className="bg-emerald-500 text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Tươi mới mỗi ngày - Tiện nghi mọi nhà
          </h1>
          <p className="text-lg md:text-xl mb-10 opacity-90">
            Giải pháp mua sắm gia dụng và tạp hóa thông minh. Giao hỏa tốc 2H - Hoàn tiền nếu không hài lòng.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-emerald-600 font-semibold py-3 px-8 rounded-full hover:bg-gray-50 transition-colors shadow-md">
              Khám Phá Ngay
            </button>
            <button className="bg-emerald-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-emerald-700 transition-colors border border-emerald-400">
              Xem Combo Tiết Kiệm
            </button>
          </div>
        </div>
      </section>

      {/* 2. 5 Capabilities (Kết hợp các lý do từ home.md & chi tiết từ features.md) */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Vì Sao Mọi Gia Đình Yêu Thích UrbanFresh?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Mua sắm không lo âu với các tiện ích được thiết kế riêng để giải quyết mọi nỗi vất vả khi đi siêu thị của bạn.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Capability 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-emerald-500 text-4xl mb-6">🛒</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Combo Mua Sắm Thông Minh</h3>
            <p className="text-gray-600 leading-relaxed">
              Tiết kiệm 15-20 phút lựa chọn đồ mỗi lần mua sắm với các gói combo thiết yếu. Chỉ cần 1 chạm để thêm tất cả vào giỏ.
            </p>
          </div>

          {/* Capability 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-emerald-500 text-4xl mb-6">🛡️</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Cảnh Báo Hạn Sử Dụng</h3>
            <p className="text-gray-600 leading-relaxed">
              Minh bạch 100% lô hàng &amp; Hạn sử dụng (Fresh-Check) ngay trên app. An tâm tuyệt đối khi mua hàng tiêu dùng online.
            </p>
          </div>

          {/* Capability 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-emerald-500 text-4xl mb-6">🚀</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Giao Hỏa Tốc &amp; Tracking</h3>
            <p className="text-gray-600 leading-relaxed">
              Giải quyết nhu cầu khẩn cấp dưới 120 phút. Xem trực tiếp vị trí shipper trên bản đồ (Live Tracking) như đặt xe công nghệ.
            </p>
          </div>

          {/* Capability 4 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-emerald-500 text-4xl mb-6">🎯</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Lọc Theo Nhu Cầu Sống</h3>
            <p className="text-gray-600 leading-relaxed">
              Đừng ngợp giữa hàng ngàn món đồ! Bộ lọc &quot;Lifestyle Filters&quot; giúp tìm đồ cực nhanh cho người độc thân, mẹ bỉm sữa, hay nấu ăn kiêng.
            </p>
          </div>

          {/* Capability 5 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-emerald-500 text-4xl mb-6">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Tích Điểm Tự Động</h3>
            <p className="text-gray-600 leading-relaxed">
              Không cần gõ mã voucher! Hệ thống tự động tích điểm vào ví và ưu tiên áp dụng mã Freeship tốt nhất cho bạn.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CTA Waitlist (Từ waitlist.md) */}
      <section className="bg-gray-900 text-white py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Quên Đi Nỗi Ám Ảnh Xếp Hàng Siêu Thị!</h2>
          <p className="text-lg text-gray-300 mb-10">
            Bạn xứng đáng có nhiều thời gian nghỉ ngơi hơn. Trở thành 10,000 khách hàng đầu tiên nhận Hộp Quà 200K và thăng hạng VIP tự động.
          </p>
          
          <form className="flex flex-col sm:flex-row justify-center max-w-xl mx-auto gap-3">
            <input 
              type="text" 
              placeholder="Nhập email hoặc số điện thoại của bạn..." 
              className="flex-1 px-5 py-4 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
            <button 
              type="submit" 
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl transition-colors whitespace-nowrap shadow-lg shadow-emerald-500/30"
            >
              Giữ Chỗ Của Tôi Ngay
            </button>
          </form>
          
          <p className="text-sm text-gray-400 mt-6">✨ Hơn 5,000+ người nội trợ đã đăng ký tham gia sớm!</p>
        </div>
      </section>
    </div>
  );
}
