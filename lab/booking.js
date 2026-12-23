const clinic = new URLSearchParams(location.search).has('clinic');
const categories = clinic ? {
  'General medicine': ['Dr A. Rao', 'Dr P. Gupta'],
  'Dermatology': ['Dr S. Mehra', 'Dr T. Das'],
  'Dentistry': ['Dr N. Kapoor', 'Dr R. Shah']
} : {
  'Delhi → Jaipur': ['Aravali Express · 07:30', 'Pink City Express · 14:20'],
  'Gurugram → Chandigarh': ['Northern Express · 08:40', 'Capital Express · 15:35'],
  'Agra → Delhi': ['Yamuna Express · 09:15', 'City Express · 17:05']
};
const slots = clinic ? ['09:00','09:30','10:00','11:30','12:00','14:00','14:30','16:00']
                     : ['1A','1B','1C','1D','2A','2B','2C','2D'];
const form = document.querySelector('form');
const receipt = document.querySelector('article');
const {category, service, date} = form.elements;
document.querySelector('h1').textContent = clinic ? 'Hospital appointments' : 'Train booking';
document.querySelector('#filter').textContent = clinic ? 'Specialty' : 'Route';
document.querySelector('#option').textContent = clinic ? 'Doctor' : 'Train & departure';
document.querySelector('legend').textContent = clinic ? 'Time slot' : 'Seat';
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
now.setDate(now.getDate()+1);
date.min = date.value = now.toISOString().slice(0,10);
for (const name of Object.keys(categories)) category.add(new Option(name,name));

function showSlots() {
  const choices = document.querySelector('#choices');
  choices.replaceChildren();
  const offset = category.selectedIndex + service.selectedIndex + Number(date.value.slice(-2));
  slots.forEach((slot, i) => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'slot';
    radio.required = true;
    radio.value = slot;
    radio.disabled = (offset + i) % 4 === 0;
    label.append(radio, slot + (radio.disabled ? ' · Taken' : ''));
    choices.append(label);
  });
}
function showServices() {
  service.replaceChildren();
  for (const name of categories[category.value]) service.add(new Option(name,name));
  showSlots();
}
category.onchange = showServices;
service.onchange = date.onchange = showSlots;
form.onsubmit = event => {
  event.preventDefault();
  const slot = form.elements.slot.value;
  const choice = clinic ? slot : 'Seat ' + slot;
  document.querySelector('output').textContent = [category.value,service.value,date.value,choice].join(' | ');
  form.hidden = true;
  receipt.hidden = false;
  receipt.querySelector('button').focus();
};
receipt.querySelector('button').onclick = () => {
  receipt.hidden = true;
  form.hidden = false;
  showSlots();
  category.focus();
};
showServices();
