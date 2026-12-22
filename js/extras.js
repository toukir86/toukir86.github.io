(()=>{
const $=id=>document.getElementById(id);
const mode=document.querySelector('.mode');
let dark=matchMedia('(prefers-color-scheme: dark)').matches;
try {dark=(localStorage.getItem('noor-theme')|| (dark?'dark':'light'))==='dark'}catch{}
function theme(){
 document.documentElement.dataset.theme=dark?'dark':'light';
 mode.textContent=dark?'☀ Light mode':'☾ Dark mode';
}
theme();
mode.onclick=()=>{dark=!dark;theme();try{localStorage.setItem('noor-theme',dark?'dark':'light')}catch{}};

if($('reader')){
 let page=1;
 const show=()=>{
  $('sheet').src='assets/cv/page-'+page+'.webp';
  $('sheet').alt='Academic CV of Syed Toukir Ahmed Noor, page '+page;
  $('pageNo').textContent=page+' / 4';
  $('prev').disabled=page===1;$('next').disabled=page===4;
  $('sheet').parentElement.scrollLeft=0;
 };
 $('prev').onclick=()=>{page--;show()};
 $('next').onclick=()=>{page++;show()};
 $('zoom').onclick=()=>{$('zoom').textContent=$('sheet').classList.toggle('zoomed')?'Fit page':'Zoom in'};
 $('reader').oncontextmenu=e=>e.preventDefault();
 show();
}

for(const section of document.querySelectorAll('.research-interests,#projects,#directions,#highlights,#conferences,#teaching,#training,.skills,#service')){
 const box=section.querySelector('.container'),title=section.querySelector('h2');
 const top=title.closest('.section-header')||title;
 const details=document.createElement('details'),summary=document.createElement('summary');
 const kicker=box.querySelector('.research-kicker');
 if(kicker)summary.append(kicker);
 summary.append(title);
 if(top!==title)top.remove();
 details.append(summary,...box.childNodes);
 box.append(details);section.classList.add('fold');
}
function reveal(hash,scroll){
 const target=$(hash.slice(1));
 if(!target)return;
 const details=target.closest('details')||target.querySelector(':scope > .container > details');
 if(details)details.open=true;
 if(scroll)requestAnimationFrame(()=>target.scrollIntoView());
}
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]');
 if(a)reveal(a.hash,false);
},true);
addEventListener('hashchange',()=>reveal(location.hash,true));
if(location.hash)reveal(location.hash,true);
})();