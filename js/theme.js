/* Light / dark theme. Loaded in <head> so the page never flashes the wrong theme. */
(() => {
  const KEY = 'castle-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, value); } catch { /* storage blocked */ } };

  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelector('#themeToggle')?.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  root.classList.add('js');
  const saved = read();
  apply(saved === 'dark' || saved === 'light' ? saved : (system.matches ? 'dark' : 'light'));

  // Follow the system until the visitor makes a choice.
  system.addEventListener?.('change', (event) => {
    if (!read()) apply(event.matches ? 'dark' : 'light');
  });

  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.querySelector('#themeToggle').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      save(next);
    });
  });
})();
