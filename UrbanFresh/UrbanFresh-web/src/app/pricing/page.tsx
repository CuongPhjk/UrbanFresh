"use client";

import React, { useState, useMemo } from 'react';

const tiers = [
  {
    id: "fresh",
    name: "Fresh Member",
    icon: "🥉",
    price: "Miễn phí",
    audience: "Sinh viên, độc thân",
    requirement: "Chi tiêu < 2.000.000đ/tháng",
    perks: [
      "Tích lũy 1% mọi giao dịch",
      "1 Voucher Freeship/tháng",
      "Quà Sinh Nhật: Voucher 50K"
    ],
    highlight: false
  },
  {
    id: "gold",
    name: "Gold Family",
    icon: "🥇",
    price: "Tự động thăng hạng",
    audience: "Gia đình nhỏ (2-3 người)",
    requirement: "Chi tiêu 2 - 5 Triệu/tháng",
    perks: [
      "Tích lũy 3% mọi giao dịch",
      "4 Voucher Freeship/tháng",
      "Ưu tiên Giao hỏa tốc 2H",
      "Quà Sinh Nhật: Voucher 100K",
      "Early Access Flash Sale"
    ],
    highlight: true
  },
  {
    id: "diamond",
    name: "Diamond Home",
    icon: "💎",
    price: "Tự động thăng hạng",
    audience: "Gia đình đông người (4+)",
    requirement: "Chi tiêu > 5.000.000đ/tháng",
    perks: [
      "Tích lũy 5% mọi giao dịch",
      "Freeship KHÔNG GIỚI HẠN",
      "Hotline VIP Support 24/7",
      "Quà SN: 300K + Hộp quà cao cấp",
      "Quà tri ân Lễ/Tết tận nhà"
    ],
    highlight: false
  }
];

