# Hướng Dẫn Test API

## 🎯 3 Cách Test API (Không cần Postman)

---

## **Cách 1: REST Client Extension (Khuyến nghị ⭐)**

### Setup:
1. Extension "REST Client" đã được cài (Humao)
2. Mở file [test-api.http](test-api.http)
3. Bạn sẽ thấy nút "Send Request" ở trên mỗi request

### Cách sử dụng:
1. **Khởi động server:**
   ```bash
   npm start
   ```

2. **Mở file `test-api.http`** dalam VS Code

3. **Nhấp "Send Request"** (hoặc Ctrl+Alt+R) trên request muốn test

4. **Xem kết quả** ở panel bên phải

### Ưu điểm:
✅ Không cần cài Postman  
✅ Test trực tiếp trong VS Code  
✅ Lưu được history  
✅ Không cần copy-paste ID  

---

## **Cách 2: Script Node.js (Tự động test toàn bộ)**

### Cách sử dụng:

1. **Terminal 1 - Khởi động server:**
   ```bash
   npm start
   ```

2. **Terminal 2 - Chạy test script:**
   ```bash
   node test-api.js
   ```

3. **Kết quả** sẽ hiển thị tất cả response từng request

### Ưu điểm:
✅ Test toàn bộ API cùng lúc  
✅ Tự động extract ID từ lần trước  
✅ Xem full log đẹp  

---

## **Cách 3: PowerShell (Windows native)**

### Ví dụ - Tạo Role:

```powershell
# Tạo body JSON
$body = @{
    name = "Admin"
    description = "Quản trị viên"
} | ConvertTo-Json

# Gửi POST request
$response = Invoke-WebRequest `
  -Uri "http://localhost:3000/api/v1/roles" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body

# Xem kết quả
$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

### Lấy tất cả Roles:
```powershell
$response = Invoke-WebRequest `
  -Uri "http://localhost:3000/api/v1/roles" `
  -Method GET

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

---

## **Cách 4: cURL (Lightweight)**

### Tạo Role:
```bash
curl -X POST http://localhost:3000/api/v1/roles `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"Admin\",\"description\":\"Quản trị viên\"}"
```

### Lấy tất cả Users:
```bash
curl -X GET http://localhost:3000/api/v1/users
```

---

## 🎬 Quick Start

### Bước 1: Khởi động server
```bash
npm start
```
Xem message: "MongoDB connected successfully"

### Bước 2: Test API

**Chọn 1 trong 4 cách trên:**

- **REST Client (.http file)** - Dễ nhất ✅ (khuyến nghị)
- **Node.js script** - Tự động toàn bộ
- **PowerShell** - Native trên Windows
- **cURL** - Lightweight nhất

### Bước 3: Xem kết quả
- Kiểm tra console server xem có lỗi không
- Xem response từ mỗi request

---

## 📝 Thủ Thuật

### Dùng Variable trong REST Client

File [test-api.http](test-api.http) sử dụng variables:

```http
@baseUrl = http://localhost:3000
@contentType = application/json

GET {{baseUrl}}/api/v1/roles
Content-Type: {{contentType}}
```

**Thay đổi base URL:**
- Local: `@baseUrl = http://localhost:3000`
- Production: `@baseUrl = https://api.example.com`

### Lưu Response vào Variable

```http
### Create Role, save ID
POST {{baseUrl}}/api/v1/roles
Content-Type: {{contentType}}

{
  "name": "Admin",
  "description": "Admin role"
}

@adminRoleId = 65a1b2c3d4e5f6g7h8i9j0k1

### Get users by role (dùng ID vừa lưu)
GET {{baseUrl}}/api/v1/roles/{{adminRoleId}}/users
```

---

## ❌ Troubleshooting

| Vấn đề | Giải pháp |
|--------|---------|
| "Cannot connect" | Kiểm tra `npm start` đã chạy chưa |
| "MongoDB connected failed" | Kiểm tra `.env` file và connection string |
| "404 Not Found" | Kiểm tra URL, path có chính xác không |
| REST Client không hiển thị button | Reload VS Code hoặc cài extension lại |

---

## 📚 Tài Liệu Tham Khảo

- REST Client: https://marketplace.visualstudio.com/items?itemName=humao.rest-client
- cURL Tutorial: https://curl.se/docs/manual.html
- Mongoose API: https://mongoosejs.com/docs/api.html

