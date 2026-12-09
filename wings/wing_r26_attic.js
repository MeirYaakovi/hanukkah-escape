/* wing_r26_attic: ריצה 24 - עליית הגג. 2 משחקי חדר (attic_stairs ו-attic_main) + 4 עצמים. */
addWing('r26_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r26_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r26force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR26=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r26:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r26:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. מדרגות הגג: "עכברי העליית גג" - תפסו 8 עכברים לפני ש-3 בורחים */
game('attic_stairs','stairs-mice',function(box,g){
  head(box,'🐭 עכברי העליית גג','עכברים מציצים מתשעה חורים בקיר. לחצו על עכבר כדי לתפוס אותו. תפסו 8 לפני ש-3 יברחו.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box),caught=0,esc=0,cur=-1,bt=[],i,tmo=null;
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:270px;margin:8px auto;background:#2a1e10;padding:10px;border-radius:14px',null,box);
  function paint(){stat.textContent='נתפסו: '+caught+'/8 · ברחו: '+esc+'/3';bt.forEach(function(b,k){b.textContent=k===cur?'🐭':'🕳️';b.style.background=k===cur?'#6a4a1c':'#3a2c1a';});}
  function next(){if(g.won)return;cur=Math.floor(Math.random()*9);paint();tmo=setTimeout(function(){if(g.won)return;if(cur>=0){esc++;C.sfx('bad');if(esc>=3){esc=0;caught=0;stat.textContent='שלושה ברחו. מתחילים מחדש.';}}cur=-1;paint();tmo=setTimeout(next,260);},950);g.tm.push(tmo);}
  function press(k){if(g.won||k!==cur)return;cur=-1;caught++;C.sfx('pick');clearTimeout(tmo);paint();
    if(caught>=8){g.tm.push(setTimeout(function(){g.win('שמונה עכברים נתפסו, והמדרגות שקטות סוף סוף.');},300));return;}
    tmo=setTimeout(next,260);g.tm.push(tmo);}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:64px;font-size:30px;background:#3a2c1a',null,wrap);bt.push(b);b.onclick=function(){press(k);};})(i);
  paint();g.tm.push(setTimeout(next,500));
  g.solve=function(){clearTimeout(tmo);caught=8;cur=-1;paint();g.win('שמונה עכברים נתפסו, והמדרגות שקטות סוף סוף.');};
});

/* 2. אולם החנוכה: "ארבעה נרות" - סודוקו לטיני 4x4 */
game('attic_main','main-latin',function(box,g){
  head(box,'🕯️ ארבע שורות של אור','בכל שורה ובכל עמודה חייבים להופיע כל ארבעת הסמלים, פעם אחת בלבד. לחצו על משבצת כדי להחליף סמל. המשבצות הזהובות קבועות.');
  var sy=['🕎','⭐','🕯️','🍩'],n=4,i,j,sol=[],cell=[],given=[],bt=[];
  function shuf(a){for(var k=a.length-1;k>0;k--){var m=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[m];a[m]=t;}return a;}
  var rp=shuf([0,1,2,3]),cp=shuf([0,1,2,3]),sp=shuf([0,1,2,3]);
  for(i=0;i<n;i++){sol.push([]);cell.push([]);given.push([]);for(j=0;j<n;j++){sol[i][j]=sp[(rp[i]+cp[j])%n];cell[i][j]=-1;given[i][j]=false;}}
  var ids=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,6);
  ids.forEach(function(d){var r=Math.floor(d/4),c=d%4;given[r][c]=true;cell[r][c]=sol[r][c];});
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,1fr);gap:6px;direction:ltr;max-width:280px;margin:8px auto;background:#2a1e10;padding:10px;border-radius:14px',null,box);
  function ok(){var r,c,s1,s2;for(r=0;r<n;r++){s1={};s2={};for(c=0;c<n;c++){if(cell[r][c]<0||cell[c][r]<0)return false;s1[cell[r][c]]=1;s2[cell[c][r]]=1;}if(Object.keys(s1).length<n||Object.keys(s2).length<n)return false;}return true;}
  function paint(){var f=0;for(var r=0;r<n;r++)for(var c=0;c<n;c++){var b=bt[r*4+c];b.textContent=cell[r][c]<0?'':sy[cell[r][c]];b.style.background=given[r][c]?'#7a5a1a':'#3a2c1a';if(cell[r][c]>=0)f++;}stat.textContent='מולאו '+f+'/16';}
  function press(r,c){if(g.won||given[r][c])return;C.sfx('pick');cell[r][c]=cell[r][c]>=3?-1:cell[r][c]+1;paint();if(ok())g.tm.push(setTimeout(function(){g.win('כל ארבעת הנרות בכל שורה ועמודה, והאולם הישן מוצף באור.');},300));}
  for(i=0;i<16;i++)(function(r,c){var b=el('button',BT+'height:58px;font-size:26px',null,wrap);bt.push(b);b.onclick=function(){press(r,c);};})(Math.floor(i/4),i%4);
  paint();
  g.solve=function(){for(var r=0;r<n;r++)for(var c=0;c<n;c++)cell[r][c]=sol[r][c];paint();if(ok())g.win('כל ארבעת הנרות בכל שורה ועמודה, והאולם הישן מוצף באור.');};
});

