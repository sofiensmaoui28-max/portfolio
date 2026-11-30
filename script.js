(function(){
  var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Nom lettre par lettre
  var h=document.getElementById("name");
  "Sofien Smaoui".split("").forEach(function(c){var s=document.createElement("span");s.textContent=c===" "?"\u00a0":c;h.appendChild(s)});
  // Texte qui se tape
  var roles=["Développeur web","Spécialisé Angular et Spring Boot","Passionné de multimédia","Prêt pour le PFE"],t=document.getElementById("typed"),ri=0,ci=0,del=false;
  function type(){
    var w=roles[ri];
    if(rm){t.textContent=roles[0];return}
    t.textContent=w.slice(0,ci);
    if(!del&&ci<w.length){ci++;setTimeout(type,70)}
    else if(!del){del=true;setTimeout(type,1400)}
    else if(ci>0){ci--;setTimeout(type,35)}
    else{del=false;ri=(ri+1)%roles.length;setTimeout(type,300)}
  }
  type();
  // Lueur qui suit la souris
  var g=document.querySelector(".glow");
  window.addEventListener("pointermove",function(e){g.style.setProperty("--mx",e.clientX+"px");g.style.setProperty("--my",e.clientY+"px")});
  // Compteurs
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);
    var n=+e.target.dataset.n,i=0;
    var id=setInterval(function(){i++;e.target.textContent=i;if(i>=n)clearInterval(id)},rm?1:900/n);
  })},{threshold:.6});
  document.querySelectorAll("[data-n]").forEach(function(el){io.observe(el)});
  // Parcours déroulant
  document.querySelectorAll(".item button").forEach(function(b){b.addEventListener("click",function(){
    var it=b.parentElement,o=it.classList.toggle("open");b.setAttribute("aria-expanded",o);
  })});
  // Filtre compétences
  var chips=document.querySelectorAll(".chip");
  chips.forEach(function(c){c.addEventListener("click",function(){
    chips.forEach(function(x){x.setAttribute("aria-pressed",x===c)});
    document.querySelectorAll(".sk").forEach(function(s){s.classList.toggle("off",c.dataset.f!=="all"&&s.dataset.c!==c.dataset.f)});
  })});
  // Carte 3D
  var card=document.getElementById("card");
  if(!rm){
    card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="rotateY("+x*10+"deg) rotateX("+-y*10+"deg)"});
    card.addEventListener("pointerleave",function(){card.style.transform=""});
  }
  // Copier email
  var toast=document.getElementById("toast");
  document.getElementById("copy").addEventListener("click",function(){
    var m=document.getElementById("mail").textContent;
    function ok(){toast.textContent="Email copié."}
    try{navigator.clipboard.writeText(m).then(ok,function(){toast.textContent="Copie impossible : sélectionnez l’adresse."})}catch(e){toast.textContent="Copie impossible : sélectionnez l’adresse."}
  });
  // Thème
  var root=document.documentElement;
  document.getElementById("theme").addEventListener("click",function(){
    var dark=getComputedStyle(root).colorScheme.indexOf("dark")===0;
    root.setAttribute("data-theme",dark?"light":"dark");
  });
})();
