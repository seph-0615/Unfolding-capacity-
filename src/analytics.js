// Lightweight, optional analytics. Nothing loads unless an ID is configured in .env
//   VITE_PLAUSIBLE_DOMAIN=unfoldingcapacity.com   (Plausible, cookie-free)
//   VITE_GA_ID=G-XXXXXXXXXX                       (Google Analytics 4)

const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN;
const GA_ID = import.meta.env.VITE_GA_ID;

export const track = (event, props = {}) => {
  try {
    if (PLAUSIBLE_DOMAIN && window.plausible) window.plausible(event, { props });
    if (GA_ID && window.gtag) window.gtag('event', event, props);
  } catch {
    /* analytics must never break the site */
  }
};

const addScript = (src, attrs = {}) => {
  const s = document.createElement('script');
  s.src = src;
  s.async = true;
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
  document.head.appendChild(s);
};

export const initAnalytics = () => {
  if (PLAUSIBLE_DOMAIN) {
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
    addScript('https://plausible.io/js/script.js', { defer: '', 'data-domain': PLAUSIBLE_DOMAIN });
  }
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }

  // Track key link clicks automatically (catalogue, WhatsApp, social profiles, email)
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href.includes('wa.me/c/')) track('catalogue_click');
    else if (href.includes('whatsapp.com')) track('whatsapp_channel_click');
    else if (href.includes('linkedin.com')) track('linkedin_click');
    else if (href.includes('instagram.com')) track('instagram_click');
    else if (href.includes('youtube.com')) track('youtube_click');
    else if (href.startsWith('mailto:')) track('email_click');
  });
};
