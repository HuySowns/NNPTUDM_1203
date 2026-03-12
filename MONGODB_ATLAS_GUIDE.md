# Hướng Dẫn Kết Nối MongoDB Atlas

## 📋 Các Bước Tạo MongoDB Atlas Cluster

### 1. Đăng Ký MongoDB Atlas
- Truy cập: https://www.mongodb.com/cloud/atlas
- Nhấp "Sign Up for free"
- Đăng ký tài khoản hoặc đăng nhập bằng Google

### 2. Tạo Project & Cluster
- Sau khi đăng ký, nhấp "Create"
- Chọn **M0 Free** (Miễn phí 512MB storage)
- Chọn Cloud Provider: **AWS, GCP, hoặc Azure** (khuyến nghị AWS)
- Chọn Region: **Singapore (ap-southeast-1)** hoặc gần bạn nhất
- Nhấp "Create Cluster" (chờ ~5-10 phút)

### 3. Thiết Lập Bảo Mật - Tạo Database User
1. Trong mục "Security Quickstart":
   - **Username**: Đặt tên người dùng (vd: `admin`)
   - **Password**: Tạo mật khẩu mạnh, **lưu lại**
   - Nhấp "Create User"

2. Cấu hình IP Whitelist:
   - Nhấp "Add My Current IP Address" (lấy IP hiện tại)
   - Hoặc nhấp "Allow access from anywhere" (0.0.0.0/0) - dễ hơn cho dev

### 4. Lấy Connection String
1. Nhấp nút "Connect" trên dashboard cluster
2. Chọn "Drivers"
3. Chọn:
   - **Driver**: Node.js
   - **Version**: 4.0 or later
4. Copy connection string của bạn (sẽ giống như):
```
mongodb+srv://admin:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

## 🔧 Cấu Hình Trong Project

### 1. Tạo file `.env`
Tại thư mục gốc project, tạo file `.env`:

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster-name.xxxx.mongodb.net/NNPTUD-C5?retryWrites=true&w=majority
NODE_ENV=development
```

**Thay thế:**
- `username` → Tên người dùng bạn tạo (vd: admin)
- `password` → Mật khẩu (URL encode nếu có ký tự đặc biệt, vd: `pass@123` → `pass%40123`)
- `cluster-name` → Tên cluster của bạn (lấy từ connection string)

### 2. File `.env.example` (để chia sẻ)
```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/NNPTUD-C5?retryWrites=true&w=majority
NODE_ENV=development
```

### 3. Đảm bảo `.gitignore` có `.env`
```
.env
node_modules/
.DS_Store
```

## 🚀 Khởi Động Ứng Dụng

```bash
npm start
```

Monitor console để xem thông báo:
- ✅ "MongoDB connected successfully"
- ❌ Nếu lỗi, kiểm tra connection string và IP whitelist

## 📊 API Endpoints

### User Management
```
GET    /api/v1/users              - Lấy tất cả users
GET    /api/v1/users/:id          - Lấy user theo ID
POST   /api/v1/users              - Tạo user mới
PUT    /api/v1/users/:id          - Cập nhật user
DELETE /api/v1/users/:id          - Xoá mềm user
POST   /api/v1/users/enable       - Kích hoạt user (email + username)
POST   /api/v1/users/disable      - Vô hiệu hóa user (email + username)
```

### Role Management
```
GET    /api/v1/roles              - Lấy tất cả roles
GET    /api/v1/roles/:id          - Lấy role theo ID
GET    /api/v1/roles/:id/users    - Lấy tất cả user của một role
POST   /api/v1/roles              - Tạo role mới
PUT    /api/v1/roles/:id          - Cập nhật role
DELETE /api/v1/roles/:id          - Xoá role
```

## 📝 Ví Dụ Request

### 1. Tạo Role
```bash
curl -X POST http://localhost:3000/api/v1/roles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "description": "Quản trị viên hệ thống"
  }'
```

### 2. Tạo User
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "password123",
    "email": "john@example.com",
    "fullName": "John Doe",
    "role": "ROLE_ID_HERE"
  }'
```

### 3. Kích Hoạt User
```bash
curl -X POST http://localhost:3000/api/v1/users/enable \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "username": "john_doe"
  }'
```

### 4. Lấy Users Theo Role
```bash
curl -X GET http://localhost:3000/api/v1/roles/ROLE_ID_HERE/users
```

## 🔐 Bảo Mật Khuyến Nghị

1. **Không commit `.env`** - Đã thêm vào `.gitignore`
2. **URL Encode mật khẩu** - Nếu mật khẩu có `@`, `#`, `%` → encode (vd: `p@ss` → `p%40ss`)
3. **Restrict IP**: Chỉ whitelist IP của server/dev
4. **Use Strong Passwords**: Tối thiểu 12 ký tự
5. **Rotate Credentials**: Đổi mật khẩu định kỳ

## ⚠️ Troubleshooting

| Lỗi | Nguyên Nhân | Giải Pháp |
|-----|-----------|----------|
| Connection timeout | IP không được whitelist | Thêm IP vào MongoDB Atlas |
| Authentication failed | Username/password sai | Kiểm tra `.env` file |
| `ENOTFOUND` | DNS resolution fail | Kiểm tra internet, tên cluster |
| `INSUFFICIENT_PERMISSIONS` | User không có permission | Tạo user mới với đủ quyền |

## 📚 Tài Liệu Thêm
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Mongoose Docs: https://mongoosejs.com/
- MongoDB Query: https://docs.mongodb.com/manual/crud/
