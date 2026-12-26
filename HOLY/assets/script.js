const filters = document.querySelectorAll('.filter');
const dishes = document.querySelectorAll('.dish-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  dishes.forEach(dish => {
    dish.hidden = category !== 'all' && dish.dataset.category !== category;
  });
}));
const toast = document.getElementById('toast');
let toastTimer;
document.querySelectorAll('.add-btn').forEach(button => button.addEventListener('click', () => {
  const name = button.closest('.dish-card').querySelector('h3').textContent;
  toast.textContent = `${name} added to your HOLY list ✳`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
