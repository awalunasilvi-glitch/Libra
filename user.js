const role = localStorage.getItem("libra_session_role");

if (role !== "user") {
    window.location.href = "login.html";
}

const email = localStorage.getItem("libra_session_email");
const name = localStorage.getItem("libra_session_name");

document.getElementById("userName").textContent = name || "Anggota";

function getBooks() {
    // Membaca data buku dari penyimpanan aplikasi.
    // Nama penyimpanan ini perlu disamakan dengan app.js admin.
    return JSON.parse(localStorage.getItem("libra_books")) || [];
}

function showBooks() {
    const books = getBooks();
    const search = document.getElementById("bookSearch").value.toLowerCase();
    const list = document.getElementById("bookList");

    const filtered = books.filter(book => {
        const title = book.title || book.judul || "";
        return title.toLowerCase().includes(search);
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>Belum ada buku yang tersedia.</p>";
        return;
    }

    list.innerHTML = filtered.map((book, index) => {
        const title = book.title || book.judul || "Tanpa judul";
        const author = book.author || book.penulis || "Tidak diketahui";
        const stock = Number(book.stock ?? book.stok ?? 0);

        return `
            <div class="book">
                <h3>${escapeHTML(title)}</h3>
                <p>Penulis: ${escapeHTML(author)}</p>
                <p>Stok: ${stock}</p>
                <button onclick="borrowBook(${index})"
                    ${stock <= 0 ? "disabled" : ""}>
                    Ajukan Peminjaman
                </button>
            </div>
        `;
    }).join("");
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

function borrowBook(index) {
    const books = getBooks();
    const book = books[index];

    if (!book) return;

    const title = book.title || book.judul || "Tanpa judul";
    const stock = Number(book.stock ?? book.stok ?? 0);

    if (stock <= 0) {
        alert("Stok buku habis!");
        return;
    }

    const loans = JSON.parse(
        localStorage.getItem("libra_user_loans")
    ) || [];

    loans.push({
        name: name,
        email: email,
        book: title,
        status: "Menunggu persetujuan"
    });

    localStorage.setItem("libra_user_loans", JSON.stringify(loans));

    alert("Pengajuan peminjaman berhasil dikirim!");
    showLoans();
}

function showLoans() {
    const loans = JSON.parse(
        localStorage.getItem("libra_user_loans")
    ) || [];

    const myLoans = loans.filter(loan => loan.email === email);
    const list = document.getElementById("loanList");

    if (myLoans.length === 0) {
        list.textContent = "Belum ada pengajuan peminjaman.";
        return;
    }

    list.innerHTML = myLoans.map(loan => `
        <p>${escapeHTML(loan.book)} — ${escapeHTML(loan.status)}</p>
    `).join("");
}

function logout() {
    localStorage.removeItem("libra_session_role");
    localStorage.removeItem("libra_session_email");
    localStorage.removeItem("libra_session_name");
    window.location.href = "login.html";
}

showBooks();
showLoans();
