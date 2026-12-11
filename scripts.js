const navLinks = [...document.querySelectorAll('.strip nav a')];
const sections = navLinks.map(a => document.querySelector(a.hash));

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const a of navLinks) {
      if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => observer.observe(s));

const form = document.getElementById('contactForm');
const status = form.querySelector('.form-status');
const button = form.querySelector('button');

form.addEventListener('submit', async e => {
  e.preventDefault();
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch('https://formspree.io/f/xldokzyk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Sent. Thanks, I will reply by email.';
  } catch {
    status.textContent = 'Could not send. Try again, or email majd.nouryasin@gmail.com directly.';
  } finally {
    button.disabled = false;
  }
});
