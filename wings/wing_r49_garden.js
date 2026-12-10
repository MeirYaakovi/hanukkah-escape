/* wing_r49_garden: ריצה 49 - הגן. 2 משחקי חדר (g_pond קפיצת הצפרדעים, g_court איקס-עיגול סביבונים; 50/50 מול הקיים, CASTLE.r49force כופה) + 4 עצמים (שועל (g_rose), מגפיים בשלולית (g_court), אפרוחים (g_stable), תולעת (g_veg)). */
addWing('r49_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r49=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function F40(key,room){C.feat=C.feat||{};C.feat['garden_r49_'+key]=room;C.feats=C.feats||[];C.feats.push('r49:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r49force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR49=true;C.r49games=C.r49games||{};C.r49games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F40('game_'+key,id);
}

/* משחק 1. g_pond: "קפיצת הצפרדעים" - שלוש צפרדעים ירוקות ושלוש כתומות מחליפות צדדים על 7 עלי נופר */
variant('g_pond','frog-leap',function(box,g){
  var N=7,S0=[1,1,1,0,2,2,2],S=S0.slice(),mv=0;
  head(box,'🐸 קפיצת הצפרדעים','הצפרדעים הירוקות צריכות לעבור לצד הימני והכתומות לצד השמאלי. צפרדע זזה רק קדימה: צעד אחד לעלה פנוי, או קפיצה מעל צפרדע אחת לעלה פנוי. לחצו על צפרדע כדי להזיז אותה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;justify-content:center;gap:3px;direction:ltr;margin:10px 0',null,box),bs=[];
  function dest(s,i){var d=s[i]===1?1:-1,a=i+d,b=i+2*d;if(!s[i])return -1;if(a>=0&&a<N&&!s[a])return a;if(a>=0&&a<N&&b>=0&&b<N&&s[a]&&s[a]!==s[i]&&!s[b])return b;return -1;}
  function paint(){bs.forEach(function(b,i){b.textContent=S[i]===1?'🐸':S[i]===2?'🦎':'🪷';b.style.background=S[i]===1?'#2f6a3a':S[i]===2?'#b8661e':'#2a5a7a';});}
  function goal(s){return s.join('')==='2220111';}
  function step(i,sync){var d=dest(S,i);if(d<0){C.sfx('bad');st.textContent='הצפרדע הזאת לא יכולה לזוז. נסו אחרת.';return false;}
    S[d]=S[i];S[i]=0;mv++;paint();C.sfx('chat');
    if(goal(S)){var m='כל הצפרדעים החליפו צדדים ב-'+mv+' מהלכים! האגם מקרקר בהערכה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));return true;}
    var any=S.some(function(_,j){return dest(S,j)>=0;});st.textContent=any?'מהלכים: '+mv:'תקוע! אין מהלך אפשרי. לחצו "מההתחלה".';return true;}
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'width:44px;height:52px;font-size:26px;',null,row);bs.push(b);b.onclick=function(){if(g.won)return;step(i);};})(i);
  var rs=el('button',BT+'display:block;margin:8px auto;min-height:44px;padding:6px 22px;font-size:16px;background:#555','↺ מההתחלה',box);
  rs.onclick=function(){if(g.won)return;S=S0.slice();mv=0;paint();st.textContent='';};
  paint();
  g.solve=function(){var q=[[S.join(''),[]]],seen={};seen[q[0][0]]=1;var path=null;
    while(q.length){var c=q.shift(),s=c[0].split('').map(Number);if(goal(s)){path=c[1];break;}
      for(var i=0;i<N;i++){var d=dest(s,i);if(d>=0){var t=s.slice();t[d]=t[i];t[i]=0;var k=t.join('');if(!seen[k]){seen[k]=1;q.push([k,c[1].concat([i])]);}}}}
    if(!path){S=S0.slice();mv=0;return g.solve();}
    path.forEach(function(i){if(!g.won)step(i,true);});};
});

