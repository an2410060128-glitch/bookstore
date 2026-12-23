# Image nền: web server Nginx bản Alpine (nhỏ gọn)
FROM nginx:alpine

# Thư mục làm việc trong container, cũng là nơi Nginx lấy file để phục vụ web
WORKDIR /usr/share/nginx/html

# Xóa trang chào mặc định của Nginx (chạy lúc build image)
RUN rm -rf ./*

# Chép mã nguồn web từ máy vào image
COPY *.html ./
COPY css ./css
COPY js ./js

# Container lắng nghe cổng 80
EXPOSE 80

# Lệnh chạy khi container khởi động: bật Nginx ở chế độ tiền cảnh
CMD ["nginx", "-g", "daemon off;"]
