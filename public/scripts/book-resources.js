const resources = [
    { name: "Wired & Wireless Microphones (Handheld, Clip-on/Lapel, Headset)", qty: 17 },
    { name: "Mic Stands (Tall, Tabletop, Boom Arm)", qty: 10 },
    { name: "Portable PA Speakers", qty: 6 },
    { name: "Full Sound System (Mixers, Amplifiers, Equalizers)", qty: 3 },
    { name: "Audio Cables & Adapters", qty: 25 },
    { name: "Projectors (HD/4K)", qty: 5 },
    { name: "Projection Screens (Portable, Wall-mounted)", qty: 4 },
    { name: "Clickers & Wireless Presenters", qty: 8 },
    { name: "HDMI / VGA Cables & Converters", qty: 15 },
    { name: "Camera to Document Events", qty: 4 },
    { name: "Gimbal for Covering Events", qty: 3 },
    { name: "Whiteboards (Portable, Wall-mounted)", qty: 6 },
    { name: "Stage Platforms (Portable/Expandable)", qty: 2 },
    { name: "Curtains / Stage Drapes", qty: 5 },
    { name: "Extension Cords & Power Strips", qty: 20 },
    { name: "Chairs (Plastic, Cushioned, VIP)", qty: 150 },
    { name: "Tables (Round, Rectangle, Folding)", qty: 30 },
    { name: "Serving Trays", qty: 12 },
    { name: "Display Stands & Brochure Holders", qty: 10 },
    { name: "Dustbins / Waste Management Units", qty: 8 },
    { name: "First Aid Kits", qty: 5 },
    { name: "Water Dispensers / Bottled Water", qty: 6 }
];

const grid = document.getElementById("resourceGrid");
const popup = document.getElementById("popupForm");
const form = document.getElementById("bookingForm");

let selectedIndex = null;

function renderResources() {
    grid.innerHTML = "";
    resources.forEach((res, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h3");
        title.textContent = res.name;

        const quantity = document.createElement("div");
        quantity.classList.add("quantity");
        quantity.textContent = `Available: ${res.qty}`;

        const button = document.createElement("button");
        button.classList.add("book-btn");
        button.textContent = res.qty > 0 ? "Book Now" : "Out of Stock";
        button.disabled = res.qty === 0;
        button.addEventListener("click", () => openPopup(index));

        card.appendChild(title);
        card.appendChild(quantity);
        card.appendChild(button);
        grid.appendChild(card);
    });
}

function openPopup(index) {
    selectedIndex = index;
    popup.style.display = "flex";
}

function closePopup() {
    popup.style.display = "none";
    form.reset();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (resources[selectedIndex].qty > 0) {
        resources[selectedIndex].qty -= 1;
        renderResources();
    }
    closePopup();
});

renderResources();