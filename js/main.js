// Mobile menu toggle + footer year
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-btn');
  const menu = document.querySelector('.nav ul');
  if (btn && menu) btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
