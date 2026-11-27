const links = document.querySelector('.links');
document.getElementById('menu').onclick = () => links.classList.toggle('open');

const search = document.getElementById('search');
if (search) {
  search.oninput = () => document.querySelectorAll('.course').forEach(c => {
    c.style.display = c.textContent.toLowerCase().includes(search.value.toLowerCase()) ? '' : 'none';
  });
}

const form = document.getElementById('enquiry');
if (form) {
  form.onsubmit = e => {
    e.preventDefault();
    document.getElementById('msg').textContent = 'Form checked. This is a demo, so nothing was sent.';
    form.reset();
  };
}
