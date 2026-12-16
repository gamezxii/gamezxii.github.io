const themeButton = document.querySelector('#theme');
const system = window.matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('theme'); } catch {}

function showTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeButton.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}
showTheme(preference ? preference === 'dark' : system.matches);
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  showTheme(document.documentElement.dataset.theme !== 'dark');
  preference = document.documentElement.dataset.theme;
  try { localStorage.setItem('theme', preference); } catch {}
});
system.addEventListener('change', () => { if (!preference) showTheme(system.matches); });
