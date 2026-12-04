const products = [{
    image: 'images/shop/GloriousDomBlack.jpg',
    name: 'Glorious Domina - Black Tee',
    priceCents: 1500,
    span: 2199
}, {
    id: "e1d07eb678b5",
    image: 'images/merch/GloriousDWhite1.jpg',
    name: 'Glorious Domina - White Tee',
    priceCents: 1500,
    span: 2199
}, {
    id: "e1d07eb678a5",
    image: 'images/merch/GloriousDBlack1.jpg',
    name: 'Glorious Domina - Black Hoodie',
    priceCents: 2590,
    span: 3590
}, {
   id: "e1d07eb678z5",
    image: 'images/shop/GloriousDomWhite.jpg',
    name: 'Glorious Domina - White Hoodie',
    priceCents: 2599,
    span: 3590   
}, {
    id: "e1d07eb678h1",
    image: 'images/shop/Glorious-outfit.jpg',
    name: 'BDSM Latex Nun',
    priceCents: 6500,
    span: 9100
}, {
    id: "e1d07eb678g1",
    image: 'images/shop/Glorious-outfit2.jpg',
    name: 'BDSM Bondage Queen',
    priceCents: 6999,
    span: 10899
},{
    id: "e1d07eb678w2",
    image: 'images/shop/Glorious-Devil-dress.jpg',
    name: 'Glorious Domina - Devil Dress',
    priceCents: 9999,
    span: 12899
}, {
    id: "e1d07eb674e2",
    image: 'images/shop/GloriousDomGothic.jpg',
    name: 'Dark Gothic Maid',
    priceCents: 10999,
    span: 13500
}];

let productsHTML = '';

products.forEach((product) => {
    productsHTML += `
    <div class="product-card">

        <div class="product-img">   
            <img class="imggv"
             src="${product.image}">
        </div>

        <div class="product-name">
            <p>${product.name}</p>
        </div>

        <div class="product-price">
            <p class="paragraph-amount">$${(product.priceCents / 100).toFixed(2)} 
            <span>$${(product.span / 100).toFixed(2)}</span></p> 
        </div>

        <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
          
         <button class="btnx">Add to Cart</button>
        </div>

    `;
    
});

console.log(productsHTML);

document.querySelector('.js-products-grid')
.innerHTML = productsHTML;