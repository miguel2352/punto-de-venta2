document.addEventListener('DOMContentLoaded', () => {
    const loginContainer = document.getElementById('login-container');
    const registerContainer = document.getElementById('register-container');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');

    // Initialize users array with admin
    if (!localStorage.getItem('users')) {
        const users = [{ username: 'admin', password: 'admin' }];
        localStorage.setItem('users', JSON.stringify(users));
    }

    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginContainer.style.display = 'none';
        registerContainer.style.display = 'block';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerContainer.style.display = 'none';
        loginContainer.style.display = 'block';
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', username);
            if (username === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'puntodeventa.html';
            }
        } else {
            alert('Usuario o contraseña incorrectos');
        }
    });

    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];

        if (users.find(u => u.username === username)) {
            alert('El usuario ya existe');
        } else {
            users.push({ username, password });
            localStorage.setItem('users', JSON.stringify(users));
            alert('Usuario registrado correctamente');
            showLogin.click();
        }
    });
});