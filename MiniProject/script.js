let productList = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let productPrices = [1200, 900, 450, 600, 80];
let productStocks = [10, 5, 0, 8, 15];

const showPremiumProducts = () => {
  const premiumItems = productList.filter((_, i) => productPrices[i] > 500);
  alert(
    "Danh sách sản phẩm cao cấp (>500):\n" +
    (premiumItems.join(", ") || "Không có sản phẩm nào")
  );
};

const checkDataStatus = () => {
  const checkOutStock = productStocks.some(q => q === 0);
  const checkMinPrice = productPrices.every(v => v > 100);

  alert(`Kết quả kiểm định:
- Có sản phẩm hết hàng: ${checkOutStock ? "Có" : "Không"}
- Tất cả sản phẩm giá > 100: ${checkMinPrice ? "Đúng" : "Sai"}`);
};

const calculateTotalAssets = () => {
  const totalAssets = productPrices.reduce(
    (sum, val, i) => sum + val * productStocks[i],
    0
  );

  alert(
    `Tổng giá trị tài sản hiện có trong kho: ${totalAssets.toLocaleString()} USD`
  );
};

const applyDiscount = () => {
  productPrices.forEach((val, i) => productPrices[i] = val * 0.9);
  alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
};

const searchProduct = () => {
  const searchText = prompt("Nhập tên sản phẩm cần tìm:");
  if (!searchText) return;

  const foundItems = [];

  productList.forEach((item, i) => {
    if (item.toLowerCase().includes(searchText.toLowerCase())) {
      foundItems.push(
        `${item} - Giá: ${productPrices[i]} - Kho: ${productStocks[i]}`
      );
    }
  });

  alert(
    foundItems.length > 0
      ? "Kết quả tìm kiếm:\n" + foundItems.join("\n")
      : "Không tìm thấy sản phẩm nào."
  );
};

const inventoryReport = () => {
  const report = productStocks.map(
    (qty, i) =>
      `${productList[i]}: ${qty > 0 ? "Còn hàng" : "Hết hàng"} (${qty})`
  );

  alert("Báo cáo tồn kho:\n" + report.join("\n"));
};

let isRunning = true;

while (isRunning) {
  let userOption = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):`);

  if (userOption === null) {
    isRunning = false;
    break;
  }

  switch (Number(userOption)) {
    case 1:
      showPremiumProducts();
      break;
    case 2:
      checkDataStatus();
      break;
    case 3:
      calculateTotalAssets();
      break;
    case 4:
      applyDiscount();
      break;
    case 5:
      searchProduct();
      break;
    case 6:
      inventoryReport();
      break;
    case 7:
      isRunning = false;
      alert("Đã thoát chương trình. Hẹn gặp lại!");
      break;
    default:
      alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
      break;
  }
}