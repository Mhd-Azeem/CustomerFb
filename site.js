const languages = new Set(['en', 'ne', 'ta', 'si', 'hi', 'ml']);
const storageKey = 'gulfpath-language';

function readLanguage() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-language]');
  if (!link) return;
  try {
    localStorage.setItem(storageKey, link.hreflang);
  } catch {
    // Each language link works without storage.
  }
});

const alias = document.body.dataset.alias;
if (alias) {
  const current = new URL(location.href);
  const requested = current.searchParams.get('lang');
  const language = requested ?? readLanguage();
  if (languages.has(language) && (language !== document.documentElement.lang || requested === language)) {
    const page = alias === 'privacy' ? 'privacy/' : '';
    const next = new URL('/' + language + '/' + page, current);
    current.searchParams.delete('lang');
    next.search = current.search;
    next.hash = current.hash;
    location.replace(next);
  }
}

if ('IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.3 });
  for (const step of document.querySelectorAll('.timeline li')) observer.observe(step);
}

const errorRouteLanguage = location.pathname.split('/')[1];
const errorLanguage = languages.has(errorRouteLanguage) ? errorRouteLanguage : readLanguage();
const errorTemplate = document.getElementById('error-' + errorLanguage);
if (errorTemplate) {
  document.documentElement.lang = errorLanguage;
  document.title = errorTemplate.dataset.title;
  document.body.replaceChildren(errorTemplate.content.cloneNode(true));
}

/* UI/UX 2.3 */
(()=>{
const header=document.querySelector('.header-row'),nav=document.querySelector('.mobile-nav');if(!header||!nav)return;
const lang=document.documentElement.lang;
const label=({en:'Menu',ta:'பட்டி',si:'මෙනුව',hi:'मेनू',ne:'मेनु',ml:'മെനു'})[lang]||'Menu';
const button=document.createElement('button');button.type='button';button.className='gp-toggle';button.textContent='☰';button.setAttribute('aria-label',label);button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','gp-menu');header.append(button);
const menu=document.createElement('nav');menu.id='gp-menu';menu.className='gp-menu';menu.hidden=true;menu.setAttribute('aria-label',label);
const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',({en:'Close',ta:'மூடு',si:'වසන්න',hi:'बंद करें',ne:'बन्द गर्नुहोस्',ml:'അടയ്ക്കുക'})[lang]||'Close');menu.append(close);
const footerLinks=document.querySelector('.footer-links');
const sourceLinks=footerLinks?.querySelectorAll('a');
const home=nav.querySelector('a');
if(home)menu.append(home.cloneNode(true));
for(const a of (sourceLinks?.length?sourceLinks:nav.querySelectorAll('a')))if(!home||a.href!==home.href)menu.append(a.cloneNode(true));
document.body.classList.add('gp-menu-ready');
button.append(document.createTextNode(' '+label));
const shade=document.createElement('div');shade.className='gp-shade';shade.hidden=true;shade.setAttribute('aria-hidden','true');
const rear=document.createElement('div');rear.className='gp-rear';const front=document.createElement('div');front.className='gp-front';const logo=header.querySelector('img');if(logo){const img=logo.cloneNode();img.alt='';front.append(img);}shade.append(rear,front);document.body.append(shade,menu);
const media=matchMedia('(max-width:1024px)');let inerted=[];
let closing=false, closeTimer;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function finishClose(){clearTimeout(closeTimer);menu.hidden=true;shade.hidden=true;for(const el of inerted)el.inert=false;inerted=[];closing=false;if(media.matches)button.focus();}
function hide(){if(menu.hidden||closing)return;closing=true;menu.classList.remove('gp-open');shade.classList.remove('gp-open');button.setAttribute('aria-expanded','false');if(reduced.matches||!media.matches)finishClose();else closeTimer=setTimeout(finishClose,380);}
function show(){if(!media.matches||!menu.hidden)return;menu.hidden=false;shade.hidden=false;button.setAttribute('aria-expanded','true');inerted=[...document.body.children].filter(el=>el!==menu&&el!==shade&&!el.inert&&!['SCRIPT','TEMPLATE'].includes(el.tagName));for(const el of inerted)el.inert=true;void menu.offsetWidth;menu.classList.add('gp-open');shade.classList.add('gp-open');close.focus();}
button.addEventListener('click',show);close.addEventListener('click',hide);shade.addEventListener('click',hide);menu.addEventListener('click',e=>{if(e.target.closest('a'))hide();});
document.addEventListener('keydown',e=>{if(menu.hidden)return;if(e.key==='Escape')hide();if(e.key==='Tab'){const items=[...menu.querySelectorAll('button,a')];if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus();}}});media.addEventListener('change',()=>{if(!media.matches){if(closing)finishClose();else hide();}});
const loader=document.createElement('div');loader.className='gp-loader';loader.hidden=true;loader.setAttribute('role','status');loader.setAttribute('aria-label',({en:'Loading',ta:'ஏற்றுகிறது',si:'පූරණය වෙමින්',hi:'लोड हो रहा है',ne:'लोड हुँदैछ',ml:'ലോഡ് ചെയ്യുന്നു'})[lang]||'Loading');document.body.append(loader);
if(document.readyState!=='complete'){loader.hidden=false;window.addEventListener('load',()=>{loader.hidden=true;},{once:true});}
window.addEventListener('pageshow',()=>{loader.hidden=true;});
})();

/* Organic growth: optional analytics events, no tracker loaded or personal data collected here. */
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="https://wa.me/"]');
  if (link && typeof window.gtag === 'function') window.gtag('event','whatsapp_enquiry',{page_language:document.documentElement.lang, page_path:location.pathname});
});
