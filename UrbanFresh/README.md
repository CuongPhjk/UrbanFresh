# UrbanFresh 🛒

**UrbanFresh** là nền tảng quản lý và bán hàng trực tuyến chuyên biệt dành cho ngành hàng Gia dụng và Tạp hóa. Hệ thống cung cấp giải pháp toàn diện bao gồm giao diện mua sắm cho khách hàng (Storefront) và hệ thống quản trị mạnh mẽ dành cho chủ cửa hàng (Admin Dashboard).

---

## 📑 Cấu trúc Hệ thống (Sitemap)

Hệ thống được chia làm hai phân hệ chính:

### 1. Giao diện Khách hàng (Storefront)
Nơi khách hàng tìm kiếm, lựa chọn sản phẩm và thực hiện giao dịch mua hàng.

- **Trang chủ:** Banner khuyến mãi, Sản phẩm nổi bật, Danh mục chính, Sản phẩm mới.
- **Danh mục Sản phẩm:** 
  - *Hàng Gia dụng:* Điện gia dụng, Dụng cụ nhà bếp, Đồ dùng phòng khách, Đồ dùng phòng ngủ.
  - *Hàng Tạp hóa:* Thực phẩm khô, Gia vị, Đồ uống, Bánh kẹo, Hóa mỹ phẩm.
- **Sản phẩm & Mua sắm:** Chi tiết sản phẩm, Giỏ hàng, Quy trình thanh toán tiện lợi.
- **Tài khoản cá nhân:** Quản lý hồ sơ, Theo dõi trạng thái đơn hàng, Sản phẩm yêu thích (Wishlist).
- **Thông tin hỗ trợ:** Chính sách bảo hành đổi trả, Vận chuyển, Hỏi đáp & Hỗ trợ khách hàng.

### 2. Giao diện Quản trị (Admin Dashboard)
Nơi ban quản trị kiểm soát toàn bộ hoạt động kinh doanh, kho hàng và báo cáo.

- **Tổng quan (Dashboard):** Thống kê nhanh doanh thu, số lượng đơn hàng, cảnh báo tồn kho.
- **Quản lý Đơn hàng:** Xử lý đơn đặt hàng, theo dõi giao nhận, xử lý yêu cầu đổi trả/hoàn tiền.
- **Quản lý Sản phẩm:** Kiểm soát thông tin sản phẩm, giá bán. Đặc biệt hỗ trợ theo dõi lô/hạn sử dụng (cho tạp hóa) và thời hạn bảo hành (cho hàng gia dụng).
- **Quản lý Kho hàng:** Quản lý phiếu xuất/nhập, kiểm kê kho, cảnh báo hàng sắp hết.
- **Quản lý Khách hàng:** Danh sách người dùng, phân hạng thành viên (Vàng, Bạc, Đồng), quản lý tích điểm.
- **Marketing & Khuyến mãi:** Tạo mã giảm giá (Vouchers/Coupons), thiết lập các chiến dịch Flash sale.
- **Báo cáo & Thống kê:** Báo cáo chi tiết theo thời gian thực về doanh thu, hàng bán chạy và tồn kho.
- **Cài đặt Hệ thống:** Cấu hình chung, quản lý nhân viên và phân quyền truy cập.

---

## 🚀 Công nghệ sử dụng (Tech Stack)

- **Frontend:** React, React Router DOM, (có thể thêm Tailwind CSS / Material UI sau).
- **Backend:** Java Spring Boot, Spring Security (JWT), Spring Data JPA.
- **Database:** MySQL hoặc PostgreSQL (tùy chọn trong quá trình phát triển).
- **API Communication:** RESTful API.

---

## 🛠 Hướng dẫn Cài đặt (Local Setup)

1. **Clone mã nguồn:**
   ```bash
   git clone <repository-url>
   cd UrbanFresh
   ```

2. **Cài đặt thư viện phụ thuộc:**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Chạy server ở môi trường dev:**
   ```bash
   npm run dev
   # hoặc
   yarn dev
   ```

Mở trình duyệt và truy cập `http://localhost:3000` để xem ứng dụng.

---
*Dự án phát triển nội bộ - UrbanFresh Team.*