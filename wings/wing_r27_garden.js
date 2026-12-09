/* wing_r27_garden: ריצה 23 - הגן. 2 משחקי חדר חדשים (g_court כוכבי המזרקה, g_green ריבוע הזרעים; 50/50 מול הקיים, CASTLE.r27force=true כופה) + 5 עצמים (כלב, פסל מכבי, בועות באגם, דגל, דלעת). הכל גלוי רק בגן. */
addWing('r27_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F23(key,room){C.feat=C.feat||{};C.feat['garden_r27_'+key]=room;C.feats=C.feats||[];C.feats.push('r27:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR23&&!C.r27force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR23=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F23('game_'+key,id);
}


/* 1. g_court: "כוכבי המזרקה" - 3x3 פנסים; לחיצה הופכת את הפנס ואת ארבעת שכניו. מדליקים את כולם */
variant('g_court','lightsout',function(box,g){
  var info=head(box,'⛲ כוכבי המזרקה','לחיצה על פנס הופכת אותו ואת שכניו (למעלה, למטה, ימין, שמאל). הדליקו את כל תשעת הפנסים סביב המזרקה.');
  var st=[],bt=[],i,mv=0;
  function nbs(k){var r=Math.floor(k/3),c=k%3,o=[k];if(r>0)o.push(k-3);if(r<2)o.push(k+3);if(c>0)o.push(k-1);if(c<2)o.push(k+1);return o;}
  function app(a,k){nbs(k).forEach(function(x){a[x]=!a[x];});}
  function all(a){return a.every(function(v){return v;});}
  function scramble(){var t=0;do{st=[1,1,1,1,1,1,1,1,1].map(Boolean);var n=4+Math.floor(Math.random()*4),pool=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;});for(var x=0;x<n;x++)app(st,pool[x]);t++;}while(all(st)&&t<20);}
  scramble();
  var gd=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;direction:ltr;margin:10px auto',null,box);
  for(i=0;i<9;i++)bt.push(el('button',BT+'width:70px;height:70px;font-size:32px',null,gd));
  function paint(){bt.forEach(function(b,k){b.textContent=st[k]?'🏮':'';b.style.background=st[k]?'#8a5a10':'#1c2433';b.style.boxShadow=st[k]?'0 0 14px #ffc040':'none';});info.textContent='מהלכים: '+mv+' · דולקים: '+st.filter(Boolean).length+' / 9';}
  function tap(k){if(g.won)return;app(st,k);mv++;C.sfx('pick');paint();if(all(st))g.tm.push(setTimeout(function(){g.win('כל תשעת הפנסים נדלקו ומי המזרקה נצצו בזהב. היונים עשו מחיאות כנפיים.');},250));}
  bt.forEach(function(b,k){b.onclick=function(){tap(k);};});
  paint();
  g.solve=function(){for(var m=0;m<512;m++){var t=st.slice(),ks=[];for(var k=0;k<9;k++)if(m>>k&1){app(t,k);ks.push(k);}if(all(t)){ks.forEach(function(k){bt[k].click();});return;}}};
});

