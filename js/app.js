const products = [
  { name: "Kimetsu Vol. 1", price: "50.00" },
  { name: "Kimetsu Vol. 2", price: "50.00" },
  { name: "Kimetsu Vol. 3", price: "50.00" },
  { name: "Kimetsu Vol. 4", price: "50.00" },
];

const productList = document.getElementById("productList");

function loadProducts() {
  products.forEach(prod => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="price">S/. ${prod.price}</div>
      <button class="add-btn">Añadir al Carrito</button>
    `;
    productList.appendChild(card);
  });
}

loadProducts();