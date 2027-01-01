// Aufgabenpakete der Lehrkräfte: prüfen, in einen Link packen, auf dem Gerät merken. Alles bleibt im Browser, nichts wird an einen Server geschickt
const Paket=(()=>{
const KEY='zw.pakete',SALZ='Zahlenwelten-Lehrkraefte-2027',WERT='3/lU2QyeplZmS45szVhlpZCW+wt3AnrRxgc085i09I4=';
const b64=u=>{let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const strom=async(u,s)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(s)).arrayBuffer());
const sauber=(t,n)=>String(t==null?'':t).replace(/[\u0000-\u001f]/g,' ').replace(/<(?=[a-z\/])/gi,'< ').replace(/\s+/g,' ').trim().slice(0,n);
function zahl(t){t=sauber(t,14).replace(/\s/g,'').replace(/^[-–]/,'−').replace('.',',');return /^−?\d{1,9}(,\d{1,6})?$/.test(t)||/^−?\d{1,7}\/[1-9]\d{0,6}$/.test(t)?t:''}
function pruefe(x){const f=sauber(x.f,180),e=zahl(x.e);if(!f)return'Bitte die Aufgabe eintragen.';if(!e)return'Das Ergebnis muss eine Zahl sein, zum Beispiel 28, −4, 3,5 oder 3/4.';let w=Math.round(+x.w),k=Math.round(+x.k);if(!(w>=-1&&w<=2))return'Die Welt muss 1, 2 oder 3 sein (0 für alle).';if(!(k===0||k>=5&&k<=10))return'Die Klasse muss zwischen 5 und 10 liegen (0 für alle).';if(e.replace('−','').length>8)return'Das Ergebnis ist zu lang für das Tastenfeld.';return{w,k,f,e,u:sauber(x.u,12),h:sauber(x.h,120)}}
function ganz(p){if(!p||!Array.isArray(p.a))return null;const a=p.a.slice(0,200).map(x=>Array.isArray(x)?{w:x[0],k:x[1],f:x[2],e:x[3],u:x[4],h:x[5]}:x).map(pruefe).filter(x=>typeof x!=='string');return a.length?{t:sauber(p.t,40)||'Eigene Aufgaben',a}:null}
return{pruefe,
async passwort(t){const s=String(t).toLowerCase().replace(/[^a-z0-9äöüß]/g,''),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(s),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(SALZ),iterations:20000},k,256);let r='';for(const c of new Uint8Array(b))r+=String.fromCharCode(c);return btoa(r)===WERT},
async packe(p){const j=new TextEncoder().encode(JSON.stringify({t:p.t,a:p.a.map(x=>[x.w,x.k,x.f,x.e,x.u,x.h])}));return typeof CompressionStream==='function'?'a='+b64(await strom(j,new CompressionStream('deflate-raw'))):'b='+b64(j)},
async lies(t){const m=/[#&?]?([ab])=([\w-]{8,60000})\s*$/.exec(String(t).trim());if(!m)return null;try{let u=un(m[2]);if(m[1]==='a')u=await strom(u,new DecompressionStream('deflate-raw'));if(u.length>200000)return null;return ganz(JSON.parse(new TextDecoder().decode(u)))}catch(e){return null}},
alle(){try{return(JSON.parse(localStorage.getItem(KEY)||'[]')||[]).map(ganz).filter(Boolean)}catch(e){return[]}},
merke(p){p=ganz(p);if(!p)return 0;const l=this.alle().filter(x=>x.t!==p.t);l.unshift(p);try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,12)))}catch(e){return 0}return p.a.length},
weg(){try{localStorage.removeItem(KEY)}catch(e){}},
fuerSpiel(){return JSON.stringify({a:this.alle().flatMap(p=>p.a.map(x=>Object.assign({p:p.t},x)))})}}})();
