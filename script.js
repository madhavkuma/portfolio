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
const form = document.querySelector('#contact form');
const feedback = form.querySelector('[role=status]');
const submit = form.querySelector('[type=submit]');
const draft = document.querySelector('#draft');
const recipient = draft.href;
const sendTimer = document.querySelector('#send-timer');
const alternatives = document.querySelector('#contact-alternatives');
const waDraft = document.querySelector('#wa-draft');
const stopWait = document.querySelector('#stop-wait');
const whatsapp = document.querySelector('#contact .whatsapp').href;

const confirmationLimit = 120000;

function showStatus(message, state = 'info') {
  feedback.dataset.state = state;
  feedback.textContent = localize(message);
  if (state === 'error') alternatives.hidden = false;
  if (state === 'success') alternatives.hidden = true;
}

function updateDraft() {
  const data = new FormData(form);
  const name = data.get('name').trim();
  const subject = name ? 'Portfolio enquiry from ' + name : 'Portfolio enquiry';
  const body = [data.get('message').trim(), name, data.get('email').trim()].filter(Boolean).join('\r\n\r\n');
  draft.href = recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  waDraft.href = whatsapp + '?text=' + encodeURIComponent(body);
  return body;
}

waDraft.addEventListener('click', updateDraft);
document.querySelector('#copy-message').addEventListener('click', async () => {
  const text = updateDraft();
  try {
    await navigator.clipboard.writeText(text);
    showStatus('Copied. Paste the message into your email or chat app.');
  } catch {
    form.elements.message.focus();
    form.elements.message.select();
    showStatus('Select Copy to copy the highlighted message.');
  }
});

form.addEventListener('input', event => {
  event.target.setCustomValidity('');
  if (!submit.disabled) showStatus('');
  updateDraft();
  if (!form.elements.message.value.trim()) alternatives.hidden = true;
});

draft.addEventListener('click', event => {
  if (submit.disabled) {
    event.preventDefault();
    showStatus('A message is already being sent. Please wait for confirmation.');
    return;
  }
  updateDraft();
  showStatus('Tap Send in your email app. If no app opens, email mformadhav731@gmail.com directly.');
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const fields = form.elements;
  const data = new FormData(form);
  if (data.get('_honey')) return;
  if (!data.get('message').trim()) {
    fields.message.setCustomValidity(localize('Please enter a message.'));
    fields.message.reportValidity();
    return;
  }
  updateDraft();
  if (location.protocol === 'file:' || !navigator.onLine) {
    showStatus('Direct sending needs an internet connection and the live site. Open your email app to save a draft.', 'error');
    return;
  }

  const original = new URLSearchParams(data).toString();
  const controller = new AbortController();
  const deadline = Date.now() + confirmationLimit;
  function updateTimer() {
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const time = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    sendTimer.textContent = localize('Time left before timeout') + ' ' + time;
  }
  const timeout = setTimeout(() => controller.abort(), confirmationLimit);
  const slow = setTimeout(() => {
    stopWait.hidden = false;
    showStatus('Still waiting. Stopping will show other options, but cannot cancel delivery.');
  }, 15000);
  stopWait.onclick = () => controller.abort();
  const clock = setInterval(updateTimer, 1000);
  updateTimer();
  sendTimer.hidden = false;
  submit.disabled = true;
  alternatives.hidden = true;
  draft.setAttribute('aria-disabled', 'true');
  submit.textContent = localize('Sending');
  showStatus('Waiting for confirmation. Keep this screen open for up to 2 minutes.');
  try {
    const response = await fetch(form.action, {
      method: 'POST', headers: {Accept: 'application/json'}, body: data,
      signal: controller.signal
    });
    if (!response.ok) {
      showStatus(response.status === 429
        ? 'Too many requests. Please try later or use your email app.'
        : 'Delivery unconfirmed (' + response.status + '). Your text is here. Open WhatsApp or your email app to send it manually.', 'error');
      return;
    }
    const result = await response.json();
    if (String(result.success) !== 'true' || /activat|confirm your email/i.test(result.message)) {
      showStatus('FormSubmit did not accept this message. Choose Open email app and tap Send.', 'error');
      return;
    }
    showStatus('Thanks! FormSubmit accepted your message for delivery.', 'success');
    if (new URLSearchParams(new FormData(form)).toString() === original) {
      form.reset();
      updateDraft();
    }
  } catch {
    showStatus('Delivery unconfirmed. Your message may already be on its way. Your text is still here.', 'error');
  } finally {
    clearInterval(clock);
    clearTimeout(timeout);
    clearTimeout(slow);
    stopWait.hidden = true;
    stopWait.onclick = null;
    sendTimer.hidden = true;
    sendTimer.textContent = '';
    submit.disabled = false;
    draft.removeAttribute('aria-disabled');
    submit.textContent = localize('Send message ↗');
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
document.querySelector('[aria-controls="institute-preview"]')?.addEventListener('click', () => {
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
  workCount.textContent = count + ' ' + localize('projects shown');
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
