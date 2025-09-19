const decreaseBtn = document.getElementById("decrease");
const increaseBtn = document.getElementById("increase");
const quantityInput = document.getElementById("quantity");
const submitBtn = document.querySelector("#cartModal .btn-success");

// Quantity increase/decrease
if (decreaseBtn && increaseBtn && quantityInput) {
  decreaseBtn.addEventListener("click", () => {
    let val = parseInt(quantityInput.value);
    if (val > 1) quantityInput.value = val - 1;
  });

  increaseBtn.addEventListener("click", () => {
    let val = parseInt(quantityInput.value);
    quantityInput.value = val + 1;
  });
}

// Redirect on Submit button
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    window.location.href = "../others/sign_in.html";
  });
}

// Dynamically update modal when "Add to Cart" is clicked
const cartButtons = document.querySelectorAll(".btn-cart");
const modalImage = document.getElementById("modalProductImage");
const modalName = document.getElementById("modalProductName");
const modalPrice = document.getElementById("modalProductPrice");

cartButtons.forEach(button => {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name");
    const price = button.getAttribute("data-price");
    const image = button.getAttribute("data-image");

    modalImage.src = image;
    modalName.textContent = name;
    modalPrice.textContent = price;
  });
});
