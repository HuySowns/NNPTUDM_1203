# API Testing Examples
# Dùng Postman hoặc curl để test

### 1. CREATE ROLE
POST http://localhost:3000/api/v1/roles
Content-Type: application/json

{
  "name": "Admin",
  "description": "Quản trị viên hệ thống"
}

### 2. CREATE ANOTHER ROLE
POST http://localhost:3000/api/v1/roles
Content-Type: application/json

{
  "name": "User",
  "description": "Người dùng bình thường"
}

### 3. GET ALL ROLES
GET http://localhost:3000/api/v1/roles

### 4. GET ROLE BY ID (thay ID)
GET http://localhost:3000/api/v1/roles/65a1b2c3d4e5f6g7h8i9j0k1

### 5. UPDATE ROLE (thay ID)
PUT http://localhost:3000/api/v1/roles/65a1b2c3d4e5f6g7h8i9j0k1
Content-Type: application/json

{
  "description": "Updated description"
}

### 6. CREATE USER (thay roleId là ID từ bước 1)
POST http://localhost:3000/api/v1/users
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123",
  "email": "john@example.com",
  "fullName": "John Doe",
  "role": "65a1b2c3d4e5f6g7h8i9j0k1"
}

### 7. GET ALL USERS
GET http://localhost:3000/api/v1/users

### 8. GET USER BY ID (thay ID)
GET http://localhost:3000/api/v1/users/65a1b2c3d4e5f6g7h8i9j0k2

### 9. ENABLE USER (status = true)
POST http://localhost:3000/api/v1/users/enable
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john_doe"
}

### 10. DISABLE USER (status = false)
POST http://localhost:3000/api/v1/users/disable
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john_doe"
}

### 11. GET ALL USERS BY ROLE (thay roleId)
GET http://localhost:3000/api/v1/roles/65a1b2c3d4e5f6g7h8i9j0k1/users

### 12. UPDATE USER (thay ID)
PUT http://localhost:3000/api/v1/users/65a1b2c3d4e5f6g7h8i9j0k2
Content-Type: application/json

{
  "fullName": "John Updated",
  "avatarUrl": "https://example.com/avatar.jpg"
}

### 13. DELETE USER (Soft delete - thay ID)
DELETE http://localhost:3000/api/v1/users/65a1b2c3d4e5f6g7h8i9j0k2

### 14. DELETE ROLE (thay ID)
DELETE http://localhost:3000/api/v1/roles/65a1b2c3d4e5f6g7h8i9j0k1
