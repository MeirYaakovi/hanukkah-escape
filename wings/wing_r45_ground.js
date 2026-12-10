/* wing_r45_ground (ריצה 45): 2 משחקי חדר (pool_b "פאזל אריחי הבריכה", exit_b "גלגלי המילה"; 50/50 עם הקיים, CASTLE.r45force כופה) + 5 חפצים h45_. בלי אורות חדשים, גאומטריות משותפות. */
addWing('r45_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r45:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r45_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.keep=true;o.userData.r45=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r45_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}



/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r45force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR45=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r45games=C.r45games||{})[id]=f;reg(key,id);
}
/* מרפסת בריכה כחולה: פאזל הזזה 3x3 */
try{variant('pool_b','pool_b_slide',function(box,g){
  head(box,'🧩 אריחי הבריכה','הזיזו את האריחים אל המשבצת הריקה וסדרו אותם מ-1 עד 8, לפי הסדר, בשורות מלמעלה למטה.');
  var t=[1,2,3,4,5,6,7,8,0],hist=[],mv=0,bs=[],i,blank=8;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box);
  function adj(a,b){var ra=Math.floor(a/3),rb=Math.floor(b/3),ca=a%3,cb=b%3;return Math.abs(ra-rb)+Math.abs(ca-cb)===1;}
  function done(){for(var k=0;k<8;k++)if(t[k]!==k+1)return false;return true;}
  function paint(){bs.forEach(function(x,n){x.textContent=t[n]||'';x.style.visibility=t[n]?'visible':'hidden';});}
  function step(n){var b=blank;t[b]=t[n];t[n]=0;blank=n;if(hist.length&&hist[hist.length-1]===n)hist.pop();else hist.push(b);}
  function press(n){if(g.won||!adj(n,blank))return;step(n);mv++;tone(300+mv%8*40,300,.06,'triangle',.04);paint();
    if(done()){st.textContent='🎉 סודר ב-'+mv+' מהלכים!';sfx('ok');g.later(function(){g.win('סידרתם את אריחי הבריכה.');},450);}else st.textContent='מהלכים: '+mv;}
  for(i=0;i<9;i++)(function(n){var x=el('button',BTN+'width:64px;height:64px;font-size:22px',null,grid);bs.push(x);x.onclick=function(){press(n);};})(i);
  do{var pv=-1,s=0;t=[1,2,3,4,5,6,7,8,0];blank=8;hist=[];
    for(s=0;s<30;s++){var c=[],k;for(k=0;k<9;k++)if(adj(k,blank)&&k!==pv)c.push(k);var pk=c[rnd(c.length)];pv=blank;step(pk);}}while(done());
  mv=0;paint();st.textContent='מהלכים: 0';
  g.solve=function(){var guard=0;while(hist.length&&guard++<500&&!g.won)press(hist[hist.length-1]);};
});}catch(e){ERR('game pool_b',e);}
/* יציאת הכחולים: גלגלי מילה */
try{variant('exit_b','exit_b_wordwheels',function(box,g){
  head(box,'🔤 גלגלי המילה','מה מדליקים בכל ערב בחנוכה? מילה של ארבע אותיות. לחצו על כל גלגל עד שיופיעו האותיות הנכונות.');
  var W=['נ','ר','ו','ת'],ALT='אבגדהזחטכלמסעפצקשי'.split(''),opts=[],cur=[],i,j,bs=[];
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:rtl',null,box);
  for(i=0;i<4;i++){var o=[W[i]];while(o.length<5){var l=ALT[rnd(ALT.length)];if(o.indexOf(l)<0)o.push(l);}o.sort(function(){return Math.random()-.5;});opts.push(o);cur.push(rnd(5));if(o[cur[i]]===W[i])cur[i]=(cur[i]+1)%5;}
  function ok(){for(var k=0;k<4;k++)if(opts[k][cur[k]]!==W[k])return false;return true;}
  function paint(){bs.forEach(function(x,n){x.textContent=opts[n][cur[n]];x.style.background=opts[n][cur[n]]===W[n]?'rgba(120,220,120,.35)':'rgba(255,255,255,.1)';});}
  function press(n){if(g.won)return;cur[n]=(cur[n]+1)%5;tone(300+cur[n]*70,300,.07,'triangle',.04);paint();
    if(ok()){st.textContent='🕯️ נכון!';sfx('ok');g.later(function(){g.win('פתרתם את גלגלי המילה.');},450);}else st.textContent='';}
  for(i=0;i<4;i++)(function(n){var x=el('button',BTN+'width:64px;height:72px;font-size:30px',null,row);bs.push(x);x.setAttribute('aria-label','גלגל '+(n+1));x.onclick=function(){press(n);};})(i);
  paint();
  g.solve=function(){for(var n=0;n<4;n++){var guard=0;while(opts[n][cur[n]]!==W[n]&&guard++<6)press(n);}};
});}catch(e){ERR('game exit_b',e);}