/* משחק 2. g_court: "איקס-עיגול סביבונים" - שלוש מנורות בשורה מנצחות את הסביבונים */
variant('g_court','dreidel-ttt',function(box,g){
  var B=[0,0,0,0,0,0,0,0,0],wins=0,need=1,L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],lock=false;
  head(box,'🕎 איקס-עיגול סביבונים','אתם המנורות (🕎) והחצר משחקת סביבונים (🪀). הניחו שלוש מנורות בשורה, בעמודה או באלכסון לפני הסביבונים. אם יוצא תיקו, מתחילים לוח חדש.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,68px);gap:5px;justify-content:center;direction:ltr;margin:10px 0',null,box),bs=[];
  function paint(){bs.forEach(function(b,i){b.textContent=B[i]===1?'🕎':B[i]===2?'🪀':'';b.style.background=B[i]===1?'#8a6a1a':B[i]===2?'#5a3a7a':'#2a4a3a';});}
  function won(p){return L.some(function(l){return l.every(function(i){return B[i]===p;});});}
  function free(){return B.map(function(v,i){return v?-1:i;}).filter(function(i){return i>=0;});}
  function need2(p){var r=[];L.forEach(function(l){var c=l.filter(function(i){return B[i]===p;}).length,e=l.filter(function(i){return !B[i];});if(c===2&&e.length===1)r.push(e[0]);});return r;}
  function ai(){var w=need2(2),b=need2(1),f=free();if(w.length)return w[0];if(b.length&&Math.random()<.6)return b[0];if(!B[4]&&Math.random()<.4)return 4;return f[Math.floor(Math.random()*f.length)];}
  function reset(){B=[0,0,0,0,0,0,0,0,0];lock=false;paint();}
  function play(i,sync){if(g.won||lock||B[i])return;B[i]=1;paint();
    if(won(1)){wins++;var m='שלוש מנורות בשורה! הסביבונים נעצרו וההפסד שלהם מגוחך.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},400));return;}
    if(!free().length){st.textContent='תיקו. לוח חדש.';lock=true;C.sfx('bad');g.tm.push(setTimeout(function(){if(!g.dead){reset();st.textContent='';}},900));return;}
    lock=true;g.tm.push(setTimeout(function(){if(g.dead)return;B[ai()]=2;paint();if(won(2)){st.textContent='הסביבונים ניצחו. לוח חדש.';C.sfx('bad');g.tm.push(setTimeout(function(){if(!g.dead){reset();st.textContent='';}},900));return;}
      if(!free().length){st.textContent='תיקו. לוח חדש.';g.tm.push(setTimeout(function(){if(!g.dead){reset();st.textContent='';}},900));return;}lock=false;st.textContent='';},sync?0:350));}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BT+'width:68px;height:64px;font-size:30px;',null,gr);bs.push(b);b.onclick=function(){play(i);};})(i);
  paint();
  g.solve=function(){g.win('שלוש מנורות בשורה! הסביבונים נעצרו.');};
});

