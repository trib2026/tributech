/* TRIBUTECH - Analytics & Tracking */

// ============================================
// GOOGLE ANALYTICS 4
// ============================================

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());

gtag('config', 'G-XXXXXXXXXX', {
  'page_path': window.location.pathname,
  'anonymize_ip': true
});

// Eventos customizados GA4
function trackEvent(eventName, eventParams = {}) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, eventParams);
  }
}

// Rastrear visualização de página por persona
function trackPageView(persona) {
  trackEvent('page_view', {
    'persona': persona,
    'page_location': window.location.href,
    'page_title': document.title
  });
}

// Rastrear clique em CTA
function trackCTAClick(ctaName, ctaType) {
  trackEvent('cta_click', {
    'cta_name': ctaName,
    'cta_type': ctaType, // 'button', 'link', 'form'
    'timestamp': new Date().toISOString()
  });
}

// Rastrear engajamento (scroll profundidade)
function trackScrollDepth() {
  const scrollPercentage = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
  
  if (scrollPercentage === 25 || scrollPercentage === 50 || scrollPercentage === 75 || scrollPercentage === 100) {
    trackEvent('scroll_depth', {
      'scroll_percentage': scrollPercentage
    });
  }
}

// Rastrear tempo na página
let timeOnPage = 0;
const pageStartTime = Date.now();

setInterval(() => {
  timeOnPage = Math.floor((Date.now() - pageStartTime) / 1000);
}, 1000);

window.addEventListener('beforeunload', () => {
  trackEvent('page_engagement', {
    'time_on_page_seconds': timeOnPage,
    'url': window.location.href
  });
});

// ============================================
// MICROSOFT CLARITY
// ============================================

(function(c, l, a, r, i, t, y) {
  c[a] = c[a] || function() { (c[a].q = c[a].q || []).push(arguments) };
  t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/SEU_ID_CLARITY";
  y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
})(window, document, "clarity", "script", "SEU_ID_CLARITY");

// ============================================
// META PIXEL (Facebook)
// ============================================

!function(f, b, e, v, n, t, s) {
  if (f.fbq) return;
  n = f.fbq = function() {
    n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
  };
  if (!f._fbq) f._fbq = n;
  n.push = n;
  n.loaded = !0;
  n.version = '2.0';
  n.queue = [];
  t = b.createElement(e);
  t.async = !0;
  t.src = v;
  s = b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t, s);
}(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

fbq('init', 'SEU_PIXEL_ID_META');
fbq('track', 'PageView');

// Track lead form submission
function trackMetaLead(formData) {
  if (typeof fbq !== 'undefined') {
    fbq('track', 'Lead', {
      value: 1,
      currency: 'BRL',
      content_name: formData.persona || 'lead'
    });
  }
}

// ============================================
// LINKEDIN INSIGHT TAG
// ============================================

_linkedin_partner_id = "SEU_PARTNER_ID_LINKEDIN";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);

(function(l) {
  if (!l) {
    window.lintrk = function(a, b) {
      window.lintrk.q.push([a, b]);
    };
    window.lintrk.q = [];
  }
  var s = document.getElementsByTagName("script")[0];
  var b = document.createElement("script");
  b.type = "text/javascript";
  b.async = true;
  b.src = "https://snap.licdn.com/li.lms-analytics/insight.js";
  s.parentNode.insertBefore(b, s);
})(window.lintrk);

function trackLinkedInLead(formData) {
  if (typeof lintrk !== 'undefined') {
    lintrk('track', 'Lead', {
      conversion_id: 'SEU_CONVERSION_ID_LINKEDIN'
    });
  }
}

// ============================================
// UTM TRACKING
// ============================================

function getUTMParameters() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || 'direct',
    utm_medium: params.get('utm_medium') || 'organic',
    utm_campaign: params.get('utm_campaign') || 'direct',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || ''
  };
}

// Armazenar UTM em localStorage
function storeUTMSession() {
  const utm = getUTMParameters();
  sessionStorage.setItem('utm_data', JSON.stringify(utm));
}

// ============================================
// FORM HANDLING & LEAD CAPTURE
// ============================================

