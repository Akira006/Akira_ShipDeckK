document.addEventListener("DOMContentLoaded", function () {
  const heroContainer = document.querySelector(".hero-container");
  if (heroContainer) {
    heroContainer.style.opacity = "0";

    setTimeout(() => {
      heroContainer.style.transition = "opacity 1s ease-in-out";
      heroContainer.style.opacity = "1";
    }, 300);
  }

  const productCards = document.querySelectorAll(".product-card");
  if (productCards.length > 0) {
    productCards.forEach((card, index) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";

      setTimeout(() => {
        card.style.transition =
          "opacity 0.5s ease-in-out, transform 0.5s ease-in-out";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 100 * index);
    });
  }

  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      if (!this.getAttribute("href") || this.getAttribute("href") === "#") {
        e.preventDefault();
        menuItems.forEach((i) => i.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });

  productCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
      this.style.boxShadow = "0 10px 20px rgba(0, 0, 0, 0.3)";
      this.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "none";
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const subscribeBtn = document.querySelector(".subscribe-btn");
  subscribeBtn.addEventListener("click", validateForm);

  function validateForm(e) {
    e.preventDefault();

    const nameInput = document.querySelector('.form-input[placeholder="Name"]');
    const emailInput = document.querySelector(
      '.form-input[placeholder="Your Email"]'
    );
    const passwordInput = document.querySelector(
      '.form-input[placeholder="Your Password"]'
    );
    const ageInput = document.querySelector(
      '.form-input[placeholder="Your age"]'
    );
    clearErrors();

    let isValid = true;

    if (!nameInput.value.trim()) {
      displayError(nameInput, "Name is required");
      isValid = false;
    } else if (nameInput.value.trim().length < 5) {
      displayError(nameInput, "Name must be at least 5 characters");
      isValid = false;
    }

    if (!emailInput.value.trim()) {
      displayError(emailInput, "Email is required");
      isValid = false;
    } else if (!emailInput.value.includes("@gmail")) {
      displayError(emailInput, "Email must contain @gmail");
      isValid = false;
    }

    if (!passwordInput.value) {
      displayError(passwordInput, "Password is required");
      isValid = false;
    } else if (passwordInput.value.length < 8) {
      displayError(passwordInput, "Password must be at least 8 characters");
      isValid = false;
    }

    const age = parseInt(ageInput.value);
    if (!ageInput.value.trim()) {
      displayError(ageInput, "Age is required");
      isValid = false;
    } else if (isNaN(age)) {
      displayError(ageInput, "Age must be a number");
      isValid = false;
    } else if (age < 18) {
      displayError(ageInput, "You must be at least 18 years old");
      isValid = false;
    }

    if (isValid) {
      showSuccessMessage();
    }
  }

  function displayError(inputElement, message) {
    const errorElement = document.createElement("div");
    errorElement.className = "error-message";
    errorElement.textContent = message;
    errorElement.style.color = "red";
    errorElement.style.fontSize = "12px";
    errorElement.style.marginTop = "5px";

    inputElement.style.borderColor = "red";

    inputElement.parentNode.appendChild(errorElement);
  }

  function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());

    const inputs = document.querySelectorAll(".form-input");
    inputs.forEach((input) => {
      input.style.borderColor = "";
    });

    const successMessage = document.querySelector(".success-message");
    if (successMessage) {
      successMessage.remove();
    }
  }

  function showSuccessMessage() {
    const successMessage = document.createElement("div");
    successMessage.className = "success-message";
    successMessage.textContent = "Form submitted successfully!";
    successMessage.style.backgroundColor = "#4CAF50";
    successMessage.style.color = "white";
    successMessage.style.padding = "10px";
    successMessage.style.borderRadius = "4px";
    successMessage.style.marginTop = "20px";
    successMessage.style.textAlign = "center";

    const subscribeBtn = document.querySelector(".subscribe-btn");
    subscribeBtn.parentNode.insertBefore(
      successMessage,
      subscribeBtn.nextSibling
    );

    document.querySelectorAll(".form-input").forEach((input) => {
      input.value = "";
    });

    document.getElementById("male").checked = true;
    document.getElementById("newsletter").checked = false;

    setTimeout(() => {
      successMessage.remove();
    }, 5000);
  }
});
