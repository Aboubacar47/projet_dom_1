// Sélection des éléments nécessaires
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const quantityEls = document.querySelectorAll(".quantity");
const unitPrices = document.querySelectorAll(".unit-price");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalPriceEl = document.querySelector(".total");

// Fonction pour recalculer le prix total
function updateTotal() {
  let total = 0;
  quantityEls.forEach((qtyEl, index) => {
    const qty = parseInt(qtyEl.textContent);
    const price = parseFloat(unitPrices[index].textContent.replace("$", "").trim());
    total += qty * price;
  });
  totalPriceEl.textContent = `${total} $`;
}

// Incrémentation de la quantité
plusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    quantityEls[index].textContent = parseInt(quantityEls[index].textContent) + 1;
    updateTotal();
  });
});

// Décrémentation de la quantité
minusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let qty = parseInt(quantityEls[index].textContent);
    if (qty > 0) {
      quantityEls[index].textContent = qty - 1;
      updateTotal();
    }
  });
});

// Suppression d'un produit
deleteBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Like avec changement de couleur
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    if (btn.classList.contains("liked")) {
      btn.style.color = "red";
    } else {
      btn.style.color = "black";
    }
  });
});