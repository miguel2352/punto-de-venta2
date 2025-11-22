document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('currentUser');
    if (username !== 'admin') {
        window.location.href = 'index.html';
    }

    document.getElementById('username').textContent = username;

    document.getElementById('logout').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const usersTable = document.getElementById('users-table').getElementsByTagName('tbody')[0];

    function renderUsers() {
        usersTable.innerHTML = '';
        users.forEach((user, index) => {
            if (user.username !== 'admin') {
                const row = usersTable.insertRow();
                row.innerHTML = `
                    <td>${user.username}</td>
                    <td><button class="delete-user" data-index="${index}">Eliminar</button></td>
                `;
            }
        });
    }

    renderUsers();

    usersTable.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-user')) {
            const index = parseInt(e.target.dataset.index);
            users.splice(index, 1);
            localStorage.setItem('users', JSON.stringify(users));
            renderUsers();
        }
    });

    // Product Management
    let products = JSON.parse(localStorage.getItem('products')) || [];
    const productsTable = document.getElementById('products-table').getElementsByTagName('tbody')[0];
    const addProductForm = document.getElementById('add-product-form');

    function renderProducts() {
        productsTable.innerHTML = '';
        products.forEach((product, index) => {
            const row = productsTable.insertRow();
            row.innerHTML = `
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td><button class="delete-product" data-index="${index}">Eliminar</button></td>
            `;
        });
    }

    renderProducts();

    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const productName = document.getElementById('product-name').value;
        const productPrice = document.getElementById('product-price').value;

        products.push({ name: productName, price: parseFloat(productPrice) });
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
        addProductForm.reset();
    });

    productsTable.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-product')) {
            const index = parseInt(e.target.dataset.index);
            products.splice(index, 1);
            localStorage.setItem('products', JSON.stringify(products));
            renderProducts();
        }
    });
});