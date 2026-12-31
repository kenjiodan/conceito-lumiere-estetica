// Lumière Estética Avançada — interações da página
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* ---------- dados ---------- */
var TREATMENTS=[
 {id:"glow",cat:"facial",catLabel:"Facial",name:"Glow Facial Lumière",dur:"60 min",sessions:"Sessão única",
  desc:"Limpeza profunda, esfoliação enzimática e máscara iluminadora para devolver viço e uniformidade à pele.",
  detail:"Ideal antes de eventos. Inclui análise de pele, extração suave, massagem facial relaxante e finalização com proteção solar."},
 {id:"skinbooster",cat:"facial",catLabel:"Facial",name:"Hidratação Profunda",dur:"50 min",sessions:"3 sessões",
  desc:"Protocolo de hidratação intensiva que restaura a barreira cutânea e a maciez, com ativos calmantes.",
  detail:"Indicado para peles desidratadas ou sensibilizadas. O plano é ajustado após avaliação e pode combinar home care orientado."},
 {id:"peeling",cat:"facial",catLabel:"Facial",name:"Renovação Suave",dur:"45 min",sessions:"4 sessões",
  desc:"Renovação celular progressiva para textura mais lisa e tom mais uniforme, respeitando o tempo da sua pele.",
  detail:"Trabalhamos em camadas leves e progressivas. A indicação e a intensidade são definidas somente após avaliação presencial."},
 {id:"drenagem",cat:"corporal",catLabel:"Corporal",name:"Drenagem Modeladora",dur:"60 min",sessions:"6 sessões",
  desc:"Manobras precisas que estimulam a circulação e trazem sensação de leveza e bem-estar ao corpo todo.",
  detail:"Sessões com ritmo e pressão ajustados ao seu conforto. Recomendamos hidratação reforçada nos dias de sessão."},
 {id:"contorno",cat:"corporal",catLabel:"Corporal",name:"Contorno Corporal",dur:"75 min",sessions:"8 sessões",
  desc:"Protocolo corporal completo que combina técnicas manuais e tecnologia para cuidar do contorno com método.",
  detail:"Começa com avaliação corporal detalhada e registro de medidas de acompanhamento, sem promessas milagrosas."},
 {id:"massagem",cat:"bemestar",catLabel:"Bem-estar",name:"Ritual Relaxante",dur:"90 min",sessions:"Sessão única",
  desc:"Massagem completa com aromaterapia e pedras aquecidas, num ambiente pensado para desligar do mundo.",
  detail:"Você escolhe a intensidade e a fragrância do ritual. Perfeito para presentear ou para o seu dia de pausa."},
 {id:"reflexo",cat:"bemestar",catLabel:"Bem-estar",name:"Spa dos Pés & Reflexologia",dur:"45 min",sessions:"Sessão única",
  desc:"Escalda-pés, esfoliação e reflexologia para aliviar o cansaço acumulado e renovar as energias.",
  detail:"Finaliza com hidratação profunda e chá de boas-vindas servido na sala de descanso."},
 {id:"capilar",cat:"bemestar",catLabel:"Bem-estar",name:"Terapia Capilar",dur:"60 min",sessions:"4 sessões",
  desc:"Cuidado do couro cabeludo com massagem, ativos fortalecedores e ritual de relaxamento profundo.",
  detail:"Indicado para quem busca fios com mais brilho e couro cabeludo equilibrado. Avaliação prévia recomendada."},
 {id:"noiva",cat:"facial",catLabel:"Facial",name:"Ritual Pré-Evento",dur:"90 min",sessions:"Programa",
  desc:"Um programa completo nas semanas que antecedem o seu grande dia: pele, corpo e relaxamento em harmonia.",
  detail:"Cronograma personalizado com sessões faciais e corporais, pensado para você chegar radiante e descansada."}
];

