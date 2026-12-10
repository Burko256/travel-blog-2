console.log("JavaScript успішно підключено!");

const themeBtn = document.getElementById("theme-btn");
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        console.log("Подія click: змінено тему сторінки");
    });
}

const cards = document.querySelectorAll(".card");
cards.forEach((card) => {
    card.addEventListener("click", () => {
        card.style.border = "2px solid teal";
        console.log("Клік по картці:", card.querySelector("h3").textContent);
    });
});

const form = document.getElementById("add-card-form");
const cardsList = document.getElementById("cards-list");

if (form && cardsList) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const country = document.getElementById("country-name").value;
        const note = document.getElementById("country-note").value;

        const newCard = document.createElement("article");
        newCard.className = "card";
        newCard.innerHTML = `
            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600" alt="${country}">
            <div class="card-content">
                <span class="card-tag">Нова подорож • 2026</span>
                <h3>${country}</h3>
                <p>${note}</p>
            </div>
        `;

        cardsList.appendChild(newCard);
        console.log("Створено нову картку:", { country, note });

        form.reset();
    });
}