/* PeluangQuest v3: isolated enhancement, never changes auth or learning storage */
(()=>{'use strict';
const root=document.documentElement, key='pq_ui_theme_v3';
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
root.dataset.pqTheme=read()==='dark'?'dark':'light';
function init(){
 if(document.querySelector('[data-pq-ui]'))return;
 const body=document.body, page=location.pathname.split('/').pop()||'index.html';
 const labels={'index.html':'Beranda','misi1.html':'Misi 1 · Mengenal Peluang','misi2.html':'Misi 2 · Laboratorium','misi3.html':'Misi 3 · Peluang Teoretik','misi4.html':'Misi 4 · Adventure','evaluasi.html':'Evaluasi','dashboard.html':'Ruang Guru','login.html':'Masuk','404.html':'Halaman tidak ditemukan','student-account.html':'Akun murid','student-dashboard.html':'Dashboard murid','teacher-monitor.html':'Monitoring murid','activity.html':'Riwayat aktivitas','learning-center.html':'Pengumuman dan tugas','help.html':'Bantuan dan privasi'};
 const nav=document.querySelector('.navbar'), tools=document.createElement('div');tools.className='pq-tools';tools.dataset.pqUi='true';
 const btn=(text,fn)=>{const b=document.createElement('button');b.type='button';b.className='pq-ui-button';b.textContent=text;b.addEventListener('click',fn);return b};
 const toast=document.createElement('div');toast.className='pq-toast';toast.hidden=true;toast.setAttribute('role','status');body.append(toast);let timer;
 function notify(text){toast.textContent=text;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{toast.hidden=true},2700)}
 const theme=btn('',()=>{root.dataset.pqTheme=root.dataset.pqTheme==='dark'?'light':'dark';try{localStorage.setItem(key,root.dataset.pqTheme)}catch{}updateTheme();notify(root.dataset.pqTheme==='dark'?'Tema gelap aktif':'Tema terang aktif')});
 function updateTheme(){const dark=root.dataset.pqTheme==='dark';theme.textContent=dark?'☀ Terang':'☾ Gelap';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label','Tema gelap')}
 updateTheme();tools.append(theme);
 if(page==='dashboard.html'&&document.fullscreenEnabled){const full=btn('⛶ Layar penuh',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{notify('Mode layar penuh tidak tersedia')}});document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Keluar layar penuh':'⛶ Layar penuh'});tools.append(full)}
 if(nav)nav.append(tools);else {tools.classList.add('pq-login-tools');body.prepend(tools)}
 if(nav){nav.querySelectorAll('a[href]').forEach(a=>{const href=a.getAttribute('href');if(href===page||(page==='index.html'&&href==='#'))a.setAttribute('aria-current','page')});
 const crumb=document.createElement('nav');crumb.className='pq-crumb';crumb.setAttribute('aria-label','Posisi halaman');const home=document.createElement('a');home.href='index.html';home.textContent='Beranda';const current=document.createElement('span');current.textContent=labels[page]||document.title;current.setAttribute('aria-current','page');if(page!=='index.html')crumb.append(home,document.createTextNode(' / '));crumb.append(current);nav.after(crumb);
 if(page==='index.html'){const shortcuts=document.createElement('nav');shortcuts.className='pq-shortcuts';shortcuts.setAttribute('aria-label','Akses cepat belajar');[['#misi','🎲 Misi belajar'],['evaluasi.html','📋 LKPD & Kuis'],['#progres','🏆 Progres']].forEach(([href,text])=>{const a=document.createElement('a');a.href=href;a.textContent=text;shortcuts.append(a)});crumb.after(shortcuts)}
 }
 const reading=document.createElement('div');reading.className='pq-reading';reading.setAttribute('aria-hidden','true');body.append(reading);
 const top=btn('↑ Ke atas',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));top.classList.add('pq-top');top.hidden=true;body.append(top);
 function scrollUpdate(){const max=root.scrollHeight-innerHeight;reading.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';top.hidden=scrollY<400}
 let scrollFrame=0;function scheduleScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;scrollUpdate();});}
 addEventListener('scroll',scheduleScroll,{passive:true});addEventListener('resize',scheduleScroll);scrollUpdate();
 const hero=document.querySelector('.hero,.mission-banner,.lab-banner,.theory-banner,.adventure,.ev-hero,.dash-hero,.login-header');if(hero)hero.classList.add('pq-welcome');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
