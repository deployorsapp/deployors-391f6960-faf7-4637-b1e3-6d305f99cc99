
try{
renderProducts();
$("store-name")?.addEventListener("input",e=>{$("preview-name").textContent=e.target.value.trim()||"اسم متجرك"});
$("store-type")?.addEventListener("change",e=>{previewState.type=e.target.value;previewState.cart={};renderProducts();$("preview-status").textContent="تغير النشاط وأُفرغت سلة المعاينة."});
document.querySelectorAll("[data-color]").forEach(b=>b.addEventListener("click",()=>setColor(b.dataset.color)));
$("product-grid")?.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;previewState.cart[b.dataset.add]=(previewState.cart[b.dataset.add]||0)+1;renderCart();$("preview-status").textContent="أُضيفت القطعة إلى سلة المعاينة."});
$("cart-toggle")?.addEventListener("click",e=>{const box=$("cart-box");box.hidden=!box.hidden;e.currentTarget.setAttribute("aria-expanded",String(!box.hidden))});
$("cart-lines")?.addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const id=b.dataset.change;previewState.cart[id]=Math.max(0,(previewState.cart[id]||0)+Number(b.dataset.delta));renderCart()});
$("reset-builder")?.addEventListener("click",()=>{$("store-name").value="متجر نَسق";$("preview-name").textContent="متجر نَسق";$("store-type").value="lifestyle";previewState.type="lifestyle";previewState.cart={};setColor("#0a8978");renderProducts();$("preview-status").textContent="أُعيدت خيارات المعاينة."});
}catch(e){console.error(e)}
try{$("contact-form")?.addEventListener("submit",submitContact)}catch(e){console.error(e)}
