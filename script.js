var products = [];

var overlay = document.getElementById("overlay");
var modal = document.getElementById("modal");
var openBtn = document.getElementById("open-modal-btn");
var closeBtn = document.getElementById("close-modal-btn");
var form = document.getElementById("product-form");

function openModal() {
  overlay.classList.add("active");
}

function closeModal() {
  overlay.classList.remove("active");
  clearErrors();
}

openBtn.addEventListener("click", openModal);

closeBtn.addEventListener("click", closeModal);

overlay.addEventListener("click", function(e) {
  if (e.target === overlay) {
    closeModal();
  }
});

function clearErrors() {
  var errors = document.querySelectorAll(".error");
  for (var i = 0; i < errors.length; i++) {
    errors[i].textContent = "";
  }
}

function validate() {
  clearErrors();
  var valid = true;

  var title = document.getElementById("title").value.trim();
  var description = document.getElementById("description").value.trim();
  var price = document.getElementById("price").value;
  var discount = document.getElementById("discount").value;
  var thumbnail = document.getElementById("thumbnail").value.trim();

  if (!title) {
    document.getElementById("title-error").textContent = "Поле обов'язкове";
    valid = false;
  }

  if (!description) {
    document.getElementById("description-error").textContent = "Поле обов'язкове";
    valid = false;
  }

  if (!price) {
    document.getElementById("price-error").textContent = "Поле обов'язкове";
    valid = false;
  } else if (Number(price) < 0) {
    document.getElementById("price-error").textContent = "Значення не може бути від'ємним";
    valid = false;
  }

  if (!discount) {
    document.getElementById("discount-error").textContent = "Поле обов'язкове";
    valid = false;
  } else if (Number(discount) < 0) {
    document.getElementById("discount-error").textContent = "Значення не може бути від'ємним";
    valid = false;
  }

  if (!thumbnail) {
    document.getElementById("thumbnail-error").textContent = "Поле обов'язкове";
    valid = false;
  }

  return valid;
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (!validate()) return;

  var product = {
    id: products.length + 1,
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    price: Number(document.getElementById("price").value),
    discountPercentage: Number(document.getElementById("discount").value),
    stock: Number(document.getElementById("stock").value) || 0,
    brand: document.getElementById("brand").value.trim(),
    category: document.getElementById("category").value,
    thumbnail: document.getElementById("thumbnail").value.trim()
  };

  products.push(product);
  console.log(products);

  form.reset();
  closeModal();
});
