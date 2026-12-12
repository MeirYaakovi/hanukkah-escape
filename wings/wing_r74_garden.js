addWing('r74_garden',function(C){try{/* ריצה 74 - הגן: 2 משחקים (g_rose שני הזרים, g_stable חישוב המספוא; 50/50, CASTLE.r74force) + 4 עצמים (g74_anvil, g74_flowerclock, g74_stainedglass, g74_hourglass) */
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r74=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F60(key,room){C.feat=C.feat||{};C.feat['garden_r74_'+key]=room;C.feats=C.feats||[];C.feats.push('r74:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r74force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR74=true;C.r74games=C.r74games||{};C.r74games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F60('game_'+key,id);
}

/* משחק 1. g_rose: "שני הזרים" - שני זרי פרחים חופפים, חמישה סוגי פרחים. מסובבים כל זר צעד אחד, עד שהסידור זהה לתבנית הקטנה */
variant('g_rose','two-wreaths',function(box,g){
  var RL=[0,1,2,3,4,5],RR=[0,6,7,8,2,9],FL=['🌹','🌻','🌷','🌸','🌼'],BG=['#a02a3a','#b58a10','#a04a8a','#c06a8a','#7a7a1a'];
  var PX=[[150,30.7],[190,100],[150,169.3],[70,169.3],[30,100],[70,30.7],[230,30.7],[270,100],[230,169.3],[110,100]];
  var goal=[0,0,1,1,2,2,3,3,4,4],cl,moves=0,hist=[];
  for(var i=9;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=goal[i];goal[i]=goal[j];goal[j]=t;}
  function rot(a,ring,d){var o=a.slice();for(var i=0;i<6;i++)a[ring[(i+d+6)%6]]=o[ring[i]];}
  function same(a,b){for(var i=0;i<10;i++)if(a[i]!==b[i])return false;return true;}
  function scr(){cl=goal.slice();var n=0;do{cl=goal.slice();hist=[];var lm=-9;for(var k=0;k<8;k++){var m;do{m=Math.floor(Math.random()*4);}while(lm>=0&&(m>>1)===(lm>>1)&&(m&1)!==(lm&1));
      lm=m;rot(cl,(m>>1)?RR:RL,(m&1)?1:-1);hist.push(m);}n++;}while(same(cl,goal)&&n<20);}
  scr();
  head(box,'🌹 שני הזרים','שני זרי פרחים חופפים חולקים שני פרחים משותפים. סובבו כל זר צעד אחד בכל לחיצה, עד שהסידור יהיה זהה לתבנית הקטנה למעלה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  function board(par,sc,sz,fs,arr){var w=el('div','position:relative;width:'+(300*sc)+'px;height:'+(200*sc)+'px;margin:6px auto;direction:ltr',null,par),bs=[];
    [[110,100],[190,100]].forEach(function(c){el('div','position:absolute;border:2px dashed rgba(255,233,176,.35);border-radius:50%;box-sizing:border-box;width:'+(160*sc)+'px;height:'+(160*sc)+'px;left:'+((c[0]-80)*sc)+'px;top:'+((c[1]-80)*sc)+'px',null,w);});
    for(var i=0;i<10;i++){var b=el('div','position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid rgba(255,255,255,.35);box-sizing:border-box;width:'+sz+'px;height:'+sz+'px;font-size:'+fs+'px;left:'+(PX[i][0]*sc-sz/2)+'px;top:'+(PX[i][1]*sc-sz/2)+'px',null,w);bs.push(b);}
    return bs;}
  var gb=board(box,.35,20,12),mb=board(box,.8,32,19);
  el('div','text-align:center;font-size:12px;opacity:.7;margin-top:-4px','התבנית הרצויה (למעלה) והזרים שלכם (למטה)',box);
  var br=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px auto;max-width:300px;direction:rtl',null,box);
  function paint(){for(var i=0;i<10;i++){gb[i].textContent=FL[goal[i]];gb[i].style.background=BG[goal[i]];mb[i].textContent=FL[cl[i]];mb[i].style.background=BG[cl[i]];mb[i].style.outline=cl[i]===goal[i]?'2px solid #8f8':'none';}}
  function mv(m){if(g.won)return;rot(cl,(m>>1)?RR:RL,(m&1)?1:-1);moves++;C.sfx('chat');paint();st.textContent='צעדים: '+moves;if(same(cl,goal))g.tm.push(setTimeout(function(){g.win('שני הזרים תואמים את התבנית, אחרי '+moves+' צעדים. הגנן קושר סרט ירוק ומהנהן בגאווה.');},450));}
  [['↶ זר ימני נגד השעון',2],['↷ זר ימני עם השעון',3],['↶ זר שמאלי נגד השעון',0],['↷ זר שמאלי עם השעון',1]].forEach(function(x){var b=el('button',BT+'padding:12px 4px;font-size:14px;background:#2a4a3a',x[0],br);b.onclick=function(){mv(x[1]);};});
  /* כיוונים: ימין = טבעת RR (במסך הזר הימני). */
  paint();
  g.solve=function(){cl=goal.slice();paint();g.win('הזרים מסודרים.');};
});

/* משחק 2. g_stable: "חישוב המספוא" - ארבעה מספרים, ארבע פעולות חשבון, מגיעים בדיוק ל-24 */
variant('g_stable','fodder-24',function(box,g){
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
  function R(n,d){if(d<0){n=-n;d=-d;}var q=gcd(n,d);return {n:n/q,d:d/q};}
  function op(a,b,o){if(o==='+')return R(a.n*b.d+b.n*a.d,a.d*b.d);if(o==='-')return R(a.n*b.d-b.n*a.d,a.d*b.d);if(o==='×')return R(a.n*b.n,a.d*b.d);if(!b.n)return null;return R(a.n*b.d,a.d*b.n);}
  function find(a){if(a.length===1)return a[0].n===24&&a[0].d===1?[]:null;
    for(var i=0;i<a.length;i++)for(var j=0;j<a.length;j++){if(i===j)continue;var os=['+','-','×','÷'];for(var k=0;k<4;k++){if((os[k]==='+'||os[k]==='×')&&j<i)continue;var r=op(a[i],a[j],os[k]);if(!r)continue;var rest=[];for(var q=0;q<a.length;q++)if(q!==i&&q!==j)rest.push(a[q]);rest.push(r);var s=find(rest);if(s)return [[i,j,os[k]]].concat(s);}}return null;}
  var nums,cards,sel,opSel,hist;
  function mk(){var n=0;do{nums=[];for(var i=0;i<4;i++)nums.push(1+Math.floor(Math.random()*9));n++;}while(!find(nums.map(function(v){return R(v,1);}))&&n<200);reset();}
  function reset(){cards=nums.map(function(v){return R(v,1);});sel=-1;opSel='';hist=[];}
  function fmt(r){return r.d===1?String(r.n):r.n+'/'+r.d;}
  head(box,'🐴 חישוב המספוא','לכל סוס מנה מדויקת של 24 חבילות. השתמשו בכל ארבעת המספרים בדיוק פעם אחת, בעזרת חיבור, חיסור, כפל וחילוק, כדי לקבל 24. לחצו על מספר, על פעולה ועל מספר נוסף.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var cw=el('div','display:flex;direction:ltr;justify-content:center;gap:8px;margin:10px 0;flex-wrap:wrap',null,box);
  var ow=el('div','display:flex;direction:ltr;justify-content:center;gap:8px;margin:8px 0',null,box);
  var cb=el('div','display:flex;justify-content:center;gap:10px;margin:8px 0',null,box);
  var ub=el('button',BT+'padding:10px 14px;font-size:15px;background:#4a4a2a','↶ בטל צעד',cb),rb=el('button',BT+'padding:10px 14px;font-size:15px;background:#5a2a2a','🔄 התחל מחדש',cb);
  function apply(i,j,o){var r=op(cards[i],cards[j],o);if(!r)return false;hist.push(cards.slice());var rest=[];for(var q=0;q<cards.length;q++)if(q!==i&&q!==j)rest.push(cards[q]);rest.push(r);cards=rest;sel=-1;opSel='';return true;}
  function render(){cw.textContent='';ow.textContent='';
    cards.forEach(function(c,i){var b=el('button',BT+'width:68px;height:68px;font-size:24px;font-weight:bold;background:'+(sel===i?'#8a6a1a':'#4a3a24'),fmt(c),cw);b.onclick=function(){pick(i);};});
    ['+','-','×','÷'].forEach(function(o){var b=el('button',BT+'width:56px;height:52px;font-size:26px;background:'+(opSel===o?'#8a6a1a':'#2a3a5a'),o,ow);b.onclick=function(){if(g.won)return;if(sel<0){st.textContent='בחרו קודם מספר.';return;}opSel=opSel===o?'':o;render();};});
    if(cards.length===1&&!g.won){if(cards[0].n===24&&cards[0].d===1)g.tm.push(setTimeout(function(){g.win('בדיוק 24 חבילות לכל סוס. הסוסים מצייצים בהנאה, או שזה היה צחקוק.');},450));else st.textContent='יצא '+fmt(cards[0])+', לא 24. בטלו צעד או התחילו מחדש.';}}
  function pick(i){if(g.won)return;C.sfx('chat');if(sel<0||sel===i){sel=sel===i?-1:i;opSel='';render();return;}
    if(!opSel){sel=i;render();return;}
    if(!apply(sel,i,opSel)){st.textContent='אי אפשר לחלק באפס.';C.sfx('bad');sel=-1;opSel='';}else st.textContent='';render();}
  ub.onclick=function(){if(g.won||!hist.length)return;cards=hist.pop();sel=-1;opSel='';st.textContent='';render();};
  rb.onclick=function(){if(g.won)return;reset();st.textContent='';render();};
  mk();render();
  g.solve=function(){reset();var s=find(cards);if(s)s.forEach(function(x){apply(x[0],x[1],x[2]);});render();if(!g.won&&cards.length===1)g.win('24.');};
});

/* 3. g_stable: סדן עם פרסה מלובנת; לחיצה והקורנס יורד, ניצוצות */
(function(){
  var X=35.2,Z=25.4,g=G(X,0,Z,.4),ir=M(0x3a3a42,.45,.7),wd=M(0x6a4a26,.9),k0=0;
  Cy(g,.2,.45,wd,0,.22,0);
  Bx(g,.46,.1,.2,ir,0,.5,0);Bx(g,.2,.1,.14,ir,0,.42,0);Bx(g,.12,.05,.1,ir,.28,.52,0);
  var hs=new T.Mesh(new T.TorusGeometry(.07,.016,6,12,PI*1.6),M(0x8a2a10,.5,.5));hs.rotation.x=-PI/2;hs.position.set(-.08,.56,0);g.add(hs);
  var ham=new T.Group();ham.position.set(.3,.58,0);g.add(ham);Cy(ham,.015,.4,wd,-.2,0,0).rotation.z=PI/2;Bx(ham,.08,.08,.1,ir,-.42,0,0);
  var sp=[];var spm=new T.MeshBasicMaterial({color:0xffb030});for(var i=0;i<5;i++){var s=Bx(g,.02,.02,.02,spm,0,-5,0);sp.push(s);}
  C.items.g74_anvil=function(){k0=gt+3;C.sfx('chat');C.toast('🔨 הנפח מכה על הפרסה: טינג, טינג, טינג. הסוס מביט בשקט ומקווה שזה יסתיים לפני שהוא יתחיל לקרוא לזה עיסוי.');tone(1400,.1,'triangle',.05);tone(1500,.1,'triangle',.05,.5);tone(1400,.1,'triangle',.05,1);tone(1500,.1,'triangle',.05,1.5);};
  hit('g74_anvil',X,.6,Z,.65);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3),u=(t*2)%1;ham.rotation.z=q>0?(u<.5?-.9*(1-u*2):-.9*(u-.5)*2):0;
    for(var i=0;i<5;i++){if(q>0&&u>=.5){var v=(u-.5)*2,a=i*1.3;sp[i].position.set(-.08+Math.cos(a)*v*.35,.56+Math.sin(v*PI)*.25,Math.sin(a)*v*.3);}else sp[i].position.y=-5;}});
  F60('anvil','g_stable');
})();

/* 4. g_orchard: שעון פרחים - שישה פרחים סביב עציץ, נסגרים ונפתחים לפי הסדר בלחיצה */
(function(){
  var X=35.9,Z=7.1,g=G(X,0,Z,0),cols=[0xe04060,0xf0b020,0xd070d0,0xf08060,0xf0f0f0,0x60a0e0],k0=0,hd=[];
  Cy(g,.62,.1,M(0x4a3020,.95),0,.05,0);Cy(g,.07,.5,M(0x8a8a8a,.7),0,.3,0);Bx(g,.03,.2,.03,M(0x8a8a8a,.7),0,.58,0);
  for(var i=0;i<6;i++){var a=i*PI/3,x=Math.cos(a)*.42,z=Math.sin(a)*.42;Cy(g,.012,.3,M(0x3a7a2a,.9),x,.2,z);
    var h=new T.Group();h.position.set(x,.38,z);g.add(h);El(h,.1,.04,.1,M(cols[i],.8),0,0,0);El(h,.04,.04,.04,M(0xf0d020,.8),0,.03,0);hd.push(h);}
  C.items.g74_flowerclock=function(){k0=gt+4;C.sfx('chat');C.toast('🕰️ שעון הפרחים: כל פרח נסגר בתורו ונפתח שוב, ואין לאף אחד מושג מה השעה. הדבורים מגיעות בכל מקרה בזמן.');tone(660,.1,'sine',.03);tone(700,.1,'sine',.03,.3);tone(740,.1,'sine',.03,.6);tone(780,.1,'sine',.03,.9);};
  hit('g74_flowerclock',X,.4,Z,.7);
  anim(X,Z,function(t){var q=k0-t;for(var i=0;i<6;i++){var s=1;if(q>0){var u=(4-q)-i*.5;s=u>0&&u<1.2?1-.8*Math.sin(u/1.2*PI):1;}h_s(hd[i],s,t,i);}});
  function h_s(h,s,t,i){h.scale.set(1,s<1?.35+.65*s:1,1);h.rotation.z=Math.sin(t*.8+i)*.04;}
  F60("flowerclock","g_orchard");
})();

/* 5. g_green: חלון ויטראז' מעומד עם פס אור צבעוני על הרצפה, פועם בלחיצה */
(function(){
  var X=22.5,Z=23.9,g=G(X,0,Z,-PI/2),wd=M(0x5a3a1e,.9),k0=0,pm=[],lm=[];
  Bx(g,.1,1.9,.1,wd,-.55,.95,0);Bx(g,.1,1.9,.1,wd,.55,.95,0);Bx(g,1.2,.1,.1,wd,0,1.9,0);Bx(g,1.2,.08,.1,wd,0,.5,0);
  var cs=[0xd02a2a,0x2a6ad0,0x20a050,0xe0b020,0xa040c0,0xe07020];
  for(var r=0;r<4;r++)for(var c=0;c<3;c++){var k=(r*3+c*2)%6,mt=new T.MeshBasicMaterial({color:cs[k],transparent:true,opacity:.7,depthWrite:false,side:2});pm.push(mt);var p=Bx(g,.32,.3,.01,mt,(c-1)*.35,.7+r*.3+.1,0);}
  for(var c=0;c<2;c++)Bx(g,.02,1.2,.02,M(0x202020,.6),(c-.5)*.35,1.2,0);for(var r=0;r<3;r++)Bx(g,1.05,.02,.02,M(0x202020,.6),0,.85+r*.3,0);
  for(var c=0;c<3;c++){var mt=new T.MeshBasicMaterial({color:cs[c*2],transparent:true,opacity:.22,depthWrite:false,side:2});lm.push(mt);var q=Bx(g,.34,.01,.9,mt,(c-1)*.36,.015,.7);}
  C.items.g74_stainedglass=function(){k0=gt+4;C.sfx('chat');C.toast('🪟 הוויטראז\' נדלק בגוונים ומטיל כתמי אור צבעוניים על האבנים. מבפנים הוא נראה כמו חנוכייה, ומבחוץ כמו כל השאר.');tone(523,.3,'sine',.03);tone(659,.3,'sine',.03,.2);tone(784,.3,'sine',.03,.4);tone(1047,.4,'sine',.03,.6);};
  hit('g74_stainedglass',X,1.3,Z,.85);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/4);for(var i=0;i<12;i++)pm[i].opacity=.7+q*.3*Math.sin(t*6+i)*.5+(q>0?.0:0);
    for(var c=0;c<3;c++)lm[c].opacity=.22+q*.25*(.5+.5*Math.sin(t*5+c*2));});
  F60("stainedglass","g_green");
})();

