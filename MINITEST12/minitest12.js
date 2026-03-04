let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuot khong day Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím Cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];

function filterAndSort() {
    let availableProducts = products.filter(p => p.inStock).sort((a, b) => b.price - a.price);
    console.log("Danh sách sản phẩm còn hàng (sắp xếp theo giá giảm dần):");
    console.log(availableProducts);
    return availableProducts;
};

filterAndSort();
    
function categoryFilter() {
    let categoryProducts = products.filter(p => p.category === "Phụ kiện");
    console.log(categoryProducts);
    return categoryProducts;
};

categoryFilter();

function totalValue() {
    let totalActive = products.filter(p => p.inStock).reduce(total)
}