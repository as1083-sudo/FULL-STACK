document.addEventListener("DOMContentLoaded", function() {
  const orderButtons = document.querySelectorAll(".btn");
  orderButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Your order has been placed successfully ✅");
    });
  });
});