/* 3. הגניזה: גלגל טווייה; לחיצה מסובבת את הגלגל */
(function(){
  var g=grp(10.9,0,-40.0,-Math.PI/2),wd=M(0x7a5028,.85),dk=M(0x4a3018,.85);
  bx(g,.7,.05,.25,wd,0,.5,0);
  [[-.28,-.08],[-.28,.08],[.28,-.08],[.28,.08]].forEach(function(p){bx(g,.04,.5,.04,dk,p[0],.25,p[1]);});
  bx(g,.04,.35,.04,dk,-.2,.7,.1);bx(g,.04,.35,.04,dk,.1,.7,.1);bx(g,.3,.03,.03,dk,-.05,.88,.1);
  var wl=new T.Group();wl.position.set(.2,.8,-.1);g.add(wl);
  mesh(wl,new T.TorusGeometry(.26,.02,5,16),wd,0,0,0);mesh(wl,new T.CylinderGeometry(.03,.03,.06,6),dk,0,0,0,[Math.PI/2,0,0]);
  var sg=new T.BoxGeometry(.5,.015,.015);for(var i=0;i<3;i++)mesh(wl,sg,dk,0,0,0,[0,0,i*Math.PI/3]);
  mesh(g,new T.ConeGeometry(.04,.14,6),M(0xe8e0d0,.9),-.25,.6,0,[0,0,Math.PI/2]);
  var k0=0;
  C.items.a26_wheel=function(){k0=now()+3000;C.sfx('chat');C.toast('🧵 גלגל הטווייה מסתובב בשקט וחוט צמר דק נמשך ממנו, כמו שסבתא-רבתא הייתה עושה בכל ערב חורף.');tone(262,.2,'triangle',.04);tone(330,.2,'triangle',.04,.15);};
  hit("a26_wheel",10.9,.7,-40.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);wl.rotation.z=q>0?-(1-q*q)*18:wl.rotation.z;});
  feat("wheel","attic_genizah");
})();

