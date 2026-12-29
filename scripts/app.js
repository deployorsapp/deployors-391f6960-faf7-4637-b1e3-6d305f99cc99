
try{
document.querySelectorAll("[data-feed-tab]").forEach(button=>button.addEventListener("click",()=>{state.tab=button.dataset.feedTab;renderFeed()}));
document.addEventListener("click",async event=>{
const topic=event.target.closest("[data-topic]");if(topic){state.query=topic.dataset.topic;state.tab="discover";el("search-input").value=state.query;status("search-status","تُعرض نتائج الموضوع في الموجز.");renderFeed();el("feed")?.scrollIntoView({behavior:"smooth"});return}
const action=event.target.closest("[data-action]");if(action){await handlePostAction(action);return}
const follow=event.target.closest("[data-follow-author]");if(follow){follow.disabled=true;try{await toggleFollow(follow.dataset.followAuthor)}finally{follow.disabled=false}return}
const profile=event.target.closest("[data-profile-author]");if(profile){const p=state.posts.find(x=>String(x.author)===profile.dataset.profileAuthor);if(p){state.profile={author:p.author,name:authorName(p),self:false};renderProfile();el("profile")?.scrollIntoView({behavior:"smooth"})}}
});
document.addEventListener("submit",event=>{if(event.target.matches("[data-reply-form]"))submitReply(event)});
el("post-form")?.addEventListener("submit",submitPost);
el("search-form")?.addEventListener("submit",event=>{event.preventDefault();state.query=el("search-input").value.trim();state.tab="discover";renderFeed();status("search-status",state.query?"تُعرض نتائج البحث في الموجز.":"تُعرض كل المنشورات في الموجز.");el("feed")?.scrollIntoView({behavior:"smooth"})});
el("clear-search")?.addEventListener("click",()=>{state.query="";el("search-input").value="";renderFeed();status("search-status","تم مسح البحث.")});
}catch(e){console.error(e)}
try{el("auth-form")?.addEventListener("submit",event=>{event.preventDefault();auth("up")});el("signin")?.addEventListener("click",()=>auth("in"));el("signout")?.addEventListener("click",()=>auth("out"))}catch(e){console.error(e)}
try{(async()=>{try{if(typeof Deployors!=="undefined")state.user=await Deployors.user()}catch(e){state.user=null}updateUser();await loadSocial()})()}catch(e){status("feed-status","تعذّر تحميل الموجز.",true)}
