// ═══════════════════════════════════════════════════════════
//  NATEMBEA EXPEDITIONS — CINEMATIC APP
// ═══════════════════════════════════════════════════════════
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function stars(n) {
  return Array.from({ length: 5 }, (_, i) =>
    `<svg width="13" height="13" viewBox="0 0 24 24" fill="${i < n ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`
  ).join('');
}

const checkSVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
const waIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.137.565 4.147 1.547 5.887L0 24l6.282-1.519A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.811 9.811 0 01-5.004-1.369l-.36-.213-3.729.902.938-3.628-.234-.374A9.817 9.817 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>`;

// ── NAV ────────────────────────────────────────────────────
function renderNav() {
  const b = DATA.brand;
  $('#navbar').innerHTML = `
    <a class="nav-logo" href="#hero" aria-label="Natembea home">
      <span class="nav-logo-text">Natembea<span>.</span></span>
    </a>
    <ul class="nav-links" id="navLinks">
      ${DATA.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
      <li><a href="#contact" class="nav-cta">Book Now</a></li>
    </ul>
    <button class="nav-hamburger" id="hamburger" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  `;

  const mob = document.createElement('div');
  mob.className = 'nav-mobile'; mob.id = 'mobileMenu';
  mob.innerHTML = `
    <button class="nav-mobile-close" id="mobileClose" aria-label="Close">✕</button>
    ${DATA.nav.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
    <a href="#contact" style="color:var(--gold)">Book an Expedition</a>
  `;
  document.body.appendChild(mob);

  $('#hamburger').addEventListener('click', () => mob.classList.add('open'));
  $('#mobileClose').addEventListener('click', () => mob.classList.remove('open'));
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));

  window.addEventListener('scroll', () => {
    $('#navbar').classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── HERO ───────────────────────────────────────────────────
function renderHero() {
  const b = DATA.brand;
  // Animate title word by word
  const titleWords = b.tagline.replace('\n', ' ').split(' ');
  const titleHTML = titleWords.map((w, i) =>
    `<span class="word" style="animation-delay:${0.3 + i * 0.08}s">${w}</span>`
  ).join(' ');

  $('#hero').innerHTML = `
    <div class="hero-bg" id="heroBg" style="background-image:url('${DATA.heroImage}')"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-left">
        <p class="hero-eyebrow">Kenya's Premier Expedition Company</p>
        <h1 class="hero-title">${titleHTML}</h1>
        <p class="hero-sub">Handcrafted safaris, beach escapes, and cultural expeditions — designed by people who know every watering hole, reef, and rooftop in Kenya.</p>
        <div class="hero-actions">
          <a href="#destinations" class="btn btn-gold">Explore Destinations</a>
          <a href="https://wa.me/${b.whatsapp}?text=Hi%20Natembea!%20I%27d%20love%20to%20plan%20an%20expedition."
             target="_blank" rel="noopener" class="btn btn-outline-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0">${waIcon.replace(/.*?(<path.*?<\/path>).*/, '$1').replace('<svg viewBox="0 0 24 24" fill="currentColor">', '').replace('</svg>','')}</svg>
            WhatsApp Us
          </a>
        </div>
      </div>
      <div class="hero-stats-side">
        ${DATA.heroStats.map(s => `
          <div class="hero-stat">
            <div class="hero-stat-num">${s.num}</div>
            <div class="hero-stat-label">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="hero-scroll">
      <div class="hero-scroll-line"></div>
      <span>Scroll</span>
    </div>
  `;

  setTimeout(() => { const bg = $('#heroBg'); if (bg) bg.classList.add('loaded'); }, 120);
}

// ── TRUST MARQUEE ──────────────────────────────────────────
function renderTrustBar() {
  const items = [
    'Curated Safari & Beach Packages',
    'Expert Local Guides',
    '100% Locally Operated',
    'Free Itinerary Planning',
    '24/7 On-Trip Support',
    'Handcrafted Expeditions',
    'Bespoke Private Journeys',
    '2,400+ Happy Travellers',
  ];
  const html = items.map(t => `
    <div class="marquee-item">
      ${checkSVG}<span>${t}</span>
    </div>
  `).join('');
  // Duplicate for seamless loop
  $('#trust-bar').innerHTML = `<div class="marquee-track">${html}${html}</div>`;
}

// ── HOME INTRO ─────────────────────────────────────────────
function renderHomeIntro() {
  $('#home-intro').innerHTML = `
    <div class="intro-layout">
      <div class="intro-text-side reveal reveal-left">
        <p class="intro-label">About Natembea</p>
        <h2 class="intro-heading">Born in Kenya.<br>Built for Explorers.</h2>
        <p class="intro-body">
          "Natembea" means <em>I travel</em> in Swahili. We are a team of passionate local experts who plan every expedition from the ground up — not from a catalogue, but from years of living these landscapes.
        </p>
        <a href="#destinations" class="btn btn-navy">View All Destinations →</a>
      </div>
      <div class="intro-cards-side">
        <div class="intro-tile reveal delay-1">
          <div class="intro-tile-icon">🦁</div>
          <div class="intro-tile-title">Safari Adventures</div>
          <div class="intro-tile-text">Track the Big Five across Kenya's iconic reserves with senior Maasai guides.</div>
        </div>
        <div class="intro-tile reveal delay-2">
          <div class="intro-tile-icon">🏖️</div>
          <div class="intro-tile-title">Beach Escapes</div>
          <div class="intro-tile-text">Pristine Indian Ocean coastline from Diani to Lamu, curated for every pace.</div>
        </div>
        <div class="intro-tile reveal delay-3">
          <div class="intro-tile-icon">✈️</div>
          <div class="intro-tile-title">Flight & Transfers</div>
          <div class="intro-tile-text">Seamless packages combining flights, lodges, and expert local knowledge.</div>
        </div>
        <div class="intro-tile reveal delay-4">
          <div class="intro-tile-icon">🎯</div>
          <div class="intro-tile-title">Custom Itineraries</div>
          <div class="intro-tile-text">Bespoke journeys tailored to your desires, pace, and budget — no compromise.</div>
        </div>
      </div>
    </div>
  `;
}

// ── TOURS (horizontal drag-scroll) ─────────────────────────
function renderTours() {
  $('#tours').innerHTML = `
    <div class="tours-head">
      <div class="tours-head-left reveal">
        <p class="tours-eyebrow">Signature Journeys</p>
        <h2 class="tours-heading">Choose Your Adventure</h2>
      </div>
      <div class="tours-scroll-hint reveal delay-2">
        <span>Drag to explore</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </div>
    </div>
    <div class="tours-track-wrapper" id="toursWrapper">
      <div class="tours-track">
        ${DATA.tours.map(t => `
          <div class="tour-card">
            <div class="tour-img-wrap">
              <img src="${t.image}" alt="${t.name}" loading="lazy" />
              <span class="tour-badge">${t.badge}</span>
            </div>
            <div class="tour-body">
              <p class="tour-tagline">${t.tagline}</p>
              <h3 class="tour-name">${t.name}</h3>
              <p class="tour-desc">${t.desc}</p>
              <ul class="tour-highlights">
                ${t.highlights.map(h => `<li>${h}</li>`).join('')}
              </ul>
              <div class="tour-footer">
                <span class="tour-price">${t.price}</span>
                <span class="tour-duration">${t.duration}</span>
              </div>
              <a href="#contact" class="tour-cta" data-tour="${t.name}">Enquire About This Tour</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Drag scroll
  const wrapper = $('#toursWrapper');
  let isDown = false, startX, scrollLeft;
  wrapper.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - wrapper.offsetLeft; scrollLeft = wrapper.scrollLeft; wrapper.style.userSelect = 'none'; });
  wrapper.addEventListener('mouseleave', () => { isDown = false; });
  wrapper.addEventListener('mouseup', () => { isDown = false; wrapper.style.userSelect = ''; });
  wrapper.addEventListener('mousemove', e => {
    if (!isDown) return; e.preventDefault();
    const x = e.pageX - wrapper.offsetLeft;
    wrapper.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });

  $$('.tour-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const sel = $('#tourSelect');
      if (sel) {
        const opt = Array.from(sel.options).find(o => o.text === btn.dataset.tour);
        if (opt) sel.value = opt.value;
      }
    });
  });
}