var PROTOCOLS={
 radiancia:{name:"Protocolo <em>Radiância</em>",treat:"glow",
   text:"Foco em viço, uniformidade e aquela luz que parece vir de dentro — com sessões progressivas e home care orientado.",
   steps:["Avaliação e análise de pele","Sessões de glow + hidratação profunda","Reavaliação e ajuste do plano"]},
 firmeza:{name:"Protocolo <em>Firmeza & Textura</em>",treat:"peeling",
   text:"Renovação progressiva e estímulo de firmeza, respeitando o tempo de resposta da sua pele em cada etapa.",
   steps:["Avaliação de textura e elasticidade","Ciclo de renovação suave","Manutenção e home care guiado"]},
 contorno:{name:"Protocolo <em>Contorno</em>",treat:"contorno",
   text:"Cuidado corporal com método: drenagem, tecnologia e acompanhamento de medidas ao longo do programa.",
   steps:["Avaliação corporal completa","Sessões de contorno + drenagem","Reavaliação de medidas e plano de manutenção"]},
 relax:{name:"Ritual <em>Desacelerar</em>",treat:"massagem",
   text:"Uma pausa completa para corpo e mente, com aromaterapia e técnicas de relaxamento profundo.",
   steps:["Escolha de fragrância e intensidade","Ritual completo de 90 minutos","Chá e sala de descanso ao final"]}
};

var TESTIMONIALS=[
 {text:"“Saí da primeira sessão me sentindo cuidada nos mínimos detalhes. O ambiente, o atendimento, tudo transmite calma.”",
  who:"Cliente demonstrativa A",sub:"Depoimento fictício de demonstração"},
 {text:"“Gostei de não prometerem milagre: explicaram o plano, os tempos e acompanharam cada etapa comigo.”",
  who:"Cliente demonstrativa B",sub:"Depoimento fictício de demonstração"},
 {text:"“O agendamento pelo site foi rapidinho e, no dia, a sala já estava preparada só pra mim. Experiência premium de verdade.”",
  who:"Cliente demonstrativa C",sub:"Depoimento fictício de demonstração"}
];

var FAQS=[
 {q:"Preciso passar por avaliação antes de começar?",
  a:"Sim. A primeira visita é uma avaliação completa e sem compromisso: entendemos sua pele, seu objetivo e só então desenhamos o protocolo ideal para você."},
 {q:"Os tratamentos servem para qualquer tipo de pele?",
  a:"Cada protocolo é adaptado após a avaliação. Se algo não for indicado para o seu caso, explicamos o porquê e sugerimos o caminho mais seguro."},
 {q:"Como funciona o agendamento pelo site?",
  a:"Você escolhe tratamento, dia e horário nesta página. Em um site real, a clínica receberia o pedido e confirmaria pelo canal que você preferir."},
 {q:"Posso remarcar meu horário?",
  a:"Claro. Pedimos apenas que avise com antecedência para conseguirmos reorganizar a agenda e atender todo mundo com calma."},
 {q:"Vocês garantem resultado?",
  a:"Nenhum tratamento sério garante resultados idênticos para todas as pessoas. O que garantimos é método, acompanhamento próximo e transparência em cada etapa."}
];

/* ---------- marquee ---------- */
var words=["Glow Facial","Drenagem Modeladora","Ritual Relaxante","Hidratação Profunda","Contorno Corporal","Terapia Capilar","Pré-Evento"];
var half=words.map(function(w){return "<span>"+w+"</span><i>✦</i>"}).join("");
$("#marqueeTrack").innerHTML=half+half;

/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
},{threshold:.14});
$$(".reveal").forEach(function(el){io.observe(el)});

