// ── Scroll: toggle .scrolled on header ──────────────────────
const header = document.getElementById('main-header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Mobile drawer ────────────────────────────────────────────
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileDrawer = document.getElementById('mobile-drawer');

function openDrawer() {
  mobileDrawer.classList.add('open');
  hamburgerBtn.classList.add('open');       // animates ☰ → ✕
  hamburgerBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  mobileDrawer.classList.remove('open');
  hamburgerBtn.classList.remove('open');    // animates ✕ → ☰
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', () => {
  mobileDrawer.classList.contains('open') ? closeDrawer() : openDrawer();
});

// Close when any link inside the drawer is tapped
mobileDrawer.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeDrawer);
});

// ── Scroll Reveal Animations ─────────────────────────────────
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // Animate only once
    }
  });
}, {
  root: null,
  rootMargin: '0px',
  threshold: 0.15 // Trigger when 15% of the element is visible
});

document.querySelectorAll('.reveal-pop').forEach(el => revealObserver.observe(el));
// ── Cart & Toast Logic ─────────────────────────────────────────
const cartToast = document.getElementById('cart-toast');
const cartToastTitle = document.getElementById('toast-title');
let toastTimeout;

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const currentBtn = e.currentTarget;
    
    // 1. Get pizza name
    const card = currentBtn.closest('.p-6');
    const pizzaName = card.querySelector('h3').innerText;

    // 2. Change button state to Green 'Added!'
    currentBtn.classList.replace('bg-[#B83228]', 'bg-[#22c55e]');
    currentBtn.classList.replace('hover:bg-[#9e2a22]', 'pointer-events-none');
    currentBtn.classList.replace('shadow-[0_4px_15px_rgba(184,50,40,0.25)]', 'shadow-[0_4px_15px_rgba(34,197,94,0.3)]');
    
    currentBtn.innerHTML = `
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>Added!</span>
    `;

    // 3. Show Toast Notification
    cartToastTitle.innerText = `${pizzaName} added!`;
    cartToast.classList.remove('translate-y-24', 'opacity-0');
    
    // Hide toast after 3.5 seconds
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      cartToast.classList.add('translate-y-24', 'opacity-0');
    }, 3500);
  });
});

// ── Countdown Timer Logic ──────────────────────────────────────
const dealHoursEl = document.getElementById('deal-hours');
const dealMinsEl = document.getElementById('deal-mins');
const dealSecsEl = document.getElementById('deal-secs');

if (dealHoursEl && dealMinsEl && dealSecsEl) {
  let totalSeconds = 72 * 3600; // 72 hours

  const timerInterval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      return;
    }
    totalSeconds--;
    
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    
    dealHoursEl.innerText = h.toString().padStart(2, '0');
    dealMinsEl.innerText = m.toString().padStart(2, '0');
    dealSecsEl.innerText = s.toString().padStart(2, '0');
  }, 1000);
}
