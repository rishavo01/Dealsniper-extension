// Example for Amazon
let product = {};
let title = document.querySelector('#productTitle');
let price = document.querySelector('#priceblock_ourprice, #priceblock_dealprice');

if (title) product.title = title.innerText.trim();
if (price) product.price = price.innerText.trim();

chrome.storage.local.set({currentProduct: product});
