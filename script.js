const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

const config = window.PSIA_CONFIG || {};
const price = document.querySelector("#price");
const checkout = document.querySelector("#checkout");
const status = document.querySelector("#checkout-info");
if (config.price) price.textContent = config.price;
if (config.checkoutUrl) {
  checkout.href = config.checkoutUrl;
  status.textContent = "Przejdziesz do koszyka platformy sprzedażowej.";
}
