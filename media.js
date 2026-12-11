{
  const welcome = document.querySelector('#welcome');
  const key = 'aitmatov-welcome-seen';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const page = document.documentElement;
  let visited = false;
  try { visited = sessionStorage.getItem(key) === '1'; } catch {}
  if (!visited && typeof welcome?.showModal === 'function') {
    page.classList.add('welcome-gate');
    welcome.addEventListener('close',() => {
      try { sessionStorage.setItem(key,'1'); } catch {}
      page.classList.remove('welcome-gate','welcome-leaving');
      page.classList.add('home-arrival');
      document.querySelector('.wordmark').focus({preventScroll:true});
    },{once:true});
    welcome.showModal();
    if (window.gsap && !motion.matches) {
      welcome.classList.add('welcome-animated');
      const picture = welcome.querySelector('.welcome-picture');
      const glint = welcome.querySelector('.welcome-glint');
      const text = [...welcome.querySelectorAll('.welcome-content > *')];
      const entrance = gsap.timeline({defaults:{ease:'power3.out'}});
      entrance.fromTo(welcome,{opacity:0,y:30,scale:.935,clipPath:'inset(9% 4% 7% 4% round 20px)'},{
        opacity:1,y:0,scale:1,clipPath:'inset(0% 0% 0% 0% round 20px)',duration:1.12
      },0);
      entrance.fromTo(picture,{scale:1.18,xPercent:3,filter:'brightness(.72)'},{
        scale:1,xPercent:0,filter:'brightness(1)',duration:2.2,ease:'sine.out'
      },0);
      entrance.fromTo(text,{opacity:0,y:24},{opacity:1,y:0,duration:.78,stagger:.11},.26);
      entrance.fromTo(glint,{xPercent:-125,opacity:.65},{xPercent:125,opacity:0,duration:1.45,ease:'sine.inOut'},.1);

      let exit;
      function dismiss(event) {
        event.preventDefault();
        if (exit) return;
        if (motion.matches) { welcome.close(); return; }
        entrance.kill();
        page.classList.add('welcome-leaving');
        exit = gsap.timeline({onComplete:()=>welcome.close(),defaults:{ease:'power2.inOut'}})
          .to(text,{opacity:0,y:-11,duration:.30,stagger:.028},0)
          .to(picture,{scale:1.08,duration:.65},0)
          .to(welcome,{opacity:0,y:-12,scale:1.035,clipPath:'inset(4% 1% 4% 1% round 20px)',duration:.65},0);
      }
      welcome.addEventListener('submit',dismiss);
      welcome.addEventListener('cancel',dismiss);
      motion.addEventListener('change',() => {
        if (!motion.matches || !welcome.open) return;
        if (exit) exit.progress(1);
        else entrance.progress(1);
      });
    }
  }
}

{
  const toggle = document.querySelector('#presentation-toggle');
  const player = document.querySelector('#presentation-player');
  const video = document.querySelector('#exhibition-video');
  let frame;

  function updateLabel() {
    toggle.textContent = locale.get(frame ? 'closePresentation' : 'openPresentation');
    if (frame) frame.title = locale.get('presentation');
  }

  function closePresentation() {
    if (!frame) return;
    frame.remove();
    frame = null;
    player.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    updateLabel();
    feedback.setMediaFocus(false);
  }

  toggle.addEventListener('click',() => {
    if (frame) {
      closePresentation();
      return;
    }
    video.pause();
    frame = document.createElement('iframe');
    frame.src = 'Aitmatov_KY_20_Auto_Motion.html';
    frame.allowFullscreen = true;
    frame.allow = 'autoplay; fullscreen';
    player.append(frame);
    player.hidden = false;
    toggle.setAttribute('aria-expanded','true');
    updateLabel();
    feedback.setMediaFocus(true);
    feedback.animate(player,{opacity:0,y:12},{opacity:1,y:0,duration:.42,ease:'power2.out',clearProps:'opacity,transform'});
  });
  video.addEventListener('loadedmetadata',() => {
    video.classList.toggle('is-portrait',video.videoHeight > video.videoWidth);
  });
  video.addEventListener('play',() => {
    closePresentation();
    feedback.setMediaFocus(true);
  });
  video.addEventListener('pause',() => {
    if (!frame) feedback.setMediaFocus(false);
  });
  document.addEventListener('closepresentation',() => {
    closePresentation();
    video.pause();
  });
  document.addEventListener('languagechange',updateLabel);
  updateLabel();
}
