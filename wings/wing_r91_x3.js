/* wing_r91_x3: ריצה 91, שלושה דברים. (1) בקבוק דואר צף בבריכה האדומה (pool_r, x91_bottle): מתנדנד על המים, לחיצה פותחת אותו עם פקק קופץ ופתק.
   (2) מתייוון: "🍅 עגבניות" (ev/r91x3tom, 2 שימושים): שלוש עגבניות מתנפצות על מסך הקבוצה השנייה ונוזלות. (3) סאונד: נקר רחוק מתקתק (מרפסות הבריכה ויציאות), מכבד השתקה.
   בלי אורות; אנימציה רק כשהשחקן קרוב; רשימות קטנות בלי הצטברות. */
addWing('r91_x3',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],NOW=0;
function ERR(n,e){console.error('r91_x3 '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r91x3gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{if(typeof muted==='function'&&muted())return;AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function tn(f,d,ty,v,w){try{if(w)setTimeout(function(){tone(f,f*.7,d,ty,v);},w*1000);else tone(f,f*.7,d,ty,v);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function $(i){return document.getElementById(i);}
function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
function reg(k,v){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['extra_r91_x3_'+k]=v||'ui';C.feats.push('r91:x3-'+k);}
function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
var API=C.r91x3=C.r91x3||{};

/* ===== 1. בקבוק דואר צף בבריכה האדומה ===== */
var NOTES=['📜 "אם מצאתם את הפתק הזה, הציל הלך לאכול. בבקשה אל תטביעו אחד את השני."','📜 "הצילו! אני לכוד בבקבוק ולא יודע לשחות. (גם לא ידעתי לפני כן.)"','📜 "הקוד לכספת הוא... הים סחף את המשך המשפט. סליחה."','📜 "שלום מהצד השני של הבריכה. המים נעימים. נשלח בדואר צף, בלי בול."','📜 "להשכיר: בקבוק זכוכית מרווח, נוף לבריכה, ללא שכנים. בקשו את הפקק."','📜 "כתבתי פתק, הכנסתי לבקבוק, זרקתי למים, ועכשיו אני מבין שלא השארתי כתובת."'];
try{{
  var BX=-6.6,BZ=-10.4,bg=grp(BX,.3,BZ,0),bb=new T.Group(),bT0=-99,bSpin=0,bLast=0,cork,bph=Math.random()*6;
  bg.add(bb);bb.scale.setScalar(1.4);bb.rotation.z=.18;
  var glass=new T.MeshStandardMaterial({color:0x7fd6a8,roughness:.1,transparent:true,opacity:.5,depthWrite:false});
  var body=new T.Mesh(UC,glass);body.scale.set(.1,.2,.1);body.rotation.z=PI/2;body.position.set(0,0,0);bb.add(body);
  var neck=new T.Mesh(UC,glass);neck.scale.set(.04,.07,.04);neck.rotation.z=PI/2;neck.position.set(.25,0,0);bb.add(neck);
  var scroll=new T.Mesh(UC,M(0xe8d9a8,.9));scroll.scale.set(.035,.15,.035);scroll.rotation.z=PI/2;scroll.position.set(-.02,0,0);bb.add(scroll);
  cork=new T.Mesh(UC,M(0xb98a52,.9));cork.scale.set(.032,.03,.032);cork.rotation.z=PI/2;cork.position.set(.335,0,0);bb.add(cork);
  A.push(function(t){if(!near(BX,BZ,9))return;var dt=Math.min(.1,t-bLast);bLast=t;bSpin=Math.max(0,bSpin-dt*1.1);
    bg.position.y=.3+Math.sin(t*1.7+bph)*.018;bg.position.x=BX+Math.sin(t*.4+bph)*.28;bg.position.z=BZ+Math.cos(t*.33+bph)*.18;
    bb.rotation.z=.18+Math.sin(t*1.3+bph)*.07;bb.rotation.y=Math.sin(t*.25)*.5+bSpin*8*Math.sin(t*6)*.4;
    var e=t-bT0;if(e>=0&&e<1.1){cork.position.set(.335+e*.45,Math.sin(e*PI/1.1)*.35,0);cork.rotation.x=e*9;}else if(cork.position.y!==0||cork.position.x!==.335){cork.position.set(.335,0,0);cork.rotation.x=0;}});
  hit('x91_bottle',BX,.45,BZ,.7,function(){bT0=NOW;bSpin=1;sfx('pick');tone(180,520,.07,'sine',.07);setTimeout(function(){tone(900,300,.12,'sine',.04);},120);C.toast(NOTES[rnd(NOTES.length)]);});
  reg('bottle','pool_r');
}}catch(e){ERR('bottle',e);}

/* ===== 2. מתייוון: עגבניות מתנפצות על המסך ===== */
var tEl=null,tT=0,st=null;
function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r91x3hit{0%{transform:scale(.15) rotate(-20deg);opacity:0}9%{transform:scale(1.25) rotate(4deg);opacity:1}16%{transform:scale(1) rotate(0)}86%{opacity:1}100%{opacity:0}}@keyframes r91x3drip{0%{transform:scaleY(0)}100%{transform:scaleY(1)}}@keyframes r91x3fly{0%{transform:translateY(40vh) scale(.3);opacity:0}60%{opacity:1}100%{transform:translateY(0) scale(1.4);opacity:0}}',document.head);}
function tomatoes(){css();rm(tEl);clearTimeout(tT);
  tEl=el('div','position:fixed;inset:0;z-index:65;pointer-events:none;overflow:hidden',null,document.body);
  var P=[[14,20,150],[58,38,180],[32,62,140]];
  P.forEach(function(p,i){var d=i*.9;
    var f=el('div','position:absolute;left:'+(p[0]+8)+'%;top:'+(p[1]+8)+'%;font-size:46px;opacity:0;animation:r91x3fly .4s ease-in '+d+'s 1 both','🍅',tEl);
    var s=el('div','position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;width:'+p[2]+'px;height:'+p[2]+'px;opacity:0;animation:r91x3hit 6.4s ease-out '+(d+.35)+'s 1 both',null,tEl);
    el('div','position:absolute;inset:0;border-radius:46% 54% 50% 50%/55% 45% 55% 45%;background:radial-gradient(circle at 40% 38%,#e23a2a 0,#b3180f 55%,#7c0f0a 100%);box-shadow:0 0 12px rgba(120,10,5,.6)',null,s);
    for(var k=0;k<4;k++)el('div','position:absolute;left:'+(18+k*20)+'%;top:70%;width:'+(8+rnd(6))+'px;height:'+(46+rnd(40))+'px;border-radius:0 0 8px 8px;background:linear-gradient(#b3180f,#8d120c);transform-origin:50% 0;transform:scaleY(0);animation:r91x3drip '+(3+rnd(2))+'s ease-in '+(d+.8+k*.3)+'s 1 forwards',null,s);
    el('div','position:absolute;left:38%;top:36%;width:14px;height:14px;border-radius:50%;background:#f3d77a;opacity:.85;box-shadow:24px 12px 0 #f3d77a,-18px 22px 0 #f3d77a',null,s);
    setTimeout(function(){tone(240,50,.2,'sawtooth',.05);tone(1100,200,.06,'square',.02);},(d+.4)*1000);});
  tT=setTimeout(function(){rm(tEl);tEl=null;},7600);}
function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r91tom==null)m.tk.r91tom=2;return m.tk;}
API.sendTomatoes=function(){var t=myTeam();if(!t)return false;C.pub('ev/r91x3tom',{t:t,ts:C.nowT()});return true;};
C.evh.r91x3tom=function(o){try{var t=myTeam();if(!t||o.t===t)return;tomatoes();C.toast('🍅 מישהו זורק עליכם עגבניות!');}catch(e){}};
API.tomatoes=tomatoes;reg('tk_tomato');
function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles91x3');
  if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles91x3';}
  box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
  var d=el('button','','🍅 עגבניות ('+c.r91tom+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r91tom<=0;
  d.addEventListener('click',function(){if(C.tkCool())return;c.r91tom--;C.saveMe();API.sendTomatoes();msg.textContent='🍅 העגבניות נזרקו על הקבוצה השנייה.';renderTk();});
}catch(e){ERR('renderTk',e);}}
var tkb=$('tkb');
if(tkb)tkb.addEventListener('click',function(){try{if(C.iAmTraitor())setTimeout(renderTk,0);}catch(e){}});

/* ===== 3. סאונד: נקר רחוק (נקישות מהירות בקצב מתדרדר), במרפסות הבריכה וביציאות ===== */
API.woodpecker=function(){var n=6+rnd(5),t0=0;for(var i=0;i<n;i++){t0+=.075+(i>n-3?.03:0);tn(1500+rnd(160),.025,'square',.006,t0);tn(420,.04,'triangle',.004,t0);}return true;};
var on=true;API.setAmbient=function(v){on=!!v;};
setInterval(function(){try{if(!on||document.hidden||(typeof muted==='function'&&muted())||!C.me||!C.me.name)return;
  var r=String((window.curRoom&&window.curRoom.id)||'');
  if(/^(pool_|exit_)/.test(r)&&Math.random()<.22){API.woodpecker();if(Math.random()<.5)setTimeout(API.woodpecker,1100);}}catch(e){}},31000);
reg('snd_woodpecker','snd');

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
