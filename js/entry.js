// GitHub Pages 上的入场交互。密码仅用于页面流程。
const ENTRY_PASSWORD = '520520';
const screen = document.getElementById('entryScreen');
const form = document.getElementById('entryForm');
const password = document.getElementById('entryPassword');
const error = document.getElementById('entryError');
const letter = document.getElementById('entryLetter');
const openTreeButton = document.getElementById('openTreeBtn');
const loadStatus = document.getElementById('entryLoadStatus');
const experience = document.getElementById('treeExperience');

password.addEventListener('input', () => {
  error.textContent = '';
  password.removeAttribute('aria-invalid');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (password.value !== ENTRY_PASSWORD) {
    error.textContent = '密码不对，请再试一次。';
    password.setAttribute('aria-invalid', 'true');
    password.focus();
    password.select();
    return;
  }

  password.value = '';
  form.hidden = true;
  letter.hidden = false;
  document.getElementById('letterTitle').focus();
});

openTreeButton.addEventListener('click', async () => {
  openTreeButton.disabled = true;
  loadStatus.textContent = '正在点亮圣诞树…';
  try {
    await import('./interact.js');
    screen.hidden = true;
    experience.hidden = false;
    experience.focus();
  } catch (err) {
    console.error('Unable to start the Christmas tree', err);
    loadStatus.textContent = '圣诞树没能加载，请刷新页面后重试。';
  }
});
