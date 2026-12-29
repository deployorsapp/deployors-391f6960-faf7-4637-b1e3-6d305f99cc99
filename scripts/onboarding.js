
const flow={mode:"signin",account:null,stage:"account",checking:false};
function setStage(stage){
flow.stage=stage;
["account","details","review","done"].forEach(s=>{const el=$(s+"-step");if(el)el.hidden=s!==stage});
const current=stage==="done"?"review":stage;
document.querySelectorAll("[data-journey]").forEach(el=>el.classList.toggle("active",el.dataset.journey===current));
}
function setMode(mode){
flow.mode=mode;
$("tab-signin").setAttribute("aria-selected",String(mode==="signin"));
$("tab-signup").setAttribute("aria-selected",String(mode==="signup"));
$("auth-submit").textContent=mode==="signin"?"تسجيل الدخول والمتابعة":"إنشاء الحساب والمتابعة";
$("auth-password").autocomplete=mode==="signin"?"current-password":"new-password";
$("auth-status").textContent="";
}
async function refreshAccount(){
if(flow.checking)return;
flow.checking=true;
try{
if(typeof Deployors==="undefined")return;
const user=await Deployors.user();
if(user&&user.email){flow.account=user;$("account-email").textContent=user.email;if(flow.stage==="account")setStage("details")}
else{flow.account=null;if(flow.stage!=="account")setStage("account")}
}catch(err){$("auth-status").textContent=err.message;$("auth-status").classList.add("error")}
finally{flow.checking=false}
}
async function submitAuth(e){
e.preventDefault();
const email=$("auth-email").value.trim(),password=$("auth-password").value,button=$("auth-submit"),status=$("auth-status");
$("auth-email-error").textContent="";
$("auth-password-error").textContent="";
status.textContent="";
let valid=true;
if(!email||!$("auth-email").validity.valid){$("auth-email-error").textContent="أدخل بريدًا إلكترونيًا صحيحًا.";valid=false}
if(!password||(flow.mode==="signup"&&password.length<8)){$("auth-password-error").textContent=flow.mode==="signup"?"استخدم كلمة مرور من ٨ أحرف على الأقل.":"أدخل كلمة المرور.";valid=false}
if(!valid)return;
button.disabled=true;status.classList.remove("error");status.textContent="جارٍ المتابعة...";
try{
if(typeof Deployors==="undefined")throw new Error("خدمة الحسابات متاحة بعد نشر الموقع.");
if(flow.mode==="signup")await Deployors.signUp(email,password);else await Deployors.signIn(email,password);
const user=await Deployors.user();
$("auth-password").value="";
if(!user||!user.email){setMode("signin");status.textContent="تم إنشاء الحساب. سجّل الدخول للمتابعة.";return}
flow.account=user;$("account-email").textContent=user.email;status.textContent="";setStage("details");
}catch(err){status.textContent=err.message;status.classList.add("error")}
finally{button.disabled=false}
}
async function signOut(){
const button=$("signout"),status=$("details-status");button.disabled=true;status.textContent="";
try{if(typeof Deployors==="undefined")throw new Error("خدمة الحسابات متاحة بعد نشر الموقع.");await Deployors.signOut();flow.account=null;setStage("account")}
catch(err){status.textContent=err.message;status.classList.add("error")}
finally{button.disabled=false}
}
function reviewStore(e){
e.preventDefault();
const name=$("new-store-name").value.trim(),type=$("new-store-type").value;
$("new-store-name-error").textContent=name?"":"أدخل اسم المتجر.";
$("new-store-type-error").textContent=type?"":"اختر نوع النشاط.";
if(!name||!type)return;
$("review-name").textContent=name;
$("review-type").textContent=type;
$("review-color").textContent=$("new-store-color").value;
$("save-status").textContent="";
setStage("review");
}
async function saveStore(){
const button=$("save-store"),status=$("save-status");button.disabled=true;status.classList.remove("error");status.textContent="جارٍ حفظ بيانات المتجر...";
try{
if(typeof Deployors==="undefined")throw new Error("خدمة الحفظ متاحة بعد نشر الموقع.");
const user=await Deployors.user();
if(!user)throw new Error("يرجى تسجيل الدخول قبل حفظ بيانات المتجر.");
await Deployors.save("stores",{name:$("new-store-name").value.trim(),activity:$("new-store-type").value,color:$("new-store-color").value});
status.textContent="";setStage("done");
}catch(err){status.textContent=err.message;status.classList.add("error")}
finally{button.disabled=false}
}
try{
$("tab-signin")?.addEventListener("click",()=>setMode("signin"));
$("tab-signup")?.addEventListener("click",()=>setMode("signup"));
$("auth-form")?.addEventListener("submit",submitAuth);
$("signout")?.addEventListener("click",signOut);
$("store-form")?.addEventListener("submit",reviewStore);
$("edit-store")?.addEventListener("click",()=>setStage("details"));
$("save-store")?.addEventListener("click",saveStore);
$("apply-preview")?.addEventListener("click",()=>{
const name=$("new-store-name").value.trim();
const type=$("new-store-type").value;
const color=$("new-store-color").value;
const types={"العناية الشخصية":"care","المنزل والمعيشة":"home"};
const colors={"أخضر":"#0a8978","طيني":"#a45e47","أزرق":"#405b92","بنفسجي":"#69517b"};
$("store-name").value=name;$("preview-name").textContent=name;
previewState.type=types[type]||"lifestyle";previewState.cart={};
$("store-type").value=previewState.type;setColor(colors[color]||"#0a8978");renderProducts();
$("preview-status").textContent=types[type]?"هذه معاينة محلية ببيانات متجرك.":"هذه معاينة عامة ببيانات متجرك.";
showView("home");$("builder").scrollIntoView({behavior:"smooth",block:"start"});
});
}catch(e){console.error(e)}