/* 3. g_orchard: גור שועל ישן בין הוורדים; בלחיצה פותח עין, מפהק ומנופף בזנב */
(function(){
  var X=27.9,Z=10.3,g=G(X,0,Z,.5),fr=M(0xd8661e,.9),wh=M(0xf4ecdc,.9),bk=M(0x1a1410,.6),dk=M(0x4a2a1a,.9);
  var body=new T.Group();g.add(body);El(body,.25,.1,.12,fr,0,.1,0);El(body,.1,.07,.1,wh,.08,.08,0);
  var hd=new T.Group();hd.position.set(.22,.12,0);body.add(hd);El(hd,.08,.065,.07,fr,0,0,0);El(hd,.04,.03,.04,wh,.06,-.02,0);El(hd,.012,.012,.012,bk,.1,-.01,0);
  Cn(hd,.025,.06,fr,-.02,.08,.04);Cn(hd,.025,.06,fr,-.02,.08,-.04);
  var e1=El(hd,.016,.008,.012,bk,.05,.02,.04),e2=El(hd,.016,.008,.012,bk,.05,.02,-.04);
  var tl=new T.Group();tl.position.set(-.24,.1,0);body.add(tl);El(tl,.14,.05,.05,fr,-.1,0,0);El(tl,.05,.045,.045,wh,-.22,0,0);
  Cy(g,.03,.04,dk,.12,.02,.12);
  var k0=0;
  C.items.g49_foxcub=function(){k0=gt+3;C.sfx('chat');C.toast('🦊 גור השועל פותח עין אחת, מפהק ומנופף בזנב. הוא בודק אם יש בכלל משהו שווה להתעורר בשבילו, ומחליט שלא.');tone(400,.2,'sine',.03);tone(300,.3,'sine',.03,.2);};
  hit('g49_foxcub',X,.25,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);body.scale.y=1+Math.sin(t*1.6)*.04;hd.rotation.z=q>0?.35+Math.sin(t*6)*.1:-.05;e1.scale.y=e2.scale.y=q>0?2.4:1;tl.rotation.y=q>0?Math.sin(t*9)*.5:Math.sin(t*1.2)*.08;});
  F40('foxcub','g_orchard');
})();

/* 4. g_court: זוג מגפי גומי ליד שלולית שמטפטפת, עם פרח צהוב שצץ מהמגף */
(function(){
  var X=14.9,Z=5.5,g=G(X,0,Z,.3),bl=M(0x3a7ac8,.4),sl=M(0x222222,.8),wt=M(0x6ab4e8,.1),yl=M(0xf0d020,.7),gn=M(0x3a8a3a,.8);
  var pd=Cy(g,.4,.01,wt,0,.006,0);pd.scale.z=.28;
  [[-.12,.1],[.12,-.08]].forEach(function(p,i){var b=new T.Group();b.position.set(p[0],0,p[1]);b.rotation.y=i*.5;g.add(b);Cy(b,.06,.3,bl,0,.15,0);Bx(b,.2,.06,.1,bl,.05,.03,0);Bx(b,.2,.015,.1,sl,.05,0,0);});
  Cy(g,.006,.2,gn,-.12,.33,.1);var fl=new T.Group();fl.position.set(-.12,.44,.1);g.add(fl);for(var i=0;i<6;i++){var a=i*PI/3;El(fl,.025,.01,.015,yl,Math.cos(a)*.035,0,Math.sin(a)*.035).rotation.y=-a;}El(fl,.02,.015,.02,M(0xb86a1e,.8),0,.01,0);
  var rp=new T.Mesh(new T.RingGeometry(.9,1,16),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}));rp.rotation.x=-PI/2;rp.position.set(.05,.016,0);g.add(rp);
  var k0=0;
  C.items.g49_boots=function(){k0=gt+3;C.sfx('chat');C.toast('🥾 מישהו השאיר מגפיים בחצר. הפרח הצהוב החליט שזה הבית החדש שלו, ושהמגפיים מחויבים לשלם שכירות.');tone(600,.05,'sine',.03);tone(480,.08,'sine',.03,.08);};
  hit('g49_boots',X,.35,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=(t*.6)%1;rp.scale.setScalar(.04+u*.3*(q>0?2:1));rp.material.opacity=.5*(1-u);fl.rotation.z=Math.sin(t*1.5)*.12+(q>0?Math.sin(t*12)*.2:0);fl.position.y=.44+(q>0?Math.abs(Math.sin(t*8))*.03:0);});
  F40('boots','g_court');
})();

