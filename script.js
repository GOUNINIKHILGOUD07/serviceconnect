/**
 * ServiceConnect — script.js
 * Features: Nav, Filter, Testimonial Slider, Form Validation, Scroll Animations
 */

/* =============================================
   DATA
   ============================================= */
const services = [
  {
    id:1, category:'clinic',
    emoji:'🏥', bg:'linear-gradient(135deg,#EFF6FF,#BFDBFE)',
    name:'City Medical Center',
    rating:'4.9', reviews:238,
    desc:'General practitioners, specialists & urgent care. Walk-ins welcome. Board-certified physicians.',
    badge:'Open Now'
  },
  {
    id:2, category:'clinic',
    emoji:'🦷', bg:'linear-gradient(135deg,#ECFDF5,#A7F3D0)',
    name:'BrightSmile Dental',
    rating:'4.8', reviews:195,
    desc:'Comprehensive dental care including cosmetic, orthodontics, and emergency dental services.',
    badge:'Top Rated'
  },
  {
    id:3, category:'lawyer',
    emoji:'⚖️', bg:'linear-gradient(135deg,#FFFBEB,#FDE68A)',
    name:'Justice Law Group',
    rating:'4.9', reviews:167,
    desc:'Civil litigation, corporate law, and personal injury experts. Free 30-min consultation.',
    badge:'Verified'
  },
  {
    id:4, category:'lawyer',
    emoji:'🏛️', bg:'linear-gradient(135deg,#FFF1F2,#FECDD3)',
    name:'Family First Attorneys',
    rating:'4.7', reviews:129,
    desc:'Divorce, child custody, estate planning & family legal matters handled with care.',
    badge:'Available'
  },
  {
    id:5, category:'consultant',
    emoji:'💼', bg:'linear-gradient(135deg,#F5F3FF,#DDD6FE)',
    name:'Apex Business Consulting',
    rating:'5.0', reviews:88,
    desc:'Strategic business planning, financial advisory, and startup mentorship for SMEs.',
    badge:'Premium'
  },
  {
    id:6, category:'consultant',
    emoji:'💻', bg:'linear-gradient(135deg,#ECFEFF,#A5F3FC)',
    name:'TechBridge IT Consulting',
    rating:'4.8', reviews:142,
    desc:'Cloud migration, cybersecurity, software solutions, and digital transformation.',
    badge:'Top Rated'
  },
  {
    id:7, category:'salon',
    emoji:'✂️', bg:'linear-gradient(135deg,#FFF7ED,#FDBA74)',
    name:'Glam Studio',
    rating:'5.0', reviews:312,
    desc:'Full-service hair salon, nail art, makeup, facials & luxury spa treatments.',
    badge:'#1 Rated'
  },
  {
    id:8, category:'salon',
    emoji:'💅', bg:'linear-gradient(135deg,#FFF1F2,#FECDD3)',
    name:'Luxe Beauty Lounge',
    rating:'4.9', reviews:278,
    desc:'Premium nail care, eyebrow threading, waxing, and skin care by certified estheticians.',
    badge:'New'
  },
  {
    id:9, category:'repair',
    emoji:'🔧', bg:'linear-gradient(135deg,#F0FDF4,#BBF7D0)',
    name:'FixIt Pro Services',
    rating:'4.8', reviews:201,
    desc:'Appliance repair, plumbing, electrical, and HVAC. Available 24/7 for emergencies.',
    badge:'24/7'
  },
  {
    id:10, category:'repair',
    emoji:'📱', bg:'linear-gradient(135deg,#EFF6FF,#BFDBFE)',
    name:'TechFix Electronics',
    rating:'4.7', reviews:165,
    desc:'Phone, laptop, and gadget repairs with same-day turnaround and 90-day warranty.',
    badge:'Fast Service'
  },
  {
    id:11, category:'clinic',
    emoji:'🧠', bg:'linear-gradient(135deg,#F5F3FF,#DDD6FE)',
    name:'MindWell Therapy',
    rating:'4.9', reviews:94,
    desc:'Mental health counseling, CBT therapy, and stress management by licensed therapists.',
    badge:'Confidential'
  },
  {
    id:12, category:'consultant',
    emoji:'📈', bg:'linear-gradient(135deg,#F0FDF4,#BBF7D0)',
    name:'GrowthEdge Marketing',
    rating:'4.8', reviews:77,
    desc:'Digital marketing strategy, SEO, social media management, and brand development.',
    badge:'Results-Driven'
  }
];

