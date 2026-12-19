// Read before CSS paints. Storage may be blocked on local files.
try {
  if (localStorage.getItem('portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
} catch { /* Default to dark. */ }