/* ---------- header / float ---------- */
var header=$("#header"),floatBtn=$("#floatBtn");
function onScroll(){
  header.classList.toggle("scrolled",window.scrollY>window.innerHeight*.72);
  var r=$("#agendar").getBoundingClientRect();
  floatBtn.classList.toggle("hidden",window.scrollY<420||(r.top<window.innerHeight&&r.bottom>0));
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* ---------- tratamentos ---------- */
var cardsEl=$("#cards"),selectEl=$("#tratamento");
selectEl.innerHTML='<option value="">Selecione um tratamento…</option>'+
  TREATMENTS.map(function(t){return '<option value="'+t.id+'">'+t.name+"</option>"}).join("")+
  '<option value="avaliacao">Ainda não sei — quero avaliação</option>';

cardsEl.innerHTML=TREATMENTS.map(function(t){
  return '<article class="card reveal in" data-cat="'+t.cat+'" data-id="'+t.id+'">'+
    '<div class="card-visual v-'+t.cat+'"><span class="tag">'+t.catLabel+"</span></div>"+
    '<div class="card-body"><h3>'+t.name+"</h3><p>"+t.desc+"</p>"+
    '<div class="card-meta"><span>◷ '+t.dur+'</span><span>✦ '+t.sessions+"</span></div>"+
    '<div class="card-detail">'+t.detail+"</div>"+
    '<div class="card-actions">'+
      '<button class="btn btn-outline" type="button" data-act="detail">Detalhes</button>'+
      '<button class="btn btn-green" type="button" data-act="pick">Selecionar</button>'+
    "</div></div></article>";
}).join("");

function pickTreatment(id,scroll){
  selectEl.value=id;
  $$(".card").forEach(function(c){c.classList.toggle("selected",c.dataset.id===id)});
  clearError("f-trat");
  if(scroll)$("#agendar").scrollIntoView({behavior:"smooth"});
}
cardsEl.addEventListener("click",function(e){
  var btn=e.target.closest("button");if(!btn)return;
  var card=btn.closest(".card");
  if(btn.dataset.act==="detail"){
    card.classList.toggle("open");
    btn.textContent=card.classList.contains("open")?"Fechar":"Detalhes";
  }else pickTreatment(card.dataset.id,true);
});
selectEl.addEventListener("change",function(){
  $$(".card").forEach(function(c){c.classList.toggle("selected",c.dataset.id===selectEl.value)});
  clearError("f-trat");
});

function setFilter(f){
  $$(".chip").forEach(function(ch){ch.classList.toggle("active",ch.dataset.filter===f)});
  $$(".card").forEach(function(c){
    var show=f==="todos"||c.dataset.cat===f;
    c.classList.toggle("hide",!show);
    if(show){c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}
  });
}
$$(".chip").forEach(function(ch){
  ch.addEventListener("click",function(){setFilter(ch.dataset.filter)});
});

/* ---------- antes / depois ---------- */
var ba=$("#ba"),baPos=50,baAnim=null;
function setBA(p){
  baPos=Math.max(4,Math.min(96,p));
  ba.style.setProperty("--pos",baPos+"%");
  ba.setAttribute("aria-valuenow",Math.round(baPos));
}
function baFromEvent(e){
  var r=ba.getBoundingClientRect();
  setBA((e.clientX-r.left)/r.width*100);
}
var baDrag=false;
ba.addEventListener("pointerdown",function(e){baDrag=true;ba.setPointerCapture(e.pointerId);baFromEvent(e);stopTourSoon()});
ba.addEventListener("pointermove",function(e){if(baDrag)baFromEvent(e)});
["pointerup","pointercancel"].forEach(function(ev){ba.addEventListener(ev,function(){baDrag=false})});
ba.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"){setBA(baPos-4);e.preventDefault()}
  if(e.key==="ArrowRight"){setBA(baPos+4);e.preventDefault()}
});
function animateBA(){
  cancelAnimationFrame(baAnim);
  var start=null;
  function frame(ts){
    if(!start)start=ts;
    var t=(ts-start)/2600;
    if(t>=1){setBA(50);return}
    setBA(50+38*Math.sin(t*Math.PI*2-Math.PI/2)*-1*-1); /* vai e volta */
    baAnim=requestAnimationFrame(frame);
  }
  baAnim=requestAnimationFrame(frame);
}