// ── ANIMAL STRIP ───────────────────────────────────────────
function renderAnimalStrip() {
  const animals = [
    { name: "Giraffe",           region: "Maasai Mara", image: "assets/1740451.jpg" },
    { name: "African Elephant",  region: "Tsavo East",  image: "assets/1740446.jpg" },
    { name: "White Rhino",       region: "Ol Pejeta",   image: "assets/1740452.jpg" },
    { name: "Zebra Herds",       region: "Maasai Mara", image: "assets/1740441.jpg" },
    { name: "Hippo & Flamingos", region: "Lake Nakuru", image: "assets/1740461.jpg" },
    { name: "Buffalo & Birds",   region: "Lake Nakuru", image: "assets/1740458.jpg" },
    { name: "Waterbuck",         region: "Naivasha",    image: "assets/1740457.webp" },
    { name: "Rhino & Baby",      region: "Lake Nakuru", image: "assets/1740453.jpg" },
  ];
  $('#animals').innerHTML = `
    <div class="animals-header reveal">
      <p class="animals-label">Kenya's Big Five & Beyond</p>
      <h2 class="animals-heading">Wildlife You'll Encounter</h2>
    </div>
    <div class="animals-scroll">
      <div class="animals-strip">
        ${animals.map(a => `
          <div class="animal-tile">
            <img src="${a.image}" alt="${a.name}" loading="lazy" />
            <div class="animal-tile-overlay">
              <div class="animal-tile-name">${a.name}</div>
              <div class="animal-tile-region">${a.region}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── DESTINATIONS ───────────────────────────────────────────
function renderDestinations() {
  function destCards(dests) {
    return dests.map((d, i) => `
      <div class="dest-card reveal delay-${(i % 5) + 1}">
        <img src="${d.image}" alt="${d.name}" loading="lazy" />
        <div class="dest-overlay">
          <div class="dest-name">${d.name}</div>
          <div class="dest-tag">${d.tag}</div>
        </div>
      </div>
    `).join('');
  }

  $('#destinations').innerHTML = `
    <div class="dest-header">
      <p class="dest-label reveal">Where We Go</p>
      <h2 class="dest-heading reveal delay-1">Kenya's Finest Places</h2>
      <div class="dest-tabs reveal delay-2">
        <button class="dest-tab active" data-tab="safari">🦁 Safari</button>
        <button class="dest-tab" data-tab="beach">🏖️ Beach</button>
      </div>
    </div>
    <div class="dest-grid" id="dest-safari">${destCards(DATA.safariDests)}</div>
    <div class="dest-grid dest-hidden" id="dest-beach">${destCards(DATA.beachDests)}</div>
  `;

  $$('.dest-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.dest-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const w = tab.dataset.tab;
      $('#dest-safari').classList.toggle('dest-hidden', w !== 'safari');
      $('#dest-beach').classList.toggle('dest-hidden', w !== 'beach');
    });
  });
}

