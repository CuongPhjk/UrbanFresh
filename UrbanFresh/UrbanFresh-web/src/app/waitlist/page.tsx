"use client";

import React, { useState, useEffect } from 'react';

export default function WaitlistPage() {
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [savedContact, setSavedContact] = useState<string | null>(null);

  useEffect(() => {
    // Check if user already registered
    const saved = localStorage.getItem("urbanfresh_waitlist");
    if (saved) {
      setSavedContact(saved);
      setStatus("success");
    }
  }, []);

  const validateInput = (input: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Standard VN phone regex
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    return emailRegex.test(input) || phoneRegex.test(input);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contact.trim()) {
      setErrorMsg("Vui lòng nhập email hoặc số điện thoại!");
      setStatus("error");
      return;
    }

    if (!validateInput(contact)) {
      setErrorMsg("Định dạng không hợp lệ. Hãy nhập đúng email hoặc SĐT (VD: 0912345678).");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    // Simulate API submission
    setTimeout(() => {
      localStorage.setItem("urbanfresh_waitlist", contact);
      setSavedContact(contact);
      setStatus("success");
    }, 1200);
  };

  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. Hero Section */}
      <section className="bg-gray-900 text-white py-24 px-6 text-center relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-emerald-500 rounded-full blur-[100px]"></div>
          <div className="absolute top-40 -right-20 w-80 h-80 bg-emerald-700 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-block bg-emerald-500/20 text-emerald-400 font-semibold px-4 py-1.5 rounded-full mb-6 border border-emerald-500/30">
            Sắp Ra Mắt (Pre-Launch)
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight drop-shadow-md leading-tight">
            Quên Đi Nỗi Ám Ảnh<br/><span className="text-emerald-400">Xếp Hàng Siêu Thị!</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            UrbanFresh - Nền tảng mua sắm tạp hóa & gia dụng thế hệ mới. Giao hàng hỏa tốc 2H. Giá cả minh bạch. Không còn cảnh tay xách nách mang.
          </p>
          
          {/* Form / Success State */}
          <div className="max-w-xl mx-auto">
            {status === "success" ? (
              <div className="bg-emerald-50 text-emerald-800 p-8 rounded-3xl shadow-lg border border-emerald-200 animate-in zoom-in-95 duration-500">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">Cảm ơn bạn đã tham gia!</h3>
                <p className="text-emerald-700 mb-4">Chúng tôi đã ghi nhận thông tin: <strong>{savedContact}</strong>. Bạn đã chính thức có mặt trong danh sách chờ để nhận đặc quyền 10,000 khách hàng đầu tiên!</p>
                <p className="text-sm text-emerald-600/80 italic">Bạn sẽ nhận được thông báo ngay khi ứng dụng ra mắt.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="text" 
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    disabled={status === "loading"}
                    placeholder="Nhập email hoặc số điện thoại của bạn..." 
                    className={`flex-1 px-6 py-4 rounded-2xl text-gray-800 focus:outline-none focus:ring-4 transition-all shadow-inner text-lg ${status === 'error' ? 'border-2 border-rose-500 focus:ring-rose-500/20' : 'focus:ring-emerald-500/40 border border-transparent'}`}
                  />
                  <button 
                    type="submit" 
                    disabled={status === "loading"}
                    className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-emerald-500/30 whitespace-nowrap text-lg flex items-center justify-center min-w-[220px]"
                  >
                    {status === "loading" ? (
                      <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : "Giữ Chỗ Của Tôi Ngay"}
                  </button>
                </div>
                {status === "error" && <p className="text-rose-400 text-sm text-left pl-2">{errorMsg}</p>}
                
                <div className="flex items-center justify-center gap-2 mt-4 text-gray-400">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <p className="text-sm font-medium">Hơn 5,000+ người nội trợ đã đăng ký tham gia sớm!</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. Early Birds Perks */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">3 Đặc Quyền Chỉ Dành Cho 10,000 Khách Hàng Đầu Tiên</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Đăng ký sớm không chỉ giúp bạn giữ chỗ mà còn mang lại những quyền lợi đặc biệt không bao giờ xuất hiện lại sau ngày ra mắt.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: "🥇",
              title: "Tự động thăng hạng Gold Family",
              desc: "Nhận ngay đặc quyền của Hạng Vàng trong 3 tháng đầu (Tích điểm 3%, 4 mã Freeship/tháng) mà không cần yêu cầu chi tiêu."
            },
            {
              icon: "🎁",
              title: "Hộp Quà \"Tươi Mới\"",
              desc: "Nhận phần quà thực phẩm bí mật trị giá 200,000đ ngay khi phát sinh đơn hàng đầu tiên trên App."
            },
            {
              icon: "🚀",
              title: "Trải nghiệm sớm nhất",
              desc: "Là những người đầu tiên được sử dụng tính năng Mua sắm theo Combo và lọc sản phẩm theo Lifestyle Filters độc quyền."
            }
          ].map((perk, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300">
              <span className="text-6xl mb-6 block drop-shadow-sm">{perk.icon}</span>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{perk.title}</h3>
              <p className="text-gray-600 leading-relaxed">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Before / After Section */}
      <section className="py-24 px-6 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Cỗ Máy Thời Gian Của Người Nội Trợ</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Sự khác biệt rạch ròi giữa thói quen mua sắm cũ kỹ và giải pháp hiện đại từ UrbanFresh.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200">
            {/* Before */}
            <div className="bg-rose-50 p-10 md:p-14 border-b md:border-b-0 md:border-r border-rose-100">
              <div className="flex items-center gap-3 text-rose-500 mb-8">
                <div className="bg-rose-100 p-3 rounded-full">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wide">Trước kia (Đau đầu)</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-4 text-gray-700">
                  <span className="text-rose-400 text-2xl mt-1">😩</span>
                  <span className="text-lg leading-relaxed">Đi lại kẹt xe, khói bụi, chen lấn vào giờ tan tầm.</span>
                </li>
                <li className="flex gap-4 text-gray-700">
                  <span className="text-rose-400 text-2xl mt-1">⏳</span>
                  <span className="text-lg leading-relaxed">Xếp hàng chờ thanh toán rồng rắn mất 45 phút.</span>
                </li>
                <li className="flex gap-4 text-gray-700">
                  <span className="text-rose-400 text-2xl mt-1">📦</span>
                  <span className="text-lg leading-relaxed">Mua sắm online thì nơm nớp lo mua phải hàng tồn kho, cận date không biết kêu ai.</span>
                </li>
              </ul>
            </div>
            
            {/* After */}
            <div className="bg-emerald-50 p-10 md:p-14">
              <div className="flex items-center gap-3 text-emerald-600 mb-8">
                <div className="bg-emerald-200 p-3 rounded-full">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wide">Với UrbanFresh (Thảnh thơi)</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-4 text-gray-700">
                  <span className="text-emerald-500 text-2xl mt-1">📱</span>
                  <span className="text-lg leading-relaxed">Chạm là có, mọi nhu yếu phẩm nằm gọn trong túi bạn.</span>
                </li>
                <li className="flex gap-4 text-gray-700">
                  <span className="text-emerald-500 text-2xl mt-1">🛡️</span>
                  <span className="text-lg leading-relaxed">Tính năng Fresh-Check hiển thị rõ ngày hết hạn trước khi mua, an tâm tuyệt đối.</span>
                </li>
                <li className="flex gap-4 text-gray-700">
                  <span className="text-emerald-500 text-2xl mt-1">⚡</span>
                  <span className="text-lg leading-relaxed">Giao ngay tận cửa trong 120 phút với Live Tracking minh bạch.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA */}
      <section className="py-24 px-6 text-center bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Bạn xứng đáng có nhiều thời gian nghỉ ngơi hơn!</h2>
          <button 
            onClick={scrollToForm}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-5 px-12 rounded-full transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 text-xl mb-6"
          >
            Giữ Chỗ Của Tôi Ngay
          </button>
          <p className="text-sm text-gray-400 max-w-md mx-auto italic">
            * Chúng tôi cam kết không spam. Bạn sẽ chỉ nhận được thông báo khi ứng dụng chính thức mở cửa.
          </p>
        </div>
      </section>

    </div>
  );
}