/* ---------- protocolo ---------- */
var protoState={goal:"radiancia",time:"60",pace:"equilibrado"};
function renderProto(){
  var p=PROTOCOLS[protoState.goal];
  var base={radiancia:4,firmeza:6,contorno:8,relax:1}[protoState.goal];
  var mult={leve:.75,equilibrado:1,intensivo:1.35}[protoState.pace];
  var sessions=Math.max(1,Math.round(base*mult));
  var weeks=protoState.goal==="relax"?"—":Math.max(2,Math.round(sessions*(protoState.pace==="intensivo"?.6:1)));
  var el=$("#protoResult");
  el.innerHTML='<p class="eyebrow">Sugestão demonstrativa</p><h3>'+p.name+"</h3><p>"+p.text+"</p>"+
    '<div class="proto-stats">'+
      "<div><b>"+sessions+"</b><small>"+(sessions===1?"sessão":"sessões")+"</small></div>"+
      "<div><b>"+protoState.time+" min</b><small>por sessão</small></div>"+
      "<div><b>"+weeks+"</b><small>"+(weeks==="—"?"pausa única":"semanas de plano")+"</small></div>"+
    "</div>"+
    '<ul class="proto-steps">'+p.steps.map(function(s,i){return "<li><b>"+(i+1)+".</b><span>"+s+"</span></li>"}).join("")+"</ul>"+
    '<button class="btn btn-gold" type="button" id="protoPick">Agendar este protocolo</button>'+
    '<p style="margin-top:16px;font-size:.82rem;color:rgba(243,234,216,.6)">Valores e definição final são apresentados na avaliação presencial.</p>';
  el.classList.remove("fade-swap");void el.offsetWidth;el.classList.add("fade-swap");
  $("#protoPick").addEventListener("click",function(){pickTreatment(p.treat,true)});
}
$$(".opts").forEach(function(group){
  group.addEventListener("click",function(e){
    var btn=e.target.closest(".opt");if(!btn)return;
    $$(".opt",group).forEach(function(o){o.classList.toggle("active",o===btn)});
    protoState[group.dataset.group]=btn.dataset.value;
    renderProto();
  });
});
renderProto();

/* ---------- depoimentos ---------- */
var track=$("#track"),dotsEl=$("#dots"),slideIdx=0,slideTimer=null;
track.innerHTML=TESTIMONIALS.map(function(t){
  return '<figure class="slide"><div class="stars">★★★★★</div><blockquote>'+t.text+"</blockquote>"+
    "<figcaption>"+t.who+"<small>"+t.sub+"</small></figcaption></figure>";
}).join("");
dotsEl.innerHTML=TESTIMONIALS.map(function(_,i){
  return '<button type="button" aria-label="Depoimento '+(i+1)+'"><i></i></button>';
}).join("");
function goSlide(i){
  slideIdx=(i+TESTIMONIALS.length)%TESTIMONIALS.length;
  track.style.transform="translateX(-"+slideIdx*100+"%)";
  $$("button",dotsEl).forEach(function(d,j){d.classList.toggle("active",j===slideIdx)});
}
function autoSlide(){clearInterval(slideTimer);slideTimer=setInterval(function(){goSlide(slideIdx+1)},5200)}
$$("button",dotsEl).forEach(function(d,i){
  d.addEventListener("click",function(){goSlide(i);autoSlide()});
});
var touchX=null;
$("#carousel").addEventListener("touchstart",function(e){touchX=e.touches[0].clientX},{passive:true});
$("#carousel").addEventListener("touchend",function(e){
  if(touchX===null)return;
  var dx=e.changedTouches[0].clientX-touchX;
  if(Math.abs(dx)>42){goSlide(slideIdx+(dx<0?1:-1));autoSlide()}
  touchX=null;
},{passive:true});
goSlide(0);autoSlide();

/* ---------- FAQ ---------- */
var faqEl=$("#faq");
faqEl.innerHTML=FAQS.map(function(f){
  return '<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">'+f.q+
    '<span class="plus">+</span></button><div class="faq-a"><p>'+f.a+"</p></div></div>";
}).join("");
function toggleFaq(item,force){
  var open=force!==undefined?force:!item.classList.contains("open");
  $$(".faq-item").forEach(function(it){
    it.classList.remove("open");
    $(".faq-a",it).style.maxHeight="0px";
    $(".faq-q",it).setAttribute("aria-expanded","false");
  });
  if(open){
    item.classList.add("open");
    var a=$(".faq-a",item);a.style.maxHeight=a.scrollHeight+"px";
    $(".faq-q",item).setAttribute("aria-expanded","true");
  }
}
faqEl.addEventListener("click",function(e){
  var q=e.target.closest(".faq-q");if(q)toggleFaq(q.closest(".faq-item"));
});

