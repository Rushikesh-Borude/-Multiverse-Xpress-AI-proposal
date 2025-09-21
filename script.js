document.addEventListener('DOMContentLoaded', ()=>{
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('navOverlay');
  const closeBtn = document.getElementById('closeNav');

  function openNav(){
    nav.classList.add('open');
    nav.setAttribute('aria-hidden','false');
    menuBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }
  function closeNavFn(){
    nav.classList.remove('open');
    nav.setAttribute('aria-hidden','true');
    menuBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', ()=>{
    if(nav.classList.contains('open')) closeNavFn(); else openNav();
  });
  closeBtn.addEventListener('click', closeNavFn);

  // close when clicking outside nav-inner
  nav.addEventListener('click', (e)=>{ if(e.target === nav) closeNavFn(); });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        closeNavFn();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  })

  // reveal animations
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('in-view');
    })
  },{threshold:0.12});
  document.querySelectorAll('.section-card, .hero-inner').forEach(el=>observer.observe(el));

  // Welcome modal behavior: show on every page load
  const welcome = document.getElementById('welcomeModal');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');
  function openModal(){
    if(!welcome) return;
    welcome.classList.add('open');
    welcome.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    if(!welcome) return;
    welcome.classList.remove('open');
    welcome.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  // show modal after small delay for animation
  setTimeout(openModal, 380);
  modalClose && modalClose.addEventListener('click', closeModal);
  modalOk && modalOk.addEventListener('click', closeModal);
  // allow escape key to close
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });
});