export default function MembershipPricingPage() {
  const [spend, setSpend] = useState<number>(3000000);

  const calculateROI = (amount: number) => {
    let tierIndex = 0;
    let cashbackPercent = 0.01;
    let freeshipValue = 25000; // 1 lần
    
    if (amount >= 5000000) {
      tierIndex = 2;
      cashbackPercent = 0.05;
      const orderCount = Math.floor(amount / 500000); // trung bình 500k/đơn
      freeshipValue = orderCount * 25000;
    } else if (amount >= 2000000) {
      tierIndex = 1;
      cashbackPercent = 0.03;
      freeshipValue = 100000; // 4 lần
    }

    const cashback = amount * cashbackPercent;
    const comboSavings = amount * 0.036; // Giả sử tiết kiệm trung bình 3.6% khi mua combo
    const totalSavings = cashback + freeshipValue + comboSavings;
    const returnRate = (totalSavings / amount) * 100;

    return { tier: tiers[tierIndex], cashback, freeshipValue, comboSavings, totalSavings, returnRate };
  };

  const roi = useMemo(() => calculateROI(spend), [spend]);

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 pb-20">
      
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-24 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Hạng Thành Viên & Đặc Quyền</h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light">
          Mua sắm thảnh thơi, nhận lại vô vàn lợi ích. UrbanFresh không giảm giá ảo, chúng tôi mang lại giá trị tiết kiệm thiết thực dựa trên chi tiêu thực tế của gia đình bạn.
        </p>
      </section>

      {/* Pricing / Tiers Table */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div 
              key={tier.id} 
              className={`bg-white rounded-3xl shadow-xl overflow-hidden border ${tier.highlight ? 'border-emerald-500 ring-4 ring-emerald-500/20 transform md:-translate-y-4' : 'border-gray-100'} flex flex-col transition-transform hover:-translate-y-2 duration-300`}
            >
              {tier.highlight && (
                <div className="bg-emerald-500 text-white text-center py-2 text-sm font-bold tracking-widest uppercase">
                  Phổ Biến Nhất
                </div>
              )}
              <div className="p-8 text-center border-b border-gray-100 bg-gray-50/50">
                <span className="text-5xl mb-4 block">{tier.icon}</span>
                <h3 className="text-2xl font-bold text-gray-800">{tier.name}</h3>
                <p className="text-sm font-semibold text-emerald-600 mt-2 bg-emerald-50 py-1 px-3 rounded-full inline-block uppercase tracking-wide">{tier.price}</p>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6 pb-6 border-b border-dashed border-gray-200">
                  <p className="text-gray-500 text-sm mb-1">Dành cho:</p>
                  <p className="font-semibold text-gray-800">{tier.audience}</p>
                  <p className="text-gray-500 text-sm mt-3 mb-1">Yêu cầu:</p>
                  <p className="font-bold text-orange-600">{tier.requirement}</p>
                </div>
                <ul className="space-y-4 flex-1">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="flex gap-3 text-gray-600 items-start">
                      <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      <span className="font-medium">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-24">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Side: Interactive Slider */}
            <div className="p-10 lg:p-14 bg-gradient-to-br from-emerald-50 to-teal-50/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🧮</span>
                <h2 className="text-2xl font-bold text-gray-800">Máy tính Tiết kiệm (ROI)</h2>
              </div>
              <p className="text-gray-600 mb-10">Kéo thanh trượt để xem gia đình bạn sẽ tiết kiệm được bao nhiêu tiền mỗi tháng khi chuyển sang đi chợ trên UrbanFresh.</p>
              
              <div className="mb-4 flex justify-between items-end">
                <label className="text-gray-700 font-semibold">Chi tiêu hàng tháng của bạn</label>
                <span className="text-2xl font-bold text-emerald-600">{formatVND(spend)}</span>
              </div>
              
              <input 
                type="range" 
                min="500000" 
                max="10000000" 
                step="500000" 
                value={spend} 
                onChange={(e) => setSpend(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
                <span>500K</span>
                <span>5 Tr</span>
                <span>10 Tr</span>
              </div>

              <div className="mt-12 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="text-4xl">{roi.tier.icon}</div>
                <div>
                  <p className="text-sm text-gray-500">Hạng Thành Viên Đạt Được</p>
                  <p className="text-xl font-bold text-gray-800">{roi.tier.name}</p>
                </div>
              </div>
            </div>

            {/* Right Side: Results */}
            <div className="p-10 lg:p-14 flex flex-col justify-center">
              <h3 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-wide border-b pb-2">Lợi ích thực tế thu về</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                    <span className="text-gray-600 font-medium">Hoàn tiền tích điểm</span>
                  </div>
                  <span className="font-bold text-gray-800">{formatVND(roi.cashback)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg></div>
                    <span className="text-gray-600 font-medium">Tiết kiệm phí vận chuyển</span>
                  </div>
                  <span className="font-bold text-gray-800">{formatVND(roi.freeshipValue)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg></div>
                    <span className="text-gray-600 font-medium">Mua sắm thông minh (Combo)</span>
                  </div>
                  <span className="font-bold text-gray-800">{formatVND(roi.comboSavings)}</span>
                </div>
              </div>

              <div className="mt-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/30 flex justify-between items-center">
                <div>
                  <p className="text-emerald-100 text-sm font-medium mb-1">Tổng tiết kiệm mỗi tháng</p>
                  <p className="text-3xl font-bold">{formatVND(roi.totalSavings)}</p>
                  <p className="text-sm mt-1 opacity-90">Tương đương hoàn lại ~{roi.returnRate.toFixed(1)}%</p>
                </div>
                <div className="text-5xl opacity-50">💰</div>
              </div>

            </div>
          </div>
        </div>
        
        {/* Helper Note */}
        <p className="text-center text-gray-500 mt-8 text-sm max-w-3xl mx-auto italic">
          * Bài toán này dùng để minh họa. Số tiền tiết kiệm thực tế vừa đủ để thanh toán tiền điện của 1 tháng, hoặc mua thêm một "Combo gia vị" hoàn toàn miễn phí. Đổi lại, bạn không cần tốn 1 phút nào kẹt xe đi siêu thị!
        </p>
      </section>
      
    </div>
  );
}
