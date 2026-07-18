/**
 * GEREJA KRISTEN - Main Website JavaScript
 * DnoCodeX Church Management System
 */

// ===== APP INIT =====
const App = {
  currentPage: 'home',
  currentBlogPost: null,
  currentGalleryFilter: 'Semua',

  init() {
    this.applyTheme();
    this.loadContent();
    this.setupNavigation();
    this.setupScrollEffects();
    this.setupContactForm();
    this.setupBackToTop();
    this.setupModal();
    this.setupScrollAnimations();
    this.checkMaintenanceMode();
    console.log('✅ Website initialized');
  },

  // === THEME ===
  applyTheme() {
    const config = DB.getSiteConfig();
    if (config && config.theme) {
      document.documentElement.setAttribute('data-theme', config.theme);
      // Apply primary colors
      if (config.primaryColor) {
        document.documentElement.style.setProperty('--primary', config.primaryColor);
      }
      if (config.secondaryColor) {
        document.documentElement.style.setProperty('--secondary', config.secondaryColor);
      }
    }
  },

  toggleTheme() {
    const config = DB.getSiteConfig();
    config.theme = config.theme === 'dark' ? 'light' : 'dark';
    DB.setSiteConfig(config);
    this.applyTheme();
    this.updateThemeIcon();
  },

  updateThemeIcon() {
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      const config = DB.getSiteConfig();
      btn.textContent = config.theme === 'dark' ? '☀️' : '🌙';
    }
  },

  // === LOAD CONTENT ===
  loadContent() {
    this.loadHero();
    this.loadAbout();
    this.loadServices();
    this.loadStaff();
    this.loadEvents();
    this.loadSermons();
    this.loadGallery();
    this.loadBlog();
    this.loadContact();
    this.loadFooter();
    this.loadHeader();
    this.loadStats();
    // Observe newly added fade-in elements
    setTimeout(() => this.observeNewElements(), 100);
  },

  loadHeader() {
    const config = DB.getSiteConfig();
    const header = document.querySelector('.header .logo');
    if (header) {
      const logoHtml = config.logo
        ? `<img src="${config.logo}" alt="${config.churchName}" class="logo-img">`
        : `<span style="font-size:1.5rem">✝️</span>`;
      header.innerHTML = `${logoHtml}<span>${config.shortName || config.churchName}</span>`;
    }
    document.title = config.churchName + ' - ' + config.tagline;
    
    // Update theme toggle icon
    this.updateThemeIcon();
  },

  loadHero() {
    const hero = DB.getHero();
    if (!hero) return;
    const section = document.getElementById('home');
    if (!section) return;

    const bgStyle = hero.backgroundImage
      ? `style="background-image: url('${hero.backgroundImage}')"`
      : '';
    const overlayStyle = `style="background: rgba(15,34,64,${hero.overlayOpacity || 0.55})"`;

    section.innerHTML = `
      <div class="hero-bg" ${bgStyle}></div>
      <div class="hero-overlay" ${overlayStyle}></div>
      <div class="container">
        <span class="hero-badge">${DB.getSiteConfig().churchName}</span>
        <h1>${hero.title}</h1>
        <p class="hero-sub">${hero.subtitle}</p>
        <p class="hero-desc">${hero.description}</p>
        <div class="hero-buttons">
          ${hero.btnText ? `<a href="${hero.btnLink || '#services'}" class="btn btn-primary">${hero.btnText} →</a>` : ''}
          ${hero.btn2Text ? `<a href="${hero.btn2Link || '#about'}" class="btn btn-secondary">${hero.btn2Text}</a>` : ''}
        </div>
      </div>
      <div class="hero-scroll">↓</div>
    `;
  },

  loadAbout() {
    const about = DB.getAbout();
    if (!about) return;
    const section = document.querySelector('#about .about-grid');
    if (!section) return;

    section.innerHTML = `
      <div class="about-image">
        ${about.image ? `<img src="${about.image}" alt="${about.title}">` : '⛪'}
      </div>
      <div class="about-content">
        <h3>${about.subtitle || about.title}</h3>
        ${about.content.split('\n').filter(p => p.trim()).map(p => `<p>${p}</p>`).join('')}
        ${about.vision ? `
          <div class="about-vision-mission" style="margin-top:24px">
            <div class="vision-box" style="background:var(--bg-alt);padding:20px;border-radius:var(--radius);border-left:4px solid var(--secondary);margin-bottom:16px">
              <h4 style="color:var(--primary);margin-bottom:8px">🎯 Visi</h4>
              <p>${about.vision}</p>
            </div>
            ${about.mission && about.mission.length ? `
              <div class="mission-box" style="background:var(--bg-alt);padding:20px;border-radius:var(--radius);border-left:4px solid var(--primary)">
                <h4 style="color:var(--primary);margin-bottom:8px">📋 Misi</h4>
                <ul style="padding-left:20px">
                  ${about.mission.map(m => `<li style="margin-bottom:6px">${m}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  },

  loadStats() {
    const stats = DB.getStatistics();
    if (!stats) return;
    const container = document.querySelector('.about-stats');
    if (!container) return;

    const items = [
      { num: stats.members || 0, label: 'Jemaat' },
      { num: stats.weeklyAttendance || 0, label: 'Hadir/Minggu' },
      { num: stats.ministries || 0, label: 'Pelayanan' },
      { num: stats.yearsActive || 0, label: 'Tahun Melayani' }
    ];

    container.innerHTML = items.map(item => `
      <div class="stat-item">
        <span class="stat-number" data-target="${item.num}">0</span>
        <span class="stat-label">${item.label}</span>
      </div>
    `).join('');

    // Animate numbers
    this.animateStats();
  },

  animateStats() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      if (target === 0) return;
      const increment = target / 50;
      let current = 0;
      const update = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };
      update();
    });
  },

  loadServices() {
    const services = DB.getServices();
    if (!services) return;
    const container = document.querySelector('#services .services-grid');
    if (!container) return;

    container.innerHTML = (services.schedules || []).map(s => `
      <div class="service-card fade-in">
        <div class="service-day">${s.day}</div>
        <h3 class="service-name">${s.name}</h3>
        <div class="service-time">🕐 ${s.time}</div>
        <p class="service-desc">${s.description || ''}</p>
      </div>
    `).join('');
  },

  loadStaff() {
    const about = DB.getAbout();
    if (!about) return;
    const container = document.querySelector('.staff-grid');
    if (!container) return;

    container.innerHTML = (about.staff || []).map(s => `
      <div class="staff-card fade-in">
        <div class="staff-photo">
          ${s.photo ? `<img src="${s.photo}" alt="${s.name}">` : '👤'}
        </div>
        <h4>${s.name}</h4>
        <div class="staff-role">${s.role}</div>
        <p class="staff-bio">${s.bio || ''}</p>
      </div>
    `).join('');
  },

  loadEvents() {
    const events = DB.getEvents();
    if (!events) return;
    const container = document.querySelector('#events .events-grid');
    if (!container) return;

    container.innerHTML = (events.items || []).map(e => {
      const dateObj = new Date(e.date);
      const formattedDate = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      return `
      <div class="event-card fade-in">
        <div class="event-image">
          ${e.image ? `<img src="${e.image}" alt="${e.title}">` : '📅'}
        </div>
        <div class="event-body">
          ${e.category ? `<span class="event-badge">${e.category}</span>` : ''}
          <h3>${e.title}</h3>
          <div class="event-meta">
            <span>📅 ${formattedDate}</span>
            <span>🕐 ${e.time || ''}</span>
            <span>📍 ${e.location || ''}</span>
          </div>
          <p class="event-desc">${e.description || ''}</p>
          ${e.registrationLink ? `<a href="${e.registrationLink}" class="btn btn-primary btn-sm">Daftar →</a>` : ''}
        </div>
      </div>`;
    }).join('');
  },

  loadSermons() {
    const sermons = DB.getSermons();
    if (!sermons) return;
    const container = document.querySelector('#sermons .sermons-grid');
    if (!container) return;

    container.innerHTML = (sermons.items || []).map(s => {
      const dateObj = new Date(s.date);
      const formattedDate = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      return `
      <div class="sermon-card fade-in">
        <div class="sermon-image">
          ${s.image ? `<img src="${s.image}" alt="${s.title}">` : ''}
        </div>
        <div class="sermon-body">
          <div class="sermon-date">${formattedDate}</div>
          <h3>${s.title}</h3>
          <div class="sermon-preacher">👤 ${s.preacher || ''}</div>
          ${s.bibleVerse ? `<div class="sermon-verse">📖 ${s.bibleVerse}</div>` : ''}
          <p class="sermon-desc">${s.description || ''}</p>
          <div style="margin-top:12px;display:flex;gap:8px">
            ${s.videoUrl ? `<a href="${s.videoUrl}" class="btn btn-primary btn-sm" target="_blank">▶ Tonton</a>` : ''}
            ${s.audioUrl ? `<a href="${s.audioUrl}" class="btn btn-outline btn-sm" target="_blank">🎧 Dengarkan</a>` : ''}
          </div>
        </div>
      </div>`;
    }).join('');
  },

  loadGallery() {
    const gallery = DB.getGallery();
    if (!gallery) return;
    
    const filters = document.querySelector('.gallery-filters');
    if (filters) {
      filters.innerHTML = (gallery.categories || ['Semua']).map(c => `
        <button class="gallery-filter ${c === 'Semua' ? 'active' : ''}" data-category="${c}">${c}</button>
      `).join('');

      filters.addEventListener('click', e => {
        const btn = e.target.closest('.gallery-filter');
        if (!btn) return;
        document.querySelectorAll('.gallery-filter').forEach(f => f.classList.remove('active'));
        btn.classList.add('active');
        this.currentGalleryFilter = btn.dataset.category;
        this.renderGalleryItems(gallery);
      });
    }

    const container = document.querySelector('.gallery-grid');
    if (container) this.renderGalleryItems(gallery);
  },

  renderGalleryItems(gallery) {
    const container = document.querySelector('.gallery-grid');
    if (!container) return;

    const filtered = this.currentGalleryFilter === 'Semua'
      ? (gallery.items || [])
      : (gallery.items || []).filter(i => i.category === this.currentGalleryFilter);

    container.innerHTML = filtered.map(item => `
      <div class="gallery-item fade-in" data-id="${item.id}">
        ${item.image ? `<img src="${item.image}" alt="${item.title}">` : `<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem">🖼️</div>`}
        <div class="gallery-overlay">
          <div>
            <h4>${item.title}</h4>
            <p>${item.description || ''}</p>
          </div>
        </div>
      </div>
    `).join('');
  },

  loadBlog() {
    const blog = DB.getBlog();
    if (!blog) return;
    const container = document.querySelector('#blog .blog-grid');
    if (!container) return;

    container.innerHTML = (blog.items || []).map(b => {
      const dateObj = new Date(b.date);
      const formattedDate = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      return `
      <div class="blog-card fade-in" data-id="${b.id}">
        <div class="blog-image">
          ${b.image ? `<img src="${b.image}" alt="${b.title}">` : '📖'}
        </div>
        <div class="blog-body">
          <div class="blog-meta">
            <span>${formattedDate}</span>
            ${b.category ? `<span class="blog-category">${b.category}</span>` : ''}
          </div>
          <h3>${b.title}</h3>
          <div style="font-size:0.85rem;color:var(--text-light);margin-bottom:8px">👤 ${b.author || ''}</div>
          <p class="blog-excerpt">${b.excerpt || ''}</p>
          <a href="#" class="blog-readmore" data-id="${b.id}">Baca Selengkapnya →</a>
        </div>
      </div>`;
    }).join('');

    // Blog click handler
    container.addEventListener('click', e => {
      const readMore = e.target.closest('.blog-readmore');
      if (readMore) {
        e.preventDefault();
        const id = parseInt(readMore.dataset.id);
        this.openBlogPost(id);
      }
    });
  },

  openBlogPost(id) {
    const blog = DB.getBlog();
    const post = (blog.items || []).find(i => i.id === id);
    if (!post) return;

    const dateObj = new Date(post.date);
    const formattedDate = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    const content = `
      ${post.image ? `<img src="${post.image}" alt="${post.title}">` : ''}
      <h2>${post.title}</h2>
      <div class="modal-meta">
        👤 ${post.author || ''} | 📅 ${formattedDate} | ${post.category ? `🏷️ ${post.category}` : ''}
      </div>
      <div class="modal-content">
        ${post.content ? post.content.split('\n').map(p => p.trim() ? `<p>${p}</p>` : '<br>').join('') : post.excerpt || ''}
      </div>
    `;

    this.showModal(post.title, content);
  },

  loadContact() {
    const contact = DB.getContact();
    if (!contact) return;

    // Contact info
    const infoSection = document.querySelector('.contact-info');
    if (infoSection) {
      infoSection.innerHTML = `
        <h3>${contact.title || 'Hubungi Kami'}</h3>
        <p>${contact.subtitle || ''}</p>
        <div class="contact-details">
          <div class="contact-item">
            <div class="contact-icon">📍</div>
            <div>
              <h4>Alamat</h4>
              <p>${contact.address || ''}</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon">📞</div>
            <div>
              <h4>Telepon</h4>
              <p>${contact.phone || ''}</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon">📧</div>
            <div>
              <h4>Email</h4>
              <p>${contact.email || ''}</p>
            </div>
          </div>
          <div class="contact-item">
            <div class="contact-icon">💬</div>
            <div>
              <h4>WhatsApp</h4>
              <p>${contact.whatsapp ? `<a href="https://wa.me/${contact.whatsapp}" target="_blank">+${contact.whatsapp}</a>` : ''}</p>
            </div>
          </div>
        </div>
        <div style="margin-top:16px">
          <h4 style="margin-bottom:12px">Jam Operasional</h4>
          ${(contact.operatingHours || []).map(h => `
            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:0.9rem">
              <span>${h.day}</span>
              <span>${h.hours}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Map
    const mapContainer = document.querySelector('.map-container iframe');
    if (mapContainer && contact.mapEmbed) {
      mapContainer.src = contact.mapEmbed;
    }
  },

  loadFooter() {
    const config = DB.getSiteConfig();
    const contact = DB.getContact();

    const footer = document.querySelector('.footer');
    if (!footer) return;

    // Update social links
    const socialContainer = footer.querySelector('.footer-social');
    if (socialContainer && config.socialMedia) {
      socialContainer.innerHTML = Object.entries(config.socialMedia).map(([platform, url]) => {
        const icons = { facebook: '📘', instagram: '📸', youtube: '▶️', whatsapp: '💬', twitter: '🐦' };
        return url ? `<a href="${url}" target="_blank" title="${platform}">${icons[platform] || '🔗'}</a>` : '';
      }).join('');
    }

    // Update hours in footer
    const hoursList = footer.querySelector('.footer-hours');
    if (hoursList && contact.operatingHours) {
      hoursList.innerHTML = contact.operatingHours.map(h => `
        <li><span>${h.day}</span><span>${h.hours}</span></li>
      `).join('');
    }

    // Copyright year
    const yearSpan = footer.querySelector('.footer-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
  },

  // === NAVIGATION ===
  setupNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (toggle && navList) {
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navList.classList.toggle('open');
      });

      // Close on link click
      navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          toggle.classList.remove('active');
          navList.classList.remove('open');
        });
      });
    }

    // Active nav highlight on scroll
    window.addEventListener('scroll', () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });
      navList.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    });
  },

  setupScrollEffects() {
    let lastScroll = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      
      // Header shadow
      header.classList.toggle('scrolled', currentScroll > 50);
      
      lastScroll = currentScroll;
    });
  },

  // === CONTACT FORM ===
  setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = {
        name: form.name.value,
        email: form.email.value,
        phone: form.phone?.value || '',
        subject: form.subject.value,
        message: form.message.value
      };

      if (!data.name || !data.email || !data.message) {
        this.showToast('Mohon isi semua field yang wajib', 'error');
        return;
      }

      DB.addMessage(data);
      this.showToast('Pesan Anda telah terkirim! Terima kasih 🙏', 'success');
      form.reset();
    });
  },

  // === BACK TO TOP ===
  setupBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  // === MODAL ===
  setupModal() {
    const overlay = document.querySelector('.modal-overlay');
    const close = document.querySelector('.modal-close');
    
    if (overlay && close) {
      close.addEventListener('click', () => overlay.classList.remove('active'));
      overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    }
  },

  showModal(title, contentHtml) {
    const overlay = document.querySelector('.modal-overlay');
    const modalTitle = document.querySelector('.modal-title');
    const modalBody = document.querySelector('.modal-body');
    
    if (overlay && modalBody) {
      if (modalTitle) modalTitle.textContent = title;
      modalBody.innerHTML = contentHtml;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  // === SCROLL ANIMATIONS ===
  setupScrollAnimations() {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
      this._observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this._observer.unobserve(entry.target);
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      // Observe all reveal elements
            document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        this._observer.observe(el);
      });
    
      // Also observe legacy fade-in for backward compatibility
      document.querySelectorAll('.fade-in').forEach(el => this._observer.observe(el));
    },

    // Call after dynamic content is loaded to observe new elements
    observeNewElements() {
      if (this._observer) {
        document.querySelectorAll('.reveal:not(.observed), .reveal-left:not(.observed), .reveal-right:not(.observed), .reveal-scale:not(.observed), .fade-in:not(.observed)').forEach(el => {
          this._observer.observe(el);
          el.classList.add('observed');
        });
      }
    },

  // === TOAST ===
  showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // === MAINTENANCE ===
  checkMaintenanceMode() {
    const config = DB.getSiteConfig();
    if (config.maintenanceMode && !window.location.href.includes('admin')) {
      const overlay = document.createElement('div');
      overlay.className = 'maintenance-overlay';
      overlay.innerHTML = `
        <h1>🔧 Sedang Dalam Perbaikan</h1>
        <p>Website sedang dalam perawatan. Silakan datang kembali nanti. Terima kasih atas pengertian Anda.</p>
      `;
      document.body.appendChild(overlay);
    }
  }
};

// === INIT ON DOM READY ===
document.addEventListener('DOMContentLoaded', () => App.init());
