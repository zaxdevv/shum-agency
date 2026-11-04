const form = document.querySelector('.form');
const done = form.querySelector('.form__done');

const rules = {
  name: (v) => v.trim().length >= 2,
  contact: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || /^@[A-Za-z0-9_]{4,32}$/.test(v.trim()),
};

function check(input) {
  const ok = rules[input.name](input.value);
  const error = document.getElementById(`${input.id}-error`);
  input.setAttribute('aria-invalid', String(!ok));
  input.setAttribute('aria-describedby', error.id);
  error.hidden = ok;
  return ok;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Object.keys(rules).map((name) => form.elements[name]);
  const results = fields.map(check);
  const firstBad = fields[results.indexOf(false)];
  if (firstBad) {
    firstBad.focus();
    return;
  }
  form.reset();
  fields.forEach((f) => f.removeAttribute('aria-invalid'));
  done.hidden = false;
});

form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') check(event.target);
});
