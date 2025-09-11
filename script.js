document.addEventListener('DOMContentLoaded', function() {
    // متغیرهای سبد خرید
    const cart = [];
    const cartIcon = document.querySelector('.cart-icon');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.querySelector('.total-price');
    const checkoutBtn = document.querySelector('.checkout-btn');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const notification = document.querySelector('.cart-notification');
    const productsContainer = document.querySelector('.products');
    const themeToggle = document.createElement('div');
    
    // ایجاد دکمه تغییر تم
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    document.body.appendChild(themeToggle);
    
    // تغییر تم
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
    
    // باز و بسته کردن سبد خرید
    cartIcon.addEventListener('click', function() {
        cartSidebar.classList.add('active');
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });
    
    // افزودن محصول به سبد خرید
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'));
            const image = this.getAttribute('data-image');
            
            // بررسی وجود محصول در سبد
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            updateCart();
            showNotification(`${name} به سبد خرید اضافه شد`);
            
            // انیمیشن دکمه
            this.classList.add('added');
            setTimeout(() => {
                this.classList.remove('added');
            }, 1000);
        });
    });
    
    // به‌روزرسانی سبد خرید
    function updateCart() {
        // به‌روزرسانی تعداد
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // به‌روزرسانی آیتم‌ها
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">سبد خرید شما خالی است</p>';
        } else {
            cart.forEach(item => {
                const cartItemEl = document.createElement('div');
                cartItemEl.className = 'cart-item';
                cartItemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-price">${item.price.toLocaleString()} تومان</p>
                        <button class="cart-item-remove" data-id="${item.id}">حذف</button>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemEl);
            });
        }
        
        // به‌روزرسانی جمع کل
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = totalPrice.toLocaleString();
        
        // افزودن رویدادها برای دکمه‌های کم و زیاد و حذف
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const item = cart.find(item => item.id === id);
                
                if (item.quantity > 1) {
                    item.quantity--;
                } else {
                    const index = cart.findIndex(item => item.id === id);
                    cart.splice(index, 1);
                }
                
                updateCart();
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const item = cart.find(item => item.id === id);
                item.quantity++;
                updateCart();
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const index = cart.findIndex(item => item.id === id);
                const removedItem = cart[index];
                
                cart.splice(index, 1);
                updateCart();
                showNotification(`${removedItem.name} از سبد خرید حذف شد`);
            });
        });
    }
    
    // نمایش نوتیفیکیشن
    function showNotification(message) {
        notification.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    // تسویه حساب
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('سبد خرید شما خالی است');
        } else {
            showNotification('سفارش شما با موفقیت ثبت شد');
            cart.length = 0;
            updateCart();
            cartSidebar.classList.remove('active');
        }
    });
    
    // نمونه محصولات پویا (در حالت واقعی از سرور دریافت می‌شود)
    const sampleProducts = [
        {
            id: 3,
            name: 'محصول نمونه ۳',
            price: 75000,
            image: 'https://via.placeholder.com/150',
            description: 'توضیحات کوتاه درباره محصول'
        },
        {
            id: 4,
            name: 'محصول نمونه ۴',
            price: 150000,
            image: 'https://via.placeholder.com/150',
            description: 'توضیحات کوتاه درباره محصول'
        }
    ];
    
    // افزودن محصولات نمونه به صفحه
    sampleProducts.forEach(product => {
        const productEl = document.createElement('div');
        productEl.className = 'product';
        productEl.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-footer">
                <span class="price">${product.price.toLocaleString()} تومان</span>
                <button class="add-to-cart" 
                        data-id="${product.id}" 
                        data-name="${product.name}" 
                        data-price="${product.price}" 
                        data-image="${product.image}">
                    افزودن به سبد
                </button>
            </div>
        `;
        productsContainer.appendChild(productEl);
    });
    
    // افزودن رویداد به دکمه‌های افزودن به سبد که به صورت پویا ایجاد شدند
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const btn = e.target;
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));
            const image = btn.getAttribute('data-image');
            
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            updateCart();
            showNotification(`${name} به سبد خرید اضافه شد`);
            
            btn.classList.add('added');
            setTimeout(() => {
                btn.classList.remove('added');
            }, 1000);
        }
    });
});