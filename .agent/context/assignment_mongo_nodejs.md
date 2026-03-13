# BÀI TẬP LỚN: XÂY DỰNG HỆ THỐNG QUẢN LÝ THÚ CƯNG (PET MANAGEMENT)

* **Thời gian làm bài:** 120 phút  
* **Công nghệ yêu cầu:** Node.js, Express, MongoDB (Mongoose), EJS View Engine.  
* **Kiến trúc:** Đa tầng (Routes \- Controllers \- Services \- Models).  
* **Giao diện:** Tự chọn Template (AdminLTE, Bootstrap, hoặc Tailwind CSS).

---

## 1\. MỤC TIÊU

Xây dựng phân hệ Quản trị (Admin) cho hệ thống cửa hàng thú cưng, cho phép quản lý Danh mục (Category) và Thông tin thú cưng (Buddy).

## 2\. YÊU CẦU CHỨC NĂNG (CRUD)

### A. Quản lý Danh mục (Category)

Dùng để phân loại thú cưng (Ví dụ: Chó, Mèo, Chim, Cá...).

* **Trường thông tin:** `name` (Tên danh mục), `description` (Mô tả).

### B. Quản lý Thú cưng (Buddy)

* **Trường thông tin:** `name` (Tên), `category` (Liên kết với Model Category), `age` (Tuổi), `gender` (Giới tính: Đực/Cái), `breed` (Giống loài), `image` (Link ảnh), `description` (Mô tả chi tiết).

---

## 3\. DANH SÁCH CÁC ĐƯỜNG DẪN (ROUTES)

Sinh viên cần tuân thủ chính xác hệ thống đường dẫn sau:

### Quản lý Thú cưng (Buddy):

| Phương thức | Đường dẫn | Chức năng |
| :---- | :---- | :---- |
| **GET** | `/admin/buddy/list` | Hiển thị danh sách toàn bộ thú cưng (dạng bảng). |
| **GET** | `/admin/buddy/create` | Hiển thị Form thêm mới thú cưng. |
| **POST** | `/admin/buddy/store` | Tiếp nhận dữ liệu từ Form create và lưu vào Database. |
| **GET** | `/admin/buddy/edit/:id` | Hiển thị Form chỉnh sửa thông tin một thú cưng. |
| **POST** | `/admin/buddy/update/:id` | Tiếp nhận dữ liệu từ Form edit và cập nhật Database. |
| **POST** | `/admin/buddy/delete/:id` | Xóa thú cưng khỏi Database. |

### Quản lý Danh mục (Category):

| Phương thức | Đường dẫn | Chức năng |
| :---- | :---- | :---- |
| **GET** | `/admin/category/list` | Hiển thị danh sách danh mục. |
| **GET** | `/admin/category/create` | Hiển thị Form thêm danh mục. |
| **POST** | `/admin/category/store` | Lưu danh mục mới. |
| **POST** | `/admin/category/delete/:id` | Xóa danh mục. |

---

## 4\. YÊU CẦU KỸ THUẬT & CẤU TRÚC CODE

Dự án phải được chia thành các tầng rõ rệt:

1. **Models:** Định nghĩa Mongoose Schema cho `Category` và `Buddy`. Sử dụng `ref` để thiết lập mối quan hệ giữa Buddy và Category.  
2. **Services:** Chứa logic nghiệp vụ và các câu lệnh truy vấn Mongoose (`find`, `save`, `findByIdAndUpdate`, `findByIdAndDelete`).  
3. **Controllers:** Tiếp nhận yêu cầu, gọi Service và sử dụng `res.render()` để trả về giao diện EJS.  
4. **Routes:** Khai báo các đường dẫn và điều hướng đến Controller tương ứng.  
5. **Views:** Sử dụng EJS và kế thừa Layout (partials) để xây dựng giao diện Admin.

---

## 5\. THANG ĐIỂM (TỔNG 10 ĐIỂM)

1. **Cấu trúc thư mục & Cài đặt (1.5 điểm):**  
   * Tổ chức đúng các thư mục models, services, controllers, routes.  
   * Kết nối thành công MongoDB qua Mongoose.  
2. **Định nghĩa Models (1.5 điểm):**  
   * Thiết kế Schema đầy đủ các trường yêu cầu.  
   * Thiết lập đúng quan hệ `populate` giữa Buddy và Category.  
3. **Chức năng Danh mục \- Category (2.5 điểm):**  
   * Thực hiện đầy đủ List, Create, Delete danh mục.  
4. **Chức năng Thú cưng \- Buddy (3.5 điểm):**  
   * Hiển thị danh sách kèm tên Danh mục (sử dụng `.populate()`).  
   * Thực hiện đầy đủ Create, Update, Delete.  
5. **Giao diện & Trải nghiệm (1.0 điểm):**  
   * Sử dụng Template chuyên nghiệp (Bootstrap/AdminLTE).  
   * Giao diện thân thiện, dễ sử dụng.

---

## 6\. GỢI Ý

* **Template:** Nên sử dụng các CDN Bootstrap hoặc Tailwind CSS để tiết kiệm thời gian thiết kế CSS.  
* **Database:** Có thể sử dụng MongoDB Atlas (Cloud) hoặc MongoDB Compass (Local).  
* **Middleware:** Đừng quên sử dụng `express.urlencoded({ extended: true })` để lấy được dữ liệu từ Form POST.  
* **Xử lý lỗi:** Sử dụng khối `try-catch` trong các Service và Controller để tránh ứng dụng bị dừng đột ngột.

