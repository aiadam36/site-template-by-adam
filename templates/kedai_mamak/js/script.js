const cart = [];
let toastTimer;

const count = document.querySelector('#count');
const toast = document.querySelector('#toast');
const menuGrid = document.querySelector('#menuGrid');

function addItem(name, price) {
  cart.push({ name, price });
  count.textContent = cart.length;
  toast.textContent = `${name} added · ${cart.length} item${cart.length === 1 ? '' : 's'} in your order`;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function showCart() {
  if (cart.length === 0) {
    alert('Your order is empty. Explore the menu and add a favourite!');
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const lines = cart
    .map((item) => `• ${item.name} — RM ${item.price.toFixed(2)}`)
    .join('\n');

  alert(
    `YOUR RASA MAMAK ORDER\n\n${lines}\n\nTOTAL: RM ${total.toFixed(2)}\n\nDemo only — connect this to WhatsApp or your POS for live ordering.`,
  );
}

document.querySelector('#showCart').addEventListener('click', showCart);

menuGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.add');
  if (!button) return;

  addItem(button.dataset.item, Number(button.dataset.price));
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((filter) => {
      filter.classList.toggle('active', filter === button);
    });

    const category = button.dataset.filter;
    document.querySelectorAll('.dish').forEach((dish) => {
      dish.hidden = category !== 'all' && dish.dataset.category !== category;
    });
  });
});
