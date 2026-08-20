/**
 * AURA LASH & BROW STUDIO - INTERACTIVE LOGIC & RESPONSIVE BEHAVIORS
 */

// Global State
let currentLanguage = 'es';
let selectedService = { name: 'General Appointment', price: null };

// Business Configuration
const STUDIO_CONFIG = {
  phoneWhatsApp: '13055550199', // Client US phone number
  booksyUrl: 'https://booksy.com', // Client Booksy profile URL
  studioName: 'Aura Lash & Brow Studio'
};

// Bilingual Dictionaries
const i18n = {
  es: {
    top_badge: '✨ ESPECIAL NUEVAS CLIENTAS',
    top_text: 'Obtené <strong>15% OFF</strong> en tu primer Set Completo de Pestañas o Brow Deluxe • <span class="loc-text">📍 Miami, FL</span>',
    top_cta: 'Ver Servicios →',
    nav_services: 'Servicios',
    nav_lashes: 'Pestañas',
    nav_brows: 'Cejas',
    nav_combos: 'Combos VIP',
    nav_gallery: 'Antes & Después',
    nav_reviews: 'Opiniones',
    nav_location: 'Ubicación',
    nav_faq: 'Preguntas Frecuentes',
    btn_book_now: 'Agendar Cita',
    hero_pill: 'ESTUDIO BOUTIQUE EN MIAMI',
    hero_title: 'Miradas limpias, elegantes y diseñadas para tu rostro.',
    hero_subtitle: 'Especialistas en extensiones de pestañas personalizadas (Clásicas, Híbridas, Volumen) y diseño integral de cejas (Laminado, Tinte y Depilación). Resultados naturales que elevan tu confianza.',
    hero_btn_primary: 'Agendar mi Cita',
    hero_btn_secondary: 'Explorar Catálogo',
    stat_reviews: '+450 clientas felices en Booksy',
    stat_custom: 'Técnicas personalizadas',
    floating_retention: 'Retención Garantizada',
    floating_retention_sub: 'Hasta 4-6 semanas de duración',
    floating_artist: 'Master Certified Artist',
    cat_lashes_title: 'Sets de Pestañas',
    cat_lashes_sub: 'Clásicas, Híbridas, Volumen & Mega',
    cat_brows_title: 'Diseño de Cejas',
    cat_brows_sub: 'Laminado, Tinte Híbrido & Perfilado',
    cat_combos_title: 'Combos VIP',
    cat_combos_sub: 'Ahorrá combinando Pestañas + Cejas',
    services_tag: 'MENU & TARIFAS',
    services_title: 'Nuestros Servicios Exclusivos',
    services_desc: 'Elegí tu tratamiento ideal. Hacé clic en "Agendar Cita" para reservar directamente en Booksy o escribirnos por WhatsApp con el servicio ya seleccionado.',
    filter_all: 'Todos',
    filter_lashes: 'Pestañas',
    filter_brows: 'Cejas',
    filter_combos: 'Combos & Specials',
    filter_products: 'Productos Aftercare',
    btn_book_service: 'Agendar Servicio',
    btn_buy_product: 'Consultar / Comprar',
    results_tag: 'TRANSFORMACIONES REALES',
    results_title: 'Resultados que Hablan por Sí Solos',
    results_desc: 'Deslizá la barra central para comparar el antes y después de nuestros tratamientos de pestañas y cejas.',
    comp_before: 'ANTES (Natural)',
    comp_after: 'DESPUÉS (Aura Studio)',
    reviews_tag: 'TESTIMONIOS',
    reviews_title: 'Lo que Dicen Nuestras Clientas',
    reviews_desc: 'Experiencias reales verificadas en Booksy y Google Reviews.',
    faq_tag: 'PREGUNTAS FRECUENTES',
    faq_title: 'Todo lo que Necesitás Saber',
    loc_tag: 'VISÍTANOS',
    loc_title: 'Tu Cita con la Belleza te Espera',
    loc_desc: 'Atención exclusiva con cita previa para garantizar la privacidad y tranquilidad de tu momento de cuidado personal.',
    btn_directions: 'Cómo Llegar',
    modal_badge: 'RESERVA FÁCIL',
    modal_title: '¿Cómo preferís agendar tu cita?',
    footer_about: 'Estudio boutique especializado en la armonización de la mirada con técnicas avanzadas de extensiones de pestañas y diseño de cejas en Miami, FL.',
    footer_links: 'Enlaces Rápidos',
    footer_booking: 'Opciones de Reserva',
    footer_booking_desc: 'Elegí la opción más cómoda para vos:'
  },
  en: {
    top_badge: '✨ NEW CLIENT SPECIAL',
    top_text: 'Get <strong>15% OFF</strong> on your first Full Lash Set or Brow Deluxe • <span class="loc-text">📍 Miami, FL</span>',
    top_cta: 'View Services →',
    nav_services: 'Services',
    nav_lashes: 'Lashes',
    nav_brows: 'Brows',
    nav_combos: 'VIP Combos',
    nav_gallery: 'Before & After',
    nav_reviews: 'Reviews',
    nav_location: 'Location',
    nav_faq: 'FAQ',
    btn_book_now: 'Book Appointment',
    hero_pill: 'BOUTIQUE STUDIO IN MIAMI',
    hero_title: 'Clean, elegant lash & brow artistry tailored to your face.',
    hero_subtitle: 'Specializing in customized eyelash extensions (Classic, Hybrid, Volume) and comprehensive eyebrow styling (Lamination, Hybrid Tint & Waxing). Natural results that elevate your confidence.',
    hero_btn_primary: 'Book My Appointment',
    hero_btn_secondary: 'Browse Catalog',
    stat_reviews: '+450 happy clients on Booksy',
    stat_custom: 'Custom mapping & styling',
    floating_retention: 'Retention Guarantee',
    floating_retention_sub: 'Up to 4-6 weeks retention',
    floating_artist: 'Master Certified Artist',
    cat_lashes_title: 'Eyelash Sets',
    cat_lashes_sub: 'Classic, Hybrid, Volume & Mega',
    cat_brows_title: 'Eyebrow Artistry',
    cat_brows_sub: 'Lamination, Hybrid Tint & Shaping',
    cat_combos_title: 'VIP Combos',
    cat_combos_sub: 'Save by combining Lashes + Brows',
    services_tag: 'MENU & PRICING',
    services_title: 'Our Signature Services',
    services_desc: 'Choose your ideal treatment. Click "Book Appointment" to reserve directly via Booksy 24/7 or message us on WhatsApp with your selected service.',
    filter_all: 'All',
    filter_lashes: 'Lashes',
    filter_brows: 'Brows',
    filter_combos: 'Combos & Specials',
    filter_products: 'Aftercare Products',
    btn_book_service: 'Book Service',
    btn_buy_product: 'Inquire / Purchase',
    results_tag: 'REAL TRANSFORMATIONS',
    results_title: 'Results That Speak For Themselves',
    results_desc: 'Drag the center slider to compare before and after of our lash and brow treatments.',
    comp_before: 'BEFORE (Natural)',
    comp_after: 'AFTER (Aura Studio)',
    reviews_tag: 'TESTIMONIALS',
    reviews_title: 'What Our Clients Say',
    reviews_desc: 'Verified reviews from Booksy and Google.',
    faq_tag: 'FREQUENTLY ASKED QUESTIONS',
    faq_title: 'Everything You Need to Know',
    loc_tag: 'VISIT US',
    loc_title: 'Your Beauty Experience Awaits',
    loc_desc: 'Exclusive appointment-only studio ensuring personalized attention in a private, tranquil setting.',
    btn_directions: 'Get Directions',
    modal_badge: 'EASY BOOKING',
    modal_title: 'How would you like to book?',
    footer_about: 'Premier boutique studio specialized in bespoke eyelash extensions and tailored brow artistry in Miami, FL.',
    footer_links: 'Quick Links',
    footer_booking: 'Booking Options',
    footer_booking_desc: 'Choose the most convenient option for you:'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initCategoryFilters();
  initComparisonSlider();
  initFaqAccordion();
  initMobileDrawer();
  initModalListeners();
});

