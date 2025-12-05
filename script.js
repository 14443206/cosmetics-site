function addToCart(productName) {
    alert(productName + " a été ajouté au panier !");
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
