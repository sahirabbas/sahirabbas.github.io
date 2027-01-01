{
  const buttons = [...document.querySelectorAll('.tools button')];
  const roles = [...document.querySelectorAll('article[data-t]')];
  const count = document.getElementById('count');

  buttons.forEach(button => button.addEventListener('click', () => {
    const activate = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(item => item.setAttribute('aria-pressed', String(activate && item === button)));
    let visible = 0;
    roles.forEach(role => {
      const matches = !activate || role.dataset.t.includes(`|${button.textContent}|`);
      role.classList.toggle('dim', !matches);
      if (matches) visible++;
    });
    if (count) count.textContent = activate ? `${button.textContent}: ${visible} of ${roles.length} roles` : '';
  }));
}

const form = document.querySelector('form');
if (form) form.addEventListener('submit', async event => {
  event.preventDefault();
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Request failed');
    form.reset();
    status.textContent = 'Your message was accepted by the form service. If I don’t reply, please contact me on LinkedIn.';
  } catch {
    status.textContent = 'The message was not sent. Please try again, or reach me on GitHub.';
  }
  button.disabled = false;
});
