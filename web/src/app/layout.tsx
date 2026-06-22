import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NgocMyPaint - Quản lý cửa hàng sơn nước',
  description: 'Hệ thống quản lý bán hàng cho chuỗi cửa hàng sơn nước',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
