document.addEventListener("DOMContentLoaded", function() {
    const minusBtn = document.getElementById('minus-btn');
    const plusBtn = document.getElementById('plus-btn');
    const quantityInput = document.getElementById('product-quantity');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const errorMessage = document.getElementById('error-message');

    let currentQuantity = parseInt(quantityInput.value);
    const maxQuantity = 1000;

    // Handle the plus button click
    plusBtn.addEventListener('click', function() {
        if (currentQuantity < maxQuantity) {
            currentQuantity++;
            quantityInput.value = currentQuantity;
        }
    });

    // Handle the minus button click
    minusBtn.addEventListener('click', function() {
        if (currentQuantity > 1) {
            currentQuantity--;
            quantityInput.value = currentQuantity;
        }
    });

    // Handle the "Add to Cart" button click to show error
    addToCartBtn.addEventListener('click', function() {
        // Show the error message
        errorMessage.style.display = 'block';

        // Optionally, hide the error message after a few seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000); // Hides after 3 seconds
    });
});