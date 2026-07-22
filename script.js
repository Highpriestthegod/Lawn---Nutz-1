const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav nav');

menuButton.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

document.getElementById('year').textContent = new Date().getFullYear();

function isValidUSPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

document.getElementById('quoteForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = event.currentTarget;
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const city = document.getElementById('city').value.trim();
  const service = document.getElementById('service').value;
  const details = document.getElementById('details').value.trim();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (!isValidUSPhone(phone)) {
    alert('Please enter a valid 10-digit U.S. phone number.');
    document.getElementById('phone').focus();
    return;
  }

  const subject = `Free Estimate Request - ${name}`;
  const body = `Hello Lawn Nutz,

I would like a free estimate.

Name: ${name}
Phone: ${phone}
City: ${city || 'Not provided'}
Service: ${service}
Project Details: ${details || 'Not provided'}

Please contact me about this estimate.`;

  window.location.href =
    `mailto:lawnnutz1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
