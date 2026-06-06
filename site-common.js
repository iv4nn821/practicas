/**
 * site-common.js
 * Autor: Caleb Ivan González Hernández — 4B Vespertino
 * Proyecto: Portafolio Web Multimedia 2026
 *
 * Inyecta el botón "Volver al Inicio" en todas las páginas del sitio.
 */

(function () {
  // Only inject if not already on index
  if (
    window.location.pathname.endsWith('index.html') ||
    window.location.pathname === '/' ||
    window.location.pathname.endsWith('/')
  ) return;

  // --- Styles ---
  const style = document.createElement('style');
  style.textContent = `
    #back-home-btn {
      position: fixed;
      bottom: 28px;
      left: 24px;
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(180deg, #1a0505 0%, #0d0303 100%);
      color: #c8bfa8;
      border: 1px solid #8b0000;
      border-bottom: 3px solid #5a0000;
      font-family: 'Oswald', 'Impact', Arial, sans-serif;
      font-weight: 600;
      font-size: 0.82rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      text-decoration: none;
      padding: 10px 18px;
      box-shadow: 3px 3px 10px rgba(0,0,0,0.7);
      transition: all 0.22s;
    }
    #back-home-btn:hover {
      background: linear-gradient(180deg, #3a0a0a 0%, #1a0505 100%);
      color: #ff6666;
      border-color: #cc1111;
      text-shadow: 0 0 8px rgba(255,100,100,0.5);
      transform: translateY(-3px);
      box-shadow: 3px 6px 14px rgba(0,0,0,0.8), 0 0 8px rgba(139,0,0,0.3);
    }
    #back-home-btn:active {
      transform: translateY(1px);
      border-bottom-width: 1px;
    }
    #back-home-btn .btn-arrow {
      font-size: 1rem;
      transition: transform 0.2s;
    }
    #back-home-btn:hover .btn-arrow {
      transform: translateX(-4px);
    }
  `;
  document.head.appendChild(style);

  // --- Button ---
  const btn = document.createElement('a');
  btn.id = 'back-home-btn';
  btn.href = 'index.html';
  btn.innerHTML = '<span class="btn-arrow">&#9664;</span> Inicio';
  btn.title = 'Volver al portafolio principal';

  document.body.appendChild(btn);

  // --- Console watermark ---
  console.log(
    '%c Caleb Ivan González Hernández — 4B Vespertino © 2026 ',
    'background:#0d0305;color:#cc1111;font-family:monospace;font-size:13px;padding:6px 12px;border:1px solid #8b0000;'
  );
})();
