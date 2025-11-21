// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Theme toggle (persist)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
function setTheme(mode){
  root.setAttribute('data-theme', mode);
  localStorage.setItem('snap_theme', mode);
  themeToggle.innerHTML = mode === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}
setTheme(localStorage.getItem('snap_theme') || 'light');
themeToggle.addEventListener('click', ()=> setTheme(root.getAttribute('data-theme')==='light'?'dark':'light'));

// Burger menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', ()=> navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>navLinks.classList.remove('show')));

// Scrollspy + toTop
const sections = [...document.querySelectorAll('section[id]')];
const links = [...document.querySelectorAll('.nav__links .link')];
const toTop = document.getElementById('toTop');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id = entry.target.id;
      links.forEach(l=>l.classList.toggle('active', l.getAttribute('href') === '#'+id));
    }
  });
},{rootMargin:'-40% 0px -55% 0px',threshold:0});
sections.forEach(s=>io.observe(s));
window.addEventListener('scroll', ()=>{
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

// Pricing toggle (Monthly/Yearly)
const toggle = document.getElementById('priceToggle');
const monies = [...document.querySelectorAll('.money')];
function setPrices(yearly){
  monies.forEach(el=>{
    el.textContent = yearly ? el.dataset.y : el.dataset.m;
  });
}
toggle.addEventListener('change', e=> setPrices(e.target.checked));
setPrices(false);

// Newsletter (fake success)
function bindNewsletter(formId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if(!input.checkValidity()){
      input.reportValidity(); return;
    }
    input.value = '';
    alert('Thanks! We\'ll send you a single demo link.');
  });
}
bindNewsletter('newsletter');
bindNewsletter('newsletterTop');

// Contact form (front-end validation)
const contact = document.getElementById('contactForm');
const contactMsg = document.getElementById('contactMsg');
contact.addEventListener('submit', e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(contact).entries());
  if(!data.name || !data.email || !data.message){
    contactMsg.textContent = 'Please complete all fields.'; contactMsg.style.color = '#ef4444'; return;
  }
  contact.reset();
  contactMsg.textContent = 'Thanks! We\'ll get back to you soon.'; contactMsg.style.color = '#16a34a';
});
