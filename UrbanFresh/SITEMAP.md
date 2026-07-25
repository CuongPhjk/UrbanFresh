# Bản Đặc tả Cấu trúc Website (SITEMAP SPECIFICATION)
Dự án: **UrbanFresh** (Quản lý & Bán hàng Gia dụng - Tạp hóa)

> **Mục đích:** File này là tài liệu chuẩn (Source of Truth) để ràng buộc toàn bộ cấu trúc URL, Page, và phân quyền của dự án từ đầu cho đến khi hoàn thành. Bất kỳ thay đổi cấu trúc nào đều phải được cập nhật tại đây.

---

## 1. KHỐI CỬA HÀNG (STOREFRONT)
*Quyền truy cập: Bất kỳ ai (Public)*

| Tên Trang | URL Path | Chức năng chính / Dữ liệu hiển thị |
| :--- | :--- | :--- |
| **Trang chủ** | `/` | Banner chính, Danh mục nổi bật, Flash sale, Sản phẩm mới, Sản phẩm bán chạy. |
| **Danh sách sản phẩm** | `/products` | Liệt kê toàn bộ sản phẩm. Có Sidebar lọc theo: Giá, Nhãn hiệu, Loại hàng (Gia dụng/Tạp hóa). |
| **Sản phẩm theo danh mục** | `/category/[slug]` | Giống `/products` nhưng filter sẵn theo danh mục (VD: `/category/thuc-pham-kho`). |
| **Chi tiết sản phẩm** | `/product/[slug]` | Hình ảnh, Giá bán, Thuộc tính (kích thước, màu sắc), Nút "Thêm vào giỏ", Đánh giá (Reviews), Sản phẩm liên quan. |
| **Tin tức / Blog** | `/blog` | Các bài viết mẹo vặt, hướng dẫn sử dụng đồ gia dụng, công thức nấu ăn. |
| **Chi tiết bài viết** | `/blog/[slug]` | Nội dung chi tiết bài blog. |
| **Trang thông tin** | `/pages/[slug]` | Các trang tĩnh: Giới thiệu (about), Liên hệ (contact), Chính sách đổi trả (refund-policy). |

---

## 2. KHỐI MUA SẮM & THANH TOÁN (CHECKOUT)
*Quyền truy cập: Bất kỳ ai / User đăng nhập*

| Tên Trang | URL Path | Chức năng chính / Dữ liệu hiển thị |
| :--- | :--- | :--- |
| **Giỏ hàng** | `/cart` | Danh sách sản phẩm đã chọn, số lượng, tạm tính, ô nhập mã giảm giá. |
| **Thanh toán** | `/checkout` | Form điền thông tin giao hàng, Chọn phương thức vận chuyển, Chọn phương thức thanh toán. |
| **Hoàn tất thanh toán** | `/checkout/success` | Thông báo đặt hàng thành công & Mã đơn hàng. |

---

## 3. KHỐI NGƯỜI DÙNG (CUSTOMER PORTAL)
*Quyền truy cập: Yêu cầu đăng nhập (Role: CUSTOMER)*

| Tên Trang | URL Path | Chức năng chính / Dữ liệu hiển thị |
| :--- | :--- | :--- |
| **Đăng nhập** | `/auth/login` | Form đăng nhập (Email/Password hoặc Google/Facebook). |
| **Đăng ký** | `/auth/register` | Form tạo tài khoản mới. |
| **Quên mật khẩu** | `/auth/forgot-password`| Yêu cầu reset mật khẩu qua email. |
| **Tổng quan tài khoản** | `/account` | Hiển thị tóm tắt thông tin user, thứ hạng thành viên, điểm thưởng. |
| **Thông tin cá nhân** | `/account/profile` | Chỉnh sửa tên, số điện thoại, đổi mật khẩu. |
| **Sổ địa chỉ** | `/account/addresses` | Thêm, sửa, xóa các địa chỉ nhận hàng. |
| **Lịch sử đơn hàng** | `/account/orders` | Danh sách các đơn hàng đã đặt và trạng thái. |
| **Chi tiết đơn hàng** | `/account/orders/[id]`| Chi tiết các món trong đơn hàng `[id]`, theo dõi vận đơn. |
| **Sản phẩm yêu thích** | `/account/wishlist` | Danh sách sản phẩm user đã lưu lại. |

