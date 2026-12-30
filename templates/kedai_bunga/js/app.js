const products = [
  { name: 'Blush Romance', category: 'Roses', price: 129, image: 'photo-1548094990-c16ca90f1f0d' },
  { name: 'Pink Paradise', category: 'Tulips', price: 119, image: 'photo-1520763185298-1b434c919102' },
  { name: 'Garden Dreams', category: 'Mixed', price: 159, image: 'photo-1487530811176-3780de880c2d' },
  { name: 'The Grand Affair', category: 'Premium', price: 289, image: 'photo-1494972308805-463bc619d34e' },
  { name: 'Sweet Embrace', category: 'Roses', price: 139, image: 'photo-1518895949257-7621c3c786d7' },
  { name: 'Spring Delight', category: 'Tulips', price: 109, image: 'photo-1490750967868-88aa4486c946' },
  { name: 'Pastel Wishes', category: 'Mixed', price: 169, image: 'photo-1525310072745-f49212b5ac6d' },
  { name: 'Royal Blossom', category: 'Premium', price: 329, image: 'photo-1523438885200-e635ba2c371e' },
];

const productGrid = document.querySelector('#products');
const cartCount = document.querySelector('#count');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const cart = [];

function renderProducts(category = 'All') {
  const visibleProducts = category === 'All'
    ? products
    : products.filter((product) => product.category === category);

  productGrid.replaceChildren(...visibleProducts.map((product) => {
    const card = document.createElement('article');
    card.className = 'card';

    const image = document.createElement('img');
    image.src = `https://images.unsplash.com/${product.image}?w=600`;
    image.alt = product.name;

    const title = document.createElement('h3');
    title.textContent = product.name;

    const description = document.createElement('p');
    description.textContent = `${product.category} Collection`;

    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = `RM ${product.price.toFixed(2)}`;

    const addButton = document.createElement('button');
    addButton.className = 'add';
    addButton.type = 'button';
    addButton.dataset.addProduct = product.name;
    addButton.textContent = 'Add to bag';

    card.append(image, title, description, price, addButton);
    return card;
  }));
}

function selectCategory(category, shouldScroll = true) {
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderProducts(category);
  if (shouldScroll) document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
}

function addToCart(name) {
  const product = products.find((item) => item.name === name);
  if (!product) return;

  cart.push(product);
  cartCount.textContent = String(cart.length);
  window.alert(`${product.name} added to your bag!`);
}

function showCart() {
  if (cart.length === 0) {
    window.alert('Your flower bag is empty.');
    return;
  }

  const total = cart.reduce((sum, product) => sum + product.price, 0);
  const contents = cart.map((product) => product.name).join('\n');
  window.alert(`YOUR FLOWER BAG\n\n${contents}\n\nTotal: RM ${total.toFixed(2)}\n\nDemo checkout only.`);
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => selectCategory(button.dataset.filter));
});

document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => selectCategory(button.dataset.category));
});

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add-product]');
  if (button) addToCart(button.dataset.addProduct);
});

document.querySelector('[data-cart-button]').addEventListener('click', showCart);
document.querySelector('[data-newsletter-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  window.alert('Thank you for subscribing!');
  event.currentTarget.reset();
});

renderProducts();
