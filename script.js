
const products = [
    { id: 1, name: "Tai nghe Bluetooth", price: 500000 },
    { id: 2, name: "Bàn phím Cơ", price: 1200000 },
    { id: 3, name: "Chuột Không dây", price: 350000 }
];


const formatCurrency = (amount, currency = "VNĐ") => {
    return `${amount.toLocaleString("vi-VN")} ${currency}`;
};


const calculateTotal = (...prices) => {
    return prices.reduce((sum, price) => sum + price, 0);
};


const cart = {
    items: [],
    
    add(product) {
        this.items.push(product);
        renderCart();
    },
    remove(index) {
        this.items.splice(index, 1);
        renderCart();
    },
    getTotal() {
        const prices = this.items.map(item => item.price);
        return calculateTotal(...prices); 
    }
};


const renderProducts = () => {
    const productContainer = document.getElementById("product-list");
    
    productContainer.innerHTML = products.map(product => {
        
        const { id, name, price } = product; 
        
    
        return `
            <div class="card">
                <h3>${name}</h3>
                <p>Giá: ${formatCurrency(price)}</p>
                <button onclick="addToCart(${id})">Thêm vào giỏ</button>
            </div>
        `;
    }).join('');
};


const renderCart = () => {
    const cartContainer = document.getElementById("cart-list");
    const totalElement = document.getElementById("total-price");

    cartContainer.innerHTML = cart.items.map((item, index) => {
        const { name, price } = item; 
        return `
            <li>
                ${name} - ${formatCurrency(price)} 
                <button onclick="removeFromCart(${index})">Xóa</button>
            </li>
        `;
    }).join('');

    totalElement.innerText = formatCurrency(cart.getTotal());
};


const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) cart.add(product);
};

const removeFromCart = (index) => {
    cart.remove(index);
};


const mockCheckoutAPI = (cartItems) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (cartItems.length > 0) {
                resolve("Đặt hàng thành công! Đơn hàng của bạn đang được xử lý.");
            } else {
                reject("Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi đặt!");
            }
        }, 1000);
    });
};

document.getElementById("checkout-btn").addEventListener("click", () => {
    mockCheckoutAPI(cart.items)
        .then(message => {
            alert(message);
            cart.items = []; 
            renderCart();
        })
        .catch(error => {
            alert(error);
        });
});


renderProducts();