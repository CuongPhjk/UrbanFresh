import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold shadow-md">
                U
              </div>
              <span className="font-extrabold text-xl tracking-tight text-gray-800">Urban<span className="text-emerald-500">Fresh</span></span>
            </Link>
            <p className="text-gray-500 mb-6 leading-relaxed">
              Nền tảng mua sắm tạp hóa & gia dụng thế hệ mới. Giao hàng hỏa tốc 2H, minh bạch hạn sử dụng, mang lại sự thảnh thơi cho mọi nhà.
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex gap-4 text-gray-400">
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M11.999 7.377a4.623 4.623 0 1 0 0 9.248 4.623 4.623 0 0 0 0-9.248zm0 7.627a3.004 3.004 0 1 1 0-6.008 3.004 3.004 0 0 1 0 6.008z"/><circle cx="16.806" cy="7.207" r="1.078"/><path d="M20.533 6.111A4.605 4.605 0 0 0 17.9 3.479a6.606 6.606 0 0 0-2.186-.42c-.963-.042-1.268-.054-3.71-.054s-2.755 0-3.71.054a6.554 6.554 0 0 0-2.184.42 4.6 4.6 0 0 0-2.633 2.632 6.585 6.585 0 0 0-.419 2.186c-.043.962-.056 1.267-.056 3.71 0 2.442 0 2.753.056 3.71.015.748.156 1.486.419 2.187a4.61 4.61 0 0 0 2.634 2.632 6.584 6.584 0 0 0 2.185.45c.963.042 1.268.055 3.71.055s2.755 0 3.71-.055a6.615 6.615 0 0 0 2.186-.419 4.613 4.613 0 0 0 2.633-2.633c.263-.7.404-1.438.419-2.186.043-.962.056-1.267.056-3.71s0-2.753-.056-3.71a6.581 6.581 0 0 0-.421-2.217zm-1.218 9.532a5.043 5.043 0 0 1-.311 1.688 2.987 2.987 0 0 1-1.712 1.711 4.985 4.985 0 0 1-1.67.311c-.95.044-1.218.055-3.654.055-2.438 0-2.687 0-3.655-.055a4.96 4.96 0 0 1-1.669-.311 2.985 2.985 0 0 1-1.719-1.711 5.08 5.08 0 0 1-.311-1.669c-.043-.95-.053-1.218-.053-3.654 0-2.437 0-2.686.053-3.655a5.038 5.038 0 0 1 .311-1.687c.305-.789.93-1.41 1.719-1.712a5.01 5.01 0 0 1 1.669-.311c.952-.043 1.218-.055 3.655-.055s2.687 0 3.654.055a4.96 4.96 0 0 1 1.67.311 2.991 2.991 0 0 1 1.712 1.712 5.08 5.08 0 0 1 .311 1.669c.043.951.054 1.218.054 3.655 0 2.436 0 2.698-.043 3.654h-.011z"/></svg>
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div className="md:col-span-1">
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm">Sản Phẩm</h4>
            <ul className="space-y-4">
              <li><Link href="/products" className="text-gray-500 hover:text-emerald-500 transition-colors">Tính năng nổi bật</Link></li>
              <li><Link href="/solutions" className="text-gray-500 hover:text-emerald-500 transition-colors">Combo Thiết Yếu</Link></li>
              <li><Link href="/pricing" className="text-gray-500 hover:text-emerald-500 transition-colors">Thẻ thành viên</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="md:col-span-1">
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm">Hỗ Trợ</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-500 hover:text-emerald-500 transition-colors">Trung tâm trợ giúp</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-emerald-500 transition-colors">Theo dõi đơn hàng</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-emerald-500 transition-colors">Chính sách bảo hành & Hoàn tiền</Link></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div className="md:col-span-1">
            <h4 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm">Liên Hệ</h4>
            <ul className="space-y-4">
              <li className="text-gray-500">Email: hello@urbanfresh.vn</li>
              <li className="text-gray-500">Hotline: 1900 1234</li>
              <li>
                <Link href="/waitlist" className="inline-block mt-4 text-emerald-600 font-semibold hover:text-emerald-700">
                  Tham gia Waitlist &rarr;
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} UrbanFresh. Đã đăng ký bản quyền.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-emerald-500">Điều khoản dịch vụ</Link>
            <Link href="#" className="hover:text-emerald-500">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
