let selectedRole = "admin";

// Akun admin untuk percobaan
const ADMIN_EMAIL = "admin@libra.com";
const ADMIN_PASSWORD = "admin123";

function chooseRole(role) {
    selectedRole = role;

    document.getElementById("adminTab").classList.toggle(
        "active", role === "admin"
    );

    document.getElementById("userTab").classList.toggle(
        "active", role === "user"
    );

    document.getElementById("registerArea").hidden = role === "admin";
    document.getElementById("registerForm").hidden = true;
    document.getElementById("message").textContent = "";
}

function getUsers() {
    return JSON.parse(localStorage.getItem("libra_users")) || [];
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (selectedRole === "admin") {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            localStorage.setItem("libra_session_role", "admin");
            localStorage.setItem("libra_session_email", email);
            window.location.href = "index.html";
        } else {
            message.textContent = "Email atau password admin salah!";
        }
        return;
    }

    const user = getUsers().find(function(item) {
        return item.email === email && item.password === password;
    });

    if (user) {
        localStorage.setItem("libra_session_role", "user");
        localStorage.setItem("libra_session_email", user.email);
        localStorage.setItem("libra_session_name", user.name);
        window.location.href = "user.html";
    } else {
        message.textContent = "Akun tidak ditemukan. Silakan daftar dahulu.";
    }
});

function showRegister() {
    document.getElementById("loginForm").hidden = true;
    document.getElementById("registerArea").hidden = true;
    document.getElementById("registerForm").hidden = false;
}

function hideRegister() {
    document.getElementById("loginForm").hidden = false;
    document.getElementById("registerArea").hidden = false;
    document.getElementById("registerForm").hidden = true;
}

function registerUser() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("Semua kolom wajib diisi!");
        return;
    }

    if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
    }

    const users = getUsers();

    if (users.some(user => user.email === email)) {
        alert("Email sudah terdaftar!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("libra_users", JSON.stringify(users));

    alert("Pendaftaran berhasil! Silakan login.");

    document.getElementById("email").value = email;
    document.getElementById("password").value = "";
    hideRegister();
    chooseRole("user");
}
