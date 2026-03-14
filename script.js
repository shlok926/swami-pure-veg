// ── Mobile Menu ──
function toggleMobile() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ── Scroll Nav Shadow ──
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Active Nav Link ──
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  // Set min date
  const dateInput = document.getElementById('res-date');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
});

// ── Menu Tabs ──
function showMenuTab(tab) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.menu-section').forEach(s => s.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('menu-' + tab).classList.add('active');
}

// ── Reservation Submit ──
function submitReservation() {
  const name    = document.getElementById('res-name')?.value.trim();
  const phone   = document.getElementById('res-phone')?.value.trim();
  const date    = document.getElementById('res-date')?.value;
  const time    = document.getElementById('res-time')?.value;
  const guests  = document.getElementById('res-guests')?.value;

  if (!name || !phone || !date || !time || !guests) {
    alert('Kripya sabhi required fields bharein.');
    return;
  }

  const el = document.getElementById('res-success');
  if (el) { el.style.display = 'block'; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}

// ── Contact Submit ──
function submitContact() {
  const name  = document.getElementById('ct-name')?.value.trim();
  const phone = document.getElementById('ct-phone')?.value.trim();
  const msg   = document.getElementById('ct-msg')?.value.trim();

  if (!name || !phone || !msg) {
    alert('Kripya naam, phone aur message bharein.');
    return;
  }

  const el = document.getElementById('ct-success');
  if (el) { el.style.display = 'block'; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}
