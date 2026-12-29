
document.documentElement.classList.add("js");
try{const toggle=document.querySelector(".menu-toggle"),nav=document.getElementById("main-nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}})}}catch(e){console.error(e)}
