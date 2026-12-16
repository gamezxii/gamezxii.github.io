const $ = query => document.querySelector(query);
const root = document.documentElement;
const theme = $('.theme');
const dark = matchMedia('(prefers-color-scheme: dark)');
let preferred;
try { preferred = localStorage.getItem('theme'); } catch {}
function syncTheme(){
  root.dataset.theme = preferred || (dark.matches ? 'dark' : 'light');
  theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
syncTheme();
dark.addEventListener('change',syncTheme);
theme.addEventListener('click',()=>{
  preferred = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('theme',preferred); } catch {}
});

const menu = $('.menu');
const nav = $('#nav');
function openNav(value){
  nav.classList.toggle('open',value);
  menu.setAttribute('aria-expanded',String(value));
}
menu.addEventListener('click',()=> openNav(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))openNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key === 'Escape' && nav.classList.contains('open')){openNav(false);menu.focus()}
});
matchMedia('(max-width: 900px)').addEventListener('change',()=>openNav(false));

const tabs = [...document.querySelectorAll('[role=tab]')];
function pick(n){
  tabs.forEach((tab,i)=>{
    tab.setAttribute('aria-selected',String(n===i));
    tab.tabIndex=n===i ? 0 : -1;
    $('#case'+i).hidden=i!==n;
  });
}
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>pick(i));
  t.addEventListener('keydown',e=>{
    const keys={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();pick(keys[e.key]);tabs[keys[e.key]].focus()}
  });
});
document.querySelectorAll('[data-study]').forEach(a=>a.addEventListener('click',()=>pick(Number(a.dataset.study))));
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add('entered');io.unobserve(target)}
    });
  });
  document.querySelectorAll('li,.project,.section-lead,#contact .split').forEach(e=>io.observe(e));
}
