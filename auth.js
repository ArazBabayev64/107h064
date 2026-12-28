const CFG={apiKey:"AIzaSyC-Lnj4t2-WoxOlAP6aWNFzQERdpJJuinM",authDomain:"arazbabayev064.firebaseapp.com",projectId:"arazbabayev064",storageBucket:"arazbabayev064.firebasestorage.app",messagingSenderId:"795235132734",appId:"1:795235132734:web:47d69d309a033990d1b86f"};
(()=>{
firebase.initializeApp(CFG);
const auth=firebase.auth(),db=firebase.firestore();
const DAYS=30*864e5,KEY="metroData",CHK="metroCheck";
const box=document.createElement("div");
box.style.cssText="position:fixed;inset:0;z-index:99999;background:#0f172a;color:#f8fafc;display:flex;align-items:center;justify-content:center;padding:24px;font-family:sans-serif";
box.innerHTML='<div style="width:100%;max-width:340px;text-align:center"><img src="./icons/metro-logo-sheffaf.png" alt="Metro" style="width:140px;height:auto"><h2 style="font-size:20px;line-height:1.4">Bakı Metropoliteninə xoş gəlmisiniz.</h2><div id="mf" hidden><p>Login və parolu bilirsinizsə daxil edin.</p><input id="me" type="email" placeholder="E-poçt"><input id="mp" type="password" placeholder="Parol"><button id="mb">Daxil ol</button></div><p id="mm">Yüklənir...</p></div>';
box.querySelectorAll("input,button").forEach(e=>e.style.cssText="width:100%;box-sizing:border-box;margin:6px 0;padding:14px;border-radius:10px;border:1px solid #475569;font-size:16px;"+(e.tagName=="BUTTON"?"background:#f97316;color:#fff":""));
document.body.appendChild(box);
const $=id=>box.querySelector("#"+id),msg=t=>$("mm").textContent=t;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
const wipe=()=>{localStorage.removeItem(KEY);localStorage.removeItem(CHK)};
let started=false;
function run(d){
 if(started)return;started=true;
 for(const id of window.METRO_PAGE){const s=document.createElement("script");s.textContent=d.files[id];document.body.appendChild(s);}
 box.remove();
 const w=document.createElement("div");
 w.style.cssText="position:fixed;inset:0;z-index:99998;pointer-events:none;overflow:hidden;opacity:.04;color:#888;font:16px sans-serif;line-height:140px;word-spacing:30px;transform:rotate(-25deg) scale(1.5)";
 w.textContent=Array(150).fill(auth.currentUser.email).join(" ");
 document.body.appendChild(w);
}
async function sync(user){
 await user.getIdToken(true);
 let dev=localStorage.getItem("metroDev");
 if(!dev){dev=Date.now().toString(36)+Math.random().toString(36).slice(2);localStorage.setItem("metroDev",dev)}
 const ref=db.collection("devices").doc(user.uid),snap=await ref.get({source:"server"});
 if(!snap.exists)await ref.set({id:dev,email:user.email});
 else if(snap.data().id!==dev)throw{code:"device",message:""};
 const col=db.collection("app");
 const meta=(await col.doc("meta").get({source:"server"})).data();
 if(!meta)throw new Error("Suallar hələ bazaya yüklənməyib.");
 let d=load();
 if(!d||d.v!==meta.v){
  d={v:meta.v,files:{}};
  const all=await col.get({source:"server"});
  all.forEach(x=>{if(x.id!=="meta")d.files[x.id]=x.data().code});
  localStorage.setItem(KEY,JSON.stringify(d));
 }
 localStorage.setItem(CHK,Date.now());
 return d;
}
auth.onAuthStateChanged(async user=>{
 if(!user){$("mf").hidden=false;msg(sessionStorage.getItem("metroMsg")||"");return}
 $("mf").hidden=true;
 const d=load(),age=Date.now()-Number(localStorage.getItem(CHK)||0);
 if(d&&age>=0&&age<DAYS&&window.METRO_PAGE.every(i=>d.files[i]))run(d);
 try{run(await sync(user))}
 catch(e){
  if(e.code==="device"){wipe();sessionStorage.setItem("metroMsg","Bu hesab başqa cihaza bağlıdır.");await auth.signOut();location.reload();return}
  if(["auth/user-disabled","auth/user-token-expired","auth/user-not-found"].includes(e.code)){wipe();await auth.signOut();location.reload()}
  else if(!started)msg(e.message.startsWith("Suallar")?e.message:"İnternetə qoşulub səhifəni yeniləyin.");
 }
});
$("mb").onclick=()=>{sessionStorage.removeItem("metroMsg");msg("Yoxlanılır...");auth.signInWithEmailAndPassword($("me").value.trim(),$("mp").value).catch(e=>msg(e.code==="auth/network-request-failed"?"İnternet yoxdur.":e.code==="auth/user-disabled"?"Girişiniz bağlanıb.":"E-poçt və ya parol səhvdir."))};
})();
