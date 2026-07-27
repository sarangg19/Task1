// Mobile Menu
const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav-links");

if(menu){
menu.addEventListener("click",()=>{
nav.classList.toggle("active");
});
}

// Button Animation
const btn=document.getElementById("btn");

btn.addEventListener("click",()=>{
btn.innerHTML="✔ Welcome!";
setTimeout(()=>{
btn.innerHTML="Get Started";
},2000);
});

// Scroll Reveal Animation
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll(".card,.about,.contact").forEach(el=>{
el.classList.add("hidden");
observer.observe(el);
});