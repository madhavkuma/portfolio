const menu = document.querySelector('#menu');
const links = document.querySelector('nav');
function toggleMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
}
document.addEventListener('click', event => {
  toggleMenu(event.target === menu && !links.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = document.querySelectorAll('section[id]');
function highlight() {
  let current = 'home';
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  }
  links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}
highlight();
window.addEventListener('scroll', highlight, {passive:true});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
}
if (location.protocol === 'file:') {
  const resume = document.querySelector('[download]');
  resume.removeAttribute('download');
  resume.target = '_blank';
  resume.textContent = 'View résumé ↗';
}
const form = document.querySelector('#contact form');
const feedback = form.querySelector('[role=status]');
const submit = form.querySelector('button');
const draft = document.querySelector('#draft');

form.addEventListener('input', event => {
  event.target.setCustomValidity('');
  feedback.textContent = '';
  draft.hidden = true;
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const fields = form.elements;
  const data = new URLSearchParams(new FormData(form));
  if (data.get('_honey')) return;
  if (!data.get('message').trim()) {
    fields.message.setCustomValidity('Please enter a message.');
    fields.message.reportValidity();
    return;
  }

  const subject = 'Portfolio enquiry from ' + data.get('name').trim();
  const body = data.get('message').trim() + '\n\n' + data.get('name') + '\n' + data.get('email');
  draft.href = 'mailto:mformadhav731@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  draft.hidden = true;
  submit.disabled = true;
  feedback.textContent = 'Sending…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    if (location.protocol === 'file:') throw new Error('Local preview');
    const response = await fetch(form.action, {
      method: 'POST', headers: {Accept: 'application/json'}, body: data,
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true' || /activat|confirm your email/i.test(result.message)) {
      throw new Error('Delivery not confirmed');
    }
    feedback.textContent = 'Thanks! Your message was accepted for delivery.';
    if (new URLSearchParams(new FormData(form)).toString() === data.toString()) form.reset();
  } catch {
    feedback.textContent = 'Delivery is unconfirmed. You can send the same message by email.';
    draft.hidden = false;
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
  }
});

const preview = document.querySelector('#institute-preview');
const screens = preview.querySelectorAll('[aria-pressed]');
function showScreen(selected) {
  for (const button of screens) {
    button.setAttribute('aria-pressed', String(button === selected));
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
  }
}
document.querySelector('[aria-controls="institute-preview"]').addEventListener('click', () => {
  showScreen(screens[0]);
  preview.showModal();
});
screens.forEach(button => button.addEventListener('click', () => showScreen(button)));
preview.querySelector('.close-preview').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
