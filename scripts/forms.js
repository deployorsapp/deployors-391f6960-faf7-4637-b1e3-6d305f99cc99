
async function submitContact(event){
event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type="submit"]'),status=$("form-status");let valid=true;
["name","phone","message"].forEach(id=>{const input=$(id),error=$(id+"-error");if(!input||!error)return;error.textContent=input.value.trim()?"":"يرجى تعبئة هذا الحقل.";if(!input.value.trim())valid=false});
if(!valid){status.textContent="تحقق من الحقول المطلوبة.";status.classList.add("error");return}
button.disabled=true;status.classList.remove("error");status.textContent="جارٍ إرسال التفاصيل...";
try{if(typeof Deployors==="undefined")throw new Error("خدمة الحفظ متاحة بعد نشر الموقع.");await Deployors.save("messages",{name:$("name").value.trim(),phone:$("phone").value.trim(),message:$("message").value.trim()});form.reset();status.textContent="تم حفظ تفاصيلك بنجاح."}
catch(err){status.textContent=err.message;status.classList.add("error")}
finally{button.disabled=false}
}
try{$("contact-form")?.addEventListener("submit",submitContact)}catch(e){console.error(e)}