/* 5. g_stable: אפרוחים שרצים בשורה אחרי תרנגולת קטנה, ובלחיצה מתפזרים וחוזרים */
(function(){
  var X=31.0,Z=17.6,g=G(X,0,Z,0),yl=M(0xf4d83a,.9),or=M(0xe8861e,.7),bk=M(0x111111,.5),rd=M(0xd8c8a8,.9),rc=M(0xc82a2a,.8);
  var hen=new T.Group();g.add(hen);El(hen,.13,.1,.09,rd,0,.15,0);El(hen,.05,.05,.04,rd,-.12,.2,0);El(hen,.04,.05,.04,rd,.12,.24,0);El(hen,.015,.025,.01,rc,.12,.3,0);Cn(hen,.015,.04,or,.17,.23,0).rotation.z=-PI/2;El(hen,.008,.008,.008,bk,.15,.26,.025);
  var ch=[];for(var i=0;i<4;i++){var c=new T.Group();g.add(c);El(c,.045,.04,.035,yl,0,.05,0);El(c,.03,.03,.03,yl,.04,.09,0);Cn(c,.008,.02,or,.075,.09,0).rotation.z=-PI/2;El(c,.006,.006,.006,bk,.06,.1,.015);ch.push(c);}
  var k0=0,ang=0,lt=0;
  C.items.g49_chicks=function(){k0=gt+3;C.sfx('chat');C.toast('🐥 האפרוחים מתפזרים בצפצוף מבוהל ובאים מיד בחזרה. אמא תרנגולת מוכנה לוותר על הכול כדי להוריד מהם עין, אבל יש לה רק שתיים.');for(var i=0;i<4;i++)tone(1400+i*150,.05,'triangle',.02,i*.08);};
  var h=hit('g49_chicks',X,.2,Z,.55);
  anim(function(t){var dt=Math.min(.1,t-lt);lt=t;var q=Math.max(0,(k0-t)/3);ang+=dt*.35;var R=.55,hx=Math.cos(ang)*R,hz=Math.sin(ang)*R;hen.position.set(hx,0,hz);hen.rotation.y=-ang-PI/2;hen.position.y=Math.abs(Math.sin(t*5))*.01;
    ch.forEach(function(c,i){var a=ang-(i+1)*.28,r=R+(q>0?Math.sin(t*9+i*2)*.35*q:0);c.position.set(Math.cos(a)*r,Math.abs(Math.sin(t*10+i))*.015,Math.sin(a)*r);c.rotation.y=-a-PI/2+(q>0?Math.sin(t*7+i)*.8:0);});h.position.set(X+hx,.2,Z+hz);});
  F40('chicks','g_stable');
})();

/* 6. g_veg: תולעת אדמה מציצה מערימת אדמה עם דגלון זעיר ומתחבאת כשמתקרבים */
(function(){
  var X=28.6,Z=-6.1,g=G(X,0,Z,0),sd=M(0x4a3020,1),pk=M(0xd8808a,.7),bk=M(0x111111,.5),st=M(0x8a6a3a,.9),fg=M(0xd82a2a,.8);
  var m=El(g,.3,.1,.3,sd,0,0,0);El(g,.08,.04,.08,sd,.28,0,.1);
  var w=new T.Group();w.position.set(0,.08,0);g.add(w);var seg=[];for(var i=0;i<5;i++){seg.push(El(w,.03,.03,.03,pk,0,i*.04,0));}
  var hd=El(w,.035,.032,.035,pk,0,.2,0);El(w,.006,.006,.006,bk,.02,.21,.03);El(w,.006,.006,.006,bk,-.02,.21,.03);
  Cy(g,.006,.3,st,-.15,.2,.05);var fl=Bx(g,.12,.07,.005,fg,-.09,.32,.05);
  var k0=0;
  C.items.g49_worm=function(){k0=gt+3;C.sfx('chat');C.toast('🪱 התולעת נעלמת באדמה ומשאירה רק דגלון. מישהו צריך להסביר לה שהיא לא באמת כבשה את הערוגה.');tone(250,.1,'sine',.03);tone(180,.15,'sine',.03,.1);};
  hit('g49_worm',X,.2,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),up=q>0?0:.6+.4*Math.sin(t*1.3);w.scale.y=Math.max(.05,up);w.position.y=.06;w.rotation.z=Math.sin(t*2)*.12;fl.rotation.y=Math.sin(t*4)*.4;});
  F40('worm','g_veg');
})();
}catch(e){console.warn('r49_garden',e);}
});
