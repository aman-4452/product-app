document.addEventListener("DOMContentLoaded", function () {

  let products = [];
  let isCardView = true;
  let searchText = "";
  let debounceTimer;

  const searchInput = document.getElementById("search");
  searchInput.addEventListener("input", function (e) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchText = e.target.value.toLowerCase();
      renderProducts();
    }, 500);
  });

  window.saveProduct = function () {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();
    const category = document.getElementById("category").value.trim();
    const stock = document.getElementById("stock").value.trim();
    const desc = document.getElementById("desc").value.trim();

    if (!name || !price || !category || !stock) {
      alert("Please fill all required fields");
      return;
    }

    products.push({ name, price, category, stock, desc });
    renderProducts();
    clearForm();
  };

  function renderProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";
    list.className = isCardView ? "card-view" : "list-view";

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchText)
    );

    if (filtered.length === 0) {
      list.innerHTML = "<p>No products found</p>";
      return;
    }

    filtered.forEach((p, index) => {
      list.innerHTML += `
        <div class="card">
          <div>
            <h4>${p.name}</h4>
            <p>₹${p.price}</p>
            <p>${p.category}</p>
            <p>Stock: ${p.stock}</p>
          </div>
          <button class="delete" onclick="deleteProduct(${index})">Delete</button>
        </div>
      `;
    });
  }

  window.toggleView = function () {
    isCardView = !isCardView;
    renderProducts();
  };

  window.deleteProduct = function (index) {
    products.splice(index, 1);
    renderProducts();
  };

  function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("category").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("desc").value = "";
  }

});