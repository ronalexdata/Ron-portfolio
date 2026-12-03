// Small interactions kept in plain JavaScript for easy editing.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector('#form-status');
  if (!form.reportValidity()) return;
  status.textContent = 'Your entries look valid. This demo does not send the message; email Ron directly instead.';
  form.reset();
});
