// nav.js — single source of truth for navigation and footer
// To update nav across all pages, edit only this file.

const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.getElementById('nav-placeholder').innerHTML = `
<nav class="site-nav">
  <div class="nav-inner">
    <a href="/" class="nav-logo">
      <img src="/img/mgfr-logo.png" alt="Mount Gilead Friends Retreat" class="nav-logo-img">
      <span class="nav-logo-text">Mount Gilead Friends</span>
    </a>
    <ul class="nav-links">
      <li><a href="/projects.html" ${currentPage === 'projects.html' ? 'class="active"' : ''}>Projects</a></li>
      <li><a href="/events.html" ${currentPage === 'events.html' ? 'class="active"' : ''}>Events</a></li>
      <li><a href="/contact.html" ${currentPage === 'contact.html' ? 'class="active"' : ''}>Contact</a></li>
    </ul>
    <a href="/contact.html" class="btn btn-primary nav-cta">Offer to Help</a>
  </div>
</nav>
`;

document.getElementById('footer-placeholder').innerHTML = `
<footer class="site-footer">
  <div class="footer-inner">
    <p class="footer-name">Mount Gilead Friends Retreat</p>
    <p class="footer-location">Bloomington, Indiana</p>
    <nav class="footer-nav">
      <a href="/projects.html">Projects</a>
      <a href="/events.html">Events</a>
      <a href="/contact.html">Contact</a>
    </nav>
    <p class="footer-legal">A Quaker nonprofit. Visits by coordination.</p>
  </div>
</footer>
`;
