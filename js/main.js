// Simple interactions: typing, reveal on scroll, smooth anchors, contact form stub
document.addEventListener('DOMContentLoaded', function(){
  // set year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // Typing effect (personalized)
  const phrases = [
    'PRADA — TNI',
    'Mekanik Mesin Motor',
    'Hobi: Futsal',
    'Angkatan 25-2',
    'NRP: 1725106050052579'
  ];
  let i = 0, j = 0, current = '', isDeleting = false;
  const typingEl = document.getElementById('typing');
  const speed = 80;
  function loop(){
    if(!typingEl) return;
    const full = phrases[i % phrases.length];
    if(isDeleting){
      current = full.substring(0, current.length - 1);
    } else {
      current = full.substring(0, current.length + 1);
    }
    typingEl.textContent = current;
    let delay = isDeleting ? speed/2 : speed;
    if(!isDeleting && current === full){ delay = 1200; isDeleting = true; }
    else if(isDeleting && current === ''){ isDeleting = false; i++; delay = 400; }
    setTimeout(loop, delay);
  }
  loop();

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  },{threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Contact form stub (no backend) — show a friendly message
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      if(btn){ btn.disabled = true; btn.textContent = 'Mengirim...'; }
      setTimeout(()=>{
        alert('Terima kasih! Pesan Anda telah dikirim (demo).');
        form.reset();
        if(btn){ btn.disabled=false; btn.textContent='Kirim'; }
      },900);
    });
  }

  // Slightly randomize soldiers animation to feel organic
  const soldiers = document.querySelectorAll('.soldier');
  if(soldiers && soldiers.length){
    soldiers.forEach((s, idx)=>{
      // random duration between 8s and 16s
      const dur = (8 + Math.random() * 8).toFixed(2) + 's';
      // staggered negative delay so they start at different positions
      const delay = '-' + (Math.random() * 10).toFixed(2) + 's';
      s.style.animationDuration = dur;
      s.style.animationDelay = delay;
    });
  }

  // Parallax effect for hero on scroll
  const hero = document.querySelector('.hero');
  function onScrollParallax(){
    if(!hero) return;
    const sc = window.scrollY || window.pageYOffset;
    // slow translate and scale for background effect
    const t = Math.min(sc / 600, 1);
    hero.style.transform = `translateY(${t * -12}px)`;
    hero.style.opacity = `${Math.max(1 - t * 0.2, 0.8)}`;
  }
  window.addEventListener('scroll', onScrollParallax, {passive:true});

  // Card tilt on mouse move for elements with .hover-raise
  const tiltElements = document.querySelectorAll('.hover-raise');
  tiltElements.forEach(el => {
    el.classList.add('card-tilt');
    el.addEventListener('mousemove', function(e){
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (y * 8).toFixed(2);
      const ry = (x * -8).toFixed(2);
      el.style.transform = `perspective(900px) translateZ(8px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', function(){
      el.style.transform = '';
    });
  });

  // --- Ticker population and continuous scroll setup ---
  const tickerTrack = document.getElementById('tickerTrack');
  if(tickerTrack){
    // Build a long string of phrases separated by dots
    // Cycle separators: •, —, ✦, 🔥 (user selected 1,2,3,4)
    const seps = [' \u2022 ', ' — ', ' ✦ ', ' 🔥 '];
    const tickerPhrases = [
      'PRADA — TNI',
      'Mekanik Mesin Motor',
      'Hobi: Futsal',
      'Angkatan 25-2',
      'NRP: 1725106050052579',
      'Instagram: @i.arifinhakim'
    ];
    // build single string with cycling separators between items
    let single = '';
    for(let k=0;k<tickerPhrases.length;k++){
      single += tickerPhrases[k] + seps[k % seps.length];
    }
    // Duplicate content so CSS animation can scroll smoothly
    tickerTrack.innerHTML = '<div class="ticker-item">' + single + '</div>' + '<div class="ticker-item">' + single + '</div>';
    // measure width and set animation duration proportional to length
    requestAnimationFrame(()=>{
      const track = tickerTrack;
      const totalWidth = track.scrollWidth / 2; // one copy width
      // speed: pixels per second
      const speed = 70; // adjust: higher -> faster
      const duration = Math.max(20, Math.round(totalWidth / speed));
      track.classList.add('scrolling');
      track.style.animationDuration = duration + 's';
    });
    // pause on focus (accessibility)
    tickerTrack.addEventListener('focus', ()=> tickerTrack.classList.remove('scrolling'));
    tickerTrack.addEventListener('blur', ()=> tickerTrack.classList.add('scrolling'));
  }

  // Small interaction for the Indonesian flag: brief highlight on click + flame burst
  const indFlagBtn = document.getElementById('indFlag');
  if(indFlagBtn){
    indFlagBtn.addEventListener('click', function(e){
      indFlagBtn.classList.add('flag-active');
      // accessible message for screen readers
      indFlagBtn.setAttribute('aria-pressed','true');

      // create ephemeral flame burst particles
      const burstCount = 6;
      for(let p=0;p<burstCount;p++){
        const particle = document.createElement('div');
        particle.className = 'flame-burst';
        // random size and color
        const size = 6 + Math.round(Math.random()*18);
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        const colors = ['#ffb86b','#ff6b00','#ffd27a','#ff8a33'];
        particle.style.background = colors[Math.floor(Math.random()*colors.length)];
        // position at flag center
        const rect = indFlagBtn.getBoundingClientRect();
        const bodyRect = document.body.getBoundingClientRect();
        const x = rect.left + rect.width/2 - bodyRect.left - size/2;
        const y = rect.top + rect.height/2 - bodyRect.top - size/2;
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.position = 'absolute';
        // random animation delay/rotation
        particle.style.transform = 'translateY(0) rotate(' + (Math.random()*40-20) + 'deg)';
        particle.style.zIndex = 2500;
        document.body.appendChild(particle);
        // trigger animation via CSS
        particle.style.animation = 'burstUp 900ms cubic-bezier(.2,.7,.2,1) forwards';
        // remove after animation
        particle.addEventListener('animationend', ()=> particle.remove());
      }

      setTimeout(()=>{
        indFlagBtn.classList.remove('flag-active');
        indFlagBtn.setAttribute('aria-pressed','false');
      },900);
    });
  }

  // --- Make most visible text move (global marquee) ---
  (function makeTextMove(){
    // Respect reduced motion preference
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // selector of elements we want to animate
    const selectors = ['h1','h2','h3','h4','h5','p','li','.card-title','.card-text','.small-muted','.nav-link','.lead'];
    const blacklistTags = ['SCRIPT','STYLE','IMG','SVG','INPUT','TEXTAREA','BUTTON','CANVAS','SELECT','OPTION','FORM','PICTURE','VIDEO','AUDIO'];

    const elems = Array.from(document.querySelectorAll(selectors.join(',')));
    elems.forEach(el=>{
      if(!el || el.dataset.marqueed) return;
      if(blacklistTags.includes(el.tagName)) return;
      // Don't marquee empty or very short text
      const txt = el.textContent && el.textContent.trim();
      if(!txt || txt.length < 8) return;

      // Create wrapper and inner elements
      const wrapper = document.createElement('div');
      wrapper.className = 'marquee-wrapper';
      const inner = document.createElement('div');
      inner.className = 'marquee-inner';

      // Separator
      const sep = ' \u2022 ';
      const content = el.innerHTML.trim();
      // Use two copies so we can scroll seamlessly
      inner.innerHTML = '<span class="marquee-copy">' + content + '</span>' + '<span class="marquee-sep">' + sep + '</span>' + '<span class="marquee-copy">' + content + '</span>';

      // Replace element content with wrapper
      // Preserve inline elements by keeping wrapper inside the same element for inline tags
      el.innerHTML = '';
      el.appendChild(wrapper);
      wrapper.appendChild(inner);

      // mark as processed
      el.dataset.marqueed = '1';

      // Set animation duration proportional to text length (pixels estimated by chars)
      requestAnimationFrame(()=>{
        const copyWidth = inner.scrollWidth / 2 || (content.length * 8);
        const speed = 70; // px per second (higher: faster)
        const duration = Math.max(8, Math.round(copyWidth / speed));
        inner.classList.add('scrolling');
        inner.style.animationDuration = duration + 's';
      });
    });
  })();
});