// ── SPECIAL OFFERS ─────────────────────────────────────────
function renderOffers() {
  $('#offers').innerHTML = `
    <div class="offers-header">
      <p class="offers-label reveal">Exclusive Deals</p>
      <h2 class="offers-heading reveal delay-1">Special Offers</h2>
    </div>
    <div class="offers-track-wrapper" id="offersWrapper">
      <div class="offers-track">
        ${DATA.offers.map(o => `
          <div class="offer-card">
            <div class="offer-img-wrap">
              <img src="${o.image}" alt="${o.title}" loading="lazy" />
              <span class="offer-badge ${o.badgeClass}">${o.badge}</span>
              ${o.saving ? `<span class="offer-saving">${o.saving}</span>` : ''}
            </div>
            <div class="offer-body">
              <h3 class="offer-title">${o.title}</h3>
              <p class="offer-desc">${o.desc}</p>
              <div class="offer-tags">
                ${o.tags.map(t => `<span class="offer-tag">${t}</span>`).join('')}
              </div>
              <div class="offer-pricing">
                ${o.original ? `<span class="offer-original">${o.original}</span>` : ''}
                <span class="offer-price">${o.price}</span>
                <span class="offer-duration">${o.duration}</span>
              </div>
              <div class="offer-expires">${o.expires}</div>
              <a href="#contact" class="offer-cta" data-offer="${o.title}">Claim This Offer →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Drag scroll
  const wrapper = $('#offersWrapper');
  let isDown = false, startX, scrollLeft;
  wrapper.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - wrapper.offsetLeft; scrollLeft = wrapper.scrollLeft; wrapper.style.userSelect = 'none'; });
  wrapper.addEventListener('mouseleave', () => { isDown = false; });
  wrapper.addEventListener('mouseup', () => { isDown = false; wrapper.style.userSelect = ''; });
  wrapper.addEventListener('mousemove', e => {
    if (!isDown) return; e.preventDefault();
    wrapper.scrollLeft = scrollLeft - (e.pageX - wrapper.offsetLeft - startX) * 1.2;
  });

  $$('[data-offer]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = $('#message');
      if (msg) msg.value = `I'm interested in the "${btn.dataset.offer}". Please send details.`;
    });
  });
}

