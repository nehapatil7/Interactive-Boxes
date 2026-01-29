const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.tagName === "SELECT") return;

    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");

    const radio = card.querySelector("input[type='radio']");
    if (radio) {
      radio.checked = true;
    }
  });
});
