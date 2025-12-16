# 📝 Blog Manager với Fetch API

> Ứng dụng quản lý blog đơn giản, hiện đại với HTML, CSS, JavaScript và JSON Server

## 📋 Giới thiệu

Dự án này là một ứng dụng web quản lý blog với giao diện thân thiện, cho phép người dùng thực hiện các thao tác CRUD (Create, Read, Update, Delete) một cách dễ dàng.

### ✨ Tính năng chính

- ✅ Hiển thị danh sách blog trong bảng có định dạng đẹp mắt
- ➕ Thêm blog mới với form nhập liệu trực quan
- 🗑️ Xóa blog với xác nhận an toàn

### 🎯 Mục tiêu học tập

Dự án minh họa cách sử dụng **Fetch API** để giao tiếp với RESTful API backend, phù hợp cho người học JavaScript muốn hiểu về:

- Xử lý bất đồng bộ với Async/Await
- Thao tác với DOM động
- Tương tác với REST API

## 📁 Cấu trúc dự án

```
blogs_with_fetchapi/
├── 📄 blogs.html              # Giao diện chính của ứng dụng
├── 📜 blogs.js                # Logic xử lý CRUD operations
├── 📂 02-backend-json-server-master/
│   ├── 💾 db.json            # Database JSON chứa dữ liệu
│   ├── 📦 package.json       # Dependencies cho JSON Server
│   ├── 🔒 json-server.json   # Cấu hình JSON Server
│   └── 📚 backup_db.json     # Backup dữ liệu
└── 📖 README.md              # Tài liệu dự án
```

## 🛠️ Công nghệ sử dụng

| Công nghệ           | Mô tả                                     |
| ------------------- | ----------------------------------------- |
| **HTML5/CSS3**      | Xây dựng giao diện người dùng responsive  |
| **JavaScript ES6+** | Xử lý logic ứng dụng với cú pháp hiện đại |
| **Fetch API**       | Thực hiện HTTP requests                   |
| **JSON Server**     | Mock REST API backend nhanh chóng         |
| **Async/Await**     | Xử lý bất đồng bộ dễ đọc, dễ bảo trì      |

## 📋 Yêu cầu hệ thống

- ✅ **Node.js** (phiên bản 12.x trở lên)
- ✅ **npm** hoặc **yarn**
- ✅ Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)

## 🚀 Hướng dẫn cài đặt

### Bước 1️⃣: Clone repository

```bash
git clone https://github.com/anhtudayne/blogs_with_fetch_api.git
cd blogs_with_fetchapi
```

### Bước 2️⃣: Cài đặt dependencies

Di chuyển vào thư mục backend và cài đặt các gói cần thiết:

```bash
cd 02-backend-json-server-master
npm install
```

### Bước 3️⃣: Khởi động JSON Server

Chạy một trong hai lệnh sau:

```bash
npm start
```

hoặc

```bash
npm run dev
```

✅ Server sẽ khởi động tại: **`http://localhost:8000`**

### Bước 4️⃣: Mở ứng dụng

Mở file `blogs.html` trong trình duyệt web yêu thích của bạn hoặc sử dụng Live Server extension trong VS Code.

## 💡 Tính năng chi tiết

### 📖 1. Hiển thị danh sách blog

- 🔄 Tự động tải và hiển thị tất cả blog từ API khi trang được load
- 📊 Dữ liệu được render động vào bảng HTML với định dạng đẹp mắt
- 🎨 Hàng chẵn/lẻ có màu phân biệt, hover effect khi di chuột

### ➕ 2. Thêm blog mới

- 📝 Form nhập liệu với các trường:
  - **Title**: Tiêu đề blog
  - **Author**: Tên tác giả
  - **Content**: Nội dung blog
- 📤 Gửi POST request đến API để lưu blog
- ⚡ Tự động cập nhật bảng ngay lập tức sau khi thêm thành công
- 🔄 Không cần reload trang

### 🗑️ 3. Xóa blog

- 🔘 Mỗi blog có nút "Xoá" riêng biệt
- ⚠️ Hiển thị confirm alert để xác nhận trước khi xóa
- 🌐 Gửi DELETE request đến API
- 🎯 Tự động xóa dòng khỏi bảng sau khi xóa thành công
- 🛡️ An toàn với xác nhận người dùng

## 🔌 API Endpoints

JSON Server cung cấp RESTful API hoàn chỉnh:

| Method   | Endpoint     | Mô tả                     | Body                       |
| -------- | ------------ | ------------------------- | -------------------------- |
| `GET`    | `/blogs`     | Lấy danh sách tất cả blog | -                          |
| `GET`    | `/blogs/:id` | Lấy thông tin một blog    | -                          |
| `POST`   | `/blogs`     | Thêm blog mới             | `{title, author, content}` |
| `PUT`    | `/blogs/:id` | Cập nhật blog             | `{title, author, content}` |
| `DELETE` | `/blogs/:id` | Xóa blog theo id          | -                          |

### 📦 Cấu trúc dữ liệu Blog

```json
{
  "id": 1,
  "title": "Tiêu đề blog",
  "author": "Tên tác giả",
  "content": "Nội dung blog"
}
```

**Ví dụ request:**

```javascript
// GET - Lấy tất cả blogs
fetch("http://localhost:8000/blogs")
  .then((response) => response.json())
  .then((data) => console.log(data));

// POST - Thêm blog mới
fetch("http://localhost:8000/blogs", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "Blog mới",
    author: "Tác giả",
    content: "Nội dung",
  }),
});
```

## ⚠️ Lưu ý quan trọng

- ✅ Đảm bảo JSON Server đang chạy trước khi mở ứng dụng
- 🔧 API mặc định chạy trên port **8000** (có thể thay đổi trong `json-server.json`)
- 💾 Dữ liệu được lưu trực tiếp vào file `db.json`
- 🔄 Thay đổi trong `db.json` sẽ được cập nhật ngay lập tức
- 📱 Ứng dụng hoạt động tốt nhất trên trình duyệt hiện đại

## 🎓 Kiến thức áp dụng

Dự án này giúp bạn thực hành:

- ✅ **Fetch API**: GET, POST, DELETE requests
- ✅ **Async/Await**: Xử lý bất đồng bộ
- ✅ **DOM Manipulation**: Tạo, thêm, xóa elements động
- ✅ **Event Handling**: Click events, form submission
- ✅ **RESTful API**: Hiểu về HTTP methods và endpoints
- ✅ **JSON**: Parse và stringify data

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo Pull Request hoặc mở Issue nếu bạn có ý tưởng cải thiện.

## 👨‍💻 Tác giả

**VÕ VĂN TÚ**

- GitHub: [@anhtudayne](https://github.com/anhtudayne)
- Repository: [blogs_with_fetch_api](https://github.com/anhtudayne/blogs_with_fetch_api)

## 📄 License

ISC © 2025

---

⭐ **Nếu bạn thấy dự án hữu ích, hãy cho một Star nhé!** ⭐
