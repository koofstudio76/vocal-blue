(function(){
  const qs = (s) => document.querySelector(s);
  const qsa = (s) => document.querySelectorAll(s);

  function openIntro(){
    const preloader = qs('.preloader');
    const door = qs('.door');
    document.body.classList.add('site-ready');
    if (door) door.classList.add('door--open');
    if (preloader) setTimeout(() => preloader.classList.add('hide'), 380);
  }

  window.addEventListener('load', openIntro);
  setTimeout(openIntro, 1800); // страховка: сайт не должен зависнуть на прелоадере/шторках

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.title', { y: 80, opacity: 0, duration: 1.25, ease: 'power3.out', delay: .45 });
    gsap.from('.eyebrow,.subtitle,.hero__meta', { y: 32, opacity: 0, duration: 1, stagger: .15, delay: .65 });

    qsa('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    gsap.utils.toArray('.section__head,.bio-grid,.media-grid,.contact-card,.rep-item,.split-gallery').forEach((el) => {
      gsap.from(el, {
        y: 56,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 84%' }
      });
    });

    const track = qs('.agenda-track');
    if (track && track.scrollWidth > window.innerWidth) {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 80),
        ease: 'none',
        scrollTrigger: {
          trigger: '.agenda',
          start: 'top top',
          end: () => '+=' + Math.max(track.scrollWidth, window.innerHeight),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    }
  }
})();
