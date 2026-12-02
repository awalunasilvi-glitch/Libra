let books = JSON.parse(localStorage.getItem("books")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let loans = JSON.parse(localStorage.getItem("loans")) || [];
let categories = JSON.parse(localStorage.getItem("categories")) || [];
 
function saveData() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loans", JSON.stringify(loans));
    localStorage.setItem("categories", JSON.stringify(categories));
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.add("hidden");
    });

    document.getElementById(page).classList.remove("hidden");

    const titles = {
        dashboard: "Dashboard Admin",
        books: "Manajemen Buku",
        categories: "Manajemen Kategori",
        users: "Manajemen Pengguna",
        loans: "Manajemen Peminjaman",
        announcements: "Pengumuman"
    };

    document.getElementById("pageTitle").innerText = titles[page];
}

function addBook() {
    const title = document.getElementById("bookTitle").value.trim();
    const author = document.getElementById("bookAuthor").value.trim();
    const category = document.getElementById("bookCategory").value.trim();
    const stock = Number(document.getElementById("bookStock").value);

    if (!title || !author || !category ||
        document.getElementById("bookStock").value === "" ||
        !Number.isInteger(stock) || stock < 0) {
        alert("Lengkapi data buku dengan benar!");
        return;
    }

    books.push({
        id: Date.now(),
        title,
        author,
        category,
        stock
    });

    saveData();
    renderBooks();

    document.getElementById("bookTitle").value = "";
    document.getElementById("bookAuthor").value = "";
    document.getElementById("bookCategory").value = "";
    document.getElementById("bookStock").value = "";
}

function renderBooks() {
    const keyword = document.getElementById("searchBook").value.toLowerCase();

    document.getElementById("bookList").innerHTML =
        books.filter(b => b.title.toLowerCase().includes(keyword))
        .map(b => `
            <tr>
                <td>${escapeHTML(b.title)}</td>
                <td>${escapeHTML(b.author)}</td>
                <td>${escapeHTML(b.category)}</td>
                <td>${b.stock}</td>
                <td>
                    <button onclick="editBook(${b.id})">Edit</button>
                    <button onclick="deleteBook(${b.id})">Hapus</button>
                </td>
            </tr>
        `).join("");

    updateDashboard();
}

function editBook(id) {
    const book = books.find(b => b.id === id);
    if (!book) return;

    const title = prompt("Judul buku:", book.title);
    if (title === null) return;

    const author = prompt("Penulis:", book.author);
    if (author === null) return;

    const category = prompt("Kategori:", book.category);
    if (category === null) return;

    const stock = prompt("Stok:", book.stock);
    if (stock === null) return;

    const newStock = Number(stock);

    if (!title.trim() || !author.trim() || !category.trim() ||
        stock.trim() === "" || !Number.isInteger(newStock) || newStock < 0) {
        alert("Data tidak valid!");
        return;
    }

    book.title = title.trim();
    book.author = author.trim();
    book.category = category.trim();
    book.stock = newStock;

    saveData();
    renderBooks();
}

function deleteBook(id) {
    if (confirm("Yakin ingin menghapus buku?")) {
        books = books.filter(b => b.id !== id);
        saveData();
        renderBooks();
    }
}

function addUser() {
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();

    if (!name || !email || !email.includes("@")) {
        alert("Masukkan nama dan email yang valid!");
        return;
    }

    users.push({id: Date.now(), name, email});
    saveData();
    renderUsers();

    document.getElementById("userName").value = "";
    document.getElementById("userEmail").value = "";
}

function renderUsers() {
    document.getElementById("userList").innerHTML =
        users.map(u => `
            <tr>
                <td>${escapeHTML(u.name)}</td>
                <td>${escapeHTML(u.email)}</td>
                <td>
                    <button onclick="deleteUser(${u.id})">Hapus</button>
                </td>
            </tr>
        `).join("");

    updateDashboard();
}

function deleteUser(id) {
    if (confirm("Hapus pengguna ini?")) {
        users = users.filter(u => u.id !== id);
        saveData();
        renderUsers();
    }
}

function addCategory() {
    const name = document.getElementById("categoryName").value.trim();

    if (!name) {
        alert("Nama kategori harus diisi!");
        return;
    }

    categories.push(name);
    saveData();
    renderCategories();

    document.getElementById("categoryName").value = "";
}

function renderCategories() {
    document.getElementById("categoryList").innerHTML =
        categories.map((c, i) => `
            <li>${escapeHTML(c)}
                <button onclick="deleteCategory(${i})">Hapus</button>
            </li>
        `).join("");
}

function deleteCategory(index) {
    categories.splice(index, 1);
    saveData();
    renderCategories();
}

function addLoan() {
    const borrower = document.getElementById("borrower").value.trim();
    const borrowedBook = document.getElementById("borrowedBook").value.trim();

    if (!borrower || !borrowedBook) {
        alert("Lengkapi data peminjaman!");
        return;
    }

    const book = books.find(
        b => b.title.toLowerCase() === borrowedBook.toLowerCase()
    );

    if (!book || book.stock < 1) {
        alert("Buku tidak ditemukan atau stok habis!");
        return;
    }

    book.stock--;

    loans.push({
        id: Date.now(),
        borrower,
        borrowedBook,
        status: "Dipinjam"
    });

    saveData();
    renderBooks();
    renderLoans();

    document.getElementById("borrower").value = "";
    document.getElementById("borrowedBook").value = "";
}

function renderLoans() {
    document.getElementById("loanList").innerHTML =
        loans.map(l => `
            <tr>
                <td>${escapeHTML(l.borrower)}</td>
                <td>${escapeHTML(l.borrowedBook)}</td>
                <td>${l.status}</td>
                <td>
                    ${l.status === "Dipinjam" ?
                    `<button onclick="returnBook(${l.id})">Kembalikan</button>` :
                    "Selesai"}
                </td>
            </tr>
        `).join("");

    updateDashboard();
}

function returnBook(id) {
    const loan = loans.find(l => l.id === id);
    if (!loan || loan.status !== "Dipinjam") return;

    const book = books.find(b => b.title === loan.borrowedBook);

    if (book) book.stock++;

    loan.status = "Dikembalikan";

    saveData();
    renderBooks();
    renderLoans();
}

function saveAnnouncement() {
    const text = document.getElementById("announcementText").value.trim();

    if (!text) {
        alert("Pengumuman tidak boleh kosong!");
        return;
    }

    localStorage.setItem("announcement", text);
    renderAnnouncement();
    alert("Pengumuman berhasil disimpan!");
}

function renderAnnouncement() {
    const text = localStorage.getItem("announcement") || "";
    document.getElementById("announcementText").value = text;
    document.getElementById("announcementResult").innerText = text;
}

function updateDashboard() {
    document.getElementById("totalBooks").innerText = books.length;
    document.getElementById("totalUsers").innerText = users.length;
    document.getElementById("totalLoans").innerText =
        loans.filter(l => l.status === "Dipinjam").length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function logout() {
    alert("Fitur login akan kita buat pada tahap berikutnya.");
}

renderBooks();
renderUsers();
renderCategories();
renderLoans();
renderAnnouncement();
updateDashboard();
