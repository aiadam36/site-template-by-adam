const branches = {
  pj: {
    name: 'Petaling Jaya',
    description: 'Your neighbourhood repair team, ready to help with everyday device troubles.',
    address: 'Section 14, Petaling Jaya,<br>Selangor, Malaysia',
    contact: '+60 12-345 6789<br>hello@novafix.example',
    map: 'https://maps.google.com/?q=Petaling+Jaya+Section+14',
    hours: [
      ['Monday – Friday', '10:00 – 19:00'],
      ['Saturday', '10:00 – 18:00'],
      ['Sunday', '11:00 – 17:00'],
    ],
  },
  subang: {
    name: 'Subang Jaya',
    description: 'Convenient device care in the heart of SS15. Drop by and speak with our team.',
    address: 'SS15, Subang Jaya,<br>Selangor, Malaysia',
    contact: '+60 12-345 6790<br>subang@novafix.example',
    map: 'https://maps.google.com/?q=SS15+Subang+Jaya',
    hours: [
      ['Monday – Friday', '10:30 – 19:30'],
      ['Saturday', '10:00 – 18:00'],
      ['Sunday', 'Closed'],
    ],
  },
  kl: {
    name: 'Kuala Lumpur',
    description: 'A friendly repair stop for busy days in Bangsar and the surrounding neighbourhood.',
    address: 'Bangsar, Kuala Lumpur,<br>Malaysia',
    contact: '+60 12-345 6791<br>kl@novafix.example',
    map: 'https://maps.google.com/?q=Bangsar+Kuala+Lumpur',
    hours: [
      ['Monday – Friday', '10:00 – 20:00'],
      ['Saturday', '10:00 – 18:00'],
      ['Sunday', '11:00 – 17:00'],
    ],
  },
};

const modal = document.getElementById('modal');
const bookingForm = document.querySelector('#modal form');

function showBranch(id) {
  const branch = branches[id];
  if (!branch) return;

  document.getElementById('branchname').textContent = branch.name;
  document.getElementById('branchdesc').textContent = branch.description;
  document.getElementById('address').innerHTML = branch.address;
  document.getElementById('contact').innerHTML = branch.contact;
  document.getElementById('maplink').href = branch.map;
  document.getElementById('hours').innerHTML = branch.hours
    .map(([day, time]) => `<div><span>${day}</span><b>${time}</b></div>`)
    .join('');

  document.querySelectorAll('.branchbtn').forEach((button) => {
    const isSelected = button.dataset.branch === id;
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  document.getElementById('branchselect').value = branch.name;
}

function openBooking() {
  modal.classList.add('show');
  modal.querySelector('input').focus();
}

function closeBooking() {
  modal.classList.remove('show');
}

document.querySelectorAll('.branchbtn').forEach((button) => {
  button.addEventListener('click', () => showBranch(button.dataset.branch));
});

document.querySelectorAll('[data-open-booking]').forEach((button) => {
  button.addEventListener('click', openBooking);
});

document.querySelectorAll('[data-close-booking]').forEach((button) => {
  button.addEventListener('click', closeBooking);
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeBooking();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('show')) {
    closeBooking();
  }
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('formmsg').textContent =
    'Thanks! This demo form is ready to connect to your booking system.';
});

showBranch('pj');
