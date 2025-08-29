document.getElementById('contactForm').addEventListener('submit', function(e) {e.preventDefault();

const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
const subject = document.getElementById('subject').value.trim();
const message = document.getElementById('message').value.trim();
const errorMsg = document.getElementById('errorMsg');
const loading = document.getElementById('loading');

errorMsg.textContent = '';
loading.style.display = 'none';

const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!name || !email || !subject || !message) {
     errorMsg.textContent = 'Please fill in all fields.';
     return;
   }
   if (!emailPattern.test(email)) {
     errorMsg.textContent = 'Please enter a valid email address.';
     return;
   }
   
loading.style.display = 'block';
    setTimeout(() => {
     loading.style.display = 'none';
     errorMsg.style.color = 'green';
     errorMsg.textContent = 'Form submitted successfully!';
     document.getElementById('contactForm').reset();
   }, 1500);
});
