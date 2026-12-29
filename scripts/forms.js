
async function submitPost(event){
event.preventDefault();const form=event.currentTarget,text=el("post-text"),error=el("post-error"),group=el("post-group"),button=form.querySelector('button[type="submit"]');if(!text||!button)return;
error.textContent="";if(!text.value.trim()){error.textContent="اكتب فكرة قبل النشر.";return}if(!requireUser())return;
button.disabled=true;status("post-status","جارٍ نشر الفكرة...");
try{await Deployors.save("public_posts",{name:displayName(),text:text.value.trim(),group:group.value});text.value="";status("post-status","نُشر منشورك.");await loadSocial()}catch(e){status("post-status",e.message||"تعذّر نشر المنشور.",true)}finally{button.disabled=false}
}
async function submitReply(event){
event.preventDefault();const form=event.target,post=findPost(form),input=form.elements.reply,button=form.querySelector("button"),msg=form.querySelector(".status");if(!post||!input||!button)return;if(!input.value.trim()){msg.textContent="اكتب ردًا قبل الإرسال.";return}if(!requireUser())return;
button.disabled=true;msg.textContent="جارٍ إرسال الرد...";
try{await Deployors.save("public_comments",{post:post.id,name:displayName(),text:input.value.trim()});const box=form.closest(".replies");box.hidden=true;await showReplies(post,box)}catch(e){msg.textContent=e.message||"تعذّر إرسال الرد.";msg.classList.add("error")}finally{button.disabled=false}
}
async function auth(mode){
const email=el("email"),password=el("password"),buttons=document.querySelectorAll("#auth-form button"),ee=el("email-error"),pe=el("password-error");
ee.textContent="";pe.textContent="";
if(mode!=="out"){let valid=true;if(!email.validity.valid||!email.value.trim()){ee.textContent="أدخل بريدًا إلكترونيًا صالحًا.";valid=false}if(password.value.length<8){pe.textContent="أدخل كلمة مرور من ثمانية أحرف على الأقل.";valid=false}if(!valid)return}
buttons.forEach(b=>b.disabled=true);status("auth-status","جارٍ تنفيذ الطلب...");
try{if(typeof Deployors==="undefined")throw new Error("الحسابات تعمل بعد نشر الموقع.");if(mode==="up")await Deployors.signUp(email.value.trim(),password.value);if(mode==="in")await Deployors.signIn(email.value.trim(),password.value);if(mode==="out")await Deployors.signOut();state.user=await Deployors.user();state.profile=null;password.value="";updateUser();status("auth-status",mode==="out"?"تم تسجيل الخروج.":state.user?"تم تسجيل الدخول.":"اكتمل الطلب. سجّل الدخول للمتابعة.");await loadSocial()}catch(e){status("auth-status",e.message||"تعذّر تنفيذ الطلب.",true)}finally{buttons.forEach(b=>b.disabled=false)}
}
function updateUser(){const signed=!!state.user;const s=el("signout");if(s)s.hidden=!signed;const u=el("user-state");if(u)u.textContent=signed?"أنت مسجّل الدخول.":"لم تسجّل الدخول بعد.";renderProfile()}