---

## 4. KHỐI QUẢN TRỊ (ADMIN DASHBOARD)
*Quyền truy cập: Bắt buộc (Role: ADMIN / MANAGER / STAFF)*

| Tên Trang | URL Path | Chức năng chính / Dữ liệu hiển thị |
| :--- | :--- | :--- |
| **Đăng nhập Admin** | `/admin/login` | Form đăng nhập dành riêng cho quản trị viên. |
| **Tổng quan (Dashboard)** | `/admin` | Biểu đồ doanh thu, Số đơn hàng mới, Cảnh báo tồn kho, Hàng sắp hết hạn. |
| **Quản lý Đơn hàng** | `/admin/orders` | Bảng danh sách đơn hàng. Filter theo trạng thái (Chờ xác nhận, Đang giao, Thành công, Hủy). |
| **Chi tiết Đơn hàng** | `/admin/orders/[id]` | Đổi trạng thái đơn hàng, in vận đơn, xác nhận hoàn tiền. |
| **Quản lý Sản phẩm** | `/admin/products` | Bảng sản phẩm (CRUD). Theo dõi Tồn kho, Lô/Hạn sử dụng (Tạp hóa). |
| **Tạo/Sửa Sản phẩm** | `/admin/products/edit/[id]` | Form upload ảnh, nhập giá, nhập chi tiết, chọn danh mục. |
| **Quản lý Danh mục** | `/admin/categories` | Thêm/Sửa/Xóa cây danh mục (Category Tree). |
| **Quản lý Khách hàng** | `/admin/customers` | Bảng danh sách user, lịch sử mua hàng của họ, điều chỉnh điểm thưởng. |
| **Quản lý Khuyến mãi** | `/admin/coupons` | Tạo mã giảm giá, cấu hình điều kiện (Ví dụ: Giảm 10% cho đơn > 500k). |
| **Quản lý Nhập kho** | `/admin/inventory` | Tạo phiếu nhập kho, theo dõi nhà cung cấp. |
| **Báo cáo Thống kê** | `/admin/reports` | Export dữ liệu doanh thu, sản phẩm bán chạy ra Excel/PDF. |
| **Cài đặt Hệ thống** | `/admin/settings` | Cấu hình phí vận chuyển, Cổng thanh toán, Phân quyền nhân viên (Roles). |

---

## 5. RÀNG BUỘC KỸ THUẬT (TECHNICAL CONSTRAINTS)

1. **Tech Stack (Kiến trúc hệ thống):**
   - **Frontend:** React (SPA - Single Page Application).
   - **Backend:** Java Spring Boot.
   - **Giao tiếp:** RESTful API qua HTTP/HTTPS.

2. **Routing Framework (React Router):** 
   - Frontend sẽ sử dụng thư viện `react-router-dom` để quản lý các URL Path như trên.
   - Các route có tham số động sẽ dùng cú pháp của React Router. Ví dụ: `<Route path="/product/:slug" element={<ProductDetail />} />`.

3. **Bảo vệ Route (Route Protection trên React):**
   - Các route `/account/*` phải được bọc bởi một `PrivateRoute` hoặc `RequireAuth` component để kiểm tra JWT Token (Xác thực đăng nhập).
   - Các route `/admin/*` phải được bọc để kiểm tra thêm Role (`ROLE_ADMIN` hoặc `ROLE_STAFF`). Nếu User thường truy cập -> Redirect về `/` hoặc trang `403 Forbidden`.

4. **Kiến trúc Backend API (Java Spring Boot):**
   - Các endpoint API từ Spring Boot sẽ cung cấp dữ liệu cho Frontend, tuân thủ cấu trúc RESTful và versioning (VD: `/api/v1/products`).
   - Giao tiếp bảo mật bằng JWT (JSON Web Tokens) được đính kèm trong header `Authorization: Bearer <token>`.
   - CORS (Cross-Origin Resource Sharing) phải được cấu hình trên Spring Boot để cho phép React App (thường chạy ở port khác, ví dụ localhost:3000) gọi API thành công.
