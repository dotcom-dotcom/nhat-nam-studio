# HISTORY EAB 2.7.1

Website tĩnh, mở index.html qua máy chủ HTTP hoặc triển khai Render Static Site.

## Render
Đẩy toàn bộ thư mục lên GitHub (index.html ở thư mục gốc).
Tạo Static Site trên Render: Build Command `echo "Static site ready"`, Publish Directory `.`.
Hoặc dùng Blueprint với render.yaml. Không cần npm hay biến môi trường cho bản hiện tại.

## Thay đổi
- Tách ảnh nhúng base64 trong CSS thành assets/ và dùng chung ảnh trùng.
- Chuyển ảnh sang WebP chất lượng 90 để giảm dung lượng.
- Bỏ tải font Google bên ngoài; dùng font dự phòng của hệ thống.
- Giữ nguyên dữ liệu, chức năng và thứ tự nạp JS/CSS.
- Sửa chuỗi xuống dòng bị chèn trong HTML.
- Thêm cấu hình Render và hướng dẫn này.

Lưu ý: tài khoản và xếp hạng hiện lưu trên trình duyệt, không đồng bộ giữa thiết bị. Chưa có backend multiplayer.