/* ---------- formulário ---------- */
var times=["9h00","10h30","13h00","14h30","16h00","17h30","18h30"];
var chosenTime="";
$("#times").innerHTML=times.map(function(t){
  return '<button class="time" type="button" data-time="'+t+'">'+t+"</button>";
}).join("");
$("#times").addEventListener("click",function(e){
  var b=e.target.closest(".time");if(!b)return;
  chosenTime=b.dataset.time;
  $$(".time").forEach(function(t){t.classList.toggle("active",t===b)});
  clearError("f-hora");
});
var tel=$("#telefone");
tel.addEventListener("input",function(){
  var d=tel.value.replace(/\D/g,"").slice(0,11);
  var out=d;
  if(d.length>2)out="("+d.slice(0,2)+") "+d.slice(2);
  if(d.length>7)out="("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
  tel.value=out;
});
var dateEl=$("#data");
dateEl.min=new Date().toISOString().slice(0,10);
function setError(id,bad){$("#"+id).classList.toggle("error",bad);return !bad}
function clearError(id){var el=$("#"+id);if(el)el.classList.remove("error")}
["nome","telefone","email","data"].forEach(function(id){
  $("#"+id).addEventListener("input",function(){
    clearError({nome:"f-nome",telefone:"f-tel",email:"f-email",data:"f-data"}[id]);
  });
});
$("#consent").addEventListener("change",function(){$("#consentErr").style.display="none"});

