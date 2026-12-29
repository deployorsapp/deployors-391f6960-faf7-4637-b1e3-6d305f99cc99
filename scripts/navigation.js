
document.documentElement.classList.add("js");
const $=id=>document.getElementById(id);
function showView(name){document.querySelectorAll("[data-view]").forEach(el=>{el.hidden=el.dataset.view!==name});const target=name==="home"?$("top"):$("create");if(target)target.scrollIntoView({behavior:"smooth",block:"start"})}
try{
const menu=document.querySelector(".menu-btn"),nav=$("main-nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}})}
document.addEventListener("click",e=>{
const create=e.target.closest("[data-open-create]");
if(create){e.preventDefault();showView("create");if(typeof refreshAccount==="function")refreshAccount();return}
const home=e.target.closest("[data-home-link]");
if(home){e.preventDefault();showView("home");const id=home.getAttribute("href").slice(1);const target=$(id);if(target)target.scrollIntoView({behavior:"smooth",block:"start"})}
});
}catch(e){console.error(e)}