/* 6. g_orchard: שעון חול ענק מעץ - לחיצה והוא מתהפך והחול זורם */
(function(){
  var X=43.3,Z=10.2,g=G(X,0,Z,0),wd=M(0x7a5028,.9),gl=new T.MeshStandardMaterial({color:0xbfe6f0,roughness:.1,transparent:true,opacity:.4,depthWrite:false}),sd=M(0xe0b860,.95),k0=-99,n=0;
  Bx(g,.8,.07,.8,wd,0,.04,0);
  var fl=new T.Group();fl.position.y=.8;g.add(fl);
  Bx(fl,.7,.06,.7,wd,0,.62,0);Bx(fl,.7,.06,.7,wd,0,-.65,0);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(function(p){Cy(fl,.025,1.25,wd,p[0],0,p[1]);});
  El(fl,.24,.3,.24,gl,0,.32,0);El(fl,.24,.3,.24,gl,0,-.32,0);
  var su=El(fl,.17,.01,.17,sd,0,.07,0),sdn=El(fl,.17,.01,.17,sd,0,-.58,0),sm=Bx(fl,.012,.4,.012,sd,0,-.2,0);sm.visible=false;
  C.items.g74_hourglass=function(){if(gt-k0<1.3)return;k0=gt;n++;C.sfx('chat');C.toast('\u23f3 שעון החול מתהפך לאט. החול זורם ואין לו סיבה למהר, אבל הוא בכל זאת מגיע לתחתית.');tone(300,.4,'sine',.03);tone(260,.5,'sine',.03,.4);};
  hit('g74_hourglass',X,.8,Z,.7);
  anim(X,Z,function(t){var e=t-k0,fp=Math.min(1,Math.max(0,e/1.2)),ez=fp*fp*(3-2*fp);
    fl.rotation.z=n?PI*(n-1+ez):0;
    var p=n?Math.min(1,Math.max(0,(e-1.2)/9)):1,u,d;if(!n){u=0;d=1;}else if(n&1){u=p;d=1-p;}else{u=1-p;d=p;}
    var hu=.01+.24*u,hd=.01+.24*d;su.scale.y=hu/2;su.position.y=.07+hu/2;sdn.scale.y=hd/2;sdn.position.y=-.6+hd/2;
    sm.visible=!!n&&p>0&&p<1;});
  F60("hourglass","g_orchard");
})();
}catch(e){console.error(e);}});
