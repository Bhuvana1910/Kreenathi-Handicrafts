document.addEventListener('DOMContentLoaded', () => {
  const product = JSON.parse(localStorage.getItem("product"));

  if (product) {
    document.getElementById("product-img").src = product.image;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = product.price;
  } else {
    document.querySelector(".pro-details").innerHTML = "<p>No product data found.</p>";
    return; 
  }

  document.querySelector('.normal').addEventListener('click', () => {
    const productName = document.getElementById('product-name').textContent.trim();
    const priceText = document.getElementById('product-price').textContent.trim();
    const price = parseFloat(priceText); 

    const quantityInput = document.querySelector('input[type="number"]');
    const quantity = Number(quantityInput.value);

    const color = document.querySelector('select').value;
    const imageSrc = document.getElementById('product-img').src;

    if (quantity <= 0 || isNaN(quantity)) {
      alert('Please enter a valid quantity');
      quantityInput.focus();
      return;
    }

    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    
    const existingIndex = cart.findIndex(item => item.name === productName && item.color === color);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ name: productName, price, quantity, color, imageSrc });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  });
});
