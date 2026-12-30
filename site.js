// Agrandissement des toiles, commun à l'accueil et à la galerie.
{
const $=i=>document.getElementById(i),B=[...document.querySelectorAll('button[data-grand]')];
$('film').innerHTML=B.map(b=>{const m=b.firstElementChild;return `<figure><img src="${b.dataset.grand}" width="${m.width}" height="${m.height}" loading="lazy" alt="${m.alt}">${b.nextElementSibling.outerHTML}</figure>`}).join('');
const film=$('film'),vue=$('vue'),go=(i,b)=>film.scrollTo({left:i*film.clientWidth,behavior:b||'smooth'}),cur=()=>Math.round(film.scrollLeft/film.clientWidth),pas=n=>go((cur()+n+B.length)%B.length);
document.onclick=e=>{const b=e.target.closest('button[data-grand]');if(b){vue.showModal();mesure('toile/'+b.dataset.grand.split('/').pop().replace('.webp',''),b.nextElementSibling.firstElementChild.textContent);document.body.style.overflow='hidden';go(B.indexOf(b),'instant')}};
vue.onclose=()=>document.body.style.overflow='';
$('x').onclick=()=>vue.close();$('av').onclick=()=>pas(-1);$('ap').onclick=()=>pas(1);
vue.onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();pas(n)}};
}
// Mesure d'audience (GoatCounter, sans cookie). Le chemin est compté sans index.html ni paramètres.
window.goatcounter={path:p=>p.split('?')[0].replace(/index\.html$/,'')};
function mesure(path,title){try{window.goatcounter.count?.({path,title,event:true})}catch{}}
