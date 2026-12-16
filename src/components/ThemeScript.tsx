const script = `
try {
  var raw = localStorage.getItem('financebro:theme');
  var t = raw ? JSON.parse(raw) : 'light';
  if (t === 'dark') document.documentElement.classList.add('dark');
  var g = localStorage.getItem('financebro:glossary');
  document.documentElement.dataset.glossary = g === null ? 'true' : String(JSON.parse(g));
} catch (e) {}
`;

/** Applies stored preferences before first paint to avoid a theme flash. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