/* 2. g_green: "ריבוע הזרעים" - ריבוע קסם 3x3 בעציצים; הספרות 1-9 פעם אחת כל אחת, כל שורה, עמודה ואלכסון מסתכמים ל-15 */
variant('g_green','magic',function(box,g){
  var info=head(box,'🌱 ריבוע הזרעים','מלאו את העציצים בשקיות זרעים 1 עד 9, כל מספר פעם אחת, כך שכל שורה, כל עמודה ושני האלכסונים יסתכמו ב-15. עציץ מוזהב הוא נתון. בחרו עציץ ואז מספר; לחיצה על עציץ מלא מנקה אותו.');
  var base=[2,7,6,9,5,1,4,3,8],sols=[],i,r,c;
  for(var f=0;f<2;f++)for(var q=0;q<4;q++){var a=base.slice();if(f)a=[0,1,2].reduce(function(o,rr){return o.concat([a[rr*3+2],a[rr*3+1],a[rr*3]]);},[]);for(var z=0;z<q;z++)a=[a[6],a[3],a[0],a[7],a[4],a[1],a[8],a[5],a[2]];sols.push(a);}
  var sol=sols[Math.floor(Math.random()*8)],val=[0,0,0,0,0,0,0,0,0],given=[];
  given=[4].concat([0,1,2,3,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,3));
  given.forEach(function(k){val[k]=sol[k];});
  var sel=-1,cells=[],nb=[];
  var gd=el('div','display:grid;grid-template-columns:repeat(3,66px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  for(i=0;i<9;i++)cells.push(el('button',BT+'width:66px;height:66px;font-size:28px;font-weight:bold',null,gd));
  var bar=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  for(i=1;i<=9;i++)nb.push(el('button',BT+'width:48px;height:44px;font-size:18px;background:#2a4a2a',String(i),bar));
  function ok(a){if(a.indexOf(0)>=0)return false;var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];return L.every(function(l){return a[l[0]]+a[l[1]]+a[l[2]]===15;});}
  function paint(){cells.forEach(function(b,k){b.textContent=val[k]?'🪴'+val[k]:'';b.style.background=given.indexOf(k)>=0?'#7a5a10':(k===sel?'#2a6a8a':'#3a2c1c');b.style.borderColor=k===sel?'#ffe9b0':'rgba(255,255,255,.3)';});nb.forEach(function(b,n){b.style.opacity=val.indexOf(n+1)>=0?.35:1;});info.textContent='מלאים: '+val.filter(Boolean).length+' / 9';}
  function check(){if(ok(val)){C.sfx('pick');g.tm.push(setTimeout(function(){g.win('כל שורה, עמודה ואלכסון מסתכמים ל-15. הצמחים בחממה נראים מרוצים ממש.');},250));}else if(val.indexOf(0)<0)C.sfx('bad');}
  cells.forEach(function(b,k){b.onclick=function(){if(g.won||given.indexOf(k)>=0){return;}if(val[k]){val[k]=0;sel=k;C.sfx('pick');}else sel=k;paint();};});
  nb.forEach(function(b,n){b.onclick=function(){if(g.won||val.indexOf(n+1)>=0)return;if(sel<0||val[sel]){sel=-1;for(var k=0;k<9;k++)if(!val[k]){sel=k;break;}}if(sel<0)return;val[sel]=n+1;C.sfx('pick');sel=-1;paint();check();};});
  paint();
  g.solve=function(){for(var k=0;k<9;k++){if(val[k]===sol[k])continue;val[k]=0;}for(k=0;k<9;k++)if(!val[k]){sel=k;nb[sol[k]-1].click();}};
});

/* 3. g_stable: כלב בכלבייה; מכשכש בזנב, לחיצה: נובח ומוציא ראש */
(function(){
  var X=38.5,Z=18.0,g=G(X,0,Z,-1.57),wd=M(0x9a5a2a,.85),rf=M(0x6a2a1a,.85),fur=M(0xc8914a,.9),dk=M(0x1a1a1a,.7),wh=M(0xf0e8d8,.9);
  Bx(g,.7,.5,.6,wd,0,.25,0);var r1=Bx(g,.8,.04,.7,rf,-.0,.58,0);var r2=r1;
  var rl=Bx(g,.45,.04,.7,rf,-.18,.66,0);rl.rotation.z=.6;var rr=Bx(g,.45,.04,.7,rf,.18,.66,0);rr.rotation.z=-.6;r1.visible=false;
  Bx(g,.26,.3,.02,dk,0,.17,.31);
  var dg=new T.Group();dg.position.set(0,0,.55);g.add(dg);
  El(dg,.14,.1,.2,fur,0,.14,0);var hd=new T.Group();hd.position.set(0,.26,.14);dg.add(hd);El(hd,.09,.08,.09,fur,0,0,0);El(hd,.04,.035,.06,wh,0,-.02,.08);El(hd,.012,.012,.012,dk,0,0,.13).position.y=-.005;El(hd,.015,.015,.015,dk,-.04,.03,.07);El(hd,.015,.015,.015,dk,.04,.03,.07);Bx(hd,.03,.08,.03,wd,-.08,.0,0);Bx(hd,.03,.08,.03,wd,.08,.0,0);
  var tl=new T.Group();tl.position.set(0,.18,-.2);dg.add(tl);Bx(tl,.03,.03,.14,fur,0,.0,-.07);
  var k0=0;
  C.items.g27_dog=function(){k0=gt+1.8;C.sfx('chat');C.toast('🐕 הב הב! הכלב מכשכש וסוקר אתכם. אחרי רגע הוא מחזיר ראש לכלבייה, כנראה מחכה לסופגנייה.');tone(260,.1,'square',.04);tone(300,.1,'square',.04,.22);};
  hit('g27_dog',X,.3,Z,.6);
  anim(function(t){var q=k0>t;tl.rotation.y=Math.sin(t*(q?18:4))*(q?.8:.35);hd.rotation.x=q?-.4+Math.sin(t*14)*.15:Math.sin(t*.9)*.05;hd.position.y=.26+(q?.04:0);});
  F23('dog','g_stable');
})();