const testimonials = [
  {
    stars: 5,
    text: "ServiceConnect completely changed how I find local services. Booked a dentist appointment in under a minute — arrived to find the clinic exactly as described. Absolutely brilliant platform!",
    name: 'Sarah Johnson',
    role: 'Marketing Manager',
    avatar: '👩‍💼'
  },
  {
    stars: 5,
    text: "I needed an emergency plumber at 11 PM. Found FixIt Pro through ServiceConnect, they arrived within 40 minutes. The verified reviews gave me confidence. Highly recommend this service.",
    name: 'Marcus Williams',
    role: 'Homeowner',
    avatar: '👨‍🏠'
  },
  {
    stars: 5,
    text: "As a small business owner, I found my legal consultant through ServiceConnect. Saved me thousands in fees by finding a verified attorney who understood my needs. Game changer!",
    name: 'Priya Sharma',
    role: 'Business Owner',
    avatar: '👩‍💼'
  },
  {
    stars: 5,
    text: "Glam Studio via ServiceConnect is now my go-to salon. Easy booking, great reminders, and the quality is top-notch. The rating system is accurate and the whole process is seamless.",
    name: 'Emma Thompson',
    role: 'Lifestyle Blogger',
    avatar: '💁‍♀️'
  },
  {
    stars: 5,
    text: "Got my laptop repaired at TechFix and it was back in 3 hours. The transparency of the review system means I always know what to expect. ServiceConnect is simply the best.",
    name: 'David Chen',
    role: 'Software Developer',
    avatar: '👨‍💻'
  }
];

/* =============================================
   STATE
   ============================================= */
let currentFilter = 'all';
let currentSlide = 0;
let sliderInterval = null;

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderServices('all');
  renderTestimonials();
  initScrollAnimations();
  initNavScroll();
  initFormValidation();
  initScrollTop();
  setMinDate();
  startSliderAuto();
});

/* =============================================
   NAVBAR
   ============================================= */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Sticky shadow
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    // Active link highlighting
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  });
}

/* =============================================
   SERVICES RENDERING & FILTERING
   ============================================= */
function renderServices(filter) {
  const grid = document.getElementById('servicesGrid');
  const filtered = filter === 'all' ? services : services.filter(s => s.category === filter);

  // Update filter tab styles
  document.querySelectorAll('.filter-tab').forEach(tab => {
    const tabFilter = tab.textContent.trim().toLowerCase()
      .replace(/[^a-z]/g,'').replace('all','all')
      .replace('clinic','clinic').replace('lawyer','lawyer')
      .replace('consultant','consultant').replace('salon','salon')
      .replace('repair','repair');
    const active = (filter === 'all' && tab.textContent.trim() === 'All') ||
                   (tab.textContent.toLowerCase().includes(filter));
    tab.classList.toggle('active', active);
  });

  // Animate out
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';

  setTimeout(() => {
    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--gray-400)"><span style="font-size:3rem">🔍</span><p style="margin-top:12px">No services found.</p></div>';
    } else {
      filtered.forEach(svc => {
        const card = createServiceCard(svc);
        grid.appendChild(card);
      });
    }
    grid.style.transition = 'opacity 0.4s, transform 0.4s';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 200);
}

function createServiceCard(svc) {
  const card = document.createElement('div');
  card.className = 'svc-card';
  const stars = '★'.repeat(Math.floor(svc.rating)) + (svc.rating % 1 >= 0.5 ? '½' : '');
  card.innerHTML = `
    <div class="svc-img" style="background:${svc.bg}">
      <span>${svc.emoji}</span>
      <span class="svc-badge">${svc.badge}</span>
    </div>
    <div class="svc-body">
      <div class="svc-name">${svc.name}</div>
      <div class="svc-stars">${stars} <span>${svc.rating} (${svc.reviews} reviews)</span></div>
      <p class="svc-desc">${svc.desc}</p>
      <div class="svc-actions">
        <button class="svc-book" onclick="scrollToBooking('${svc.category}')">📅 Book Now</button>
        <button class="svc-call" onclick="callProvider()">📞 Call</button>
      </div>
    </div>
  `;
  return card;
}

