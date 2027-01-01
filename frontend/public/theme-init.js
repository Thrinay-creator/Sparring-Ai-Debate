(function () {
  try {
    var t = localStorage.getItem('sparring_theme') || 'dark';
    var isDark = t === 'system'
      ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
      : (t === 'dark');
    document.documentElement.setAttribute('data-theme', isDark ? 'chamber' : 'chamber-light');
  } catch (e) {}
})();