/* 4. g_rose: פסל אבן של מכבי עם לפיד; להבה מהבהבת, לחיצה: הלפיד מבהיב */
(function(){
  var X=22.6,Z=-4.1,g=G(X,0,Z,-.3),st=M(0x9a9a92,.95),dk=M(0x707068,.95),fl=new T.MeshBasicMaterial({color:0xffa020}),fl2=new T.MeshBasicMaterial({color:0xffe060});
  Bx(g,.5,.3,.5,dk,0,.15,0);Cy(g,.15,.7,st,0,.65,0);El(g,.12,.12,.12,st,0,1.12,0);Cn(g,.13,.14,dk,0,1.27,0);
  Bx(g,.05,.5,.05,st,-.22,.8,.05).rotation.z=.25;
  var ar=Bx(g,.05,.45,.05,st,.22,1.0,.05);ar.rotation.z=-.15;
  Cy(g,.03,.22,dk,.3,1.3,.05);var f1=Cn(g,.05,.16,fl,.3,1.5,.05);var f2=Cn(g,.03,.1,fl2,.3,1.48,.05);
  var sh=El(g,.14,.14,.02,dk,-.17,.85,.13);
  var k0=0;
  C.items.g27_maccabee=function(){k0=gt+2.2;C.sfx('pick');C.toast('🔥 פסל המכבי מרים את הלפיד והלהבה מתלקחת. על הבסיס חרוט: "נס גדול היה כאן, בערך".');tone(400,.2,'triangle',.04);tone(600,.25,'triangle',.04,.2);};
  hit('g27_maccabee',X,.9,Z,.6);
  anim(function(t){var q=k0>t,s=q?1.6:1;var fk=1+Math.sin(t*13)*.18+Math.sin(t*7.3)*.1;f1.scale.set(.05*s,.16*s*fk,.05*s);f2.scale.set(.03*s,.1*s*fk,.03*s);ar.rotation.z=-.15-(q?.3:0);});
  F23('maccabee','g_rose');
})();

/* 5. g_pond: בועות עולות מהקרקעית; לחיצה: התפוצצות בועות */
(function(){
  var X=42.3,Z=-5.2,g=G(X,.05,Z,0),bm=new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.5,depthWrite:false});
  var bs=[];for(var i=0;i<6;i++){var b=mesh(g,GS,bm,0,0,0);b.scale.setScalar(.04);bs.push(b);}
  var k0=0;
  C.items.g27_bubbles=function(){k0=gt+1.6;C.sfx('chat');C.toast('🫧 בלוב בלוב! דג זעיר מתחת למים מפוצץ בועות ומתבייש מיד.');tone(900,.06,'sine',.04);tone(1200,.06,'sine',.04,.1);tone(1500,.08,'sine',.04,.2);};
  hit('g27_bubbles',X,.3,Z,.5);
  anim(function(t){var q=(k0-t)/1.6,s=q>0?2.2:1;bs.forEach(function(b,i){var f=(t*(q>0?.9:.35)+i/6)%1;b.position.set(Math.sin(t*2+i*2)*.08*s,f*.7,Math.cos(t*1.7+i)*.08*s);b.scale.setScalar((.02+f*.035)*(q>0?1.4:1));});});
  F23('bubbles','g_pond');
})();

