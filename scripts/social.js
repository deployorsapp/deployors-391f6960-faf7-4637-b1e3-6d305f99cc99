
function postMarkup(post){
const d=post.data||{},id=String(post.id),name=authorName(post),liked=myLike(id),count=state.likes.filter(l=>l.data?.post===id).length,own=!!post.mine,canFollow=!post.demo&&post.author&&!own;
return `<article class="post" data-post-id="${esc(id)}"><div class="post-head"><div class="avatar">${esc(name.slice(0,1))}</div><div class="meta"><strong>${esc(name)}</strong><small>${post.demo?"منشور توضيحي":"من المجتمع"} · ${esc(d.group||"أفكار")}</small></div><button class="action" type="button" data-action="profile">الملف</button></div><p class="post-body">${esc(d.text||"")}</p><span class="tag"># ${esc(d.group||"أفكار")}</span><div class="post-actions"><button class="action" type="button" data-action="like" aria-pressed="${!!liked}" ${post.demo?"disabled":""}>${liked?"♥":"♡"} إعجاب${count?" · "+count:""}</button><button class="action" type="button" data-action="replies" ${post.demo?"disabled":""}>↳ الردود</button>${canFollow?`<button class="action" type="button" data-action="follow" aria-pressed="${isFollowing(post.author)}">${isFollowing(post.author)?"إلغاء المتابعة":"متابعة"}</button>`:""}${own?'<button class="action" type="button" data-action="edit">تعديل</button><button class="action" type="button" data-action="delete">حذف</button>':""}</div><div class="replies" id="replies-${esc(id)}" hidden></div></article>`
}
function renderFeed(){
const posts=el("posts");if(!posts)return;
let list=state.posts.filter(p=>state.tab!=="following"||isFollowing(p.author));
if(state.query){const q=state.query.toLocaleLowerCase();list=list.filter(p=>[p.data?.name,p.data?.text,p.data?.group].some(x=>String(x||"").toLocaleLowerCase().includes(q)))}
posts.innerHTML=list.length?list.map(postMarkup).join(""):`<div class="empty" style="margin-top:12px">${state.tab==="following"&&!state.user?"سجّل الدخول وتابع حسابات لتظهر منشوراتها هنا.":"لا توجد منشورات تطابق اختياراتك."}</div>`;
document.querySelectorAll("[data-feed-tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.feedTab===state.tab)))
}
function renderAccounts(){
const box=el("accounts");if(!box)return;const authors=new Map();
state.posts.forEach(p=>{if(p.author&&!p.demo&&!p.mine&&!authors.has(p.author))authors.set(p.author,p)});
const list=Array.from(authors.values()).slice(0,6);
box.innerHTML=list.length?list.map(p=>`<div class="account-card" data-account="${esc(p.author)}"><span class="avatar">${esc(authorName(p).slice(0,1))}</span><div class="details"><strong>${esc(authorName(p))}</strong><small>من مجتمع مدار</small></div><button type="button" class="btn btn-outline btn-small" data-follow-author="${esc(p.author)}">${isFollowing(p.author)?"إلغاء المتابعة":"متابعة"}</button><button type="button" class="action" data-profile-author="${esc(p.author)}">الملف</button></div>`).join(""):'<div class="empty">ستظهر هنا حسابات أصحاب المنشورات الفعلية.</div>'
}
function renderProfile(){
const name=el("profile-name"),desc=el("profile-description"),avatar=el("profile-avatar"),box=el("profile-posts");if(!name||!desc||!avatar||!box)return;
const target=state.profile||(state.user?{author:state.user.id,name:"ملفك الشخصي",self:true}:null);
name.textContent=target?target.name:"ملفك الشخصي";avatar.textContent=target?target.name.slice(0,1):"م";
desc.textContent=target?(target.self?"منشوراتك في المجتمع.":"منشورات صاحب هذا الملف في المجتمع."):"سجّل الدخول لرؤية منشوراتك هنا.";
let list=target?state.posts.filter(p=>target.self?p.mine:p.author===target.author):[];
box.innerHTML=list.length?list.map(postMarkup).join(""):'<div class="empty" style="margin-top:12px">لا توجد منشورات لعرضها هنا.</div>'
}
function renderAll(){renderFeed();renderAccounts();renderProfile()}
function findPost(node){let article=node.closest("[data-post-id]");return article?state.posts.find(p=>String(p.id)===article.dataset.postId):null}
function requireUser(){if(state.user)return true;status("auth-status","سجّل الدخول أولًا للمشاركة.");el("join")?.scrollIntoView({behavior:"smooth"});return false}
async function toggleFollow(author){
if(!requireUser()||!author)return;
try{const existing=state.follows.find(f=>f.mine&&f.data?.target===author);if(existing)await Deployors.remove(existing.id);else await Deployors.save("public_follows",{target:author},{once:"follow_"+author});await loadSocial()}catch(e){status("feed-status",e.message||"تعذّرت المتابعة.",true)}
}
async function showReplies(post,box){
if(!box)return;if(!box.hidden){box.hidden=true;return}box.hidden=false;box.textContent="جارٍ تحميل الردود...";
try{const replies=await Deployors.feed("public_comments",{post:post.id});const rows=Array.isArray(replies)?replies:[];box.innerHTML=`<strong>الردود</strong><div>${rows.length?rows.map(r=>`<div class="reply"><strong>${esc(r.data?.name||"عضو في مدار")}</strong><p>${esc(r.data?.text||"")}</p></div>`).join(""):'<p class="muted">لا توجد ردود بعد. كن أول من يرد.</p>'}</div><form class="reply-form" data-reply-form><label style="position:absolute;clip:rect(0,0,0,0)" for="reply-${esc(post.id)}">اكتب ردك</label><input id="reply-${esc(post.id)}" name="reply" maxlength="2000" required placeholder="أضف ردًا للمحادثة"><button class="btn btn-small" type="submit">رد</button></form><p class="status" role="status"></p>`}catch(e){box.textContent=e.message||"تعذّر تحميل الردود."}
}
async function handlePostAction(button){
const post=findPost(button);if(!post)return;const action=button.dataset.action;
if(action==="profile"){state.profile={author:post.author,name:authorName(post),self:!!post.mine};renderProfile();el("profile")?.scrollIntoView({behavior:"smooth"});return}
if(action==="replies"){await showReplies(post,button.closest(".post").querySelector(".replies"));return}
if(action==="follow"){await toggleFollow(post.author);return}
if(!requireUser())return;
button.disabled=true;
try{
if(action==="like"){const like=myLike(post.id);if(like)await Deployors.remove(like.id);else await Deployors.save("public_likes",{post:post.id},{once:"like_"+post.id})}
if(action==="delete"){if(!confirm("هل تريد حذف هذا المنشور؟"))return;await Deployors.remove(post.id)}
if(action==="edit"){const text=prompt("عدّل منشورك:",post.data?.text||"");if(text===null)return;if(!text.trim()){status("feed-status","لا يمكن حفظ منشور فارغ.",true);return}if(text.length>2000){status("feed-status","النص أطول من الحد المسموح.",true);return}await Deployors.update(post.id,{...post.data,text:text.trim()})}
await loadSocial()
}catch(e){status("feed-status",e.message||"تعذّر تنفيذ الإجراء.",true)}finally{button.disabled=false}
}