$("#bookForm").addEventListener("submit",function(e){
  e.preventDefault();
  var nome=$("#nome").value.trim();
  var digits=tel.value.replace(/\D/g,"");
  var email=$("#email").value.trim();
  var ok=true;
  ok=setError("f-nome",nome.length<3)&&ok;
  ok=setError("f-tel",digits.length<10)&&ok;
  ok=setError("f-email",email!==""&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))&&ok;
  ok=setError("f-trat",!selectEl.value)&&ok;
  ok=setError("f-data",!dateEl.value||dateEl.value<dateEl.min)&&ok;
  ok=setError("f-hora",!chosenTime)&&ok;
  var consent=$("#consent").checked;
  $("#consentErr").style.display=consent?"none":"block";
  ok=consent&&ok;
  if(!ok){
    var first=$(".field.error input,.field.error select");
    if(first)first.focus();
    return;
  }
  var treatName=selectEl.options[selectEl.selectedIndex].text;
  var niceDate=new Date(dateEl.value+"T12:00:00").toLocaleDateString("pt-BR",
    {weekday:"long",day:"numeric",month:"long"});
  var code="LUM-"+Math.random().toString(36).slice(2,7).toUpperCase();
  $("#formFields").style.display="none";
  var box=$("#confirmBox");
  var safeName=nome.split(" ")[0].replace(/[<>&"']/g,"");
  box.innerHTML='<div class="seal">✦</div><h3>Pedido registrado, '+safeName+"!</h3>"+
    "<p>Nesta demonstração, a confirmação acontece só aqui na tela.<br>Em um site real, a clínica receberia este pedido na hora.</p>"+
    '<div class="summary">'+
      "<div><span>Tratamento</span><b>"+treatName+"</b></div>"+
      "<div><span>Data</span><b>"+niceDate+"</b></div>"+
      "<div><span>Horário</span><b>"+chosenTime+"</b></div>"+
      "<div><span>Contato</span><b>"+tel.value+"</b></div>"+
      "<div><span>Código</span><b>"+code+"</b></div>"+
    "</div>"+
    '<button class="btn btn-green" type="button" id="againBtn">Fazer novo agendamento</button>';
  box.classList.add("show");
  box.scrollIntoView({behavior:"smooth",block:"center"});
  $("#againBtn").addEventListener("click",function(){
    box.classList.remove("show");box.innerHTML="";
    $("#formFields").style.display="";
    $("#bookForm").reset();chosenTime="";
    $$(".time").forEach(function(t){t.classList.remove("active")});
    $$(".card").forEach(function(c){c.classList.remove("selected")});
  });
});

/* ---------- modo apresentação (tour p/ vídeo) ---------- */
var touring=false,tourTimers=[],tourGuardUntil=0;
var caption=$("#tourCaption"),bar=$("#tourBar");
function later(fn,ms){tourTimers.push(setTimeout(fn,ms))}
function showCaption(txt){
  caption.textContent=txt;caption.classList.add("show");
}
function goTo(sel){var el=$(sel);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}
function clickOpt(group,value){
  var b=$('.opts[data-group="'+group+'"] .opt[data-value="'+value+'"]');
  if(b)b.click();
}
var TOUR=[
 {cap:"✦ Lumière — Estética Avançada",wait:3400,fn:function(){goTo("#inicio")}},
 {cap:"A experiência em três tempos",wait:3400,fn:function(){goTo("#experiencia")}},
 {cap:"Tratamentos com filtro por categoria",wait:3000,fn:function(){goTo("#tratamentos");setFilter("todos")}},
 {cap:"Facial",wait:2600,fn:function(){setFilter("facial")}},
 {cap:"Corporal",wait:2600,fn:function(){setFilter("corporal")}},
 {cap:"Bem-estar",wait:3000,fn:function(){setFilter("bemestar")}},
 {cap:"Antes e depois — arraste o controle",wait:4200,fn:function(){setFilter("todos");goTo("#resultados");later(animateBA,900)}},
 {cap:"Seletor de protocolo personalizado",wait:3000,fn:function(){goTo("#protocolo");clickOpt("goal","radiancia")}},
 {cap:"Firmeza e textura",wait:2600,fn:function(){clickOpt("goal","firmeza")}},
 {cap:"Contorno corporal",wait:3000,fn:function(){clickOpt("goal","contorno");clickOpt("pace","intensivo")}},
 {cap:"Depoimentos",wait:3200,fn:function(){goTo("#depoimentos");goSlide(1)}},
 {cap:"Horários e dúvidas frequentes",wait:3600,fn:function(){goTo("#visita");var f=$$(".faq-item")[0];if(f)toggleFaq(f,true)}},
 {cap:"Agendamento completo, direto no site",wait:4200,fn:function(){goTo("#agendar")}},
 {cap:"✦ Lumière — conceito demonstrativo",wait:3200,fn:function(){window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"})}}
];
function runStep(i){
  if(!touring)return;
  if(i>=TOUR.length){stopTour();return}
  bar.style.width=((i+1)/TOUR.length*100)+"%";
  showCaption(TOUR[i].cap);
  TOUR[i].fn();
  later(function(){runStep(i+1)},TOUR[i].wait);
}
function startTour(){
  if(touring){stopTour();return}
  touring=true;
  document.body.classList.add("touring");
  tourGuardUntil=Date.now()+700;
  window.scrollTo({top:0,behavior:"smooth"});
  later(function(){runStep(0)},650);
}
function stopTour(){
  touring=false;
  tourTimers.forEach(clearTimeout);tourTimers=[];
  cancelAnimationFrame(baAnim);setBA(50);
  document.body.classList.remove("touring");
  caption.classList.remove("show");
  bar.style.width="0";
}
function stopTourSoon(){if(touring&&Date.now()>tourGuardUntil)stopTour()}
$("#tourBtn").addEventListener("click",startTour);
$("#tourStop").addEventListener("click",stopTour);
["wheel","touchmove"].forEach(function(ev){
  window.addEventListener(ev,stopTourSoon,{passive:true});
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")stopTour()});
document.addEventListener("pointerdown",function(e){
  if(e.target.closest("#tourStop,#tourBtn"))return;
  stopTourSoon();
});
})();