// ── BLOG ───────────────────────────────────────────────────
function renderBlog() {
  const [featured, ...rest] = DATA.blog;
  $('#blog').innerHTML = `
    <div class="blog-inner">
      <div class="blog-header">
        <p class="blog-label reveal">Travel Journal</p>
        <h2 class="blog-heading reveal delay-1">From the Field</h2>
      </div>
      <div class="blog-featured reveal">
        <div class="blog-featured-img">
          <img src="${featured.image}" alt="${featured.title}" loading="lazy" />
          <span class="blog-category">${featured.category}</span>
        </div>
        <div class="blog-featured-body">
          <p class="blog-meta">${featured.date} · ${featured.readTime}</p>
          <h3 class="blog-featured-title">${featured.title}</h3>
          <p class="blog-featured-excerpt">${featured.excerpt}</p>
          <a href="#contact" class="btn btn-navy" style="margin-top:4px">Read More →</a>
        </div>
      </div>
      <div class="blog-grid">
        ${rest.map((p, i) => `
          <div class="blog-card reveal delay-${(i % 3) + 1}">
            <div class="blog-card-img">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <span class="blog-category">${p.category}</span>
            </div>
            <div class="blog-card-body">
              <p class="blog-meta">${p.date} · ${p.readTime}</p>
              <h3 class="blog-card-title">${p.title}</h3>
              <p class="blog-card-excerpt">${p.excerpt}</p>
              <a href="#contact" class="blog-read-more">Read Article →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── ABOUT ──────────────────────────────────────────────────
function renderAbout() {
  const a = DATA.about;
  $('#about').innerHTML = `
    <div class="about-split">
      <div class="about-img-side reveal-left">
        <img src="${a.image}" alt="Kenya safari landscape" loading="lazy" />
        <div class="about-img-caption">Our guides have spent decades learning every track, watering hole, and reef in Kenya.</div>
      </div>
      <div class="about-text-side reveal-right">
        <p class="about-label">Our Story</p>
        <h2 class="about-heading">Born to Wander,<br>Built to Guide</h2>
        <p class="about-story">${a.story}</p>
        <div class="about-stats">
          ${a.stats.map(s => `
            <div class="stat-box">
              <div class="stat-num">${s.num}</div>
              <div class="stat-label">${s.label}</div>
            </div>
          `).join('')}
        </div>
        <div class="about-values">
          ${a.values.map(v => `
            <div class="value-item">
              <div class="value-icon">${v.icon}</div>
              <div>
                <div class="value-title">${v.title}</div>
                <div class="value-text">${v.text}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ── GALLERY ────────────────────────────────────────────────
function renderGallery() {
  $('#gallery').innerHTML = `
    <div class="gallery-inner">
      <div class="gallery-header reveal">
        <p class="gallery-label">Through the Lens</p>
        <h2 class="gallery-heading">Moments From the Field</h2>
      </div>
      <div class="gallery-grid">
        ${DATA.gallery.map((g, i) => `
          <div class="gallery-item ${g.large ? 'large' : ''} reveal delay-${i % 4 + 1}"
               data-img="${g.image}" data-caption="${g.caption}"
               role="button" tabindex="0" aria-label="View: ${g.caption}">
            <img src="${g.image}" alt="${g.caption}" loading="lazy" />
            <div class="gallery-item-caption">${g.caption}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="lightbox-overlay" id="lightbox" role="dialog" aria-modal="true">
      <button class="lightbox-close" id="lightboxClose" aria-label="Close">✕</button>
      <img class="lightbox-img" id="lightboxImg" src="" alt="" />
    </div>
  `;

  const lb = $('#lightbox'), lbImg = $('#lightboxImg');
  $$('.gallery-item').forEach(item => {
    const open = () => { lbImg.src = item.dataset.img; lbImg.alt = item.dataset.caption; lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  $('#lightboxClose').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ── TESTIMONIALS (auto-scroll carousel) ────────────────────
function renderTestimonials() {
  const cards = DATA.testimonials.map(t => `
    <div class="testi-card">
      <div class="testi-stars">${stars(t.stars)}</div>
      <p class="testi-quote">"${t.quote}"</p>
      <div class="testi-author">
        <div class="testi-avatar">${t.initials}</div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');

  $('#testimonials').innerHTML = `
    <div class="testi-inner">
      <div class="testi-header reveal">
        <p class="testi-label">Traveller Stories</p>
        <h2 class="testi-heading">What Our Adventurers Say</h2>
      </div>
    </div>
    <div class="testi-carousel-wrapper">
      <div class="testi-carousel-track">${cards}${cards}</div>
    </div>
  `;
}

// ── CONTACT ────────────────────────────────────────────────
function renderContact() {
  const c = DATA.contact, b = DATA.brand;
  $('#contact').innerHTML = `
    <div class="contact-inner">
      <div class="contact-grid">
        <div class="reveal-left">
          <p class="contact-label">Get In Touch</p>
          <h2 class="contact-heading">Plan Your Journey</h2>
          <p class="contact-sub">Tell us your dream and we'll craft the expedition. Every enquiry receives a personal response within 24 hours.</p>
          <div class="contact-details">
            ${c.details.map(d => `
              <div class="contact-item">
                <div class="contact-icon">${d.icon}</div>
                <div>
                  <div class="contact-item-title">${d.title}</div>
                  <div class="contact-item-val">${d.val.replace('\n', '<br>')}</div>
                </div>
              </div>
            `).join('')}
          </div>
          <p class="contact-social-label">Follow Us</p>
          <div class="contact-socials">
            <a href="${b.social.tiktok}" target="_blank" rel="noopener" class="social-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.83 1.56V6.79a4.85 4.85 0 01-1.06-.1z"/></svg>
              TikTok
            </a>
            <a href="${b.social.twitter}" target="_blank" rel="noopener" class="social-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              X
            </a>
            <a href="${b.social.instagram}" target="_blank" rel="noopener" class="social-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              Instagram
            </a>
          </div>
          <a href="https://wa.me/${b.whatsapp}?text=Hi%20Natembea!%20I%27d%20like%20to%20plan%20an%20expedition."
             target="_blank" rel="noopener" class="btn btn-whatsapp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.137.565 4.147 1.547 5.887L0 24l6.282-1.519A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.811 9.811 0 01-5.004-1.369l-.36-.213-3.729.902.938-3.628-.234-.374A9.817 9.817 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
            Chat on WhatsApp
          </a>
        </div>

        <div class="contact-form reveal-right">
          <div class="form-title">Request Your Expedition</div>
          <div class="form-sub">Fill in your details and a planner will be in touch within 24 hours.</div>
          <div id="formFields">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input type="text" id="firstName" placeholder="Jane" autocomplete="given-name" />
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input type="text" id="lastName" placeholder="Mwangi" autocomplete="family-name" />
              </div>
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input type="email" id="email" placeholder="you@example.com" autocomplete="email" />
            </div>
            <div class="form-group">
              <label for="phone">Phone / WhatsApp</label>
              <input type="tel" id="phone" placeholder="+254 ..." autocomplete="tel" />
            </div>
            <div class="form-group">
              <label for="tourSelect">Tour of Interest</label>
              <select id="tourSelect">
                <option value="">Select a tour...</option>
                ${c.tourOptions.map(o => `<option value="${o}">${o}</option>`).join('')}
              </select>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="travelDate">Travel Dates</label>
                <input type="text" id="travelDate" placeholder="e.g. August 2026" />
              </div>
              <div class="form-group">
                <label for="groupSize">Group Size</label>
                <input type="number" id="groupSize" min="1" max="50" placeholder="e.g. 2" />
              </div>
            </div>
            <div class="form-group">
              <label for="message">Tell Us More</label>
              <textarea id="message" placeholder="Special interests, budget, dietary needs..."></textarea>
            </div>
            <button class="form-submit" id="formSubmit" onclick="handleFormSubmit()">Send My Enquiry →</button>
          </div>
          <div class="form-success" id="formSuccess">
            <div class="form-success-icon">✈️</div>
            <div class="form-success-title">Request Received!</div>
            <div class="form-success-msg">One of our travel planners will contact you within 24 hours to start building your perfect journey.</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── FOOTER ─────────────────────────────────────────────────
function renderFooter() {
  const b = DATA.brand;
  $('#footer').innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div>
          <div class="footer-brand-name">Natembea<span>.</span></div>
          <div class="footer-brand-sub">Expeditions</div>
          <p class="footer-brand-text">Crafting seamless journeys that connect you with Kenya's breathtaking landscapes and living cultures.</p>
          <div class="footer-social">
            <a href="${b.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="${b.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.83 1.56V6.79a4.85 4.85 0 01-1.06-.1z"/></svg>
            </a>
            <a href="${b.social.twitter}" target="_blank" rel="noopener" aria-label="X/Twitter">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://wa.me/${b.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.137.565 4.147 1.547 5.887L0 24l6.282-1.519A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.811 9.811 0 01-5.004-1.369l-.36-.213-3.729.902.938-3.628-.234-.374A9.817 9.817 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
            </a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Quick Links</div>
          <ul class="footer-links">
            ${DATA.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="footer-col-title">Popular Tours</div>
          <ul class="footer-links">
            ${DATA.tours.slice(0, 5).map(t => `<li><a href="#tours">${t.name}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="footer-col-title">Contact</div>
          <ul class="footer-links">
            <li><a href="mailto:${b.email}">${b.email}</a></li>
            <li><a href="tel:${b.phone}">${b.phone}</a></li>
            <li><a href="tel:${b.phone2}">${b.phone2}</a></li>
            <li><span style="color:rgba(255,255,255,0.35)">${b.location}</span></li>
            <li><span style="color:rgba(255,255,255,0.35)">Mon–Sat · 8am–6pm EAT</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">© ${new Date().getFullYear()} Natembea Expeditions. All rights reserved. Nairobi, Kenya.</p>
        <p class="footer-copy">Your World Awaits. 🌍</p>
      </div>
    </div>
  `;
}

// ── WHATSAPP FLOAT ─────────────────────────────────────────
function renderWhatsapp() {
  const w = document.createElement('a');
  w.id = 'whatsapp-float';
  w.href = `https://wa.me/${DATA.brand.whatsapp}?text=Hi%20Natembea!%20I%27d%20love%20to%20plan%20an%20expedition.`;
  w.target = '_blank'; w.rel = 'noopener';
  w.setAttribute('aria-label', 'Chat on WhatsApp');
  w.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.137.565 4.147 1.547 5.887L0 24l6.282-1.519A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.811 9.811 0 01-5.004-1.369l-.36-.213-3.729.902.938-3.628-.234-.374A9.817 9.817 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>`;
  document.body.appendChild(w);
}

// ── FORM ───────────────────────────────────────────────────
window.handleFormSubmit = function () {
  const firstName = $('#firstName')?.value.trim();
  const email = $('#email')?.value.trim();
  if (!firstName || !email) { alert('Please fill in your name and email.'); return; }
  const btn = $('#formSubmit');
  btn.textContent = 'Sending...'; btn.disabled = true;
  setTimeout(() => {
    $('#formFields').style.display = 'none';
    $('#formSuccess').classList.add('show');
  }, 1200);
};

// ── SCROLL REVEALS ─────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// ── PARALLAX HERO ──────────────────────────────────────────
function initParallax() {
  const bg = $('#heroBg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      bg.style.transform = `translateY(${y * 0.28}px)`;
    }
  }, { passive: true });
}

// ── BOOT ───────────────────────────────────────────────────
function init() {
  renderNav();
  renderHero();
  renderTrustBar();
  renderHomeIntro();
  renderTours();
  renderAnimalStrip();
  renderDestinations();
  renderOffers();
  renderBlog();
  renderAbout();
  renderGallery();
  renderTestimonials();
  renderContact();
  renderFooter();
  renderWhatsapp();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      initScrollAnimations();
      initParallax();
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
