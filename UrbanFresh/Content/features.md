# 🌟 Tài liệu Tính năng (Feature Doc) - UrbanFresh

> Dựa trên định vị thương hiệu UrbanFresh: Nền tảng bán lẻ đồ gia dụng & bách hóa mang lại sự tiện lợi tối đa cho mọi gia đình.

## Mục lục
1. [Combo Mua sắm thông minh (Smart Combos)](#1-combo-mua-sắm-thông-minh-smart-combos)
2. [Cảnh báo Hạn sử dụng minh bạch (Fresh-Check)](#2-cảnh-báo-hạn-sử-dụng-minh-bạch-fresh-check)
3. [Giao hàng hỏa tốc & Theo dõi thời gian thực (Live Tracking)](#3-giao-hàng-hỏa-tốc--theo-dõi-thời-gian-thực-live-tracking)
4. [Lọc Sản phẩm theo Nhu cầu sống (Lifestyle Filters)](#4-lọc-sản-phẩm-theo-nhu-cầu-sống-lifestyle-filters)
5. [Ví Điểm thưởng tự động (Auto-Rewards)](#5-ví-điểm-thưởng-tự-động-auto-rewards)

---

## 1. Combo Mua sắm thông minh (Smart Combos)
- **Vấn đề nó giải quyết:** Người nội trợ mất quá nhiều thời gian suy nghĩ "hôm nay ăn gì", "cần mua bao nhiêu gia vị cho đủ tháng". Việc nhặt từng món lắt nhắt gây mệt mỏi và dễ quên món.
- **Cách hoạt động:** Hệ thống App/Web cung cấp sẵn các gói combo thiết yếu (VD: Combo tạp hóa 1 tuần cho nhà 4 người, Combo gia vị bếp mới, Combo tẩy rửa nhà vệ sinh). Khách hàng chỉ cần 1 click "Thêm tất cả vào giỏ" và có thể tùy chỉnh bớt/thêm món trực tiếp trong combo.
- **Lợi ích đo được:** Tiết kiệm ít nhất **15-20 phút** lựa chọn đồ mỗi lần mua sắm. Tiết kiệm trung bình **5-10% chi phí** so với mua lẻ từng món nhờ chính sách giá ưu đãi combo minh bạch.

## 2. Cảnh báo Hạn sử dụng minh bạch (Fresh-Check)
- **Vấn đề nó giải quyết:** Khách hàng mua online thường lo lắng bị giao hàng cận date, hàng tồn kho (đặc biệt là thực phẩm khô, gia vị, đồ hộp). 
- **Cách hoạt động:** Ngay trên trang chi tiết sản phẩm và trong giỏ hàng, hệ thống hiển thị rõ thông tin Lô hàng và Hạn sử dụng thực tế (VD: "HSD còn 12 tháng", hoặc nhãn màu cam cảnh báo "Cận date: HSD còn 2 tháng - Giảm 50%").
- **Lợi ích đo được:** Giảm thiểu tối đa sự nghi ngờ, mang lại **100% sự an tâm** cho khách hàng khi mua sắm online. Đảm bảo đúng thông điệp "Tươi mới mỗi ngày".

## 3. Giao hàng hỏa tốc & Theo dõi thời gian thực (Live Tracking)
- **Vấn đề nó giải quyết:** Khách hàng cần gấp gia vị nấu ăn hoặc một món đồ gia dụng bị hỏng (ví dụ: hỏng chảo, thiếu mắm) nhưng không thể bỏ dở công việc để chạy ra cửa hàng, lo lắng không biết khi nào shipper tới.
- **Cách hoạt động:** Có tùy chọn "Giao Hỏa Tốc (2H)". Sau khi thanh toán, màn hình trạng thái đơn hàng (`/account/orders/[id]`) tự động chuyển sang bản đồ live tracking, hiển thị vị trí Shipper đang di chuyển và đếm ngược thời gian dự kiến nhận hàng.
- **Lợi ích đo được:** Giải quyết nhu cầu khẩn cấp trong vòng **dưới 120 phút**. Tiết kiệm **100% thời gian** đi lại và xếp hàng thanh toán tại siêu thị truyền thống.

## 4. Lọc Sản phẩm theo Nhu cầu sống (Lifestyle Filters)
- **Vấn đề nó giải quyết:** Quá nhiều sản phẩm trên sàn khiến khách hàng bị "ngợp". Một người cần mua đồ bếp cho căn hộ nhỏ 1 người không biết tìm nồi niêu kích thước nào cho phù hợp.
- **Cách hoạt động:** Bên cạnh bộ lọc truyền thống (giá, thương hiệu), bổ sung bộ lọc theo "Lifestyle" (Nhu cầu sống): Dành cho người độc thân, Gia đình có trẻ nhỏ, Nấu ăn Eat clean/Diet, Đồ gia dụng nhỏ gọn, v.v.
- **Lợi ích đo được:** Rút ngắn **50% thời gian** từ lúc tìm kiếm đến lúc quyết định mua hàng. Sản phẩm được cá nhân hóa trúng đích giúp chốt đơn nhanh hơn.

## 5. Ví Điểm thưởng & Ưu đãi tự động (Auto-Rewards)
- **Vấn đề nó giải quyết:** Thẻ thành viên dễ mất, quên số điểm mình có, các bước nhập mã voucher thủ công phức tạp dễ gây ức chế và tạo cảm giác "ưu đãi ảo".
- **Cách hoạt động:** Mọi giao dịch tự động tích điểm vào Ví khách hàng (`/account`). Ở bước thanh toán (`/checkout`), hệ thống tự động gợi ý quy đổi "Dùng 50,000 điểm để giảm 50k", đồng thời tự động dò và áp dụng mã Freeship tốt nhất mà không cần khách hàng tự gõ code.
- **Lợi ích đo được:** Tiết kiệm **2-3 phút** tại bước checkout. Tăng **30% tỷ lệ quay lại mua hàng (Retention rate)** nhờ hệ thống điểm thưởng rõ ràng, dễ dùng và thiết thực.

---
*Tài liệu này đóng vai trò là guideline cốt lõi cho đội ngũ Product/Tech khi xây dựng luồng UI/UX, đồng thời cung cấp key-selling-points (điểm bán hàng) cho Marketing team.*