/* מציאת מקום פנוי: סורק תיבות תוחמות של עצמים קיימים (פעם אחת בטעינה) ובוחר את המועמד הראשון בלי חפיפה */
var _bx=null;
function boxes(){if(_bx)return _bx;_bx=[];try{scene.updateMatrixWorld(true);scene.traverse(function(o){if(!o.isMesh||!o.geometry||o.userData.r45)return;var b=new T.Box3().setFromObject(o),sx=b.max.x-b.min.x,sy=b.max.y-b.min.y,sz=b.max.z-b.min.z;if(sy<.05||sx>3.5||sz>3.5||sy>3||b.min.y>1.6||b.max.y<.05||b.max.y>8)return;_bx.push(b);});}catch(e){ERR('boxes',e);}return _bx;}
function place(c,r,y0,y1){var B=boxes(),i,j;for(i=0;i<c.length;i++){var ok=true;for(j=0;j<B.length&&ok;j++){var b=B[j];if(b.max.y<y0||b.min.y>y1)continue;if(c[i][0]+r>b.min.x&&c[i][0]-r<b.max.x&&c[i][1]+r>b.min.z&&c[i][1]-r<b.max.z)ok=false;}if(ok)return c[i];}return c[0];}
function ring(x0,x1,z0,z1,m){var c=[],k;for(k=0;k<=8;k++){var u=k/8;c.push([x0+m+(x1-x0-2*m)*u,z0+m,0]);c.push([x0+m+(x1-x0-2*m)*(1-u),z1-m,PI]);c.push([x0+m,z0+m+(z1-z0-2*m)*(1-u),PI/2]);c.push([x1-m,z0+m+(z1-z0-2*m)*u,-PI/2]);}return c;}
/* ===== חפצים ===== */
var anim={};
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: אקווריום קטן עם דגים */
try{var AP=place(ring(-4,4,-4,4,.45).filter(function(c){return Math.abs(c[0])>1.6&&Math.abs(c[1])>1.6;}),.4,.05,1.3),ag=grp(AP[0],0,AP[1],AP[2]),fish=[];
  bx(ag,.5,.04,.26,M(0x3a2a1a,.8),0,.8,0);bx(ag,.04,.7,.04,M(0x3a2a1a,.8),-.2,.4,-.1);bx(ag,.04,.7,.04,M(0x3a2a1a,.8),.2,.4,.1);
  var wm=new T.MeshStandardMaterial({color:0x66b8dd,transparent:true,opacity:.35,roughness:.1});
  bx(ag,.44,.24,.2,wm,0,.94,0);bx(ag,.4,.02,.18,M(0xd8c690,.9),0,.83,0);
  var fc=[0xff8a2a,0xffd23a,0xe5484d];
  for(var q=0;q<3;q++){var f=new T.Group();ag.add(f);sp(f,.035,.02,.015,M(fc[q],.5),0,0,0);bx(f,.02,.03,.005,M(fc[q],.5),-.04,0,0);f.userData.ph=q*2.1;fish.push(f);}
  anim.aq=function(t){if(!inRoom('hall'))return;for(var i=0;i<fish.length;i++){var f=fish[i],p=t*.7+f.userData.ph;f.position.set(Math.sin(p)*.16,.94+Math.sin(p*1.7)*.05,Math.cos(p*.8)*.05);f.rotation.y=Math.cos(p)>0?0:PI;}};
  hit('h45_aquarium',AP[0],.95,AP[1],.7,function(){sfx('pick');tone(500,900,.12,'sine',.04);say(['🐠 אקווריום קטן. שלושה דגים רצים סביב ומתעלמים מכולם.','🐠 על הזכוכית כתוב: "אל תדפקו, הם בשיעור שחייה".']);});
  reg('hall_aquarium','hall');}catch(e){ERR('aquarium',e);}
/* 2. ארכיון: מכונת כתיבה עם דף עולה */
try{var TP=place(ring(-12.6,-4.6,4.6,10.6,.5).filter(function(c){return c[1]>5.2&&c[1]<10&&(c[2]!==PI&&c[2]!==0||Math.abs(c[0]+8.6)>1.8);}),.4,.05,1.3),tg=grp(TP[0],0,TP[1],TP[2]),pap,keys=[];
  bx(tg,.5,.03,.4,M(0x6a4a2a,.8),0,.72,0);[[-.22,-.17],[.22,-.17],[-.22,.17],[.22,.17]].forEach(function(l){bx(tg,.04,.7,.04,M(0x4a3018,.8),l[0],.35,l[1]);});
  bx(tg,.24,.03,.3,M(0x1a1a1a,.5,.3),0,.76,0);bx(tg,.2,.1,.2,M(0x2a2a2a,.5,.3),0,.82,.04);
  for(var q=0;q<4;q++){keys.push(sp(tg,.012,.012,.012,M(0xddd6c0,.6),-.06+q*.04,.88,.14));}
  pap=bx(tg,.14,.12,.004,M(0xf4efe0,.9),0,.95,-.04);
  anim.tw=function(t){if(!inRoom('archive'))return;var k=(t*2)%4|0;for(var i=0;i<4;i++)keys[i].position.y=i===k?.855:.88;pap.position.y=.95+((t*.15)%1)*.03;};
  hit('h45_typewriter',TP[0],.85,TP[1],.7,function(){sfx('pick');tone(1200,600,.06,'square',.04);say(['⌨️ מכונת כתיבה ישנה. בדף כתוב רק: "ו".','⌨️ בדף: "הגיבור האמיתי מחזיר את הספרים למקום".']);});
  reg('archive_typewriter','archive');}catch(e){ERR('typewriter',e);}
