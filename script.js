// menu do celular
(function(){
  var b=document.querySelector('.burger'), n=document.querySelector('nav');
  if(!b||!n) return;
  b.addEventListener('click',function(){ var a=n.classList.toggle('aberto'); b.setAttribute('aria-expanded',a); });
  n.querySelectorAll('a').forEach(function(l){ l.addEventListener('click',function(){ n.classList.remove('aberto'); b.setAttribute('aria-expanded',false); }); });
})();

// fotos que se trocam sozinhas
(function(){
  var fotos=document.querySelectorAll('.slider .foto');
  if(!fotos.length) return;
  var pontosBox=document.querySelector('.pontos'), atual=0, timer, pontos=[];
  fotos.forEach(function(f,i){
    var p=document.createElement('button'); p.setAttribute('aria-label','Foto '+(i+1));
    if(i===0) p.classList.add('ativo');
    p.addEventListener('click',function(){ mostrar(i); iniciar(); });
    pontosBox.appendChild(p); pontos.push(p);
  });
  function mostrar(i){
    fotos[atual].classList.remove('ativo'); pontos[atual].classList.remove('ativo');
    atual=(i+fotos.length)%fotos.length;
    fotos[atual].classList.add('ativo'); pontos[atual].classList.add('ativo');
  }
  function iniciar(){ clearInterval(timer); timer=setInterval(function(){ mostrar(atual+1); },5000); }
  document.querySelector('.seta.esq').addEventListener('click',function(){ mostrar(atual-1); iniciar(); });
  document.querySelector('.seta.dir').addEventListener('click',function(){ mostrar(atual+1); iniciar(); });
  // arrastar com o dedo no celular
  var x0=null, s=document.querySelector('.slider');
  s.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
  s.addEventListener('touchend',function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40){ mostrar(atual+(dx<0?1:-1)); iniciar(); } x0=null; });
  iniciar();
})();

// aparecer ao rolar
(function(){
  var els=document.querySelectorAll('.surge');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('visivel')}); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('visivel'); io.unobserve(e.target); } }); },{threshold:.15});
  els.forEach(function(e){ io.observe(e); });
})();
