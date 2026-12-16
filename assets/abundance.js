(() => {
  const story = document.querySelector('.facilitator-story');
  if (!story) return;
  const summary = story.querySelector('summary');
  const openStoryFromHash = () => {
    if (window.location.hash === '#danielle-story') story.open = true;
  };
  window.addEventListener('hashchange', openStoryFromHash);
  openStoryFromHash();
  story.querySelector('.story-close-button').addEventListener('click', () => {
    story.open = false;
    summary.focus({preventScroll: true});
    summary.scrollIntoView({block: 'nearest', behavior: 'instant'});
  });
})();

(() => {
  const widget = document.querySelector('.contact-widget');
  if (!widget) return;
  const hero = document.querySelector('.dream-hero:lang(en)');
  if (hero && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      widget.classList.toggle('contact-hero-hidden', entry.isIntersecting);
    });
    observer.observe(hero);
  }

  const greeting = widget.querySelector('.contact-greeting');
  const dismiss = widget.querySelector('.contact-dismiss');
  if (!greeting || !dismiss) return;

  const greetingScrollDistance = 160;
  let scrollStart = Math.max(0, window.scrollY);
  const showGreetingOnScroll = () => {
    const scrollPosition = Math.max(0, window.scrollY);
    scrollStart = Math.min(scrollStart, scrollPosition);
    if (scrollPosition - scrollStart < greetingScrollDistance) return;

    greeting.hidden = false;
    window.removeEventListener('scroll', showGreetingOnScroll);
  };
  window.addEventListener('scroll', showGreetingOnScroll, {passive: true});

  dismiss.addEventListener('click', () => {
    greeting.hidden = true;
    widget.classList.add('contact-compact');
    widget.querySelector('.contact-launcher').focus({preventScroll: true});
  });
})();

document.querySelectorAll('[data-close-details]').forEach((button) => {
  const details = button.closest('details');
  if (!details) return;
  button.addEventListener('click', () => {
    details.open = false;
    details.querySelector('summary').focus({preventScroll: true});
    details.scrollIntoView({block: 'nearest', behavior: 'instant'});
  });
});