/* 6. g_court: דגל חנוכה מתנופף על תורן; לחיצה: מתנפנף חזק */
(function(){
  var X=21.3,Z=6.5,g=G(X,0,Z,-.6),st=M(0xb0b0a8,.5),gd=M(0xd8b030,.5);
  var tex=C.canvasTex(64,48,function(c,w,h){c.fillStyle='#1c4a9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,5);c.fillRect(0,h-5,w,5);c.font='28px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🕎',w/2,h/2+2);});
  Cy(g,.03,2.4,st,0,1.2,0);El(g,.06,.06,.06,gd,0,2.43,0);Cy(g,.14,.08,M(0x707068,.9),0,.04,0);
  var fp=new T.Group();fp.position.set(0,2.1,0);g.add(fp);
  var fm=mesh(fp,new T.PlaneGeometry(.7,.5),new T.MeshStandardMaterial({map:tex,roughness:.8,side:T.DoubleSide}),.38,0,0);
  var k0=0;
  C.items.g27_flag=function(){k0=gt+2.2;C.sfx('pick');C.toast('🚩 דגל החג מתנופף ברוח! הנשר שעל הגג עושה כאילו לא שם לב.');tone(350,.15,'triangle',.03);tone(520,.18,'triangle',.03,.16);};
  hit('g27_flag',X,1.5,Z,.7);
  anim(function(t){var q=k0>t,a=q?.5:.18,w=q?9:3;fp.rotation.y=Math.sin(t*w)*a;fp.rotation.z=Math.sin(t*w*.7+1)*a*.25;fm.scale.x=1-Math.abs(Math.sin(t*w))*a*.5;});
  F23('flag','g_court');
})();

/* 7. g_veg: דלעת ענקית עם פרצוף; לחיצה: העיניים בוערות */
(function(){
  var X=27.8,Z=-1.2,g=G(X,.2,Z,2.6),or=M(0xe07818,.7),gr=M(0x3a7a28,.85),dk=new T.MeshBasicMaterial({color:0x201408}),gl=new T.MeshBasicMaterial({color:0xffd040});
  [-.12,0,.12].forEach(function(x,i){El(g,.2-Math.abs(x)*.5,.22,.22,or,x*1.2,.24,0);});
  Cy(g,.03,.1,gr,0,.5,0);var lf=El(g,.1,.015,.06,gr,.1,.42,0);lf.rotation.z=-.3;
  var e1=Cn(g,.04,.07,dk,-.09,.3,.2),e2=Cn(g,.04,.07,dk,.09,.3,.2);var mo=Bx(g,.16,.04,.02,dk,0,.17,.2);
  var k0=0;
  C.items.g27_pumpkin=function(){k0=gt+2;C.sfx('chat');C.toast('🎃 הדלעת מחייכת והעיניים שלה בוערות. "אני לא בגיל נכון לחנוכה," היא ממלמלת, "אבל נשארת."');tone(220,.15,'triangle',.04);tone(330,.2,'triangle',.04,.18);};
  hit('g27_pumpkin',X,.3,Z,.5);
  var on=false;
  anim(function(t){var q=k0>t;if(q!==on){on=q;e1.material=e2.material=mo.material=q?gl:dk;}if(q){var s=1+Math.sin(t*14)*.1;g.scale.setScalar(s);}else g.scale.setScalar(1);});
  F23('pumpkin','g_veg');
})();
}catch(e){console.warn('r27_garden',e);}
});