/* 3. מרפסת בריכה כחולה: גלגל הצלה צף */
try{var DP=place([[8.6,-8.4],[6.0,-5.6],[10.4,-5.6],[5.4,-12.8],[10.4,-12.8],[7.6,-13.4]],.5,.05,.6),dg=grp(DP[0],0,DP[1],.6),dol;
  dol=new T.Group();dg.add(dol);
  var rg=new T.Mesh(new T.TorusGeometry(.3,.08,6,16),M(0xe8e8e8,.5));rg.rotation.x=Math.PI/2;dol.add(rg);
  for(var q=0;q<4;q++){var st=new T.Mesh(new T.BoxGeometry(.14,.1,.18),M(0xd02828,.5));var an=q*Math.PI/2;st.position.set(Math.cos(an)*.3,0,Math.sin(an)*.3);st.rotation.y=-an;dol.add(st);}
  anim.dp=function(t){if(!inRoom('pool_b'))return;dol.position.y=.1+Math.sin(t*1.3)*.03;dol.rotation.z=Math.sin(t*1.3)*.08;dol.rotation.x=Math.sin(t*.9)*.05;};
  hit('h45_ring',DP[0],.25,DP[1],.8,function(){sfx('pick');tone(700,1100,.15,'sine',.04);say(['🛟 גלגל הצלה צף על המים ומתנדנד.','🛟 על הגלגל כתוב: "לא להשאיר ליד הנרות".']);});
  reg('pool_b_ring','pool_b');}catch(e){ERR('ring',e);}
/* 4. מוסך: פנס אזהרה מסתובב */
try{var bg=grp(5.2,0,5.2,0),bcn,bm=new T.MeshBasicMaterial({color:0xff9a1a});
  cy(bg,.09,.04,M(0x333333,.6),0,1.9,0);cy(bg,.07,.08,bm,0,1.96,0);bcn=bx(bg,.14,.02,.02,M(0xffe9a0,.5),0,1.97,0);
  bx(bg,.02,.2,.02,M(0x444444,.6),0,1.78,.05);
  anim.bn=function(t){if(!inRoom('garage'))return;bcn.rotation.y=t*4;bm.color.setHex(Math.sin(t*4)>0?0xff9a1a:0xc86a10);};
  hit('h45_beacon',5.2,1.9,5.2,.7,function(){sfx('pick');tone(600,900,.2,'square',.04);say(['🚨 פנס אזהרה מסתובב. הוא תמיד חושב שמשהו קורה.','🚨 מישהו הדביק עליו פתק: "הפנס נדלק רק כשיש חנוכייה".']);});
  reg('garage_beacon','garage');}catch(e){ERR('beacon',e);}
/* 5. אולפן: מצלמת קולנוע עם סלילים מסתובבים */
try{var sg=grp(-3.0,0,9.6,PI/2),r1,r2;
  bx(sg,.05,.9,.05,M(0x222222,.5),-.1,.45,0);bx(sg,.05,.9,.05,M(0x222222,.5),.1,.45,0);bx(sg,.05,.9,.05,M(0x222222,.5),0,.45,.1);
  bx(sg,.2,.16,.3,M(0x2a2a2a,.5,.2),0,1.0,0);cy(sg,.04,.1,M(0x111111,.4),0,1.0,.2).rotation.x=PI/2;
  r1=cy(sg,.07,.02,M(0x555555,.4,.5),-.04,1.14,-.05);r2=cy(sg,.07,.02,M(0x555555,.4,.5),.04,1.14,.06);
  anim.fc=function(t){if(!inRoom('studio'))return;r1.rotation.y=t*3;r2.rotation.y=-t*3;};
  hit('h45_filmcam',-3.0,1.0,9.6,.7,function(){sfx('pick');tone(200,260,.2,'sawtooth',.03);say(['🎥 מצלמת קולנוע על חצובה. הסלילים מסתובבים לבד.','🎥 מדבקה: "שקט, מצלמים. גם אם מתייוון מציץ".']);});
  reg('studio_filmcam','studio');}catch(e){ERR('filmcam',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
