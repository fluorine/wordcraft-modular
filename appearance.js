// Apply the saved choice before the document paints. Storage may be unavailable on file URLs.
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let preference = 'system';
try {
  const saved = localStorage.getItem('ribbon-library.appearance');
  if (['light','dark','system'].includes(saved)) preference = saved;
} catch {}
function applyAppearance() {
  const resolved = preference === 'system' ? (systemTheme.matches ? 'dark' : 'light') : preference;
  document.documentElement.dataset.theme = resolved;
}
applyAppearance();
systemTheme.addEventListener('change',applyAppearance);
document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('appearance');
  select.value = preference;
  select.addEventListener('change', () => {
    preference = select.value;
    applyAppearance();
    try { localStorage.setItem('ribbon-library.appearance',preference); } catch {}
  });
});
