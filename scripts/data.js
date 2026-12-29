
const state={user:null,posts:[],likes:[],follows:[],comments:{},tab:"discover",query:"",demo:false,profile:null};
const samples=[{id:"sample-a",author:"sample-author-a",data:{name:"مساحة الأفكار",text:"ما الفكرة الصغيرة التي غيّرت طريقة عملك أو نظرتك إلى يومك؟",group:"أفكار"},demo:true},{id:"sample-b",author:"sample-author-b",data:{name:"قراءة وملاحظة",text:"أحب الكتب التي تترك وراءها أسئلة جديدة. ما كتابك الذي فعل ذلك؟",group:"الكتب"},demo:true},{id:"sample-c",author:"sample-author-c",data:{name:"دفتر التصميم",text:"أحيانًا يكون حذف التفصيل الزائد هو الخطوة التي تجعل التصميم أوضح.",group:"التصميم"},demo:true}];
const el=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function status(id,text,error=false){const node=el(id);if(node){node.textContent=text;node.classList.toggle("error",error)}}
function authorName(post){return String(post?.data?.name||"عضو في مدار")}
function isFollowing(author){return state.follows.some(f=>f.mine&&f.data?.target===author)}
function myLike(id){return state.likes.find(l=>l.mine&&l.data?.post===id)}
function displayName(){return "عضو في مدار"}
async function loadSocial(){
try{
if(typeof Deployors==="undefined")throw new Error("الخدمة غير متاحة في المعاينة");
const data=await Promise.all([Deployors.feed("public_posts"),Deployors.feed("public_likes"),Deployors.feed("public_follows")]);
state.posts=Array.isArray(data[0])?data[0]:[];state.likes=Array.isArray(data[1])?data[1]:[];state.follows=Array.isArray(data[2])?data[2]:[];state.demo=false;
status("feed-status",state.posts.length?"منشورات المجتمع":"لا توجد منشورات بعد. ابدأ المحادثة.");
}catch(e){state.posts=samples;state.likes=[];state.follows=[];state.demo=true;status("feed-status","منشورات توضيحية. النشر بين المستخدمين يعمل بعد نشر الموقع.")}
renderAll()
}
