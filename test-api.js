/**
 * script để test tất cả API
 * Chạy: node test-api.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Helper function để gửi request
function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(BASE_URL + path);
        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        status: res.statusCode,
                        data: JSON.parse(body)
                    });
                } catch (e) {
                    resolve({
                        status: res.statusCode,
                        data: body
                    });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

// Log helper
function log(title, response) {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`✓ ${title}`);
    console.log(`Status: ${response.status}`);
    console.log('Response:', JSON.stringify(response.data, null, 2));
}

// Main test function
async function runTests() {
    try {
        console.log('🚀 Bắt đầu test API...\n');

        // 1. Create Role Admin
        let adminRole = await makeRequest('POST', '/api/v1/roles', {
            name: 'Admin',
            description: 'Quản trị viên hệ thống'
        });
        log('1. Tạo Role Admin', adminRole);
        const adminRoleId = adminRole.data.data._id;

        // 2. Create Role User
        let userRole = await makeRequest('POST', '/api/v1/roles', {
            name: 'User',
            description: 'Người dùng bình thường'
        });
        log('2. Tạo Role User', userRole);
        const userRoleId = userRole.data.data._id;

        // 3. Get all roles
        let allRoles = await makeRequest('GET', '/api/v1/roles');
        log('3. Lấy tất cả Roles', allRoles);

        // 4. Create User 1
        let user1 = await makeRequest('POST', '/api/v1/users', {
            username: 'john_doe',
            password: 'password123',
            email: 'john@example.com',
            fullName: 'John Doe',
            role: adminRoleId
        });
        log('4. Tạo User John Doe', user1);
        const user1Id = user1.data.data._id;

        // 5. Create User 2
        let user2 = await makeRequest('POST', '/api/v1/users', {
            username: 'jane_smith',
            password: 'password456',
            email: 'jane@example.com',
            fullName: 'Jane Smith',
            role: userRoleId
        });
        log('5. Tạo User Jane Smith', user2);

        // 6. Get all users
        let allUsers = await makeRequest('GET', '/api/v1/users');
        log('6. Lấy tất cả Users', allUsers);

        // 7. Get user by ID
        let singleUser = await makeRequest('GET', `/api/v1/users/${user1Id}`);
        log('7. Lấy User theo ID', singleUser);

        // 8. Enable user
        let enableUser = await makeRequest('POST', '/api/v1/users/enable', {
            email: 'john@example.com',
            username: 'john_doe'
        });
        log('8. Kích hoạt User (Enable)', enableUser);

        // 9. Get users by role
        let usersByRole = await makeRequest('GET', `/api/v1/roles/${adminRoleId}/users`);
        log('9. Lấy Users theo Role', usersByRole);

        // 10. Update user
        let updateUser = await makeRequest('PUT', `/api/v1/users/${user1Id}`, {
            fullName: 'John Doe Updated'
        });
        log('10. Cập nhật User', updateUser);

        // 11. Disable user
        let disableUser = await makeRequest('POST', '/api/v1/users/disable', {
            email: 'john@example.com',
            username: 'john_doe'
        });
        log('11. Vô hiệu hóa User (Disable)', disableUser);

        console.log('\n' + '='.repeat(50));
        console.log('✅ Tất cả test hoàn thành!');
        console.log('='.repeat(50) + '\n');

    } catch (error) {
        console.error('❌ Lỗi:', error.message);
    }
}

runTests();
