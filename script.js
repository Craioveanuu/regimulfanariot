function arata(id){
document.getElementById(id).style.display="block";

let sunet = new Audio("sunet/pergament.mp3");
sunet.play();
}

function ascunde(id){
document.getElementById(id).style.display="none";
}

function schimbaPagina(id){

let pagini=document.getElementsByClassName("pagina");

for(let p of pagini){
p.classList.remove("activa");
}

document.getElementById(id).classList.add("activa");

let linkuri=document.querySelectorAll("nav a");

for(let a of linkuri){
a.classList.remove("activ");
}

event.target.classList.add("activ");

window.scrollTo({
top:0,
behavior:"smooth"
});

/* reset animatii */

let elements=document.querySelectorAll(
".eseu p, .card, .timeline, .intro-domni, h2, .img-eseu"
);

for(let el of elements){
el.style.opacity="0";
el.style.transform="translateY(50px)";
}

setTimeout(reveal,100);

}

/* CLICK AFARA PANEL */

window.onclick=function(e){
if(e.target.className=="panel"){
e.target.style.display="none";
}
}

/* ESC INCHIDE */

document.onkeydown=function(e){
if(e.key=="Escape"){
let p=document.getElementsByClassName("panel");
for(let i of p){
i.style.display="none";
}
}
}

/* ===================================================== */
/* ANIMATII SCROLL                                       */
/* ===================================================== */

function reveal(){

let elements=document.querySelectorAll(
".eseu p, .card, .timeline, .intro-domni, h2, .img-eseu"
);

for(let el of elements){

let top=el.getBoundingClientRect().top;
let windowHeight=window.innerHeight;

if(top < windowHeight - 100){
el.style.opacity="1";
el.style.transform="translateY(0)";
}

}

}

/* aplicam stilul initial */

window.onload=function(){

let elements=document.querySelectorAll(
".eseu p, .card, .timeline, .intro-domni, h2, .img-eseu"
);

for(let el of elements){

el.style.opacity="0";
el.style.transform="translateY(50px)";
el.style.transition="all 0.9s ease";

}


reveal();

window.addEventListener("scroll", timelineReveal);
window.addEventListener("load", timelineReveal);

}

window.addEventListener("scroll",reveal);

window.addEventListener("load", function(){

let sound = document.getElementById("introSound");
sound.play();

});


/* ======================= */
/* LOADING SCREEN CONTROL  */
/* ======================= */

window.addEventListener("load", function(){

setTimeout(function(){

let loading = document.getElementById("loading-screen");

loading.classList.add("hide");

setTimeout(function(){
loading.style.display="none";
},1200);

},6500);

});

