async function loadProducts() {
  const response = await fetch("data.json");
  const data = await response.json();

  const container = document.getElementById("product-list");
  const template = document.getElementById("product-template");

  data.forEach((item) => {
    const clone = template.content.cloneNode(true);

    clone.querySelector(".imgproduct img").src = item.image;
    clone.querySelector(".imgproduct img").alt = item.title;
    clone.querySelector(".book-title").textContent = item.title;
    clone.querySelector(".book-author").textContent = `By ${item.author}`;
    clone.querySelector(".old-price").textContent = item.oldPrice;
    clone.querySelector(".sale").value = item.salePercent;
    clone.querySelector(".current-price").textContent = item.currentPrice;

    container.appendChild(clone);
  });
}

loadProducts();
