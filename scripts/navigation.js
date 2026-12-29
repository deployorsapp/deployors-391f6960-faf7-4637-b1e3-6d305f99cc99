
document.documentElement.classList.add("js");
try{const button=document.querySelector(".menu-btn"),nav=document.getElementById("main-nav");if(button&&nav){button.addEventListener("click",()=>{const open=nav.classList.toggle("open");button.setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");button.setAttribute("aria-expanded","false")}})}}catch(e){console.error(e)}