/* 4. המחבוא: ספינה בבקבוק על ארגז; לחיצה מטלטלת את הספינה */
(function(){
  var g=grp(-4.1,0,-48.6,.4),wd=M(0x6a4a24,.9),gl=new T.MeshStandardMaterial({color:0x88c8c0,transparent:true,opacity:.35,roughness:.2});
  bx(g,.6,.4,.35,wd,0,.2,0);
  mesh(g,new T.CylinderGeometry(.09,.09,.4,10),gl,0,.5,0,[0,0,Math.PI/2]);
  mesh(g,new T.CylinderGeometry(.03,.03,.1,6),gl,.25,.5,0,[0,0,Math.PI/2]);
  mesh(g,new T.CylinderGeometry(.03,.035,.04,6),M(0xb08040,.8),.32,.5,0,[0,0,Math.PI/2]);
  var sh=new T.Group();sh.position.set(-.02,.46,0);g.add(sh);
  bx(sh,.18,.04,.06,M(0x4a2a14,.9),0,0,0);bx(sh,.01,.14,.01,wd,0,.09,0);bx(sh,.1,.1,.005,M(0xf0e8d0,.9),0,.1,0);
  var k0=0;
  C.items.a26_ship=function(){k0=now()+2500;C.sfx('chat');C.toast('⛵ ספינה זעירה בתוך בקבוק זכוכית. מי שבנה אותה כנראה היה בעל סבלנות של מכבי.');tone(392,.3,'sine',.03);tone(330,.3,'sine',.03,.25);};
  hit('a26_ship',-4.1,.5,-48.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500);sh.rotation.z=Math.sin(t*1.5)*.05+(q>0?Math.sin(t*9)*.25*q:0);sh.position.y=.46+Math.sin(t*1.5)*.005;});
  feat('ship','attic_secret');
})();

/* 5. אולם החנוכה: חלון ויטראז' קטן בקיר המזרחי; זוהר פועם */
(function(){
  var g=grp(2.58,2.4,-42.3,-Math.PI/2),fm=M(0x4a3018,.85);
  bx(g,.62,.8,.05,fm,0,0,0);
  var pm=[0xd04040,0x40a0d0,0xe0c040,0x50b060].map(function(c){return new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85});});
  var pg=new T.PlaneGeometry(.25,.34);
  [[-.14,.18],[.14,.18],[-.14,-.18],[.14,-.18]].forEach(function(p,i){mesh(g,pg,pm[i],p[0],p[1],.03);});
  mesh(g,new T.CylinderGeometry(.015,.015,.8,4),fm,0,0,.035);bx(g,.62,.03,.03,fm,0,0,.035);
  C.items.a26_window=function(){C.sfx('pick');C.toast('🪟 חלון ויטראז\' קטן: ארבע שמשות בצבעי אדום, כחול, צהוב וירוק. האור שעובר דרכן צובע את האבק בריקוד.');};
  hit("a26_window",2.4,2.1,-42.3,.6);
  ANI.push(function(t){var o=.72+Math.sin(t*1.2)*.13;pm.forEach(function(m,i){m.opacity=o+Math.sin(t*1.2+i)*.05;});});
  feat('window','attic_main');
})();

/* 6. לול היונים: נברשת נרות תלויה מהתקרה, מתנדנדת */
(function(){
  var g=grp(0,0,-48.8,0),br=M(0xb08838,.4),cn=M(0xf2ead0,.8),fl=B(0xffd060),sw=new T.Group();
  sw.position.y=3.2;g.add(sw);
  var cg=new T.CylinderGeometry(.008,.008,.7,4);
  [[.3,0],[-.15,.26],[-.15,-.26]].forEach(function(p){mesh(sw,cg,br,p[0]*.8,-.35,p[1]*.8);});
  var ring=new T.Group();ring.position.y=-.75;sw.add(ring);
  mesh(ring,new T.TorusGeometry(.34,.02,5,14),br,0,0,0,[Math.PI/2,0,0]);
  var cg2=new T.CylinderGeometry(.018,.018,.1,5),fg=new T.SphereGeometry(.022,4,3);
  for(var i=0;i<6;i++){var a=i/6*Math.PI*2,x=Math.cos(a)*.34,z=Math.sin(a)*.34;mesh(ring,cg2,cn,x,.06,z);mesh(ring,fg,fl,x,.14,z);}
  C.items.a26_chandelier=function(){C.sfx('chat');C.toast('🕯️ נברשת ישנה עם שישה נרות. מישהו הדליק אותם הערב, או שהם פשוט מעולם לא כבו.');};
  hit('a26_chandelier',0,2.4,-48.8,.6);
  ANI.push(function(t){sw.rotation.z=Math.sin(t*.9)*.03;sw.rotation.x=Math.cos(t*.7)*.025;});
  feat('chandelier','attic_loft');
})();
}catch(e){console.warn('r26_attic',e);}
});
