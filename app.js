(function () {
  // Tema yönetimi (kayıtlı tercih veya sistem tercihi)
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const themeLabel = themeToggle?.querySelector('.theme-label');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeIcon && themeLabel) {
      if (theme === 'dark') {
        themeIcon.textContent = '☀️';
        themeLabel.textContent = 'Açık Tema';
      } else {
        themeIcon.textContent = '🌙';
        themeLabel.textContent = 'Koyu Tema';
      }
    }
  }

  const savedTheme = localStorage.getItem('bootcamp-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('bootcamp-theme', nextTheme);
  });

  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const jumpButtons = document.querySelectorAll('.jump-btn');

  function activateTab(tabId, updateHash = true) {
    const targetPanel = document.getElementById(`tab-${tabId}`);
    if (!targetPanel) return;

    tabButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });

    if (updateHash) {
      history.replaceState(null, '', `#${tabId}`);
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
      if (window.scrollY > 140) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // URL hash ile doğrudan sekme açma (#windows, #macos, #linux, #github, #ayarlar)
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    activateTab(initialHash, false);
  }

  // Tek tıkla komut kopyalama
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = btn.closest('.code-box')?.querySelector('code');
      if (!codeEl) return;

      try {
        await navigator.clipboard.writeText(codeEl.textContent.trim());
        const original = btn.textContent;
        btn.textContent = 'Kopyalandı ✓';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1600);
      } catch {
        btn.textContent = 'Seçip kopyalayın';
      }
    });
  });

  // Görsel henüz eklenmemişse kırık ikon yerine temiz yer tutucu göster
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.shot-box').forEach((figure) => {
    const img = figure.querySelector('img');
    const filePath = figure.dataset.file;
    const caption = figure.querySelector('figcaption')?.textContent || '';

    img.addEventListener('error', () => {
      img.style.display = 'none';
      if (figure.querySelector('.shot-placeholder')) return;

      const placeholder = document.createElement('div');
      placeholder.className = 'shot-placeholder';
      placeholder.innerHTML = `<strong>Görsel Alanı (${caption})</strong><span>Ekran görüntüsünü <code>docs/${filePath}</code> olarak kaydettiğinizde burada otomatik görünecektir.</span>`;
      figure.insertBefore(placeholder, img);
    });

    img.addEventListener('click', () => {
      if (img.style.display === 'none') return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
})();
