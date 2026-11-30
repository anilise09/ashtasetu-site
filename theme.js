// Loaded in every page's head before anything paints: the visitor's dark/light choice (one word, kept in this
// browser only) is applied at once, so a dark page never flashes light. The switch itself is in script.js.
try { if (localStorage.getItem('ashtasetu-theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); } catch (e) { /* storage is off: the page stays light */ }