/* 0. Font Switcher */
function setFontHeading(fontName) {
  const body = document.body;
  const caudexBtns = [document.getElementById('fontCaudexBtn'), document.getElementById('floatFontCaudexBtn')];
  const garamondBtns = [document.getElementById('fontGaramondBtn'), document.getElementById('floatFontGaramondBtn')];

  if (fontName === 'caudex') {
    body.classList.remove('font-garamond');
    body.classList.add('font-caudex');
    caudexBtns.forEach(b => b && b.classList.add('active'));
    garamondBtns.forEach(b => b && b.classList.remove('active'));
  } else {
    body.classList.remove('font-caudex');
    body.classList.add('font-garamond');
    garamondBtns.forEach(b => b && b.classList.add('active'));
    caudexBtns.forEach(b => b && b.classList.remove('active'));
  }
}

/* 1. Language Switcher */
function initLanguageToggle() {
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleLanguageManual);
  }
}

function toggleLanguageManual() {
  currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
  applyLanguage(currentLanguage);
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);

  // Update header and drawer toggles
  document.querySelectorAll('.lang-opt').forEach(opt => {
    if (opt.getAttribute('data-lang-val') === lang || opt.id === (lang === 'es' ? 'drawerLangEs' : 'drawerLangEn')) {
      opt.classList.add('active');
    } else {
      opt.classList.remove('active');
    }
  });

  const drawerEs = document.getElementById('drawerLangEs');
  const drawerEn = document.getElementById('drawerLangEn');
  if (drawerEs && drawerEn) {
    if (lang === 'es') {
      drawerEs.classList.add('active');
      drawerEn.classList.remove('active');
    } else {
      drawerEn.classList.add('active');
      drawerEs.classList.remove('active');
    }
  }

  // Update i18n text nodes
  const dictionary = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dictionary && dictionary[key]) {
      el.innerHTML = dictionary[key];
    }
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

