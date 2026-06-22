# NgocMyPaint V1

Hệ thống quản lý bán hàng cho chuỗi cửa hàng sơn nước — tương tự KiotViet, thiết kế riêng cho ngành sơn.

## Tính năng V1

- **Quản lý sản phẩm**: mã SKU, loại sơn, pha màu theo mã, quy đổi đơn vị (lon ↔ thùng), combo sơn + phụ kiện, bảng giá lẻ/đại lý
- **Bán hàng POS**: tạo đơn nhanh, quét barcode, chiết khấu, in hóa đơn
- **Thanh toán**: tiền mặt, chuyển khoản, ghi nợ
- **Quản lý kho**: nhập/xuất/kiểm kho, chuyển kho giữa chi nhánh, cảnh báo hết hàng
- **Khách hàng & Công nợ**: phân loại (lẻ/đại lý/thợ), hạn mức nợ, thanh toán từng phần
- **Đa chi nhánh**: quản lý 2-5 cửa hàng, phân quyền theo vai trò (chủ/quản lý/nhân viên)
- **Báo cáo**: doanh thu, hàng bán chạy, tồn kho, tổng hợp công nợ

## Tech Stack

| Thành phần | Công nghệ |
|---|---|
| Backend | NestJS (TypeScript) |
| Database | PostgreSQL + Prisma ORM |
| Web | Next.js (React) |
| Mobile | Flutter (sẽ thêm sau) |

## Cấu trúc dự án

```
NgocMyPaintV1/
├── backend/          # NestJS API server
│   ├── prisma/       # Database schema & migrations
│   └── src/          # Source code
└── web/              # Next.js admin dashboard
    └── src/
        └── app/      # App Router pages
```

## Bắt đầu

### Yêu cầu

- Node.js >= 20
- PostgreSQL >= 15

### Backend

```bash
cd backend
npm install
cp .env.example .env    # Sửa DATABASE_URL
npx prisma migrate dev  # Tạo database
npm run start:dev       # Chạy ở http://localhost:3001
```

### Web

```bash
cd web
npm install
npm run dev             # Chạy ở http://localhost:3000
```

## License

MIT