function filterServices(category) {
  currentFilter = category;
  renderServices(category);
  // Scroll to services section
  document.getElementById('services').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToBooking(category) {
  const catSelect = document.getElementById('category');
  if (catSelect && category) catSelect.value = category;
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function callProvider() {
  window.location.href = 'tel:+18001234567';
}

/* =============================================
   HERO SEARCH
   ============================================= */
function handleSearch() {
  const query = document.getElementById('heroSearch').value.trim().toLowerCase();
  if (!query) return;

  const keywordMap = {
    'clinic':'clinic','doctor':'clinic','medical':'clinic','health':'clinic','dental':'clinic',
    'lawyer':'lawyer','attorney':'lawyer','legal':'lawyer','law':'lawyer',
    'consultant':'consultant','business':'consultant','finance':'consultant','it':'consultant',
    'salon':'salon','hair':'salon','beauty':'salon','spa':'salon','nail':'salon',
    'repair':'repair','fix':'repair','plumber':'repair','electric':'repair','phone':'repair'
  };

  let matched = 'all';
  for (const [kw, cat] of Object.entries(keywordMap)) {
    if (query.includes(kw)) { matched = cat; break; }
  }
  filterServices(matched);
}

// Allow enter key in search
document.getElementById('heroSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

/* =============================================
   TESTIMONIALS SLIDER
   ============================================= */
function renderTestimonials() {
  const slider = document.getElementById('testimonialSlider');
  const dotsWrap = document.getElementById('sliderDots');

  slider.innerHTML = '';
  dotsWrap.innerHTML = '';

  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testi-card';
    card.innerHTML = `
      <div class="testi-inner">
        <div class="testi-stars">${'★'.repeat(t.stars)}</div>
        <p class="testi-text">"${t.text}"</p>
        <div class="testi-author">
          <div class="testi-avatar">${t.avatar}</div>
          <div>
            <div class="testi-name">${t.name}</div>
            <div class="testi-role">${t.role}</div>
          </div>
        </div>
      </div>
    `;
    slider.appendChild(card);

    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role','button');
    dot.setAttribute('aria-label', `Go to slide ${i+1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
}

function goToSlide(index) {
  currentSlide = (index + testimonials.length) % testimonials.length;
  document.getElementById('testimonialSlider').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function moveSlider(dir) {
  clearInterval(sliderInterval);
  goToSlide(currentSlide + dir);
  startSliderAuto();
}

function startSliderAuto() {
  sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

/* =============================================
   FORM VALIDATION
   ============================================= */
function initFormValidation() {
  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm()) {
      showPopup();
      form.reset();
    }
  });
}

function validateForm() {
  let valid = true;

  const fields = [
    { id: 'name',     errId: 'nameError',     rule: v => v.trim().length >= 2,           msg: 'Please enter your full name (min 2 chars).' },
    { id: 'phone',    errId: 'phoneError',     rule: v => /^[\d\s\+\-\(\)]{7,15}$/.test(v.trim()), msg: 'Please enter a valid phone number.' },
    { id: 'category', errId: 'categoryError',  rule: v => v !== '',                        msg: 'Please select a service category.' },
    { id: 'date',     errId: 'dateError',      rule: v => v !== '' && new Date(v) >= new Date(new Date().toDateString()), msg: 'Please pick a valid future date.' },
  ];

  fields.forEach(({ id, errId, rule, msg }) => {
    const el   = document.getElementById(id);
    const errEl = document.getElementById(errId);
    const isValid = rule(el.value);
    el.classList.toggle('error', !isValid);
    errEl.textContent = isValid ? '' : msg;
    if (!isValid) valid = false;
  });

  return valid;
}

// Live validation clear
['name','phone','category','date'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById(id + 'Error');
      if (errEl) errEl.textContent = '';
    });
  }
});

function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('date');
  if (dateInput) dateInput.setAttribute('min', today);
}

/* =============================================
   POPUP
   ============================================= */
function showPopup() {
  document.getElementById('popupOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closePopup() {
  document.getElementById('popupOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

// Close popup on overlay click
document.getElementById('popupOverlay').addEventListener('click', function(e) {
  if (e.target === this) closePopup();
});

/* =============================================
   SCROLL ANIMATIONS
   ============================================= */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children within the revealed container
        entry.target.style.transitionDelay = `${i * 0.05}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* =============================================
   SCROLL TO TOP BUTTON
   ============================================= */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

/* =============================================
   SMOOTH INTERNAL LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