class LeadForm {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    const formData = {
      name: this.form.querySelector('[name="name"]')?.value,
      email: this.form.querySelector('[name="email"]')?.value,
      phone: this.form.querySelector('[name="phone"]')?.value,
      municipality: this.form.querySelector('[name="municipality"]')?.value,
      position: this.form.querySelector('[name="position"]')?.value,
      persona: this.form.querySelector('[name="persona"]')?.value || this.detectPersona(),
      message: this.form.querySelector('[name="message"]')?.value,
      timestamp: new Date().toISOString(),
      ...JSON.parse(sessionStorage.getItem('utm_data') || '{}')
    };

    // Validação básica
    if (!formData.email || !formData.name) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Lead Scoring
    const leadScore = this.calculateLeadScore(formData);
    formData.lead_score = leadScore;

    try {
      // Enviar para backend (você vai configurar endpoint)
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      }).catch(() => {
        // Fallback: enviar para email direto via Formspree, Basin.js, etc
        console.log('Usando fallback de submissão');
        return this.fallbackSubmission(formData);
      });

      // Track conversão
      trackEvent('form_submit', {
        'form_type': 'lead_capture',
        'persona': formData.persona,
        'lead_score': leadScore
      });

      trackCTAClick('form_submit', 'form');
      trackMetaLead(formData);
      trackLinkedInLead(formData);

      // Mensagem de sucesso
      this.showSuccess();
      this.form.reset();

    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Erro ao enviar. Tente novamente.');
    }
  }

  calculateLeadScore(formData) {
    let score = 0;

    // Persona weight
    const personaScores = {
      'prefeito': 100,
      'secretario': 85,
      'servidor': 60,
      'outro': 30
    };
    score += personaScores[formData.persona?.toLowerCase()] || 30;

    // Position weight
    if (formData.position && formData.position.toLowerCase().includes('prefeit')) score += 30;
    if (formData.position && formData.position.toLowerCase().includes('secretár')) score += 25;

    // Municipality size indicator
    if (formData.municipality) score += 20;

    // Engagement from source
    const source = formData.utm_source;
    if (source === 'linkedin') score += 25;
    if (source === 'email') score += 20;

    return Math.min(score, 100);
  }

  detectPersona() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('prefeito')) return 'prefeito';
    if (path.includes('secretario')) return 'secretario';
    if (path.includes('servidor')) return 'servidor';
    return 'outro';
  }

  async fallbackSubmission(formData) {
    // Usar Formspree (free) como fallback
    const formspreeEndpoint = 'https://formspree.io/f/SEU_FORMSPREE_ID';
    
    return fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
  }

  showSuccess() {
    const successMsg = document.createElement('div');
    successMsg.className = 'success-message';
    successMsg.innerHTML = `
      <div style="background: #10B981; color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; text-align: center;">
        ✓ Solicitação enviada com sucesso! Entraremos em contato em breve.
      </div>
    `;
    this.form.parentNode.insertBefore(successMsg, this.form);

    setTimeout(() => {
      successMsg.remove();
    }, 5000);
  }
}

// ============================================
// NAVIGATION & MENU
// ============================================

function setupMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Fechar ao clicar em link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

// ============================================
// SMOOTH SCROLL & ACTIVE NAV
// ============================================

function setupActiveNav() {
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const section = document.querySelector(href);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          
          if (window.scrollY >= sectionTop - 100 && window.scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
          }
        }
      }
    });
  });
}

// ============================================
// INIT ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar rastreio
  storeUTMSession();
  trackPageView(detectPersona());
  
  // Inicializar componentes
  setupMobileMenu();
  setupActiveNav();
  
  // Inicializar formulários
  const leadForm = new LeadForm('form');
  
  // Rastrear scroll
  window.addEventListener('scroll', trackScrollDepth);

  // Log para debug
  console.log('Tributech Analytics Initialized', {
    utm: JSON.parse(sessionStorage.getItem('utm_data') || '{}'),
    persona: detectPersona()
  });
});

function detectPersona() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('prefeito')) return 'prefeito';
  if (path.includes('secretario')) return 'secretario';
  if (path.includes('servidor')) return 'servidor';
  return 'geral';
}
