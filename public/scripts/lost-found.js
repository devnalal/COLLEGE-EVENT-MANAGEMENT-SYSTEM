const lostBtn = document.getElementById("lostBtn");
const foundBtn = document.getElementById("foundBtn");
const lostForm = document.getElementById("lostForm");
const foundForm = document.getElementById("foundForm");

lostBtn.addEventListener("click", () => {
    lostForm.style.display = "flex";
    foundForm.style.display = "none";
    lostBtn.classList.add("active");
    foundBtn.classList.remove("active");
});

foundBtn.addEventListener("click", () => {
    lostForm.style.display = "none";
    foundForm.style.display = "flex";
    foundBtn.classList.add("active");
    lostBtn.classList.remove("active");
});