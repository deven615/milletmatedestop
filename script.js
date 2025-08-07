let slideIndex = 0;
showSlides();

function showSlides() {
  let slides = document.getElementsByClassName("carousel-slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1 }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}



function openLogin() {
  document.getElementById("loginPopup").classList.add("active");
}
function closelogin() {
  document.getElementById("loginPopup").classList.remove("active");
}
const minSlider = document.getElementById('min-price');
const maxSlider = document.getElementById('max-price');
const minInput = document.getElementById('price-min-input');
const maxInput = document.getElementById('price-max-input');

function syncSliderToInput() {
  minInput.value = minSlider.value;
  maxInput.value = maxSlider.value;
}

function syncInputToSlider() {
  minSlider.value = minInput.value;
  maxSlider.value = maxInput.value;
}

minSlider.addEventListener('input', syncSliderToInput);
maxSlider.addEventListener('input', syncSliderToInput);
minInput.addEventListener('input', syncInputToSlider);
maxInput.addEventListener('input', syncInputToSlider);
document.getElementById('clear-filters').addEventListener('click', () => {
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(checkbox => checkbox.checked = false);
  document.getElementById('sort').selectedIndex = 0;
  document.getElementById('availability').selectedIndex = 0;
  document.getElementById('delivery').selectedIndex = 0;

  // Reset slider and inputs
  document.getElementById('min-price').value = 100;
  document.getElementById('max-price').value = 900;
  document.getElementById('price-min-input').value = 100;
  document.getElementById('price-max-input').value = 900;
});


// Add active class to clicked filter buttons
document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    this.classList.add('active');
  });
});

// Add to cart functionality
document.querySelectorAll('.cart-btn').forEach(button => {
  button.addEventListener('click', function () {
    const productCard = this.closest('.product-card');
    const productName = productCard.querySelector('.product-name').textContent;

    // Visual feedback
    const icon = this.querySelector('i');
    const originalIcon = icon.className;

    icon.className = 'fas fa-check';
    this.style.background = '#27ae60';

    setTimeout(() => {
      icon.className = originalIcon;
      this.style.background = '#3498db';
    }, 1000);

    console.log(`Added ${productName} to cart`);
  });
});
document.getElementById('buy-now-btn').addEventListener('click', () => {
  // Get the current quantity from the display
  const currentQuantity = parseInt(quantityDisplay.textContent, 10);

  // Create a product object with the correct quantity
  const productToBuy = {
    id: productData.id,
    name: productData.name,
    price: productData.price,
    image: productData.image,
    quantity: currentQuantity
  };

  // Store the product object in session storage
  sessionStorage.setItem('productToBuy', JSON.stringify(productToBuy));

  // Redirect to the checkout page
  window.location.href = 'checkout.html';
});

