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
  document.querySelectorAll('section[id]:not(#projects), .work-heading').forEach(section => observer.observe(section));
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

const filters = document.querySelector('.work-filters');
const projects = [...document.querySelectorAll('.project')];
const workCount = document.querySelector('.work-count');
const revealProjects = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        card.style.setProperty('--delay', delay + 'ms');
        card.classList.add('reveal');
        revealProjects.unobserve(card);
        delay = Math.min(delay + 85, 255);
      }
    })
  : null;

function filterWork(filter) {
  document.querySelector(".projects").dataset.view = filter;
  let count = 0;
  for (const card of projects) {
    const visible = filter === 'all' || card.dataset.stack === filter ||
      (filter === 'featured' && card.classList.contains('featured'));
    revealProjects?.unobserve(card);
    card.classList.remove('reveal');
    card.hidden = !visible;
    if (visible) {
      count++;
      revealProjects?.observe(card);
    }
  }
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  workCount.textContent = count + ' projects shown';
}
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.getAttribute('aria-pressed') === 'false') filterWork(button.dataset.filter);
});
filterWork('all');
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.hidden && projects.includes(target)) {
    filterWork('all');
    target.scrollIntoView();
  }
});

// Move the badges and frame at different depths without distorting the photo.
const portrait = document.querySelector('.art');
const allowDepth = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
function centerPortrait() {
  portrait.style.removeProperty('--x');
  portrait.style.removeProperty('--y');
}
portrait.addEventListener('pointermove', event => {
  if (!allowDepth.matches || event.pointerType === 'touch') return;
  const box = portrait.getBoundingClientRect();
  portrait.style.setProperty('--x', ((event.clientX - box.left) / box.width - .5) * 20 + 'px');
  portrait.style.setProperty('--y', ((event.clientY - box.top) / box.height - .5) * 20 + 'px');
});
portrait.addEventListener('pointerleave', centerPortrait);
portrait.addEventListener('pointercancel', centerPortrait);
allowDepth.addEventListener('change', centerPortrait);
