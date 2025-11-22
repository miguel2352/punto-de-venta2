document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('currentUser');
    if (!username) {
        window.location.href = 'index.html';
    }

    document.getElementById('username').textContent = username;

    document.getElementById('logout').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });

    let products = JSON.parse(localStorage.getItem('products')) || [];
    const productsContainer = document.getElementById('products');
    
    products.forEach((product, index) => {
        const productElement = document.createElement('div');
        productElement.innerHTML = `
            <p>${product.name} - $${product.price}</p>
            <button class="add-to-cart" data-index="${index}">Agregar al carrito</button>
        `;
        productsContainer.appendChild(productElement);
    });

    let cart = [];

    productsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const index = parseInt(e.target.dataset.index);
            const product = products[index];
            cart.push(product);
            renderCart();
        }
    });

    function renderCart() {
        const cartContainer = document.getElementById('cart');
        cartContainer.innerHTML = '';
        let total = 0;

        cart.forEach(product => {
            const cartItem = document.createElement('div');
            cartItem.innerHTML = `<p>${product.name} - $${product.price}</p>`;
            cartContainer.appendChild(cartItem);
            total += product.price;
        });

        document.getElementById('total').textContent = total;
    }

    document.getElementById('checkout').addEventListener('click', () => {
        alert('Compra realizada con éxito');
        cart = [];
        renderCart();
    });

    window.addEventListener('storage', (e) => {
        if (e.key === 'products') {
            products = JSON.parse(e.newValue) || [];
            productsContainer.innerHTML = '';
            products.forEach((product, index) => {
                const productElement = document.createElement('div');
                productElement.innerHTML = `
                    <p>${product.name} - $${product.price}</p>
                    <button class="add-to-cart" data-index="${index}">Agregar al carrito</button>
                `;
                productsContainer.appendChild(productElement);
            });
            cart = [];
            renderCart();
        }
    });
});