
const books = [
    {id: 1, name: "Кылым карытар бир күн", category: "Роман", price: 450, emoji: "📕"},
    {id: 2, name: "Адам болуу оңойбу?", category: "Роман", price: 350, emoji: "📘"},
    {id: 3, name: "Бай ата, кедей ата", category: "Билим", price: 550, emoji: "📙"},
    {id: 4, name: "Атомдук адаттар", category: "Психология", price: 600, emoji: "📗"},
    {id: 5, name: "Манас эпосу", category: "Роман", price: 700, emoji: "📕"},
    {id: 6, name: "Ийгиликтин сыры", category: "Психология", price: 400, emoji: "📔"},
    {id: 7, name: "Англис тили", category: "Билим", price: 300, emoji: "📚"},
    {id: 8, name: "Өзүңдү өнүктүр", category: "Психология", price: 500, emoji: "📒"}
];

let cart = [];
let favorites = [];
let currentCategory = "Баары";

function renderBooks() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = books.filter(book =>
        book.name.toLowerCase().includes(search) &&
        (currentCategory === "Баары" || book.category === currentCategory)
    );

    const list = document.getElementById("book-list");

    if (filtered.length === 0) {
        list.innerHTML = "<p>Китеп табылган жок 😔</p>";
        return;
    }

    list.innerHTML = filtered.map(book => `
        <div class="book">
            <div class="book-cover">${book.emoji}</div>
            <h3>${book.name}</h3>
            <p>${book.category}</p>
            <p class="price">${book.price} сом</p>
            <button onclick="addToCart(${book.id})">🛒 Себетке</button>
            <button class="like" onclick="toggleFavorite(${book.id})">
                ${favorites.includes(book.id) ? "❤️" : "♡"}
            </button>
        </div>
    `).join("");
}

function filterBooks(category) {
    currentCategory = category;
    renderBooks();
}

function addToCart(id) {
    const found = cart.find(item => item.id === id);

    if (found) {
        found.quantity++;
    } else {
        cart.push({id: id, quantity: 1});
    }

    updateCart();
    alert("Китеп себетке кошулду! 📚");
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    const items = document.getElementById("cart-items");

    if (cart.length === 0) {
        items.innerHTML = "<p>Себет азырынча бош 🛒</p>";
    } else {
        items.innerHTML = cart.map(item => {
            const book = books.find(b => b.id === item.id);

            return `
                <div class="cart-item">
                    <span>${book.name}</span>
                    <button onclick="changeQuantity(${book.id}, -1)">−</button>
                    <b>${item.quantity}</b>
                    <button onclick="changeQuantity(${book.id}, 1)">+</button>
                    <button onclick="removeFromCart(${book.id})">🗑️</button>
                </div>
            `;
        }).join("");
    }

    const total = cart.reduce((sum, item) => {
        const book = books.find(b => b.id === item.id);
        return sum + book.price * item.quantity;
    }, 0);

    document.getElementById("total").textContent = total;
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() {
    document.getElementById("cart-modal").style.display = "flex";
    updateCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function openRegister() {
    document.getElementById("register-modal").style.display = "flex";
}

function closeRegister() {
    document.getElementById("register-modal").style.display = "none";
}

function register(event) {
    event.preventDefault();

    const name = document.getElementById("username").value;

    alert("Кош келиңиз, " + name + "! 🎉 Катталуу ийгиликтүү!");

    closeRegister();
    event.target.reset();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    renderBooks();
}

function checkout() {
    if (cart.length === 0) {
        alert("Себетиңиз бош!");
        return;
    }

    alert("Заказыңыз кабыл алынды! 🎉\nЖалпы сумма: " +
        document.getElementById("total").textContent + " сом");

    cart = [];
    updateCart();
    closeCart();
}

renderBooks();
updateCart();
