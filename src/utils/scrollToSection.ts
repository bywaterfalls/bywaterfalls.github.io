/**
 * Smoothly scrolls to a target section ID inside the main scroll container.
 */
export function scrollToSection(href: string) {
  if (!href.startsWith('#')) return;
  const target = document.querySelector(href);
  if (!target) return;

  const container = document.getElementById('scroll-container');
  if (!container) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const paddingOffset = href.startsWith('#solution-') ? 20 : 0;
  const top = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top) - paddingOffset);

  container.scrollTo({ top, behavior: 'smooth' });
}
