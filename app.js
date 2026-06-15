// 服务数据
const services = [
    {
        id: 'bite',
        name: '撕咬服务',
        description: '“运你一枪头气不气。”',
        image: 'photo/p2.png', 
        price: 9178
    },
    {
        id: 'dog',
        name: '套狗服务',
        description: '“据说打败他们只需要一个导员电话”',
        image: 'photo/ph1.png',
        price: 9178
    },
    {
        id: 'foot',
        name: '修脚服务',
        description: '“请到市场领取您的装备。”',
        image: 'photo/p6.png',
        price: 9178
    },
    {
        id: 'squeeze',
        name: '被榨服务',
        description: '“我的假牙！！！”',
        image: 'photo/p3.png',
        price: 9178
    },
    {
        id: 'water',
        name: '水鬼服务',
        description: '“钩爪命中”',
        image: 'photo/p4.png',
        price: 9178
    },
    {
        id: 'run',
        name: '跑刀服务',
        description: '“我来航天只开五枪”',
        image: 'photo/p5.png',
        price: 9178
    }
];

// 购物车数据
let cart = [];

// 当前页面状态
let currentPage = 'home';

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    navigateTo('home');
});

// 路由导航
function navigateTo(page) {
    currentPage = page;
    
    const mainContent = document.getElementById('mainContent');
    
    switch(page) {
        case 'home':
            renderHomePage(mainContent);
            break;
        case 'cart':
            renderCartPage(mainContent);
            break;
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 渲染首页
function renderHomePage(container) {
    container.innerHTML = `
        <section class="services-section">
            <h2 class="section-title">服务中心</h2>
            <p class="section-subtitle">选择您需要的服务，开启游戏新篇章</p>
            <div class="services-grid">
                ${services.map((service) => `
                    <div class="service-card">
                        <div class="service-image">
                            <img src="${service.image}" alt="${service.name}" onerror="this.style.display='none';">
                            <div class="service-badge">¥${service.price.toLocaleString()}</div>
                        </div>
                        <div class="service-content">
                            <h3 class="service-name">${service.name}</h3>
                            <p class="service-desc">${service.description}</p>
                            <div class="service-actions">
                                <button class="btn btn-add" onclick="addToCart('${service.id}')">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}

// 渲染购物车页面
function renderCartPage(container) {
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-page">
                <div class="cart-empty">
                    <div class="cart-empty-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                        </svg>
                    </div>
                    <h2>购物车是空的</h2>
                    <p>快去挑选您需要的服务吧</p>
                    <button class="btn btn-primary" onclick="navigateTo('home')">去购物</button>
                </div>
            </div>
        `;
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    container.innerHTML = `
        <div class="cart-page">
            <div class="cart-header">
                <h1 class="cart-title">购物车</h1>
                <span class="cart-clear" onclick="clearCart()">清空购物车</span>
            </div>
            
            <div class="cart-grid">
                <div class="cart-items">
                    ${cart.map(item => `
                        <div class="cart-item">
                            <div class="cart-item-info">
                                <h3>${item.name}</h3>
                                <p>${item.description}</p>
                                <div class="cart-item-bottom">
                                    <span class="cart-item-price">¥${item.price.toLocaleString()}</span>
                                    <div class="cart-item-controls">
                                        <button class="qty-btn qty-btn-minus" onclick="updateQuantity('${item.id}', -1)">-</button>
                                        <span class="qty-value">${item.quantity}</span>
                                        <button class="qty-btn qty-btn-plus" onclick="updateQuantity('${item.id}', 1)">+</button>
                                        <button class="qty-delete" onclick="removeFromCart('${item.id}')">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="cart-summary">
                    <h3>订单摘要</h3>
                    <div class="summary-row">
                        <span>商品数量</span>
                        <span>${cart.reduce((sum, item) => sum + item.quantity, 0)} 件</span>
                    </div>
                    <div class="summary-row">
                        <span>服务费用</span>
                        <span>¥${totalPrice.toLocaleString()}</span>
                    </div>
                    <div class="summary-row">
                        <span>优惠折扣</span>
                        <span style="color: var(--dopamine-green);">-¥0</span>
                    </div>
                    <div class="summary-total">
                        <span>应付总额</span>
                        <span>¥${totalPrice.toLocaleString()}</span>
                    </div>
                    <button class="btn btn-primary" onclick="showCheckout()">去结算</button>
                </div>
            </div>
        </div>
    `;
}

// 添加到购物车
function addToCart(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    
    const existingItem = cart.find(item => item.id === serviceId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: service.id,
            name: service.name,
            description: service.description,
            price: service.price,
            quantity: 1
        });
    }
    
    updateCartCount();
}

// 更新数量
function updateQuantity(serviceId, change) {
    const item = cart.find(item => item.id === serviceId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(serviceId);
        return;
    }
    
    updateCartCount();
    if (currentPage === 'cart') {
        renderCartPage(document.getElementById('mainContent'));
    }
}

// 从购物车移除
function removeFromCart(serviceId) {
    cart = cart.filter(item => item.id !== serviceId);
    updateCartCount();
    if (currentPage === 'cart') {
        renderCartPage(document.getElementById('mainContent'));
    }
}

// 清空购物车
function clearCart() {
    if (cart.length === 0) return;
    if (confirm('确定要清空购物车吗？')) {
        cart = [];
        updateCartCount();
        renderCartPage(document.getElementById('mainContent'));
    }
}

// 更新购物车数量显示
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// 显示结算弹窗
function showCheckout() {
    if (cart.length === 0) return;
    
    const modal = document.getElementById('checkoutModal');
    const orderItems = document.getElementById('orderItems');
    const modalTotal = document.getElementById('modalTotal');
    
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>¥${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');
    
    modalTotal.textContent = `¥${totalPrice.toLocaleString()}`;
    modal.classList.add('show');
}

// 关闭结算弹窗
function closeModal() {
    document.getElementById('checkoutModal').classList.remove('show');
    document.getElementById('gameIdInput').value = '';
}

// 确认订单
function confirmOrder() {
    const gameId = document.getElementById('gameIdInput').value.trim();
    
    if (!gameId) {
        alert('请输入游戏ID');
        return;
    }
    
    closeModal();
    
    const successModal = document.getElementById('successModal');
    document.getElementById('successGameId').textContent = gameId;
    successModal.classList.add('show');
}

// 关闭成功弹窗
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('show');
    cart = [];
    updateCartCount();
    navigateTo('home');
}
