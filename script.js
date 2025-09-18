 // Part 2: Theme Toggle
const toggleBtn = document.getElementById('toggleTheme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Part 2: Counter
let count = 0;
const countSpan = document.getElementById('count');
document.getElementById('increment').addEventListener('click', () => {
  count++;
  countSpan.textContent = count;
});

// Part 3: Form Validation
const form = document.getElementById('myForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const msg = document.getElementById('formMsg');

  if (name === '' || email === '' || password === '') {
    msg.textContent = 'All fields are required!';
    msg.style.color = 'red';
  } else if (!email.includes('@')) {
    msg.textContent = 'Enter a valid email!';
    msg.style.color = 'red';
  } else if (password.length < 6) {
    msg.textContent = 'Password must be at least 6 characters!';
    msg.style.color = 'red';
  } else {
    msg.textContent = 'Form submitted successfully!';
    msg.style.color = 'green';
    form.reset();
  }
});