/* 2. Category Filter */
function initCategoryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* 3. Interactive Before / After Comparison Slider */
function initComparisonSlider() {
  const container = document.getElementById('comparisonSlider');
  const afterImg = document.getElementById('compAfter');
  const handle = document.getElementById('compHandle');

  if (!container || !afterImg || !handle) return;

  let isDragging = false;

  function updateSlider(xPosition) {
    const rect = container.getBoundingClientRect();
    let x = xPosition - rect.left;
    
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percent = (x / rect.width) * 100;
    afterImg.style.width = `${percent}%`;
    handle.style.left = `${percent}%`;
  }

  // Mouse Events
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSlider(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });

  // Touch Events for Mobile
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches.length > 0) {
      updateSlider(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      updateSlider(e.touches[0].clientX);
    }
  }, { passive: true });
}

/* 4. FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      faqItems.forEach(otherItem => otherItem.classList.remove('active'));

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });
}

/* 5. Mobile Drawer Offcanvas Navigation */
function openMobileDrawer() {
  const overlay = document.getElementById('mobileDrawerOverlay');
  if (overlay) {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileDrawer() {
  const overlay = document.getElementById('mobileDrawerOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initMobileDrawer() {
  const openBtn = document.getElementById('mobileMenuOpenBtn');
  const closeBtn = document.getElementById('mobileMenuCloseBtn');
  const overlay = document.getElementById('mobileDrawerOverlay');

  if (openBtn) {
    openBtn.addEventListener('click', openMobileDrawer);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileDrawer);
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeMobileDrawer();
      }
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      closeMobileDrawer();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) {
      closeMobileDrawer();
    }
  });
}

/* 6. Smart Booking Modal Logic */
function openBookingModal(serviceName = 'General Appointment', price = null) {
  selectedService = { name: serviceName, price: price };

  const modal = document.getElementById('bookingModal');
  const serviceTarget = document.getElementById('modalServiceTarget');
  const whatsappLink = document.getElementById('whatsappOptionLink');
  const booksyLink = document.getElementById('booksyOptionLink');

  if (!modal) return;

  const priceText = price ? ` ($${price})` : '';
  if (serviceTarget) {
    if (currentLanguage === 'es') {
      serviceTarget.innerHTML = `Servicio seleccionado: <strong>${serviceName}${priceText}</strong>`;
    } else {
      serviceTarget.innerHTML = `Selected service: <strong>${serviceName}${priceText}</strong>`;
    }
  }

  let waMessage = '';
  if (currentLanguage === 'es') {
    waMessage = `¡Hola! Me gustaría agendar una cita para *${serviceName}*${priceText} en ${STUDIO_CONFIG.studioName}. ¿Qué fechas tienen disponibles?`;
  } else {
    waMessage = `Hi! I would like to book an appointment for *${serviceName}*${priceText} at ${STUDIO_CONFIG.studioName}. What dates/times are available?`;
  }

  const encodedMsg = encodeURIComponent(waMessage);
  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/${STUDIO_CONFIG.phoneWhatsApp}?text=${encodedMsg}`;
  }

  if (booksyLink) {
    booksyLink.href = STUDIO_CONFIG.booksyUrl;
  }

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initModalListeners() {
  const modal = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('closeModalBtn');

  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', closeBookingModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeBookingModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeBookingModal();
    }
  });
}
