export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>NgocMyPaint</h1>
      <p>Hệ thống quản lý bán hàng cho chuỗi cửa hàng sơn nước</p>
      <hr />
      <h2>Tính năng V1</h2>
      <ul>
        <li>Quản lý sản phẩm sơn (pha màu, quy đổi đơn vị, combo)</li>
        <li>Bán hàng POS (tiền mặt, chuyển khoản, ghi nợ)</li>
        <li>Quản lý kho đa chi nhánh</li>
        <li>Quản lý khách hàng &amp; công nợ</li>
        <li>Phân quyền theo chi nhánh &amp; vai trò</li>
        <li>Báo cáo doanh thu, tồn kho</li>
      </ul>
    </main>
  );
}
