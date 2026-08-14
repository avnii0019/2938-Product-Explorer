const productContainer = document.getElementById("productContainer");

fetch("https://dummyjson.com/products")
    .then(response => response.json())
    .then(data => {

        data.products.forEach(product => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${product.thumbnail}" alt="${product.title}">

                <h2>${product.title}</h2>

                <div class="rating-price">
                    <span class="rating">
                        ⭐ ${product.rating}
                    </span>
                    |
                    <span class="price">
                        $${product.price}
                    </span>
                </div>

                <p class="stock">
                    Availability: In Stock
                </p>

                <p>
                    Stock Left: ${product.stock}
                </p>

                <p class="reviews">
                    Reviews: ${product.reviews ? product.reviews.length : 0}
                </p>
            `;

            productContainer.appendChild(card);
        });

    })
    .catch(error => {
        console.log("Error:", error);
        productContainer.innerHTML =
            "<h2>Failed to load products.</h2>";
    });