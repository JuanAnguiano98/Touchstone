// The Product Data
const bakeryProducts = ["Artisan Bread", "Croissant", "Custom Cake"];

// Saves Favorite Products
function saveFavoriteProduct() {
    const selectedProduct = document.getElementById("productSelect").value;

    if (selectedProduct === "") {
        return;
    }

    localStorage.setItem("favoriteProduct", selectedProduct);

    displayFavorite(selectedProduct);
}

// Displays Favorites
function displayFavorite(product) {
    const message = document.getElementById("favoriteMessage");

    if (message) {
        message.textContent = "Your favorite product is: " + product;
    }
}

// Loads Saved Favorites
function loadFavoriteProduct() {
    const savedProduct = localStorage.getItem("favoriteProduct");

    if (savedProduct) {
        const select = document.getElementById("productSelect");

        if (select) {
            select.value = savedProduct;
        }
        
        displayFavorite(savedProduct);
    }
}

// The Form Validation
function validateForm(event) {
    const name = document.getElementById("name");

    const email = document.getElementById("email");

    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";

    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";

        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value)) {
        emailError.textContent = "Please enter a valid email address.";

        valid = false;
    }

    const requestType = document.getElementById("requestType");

    const pickupDate = document.getElementById("pickup");

    const pickupError = document.getElementById("pickupError");

    pickupError.textContent = "";

    if (requestType.value === "Pre-Order" && pickupDate.value === "") {
        pickupError.textContent ="Please select a pickup date.";
        valid = false;
    }
    
    if (!valid) {
        event.preventDefault();
    } else {
    alert("Thank you! Your request has been submitted.");
    }
}

// The Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    loadFavoriteProduct();

    const saveButton = document.getElementById("saveFavorite");

    if (saveButton) {
        saveButton.addEventListener("click", saveFavoriteProduct);
    }

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", validateForm);
    }
});