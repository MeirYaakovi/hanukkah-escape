/* wing_r63_ground: קומת הקרקע, ריצה 63. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r63force כופה, CASTLE.r63games[id]):
   "קוד הסרט" (studio), "שוקולד מורעל" (tower) + 4 אביזרים: בלון הליום (hall), לוח מפתחות (garage), מטוס נייר (exit_r), גלגל ספרים (tower). בלי אורות. */

addWing('r63_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r63_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r63gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r63_'+key]=room;C.feats.push('r63:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r63force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR63=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r63games=C.r63games||{};C.r63games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: קוד הסרט (studio). ארבע סלילי צבע, רמזים: במקום / בצבע בלבד ===== */
try{variant('studio','filmcode',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎞️ קוד הסרט',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','בארגז נעול ארבעה סלילים בצבעים, צבע יכול לחזור. נחשו את הסדר. אחרי כל ניחוש מקבלים: כמה סלילים בצבע הנכון ובמקום הנכון, וכמה בצבע נכון אבל במקום אחר. יש 8 ניחושים.',box);
  var CL=['#d63a3a','#e8c030','#3aa04a','#3a82d6','#8e44ad'],CN=['אדום','צהוב','ירוק','כחול','סגול'];
  var hist=el('div','display:flex;flex-direction:column;gap:3px;margin:4px 0;font-size:14px;direction:rtl',null,box);
  var slots=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
  var pal=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0;direction:ltr',null,box);
  var act=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-top:4px',null,box);
  var secret=[],cur=[],H=[],ss=[];
  function newSecret(){secret=[];for(var i=0;i<4;i++)secret.push(rnd(5));cur=[];H=[];hist.textContent='';paintSlots();}
  function paintSlots(){for(var i=0;i<4;i++){var v=cur[i];ss[i].style.background=v==null?'rgba(255,255,255,.08)':CL[v];ss[i].textContent=v==null?'':'';}}
  function score(code,sec){var ex=0,ca=[0,0,0,0,0],cb=[0,0,0,0,0],i;for(i=0;i<4;i++){if(code[i]===sec[i])ex++;ca[code[i]]++;cb[sec[i]]++;}var cm=0;for(i=0;i<5;i++)cm+=Math.min(ca[i],cb[i]);return [ex,cm-ex];}
  function submit(){if(g.won||g.dead||cur.length<4)return;var sc=score(cur,secret);H.push({c:cur.slice(),s:sc});
    var row=el('div','display:flex;gap:8px;align-items:center;justify-content:center;direction:ltr',null,hist);
    cur.forEach(function(v){var d=el('span','display:inline-block;width:18px;height:18px;border-radius:50%;background:'+CL[v],null,row);d.title=CN[v];});
    el('span','direction:rtl;margin-inline-start:8px','במקום '+sc[0]+' · בצבע בלבד '+sc[1],row);
    tone(380+sc[0]*90,420+sc[0]*90,.08,'triangle',.04);
    if(sc[0]===4){st.textContent='🎉 הארגז נפתח אחרי '+H.length+' ניחושים';sfx('ok');g.later(function(){g.win('פיצחתם את קוד הסרט בחדר ההפקה.');},500);return;}
    cur=[];paintSlots();
    if(H.length>=8){st.textContent='נגמרו הניחושים. הסלילים נטענו מחדש.';tone(240,170,.15,'sawtooth',.04);g.later(newSecret,1100);}
    else st.textContent='ניחוש '+(H.length+1)+' מתוך 8';}
  for(var i=0;i<4;i++){var s=el('div','width:48px;height:48px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08)',null,slots);ss.push(s);}
  for(var c=0;c<5;c++)(function(v){var b=el('button',BTN+'width:48px;height:48px;border-radius:50%;background:'+CL[v],null,pal);b.setAttribute('aria-label',CN[v]);b.onclick=function(){if(g.won||g.dead||cur.length>=4)return;cur.push(v);tone(520+v*60,540+v*60,.04,'sine',.03);paintSlots();};})(c);
  var bd=el('button',BTN+'width:96px;height:48px','מחקו',act),bs=el('button',BTN+'width:96px;height:48px;background:rgba(255,200,80,.25)','בדקו',act);
  bd.onclick=function(){cur.pop();paintSlots();};bs.onclick=submit;
  newSecret();st.textContent='ניחוש 1 מתוך 8';
  g.solve=function(){var all=[],a,b,c2,d,z=0;for(a=0;a<5;a++)for(b=0;b<5;b++)for(c2=0;c2<5;c2++)for(d=0;d<5;d++)all.push([a,b,c2,d]);
    while(!g.won&&z++<60){var pick=null;for(var k=0;k<all.length&&!pick;k++){var ok=true;for(var h=0;h<H.length;h++){var q=score(H[h].c,all[k]);if(q[0]!==H[h].s[0]||q[1]!==H[h].s[1]){ok=false;break;}}if(ok)pick=all[k];}
      if(!pick)break;cur=pick.slice();paintSlots();submit();if(H.length===0&&!g.won)continue;}};
});}catch(e){ERR('filmcode',e);}

/* ===== משחק 2: שוקולד מורעל (tower). צ'ומפ 3x4: מי שנשאר עם הריבוע המורעל מפסיד ===== */
try{variant('tower','chomp',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🍫 שוקולד מורעל',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לוח שוקולד של 3 על 4. בכל תור בוחרים ריבוע ואוכלים אותו ואת כל מה שמתחתיו ומימינו. הריבוע המורעל בפינה העליונה. מי שנאלץ לאכול אותו מפסיד. אתם מתחילים.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:40px;margin-bottom:6px;line-height:1.4',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,52px);gap:5px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var L=[4,4,4],busy=false,memo={};
  function ap(l,i,j){var n=l.slice();for(var k=i;k<3;k++)n[k]=Math.min(n[k],j);return n;}
  function win(l){var key=l.join('');if(memo[key]!=null)return memo[key];var r=false;for(var i=0;i<3&&!r;i++)for(var j=0;j<l[i]&&!r;j++){if(i===0&&j===0)continue;if(!win(ap(l,i,j)))r=true;}memo[key]=r;return r;}
  function moves(l){var m=[];for(var i=0;i<3;i++)for(var j=0;j<l[i];j++)if(i||j)m.push([i,j]);return m;}
  function paint(){grid.textContent='';for(var i=0;i<3;i++)for(var j=0;j<4;j++){
    if(j<L[i]){(function(i,j){var p=!i&&!j;var b=el('button',BTN+'width:52px;height:52px;min-width:0;border-radius:6px;background:'+(p?'#4a2a52':'#6b4226')+';border-color:'+(p?'#c9a':'#a8743c')+';font-size:22px',p?'💀':'',grid);b.setAttribute('aria-label',p?'ריבוע מורעל':'ריבוע שוקולד');b.onclick=function(){play(i,j);};})(i,j);}
    else el('div','width:52px;height:52px',null,grid);}}
  function reset(){L=[4,4,4];busy=false;paint();}
  function play(i,j){if(g.won||g.dead||busy)return;
    if(!i&&!j){st.textContent='💀 אכלתם את המורעל. הלוח מתחדש.';tone(240,140,.25,'sawtooth',.05);busy=true;g.later(function(){st.textContent='';reset();},1000);return;}
    L=ap(L,i,j);tone(300,240,.05,'triangle',.04);
    if(L[0]===1&&!L[1]&&!L[2]){paint();st.textContent='🎉 למחשב נשאר רק המורעל';sfx('ok');busy=true;g.later(function(){g.win('הכשלתם את המחשב במשחק השוקולד המורעל.');},500);return;}
    var ms=moves(L),best=null;ms.forEach(function(m){if(!best&&!win(ap(L,m[0],m[1])))best=m;});
    var m2=best||ms[rnd(ms.length)];L=ap(L,m2[0],m2[1]);paint();
    st.textContent='המחשב אכל משורה '+(m2[0]+1)+' מעמודה '+(m2[1]+1)+'. '+((L[0]===1&&!L[1]&&!L[2])?'נשאר רק המורעל, ואתם חייבים לקחת אותו.':'התור שלכם.');}
  paint();st.textContent='התור שלכם';
  g.solve=function(){var z=0;while(!g.won&&z++<30){if(busy){reset();continue;}var ms=moves(L),b=null;ms.forEach(function(m){if(!b&&!win(ap(L,m[0],m[1])))b=m;});play(b?b[0]:0,b?b[1]:0);}};
});}catch(e){ERR('chomp',e);}

/* ===== אביזרים ===== */

/* 1. סלון: בלון הליום קשור למשקולת, מתנדנד ומצייץ בלחיצה */
try{var BX=-2.85,BZ=-3.0,bg=grp(BX,0,BZ,0),bp=new T.Group(),bs2=0;
  cy(bg,.06,.05,M(0x777777,.4,.5),0,.025,0);
  bp.position.set(0,.06,0);bg.add(bp);
  bx(bp,.004,2.0,.004,M(0xeeeeee,.8),0,1.0,0);
  var bm=new T.MeshStandardMaterial({color:0xd8322f,roughness:.25,metalness:.1});
  var bb=sp(bp,.19,.24,.19,bm,0,2.2,0);sp(bp,.04,.06,.015,new T.MeshBasicMaterial({color:0xffb0a8}),-.07,2.28,.15);
  sp(bp,.025,.03,.025,bm,0,1.95,0);
  A.push(function(t){if(!near(BX,BZ,7))return;bs2=Math.max(0,bs2-.016);bp.rotation.x=Math.sin(t*.8)*.03+Math.sin(t*11)*.07*bs2;bp.rotation.z=Math.cos(t*.6)*.035+Math.cos(t*9)*.07*bs2;bb.scale.y=.24+Math.sin(t*20)*.012*bs2;});
  hit('h63_balloon',BX,2.1,BZ,.6,function(){bs2=1.2;sfx('pick');tone(900,1500,.12,'sine',.05);tone(1500,700,.12,'sine',.03);C.toast(['🎈 בלון הליום. הוא מנסה לברוח לתקרה כבר מהבוקר.','🎈 צייץ, התנדנד וחזר. בלון ששומר על הכבוד שלו.'][rnd(2)]);});
  reg('hall_balloon','hall');}catch(e){ERR('balloon',e);}

/* 2. מוסך: לוח מפתחות עם חמישה מפתחות מתנדנדים וקשקוש */
try{var KX=9.95,KZ=10.55,kg=grp(KX,0,KZ,PI),ks=0,kp=[];
  bx(kg,.6,.34,.03,M(0x5a3a1e,.7),0,1.5,.015);bx(kg,.64,.03,.045,M(0x3a2410,.7),0,1.68,.02);
  var km=M(0xc9a02c,.3,.8);
  for(var q=0;q<5;q++){var kx=-.22+q*.11,pv=new T.Group();pv.position.set(kx,1.6,.05);pv.scale.set(1.5,1.5,1.5);kg.add(pv);
    cy(kg,.008,.02,M(0x888888,.3,.8),kx,1.6,.04).rotation.x=PI/2;
    bx(pv,.008,.11+.01*(q%3),.004,km,0,-.07,0);bx(pv,.03,.03,.004,km,0,-.015,0);bx(pv,.02,.012,.004,km,.012,-.12-.01*(q%3),0);
    kp.push({p:pv,ph:q*1.3});}
  A.push(function(t){if(!near(KX,KZ,7))return;ks=Math.max(0,ks-.012);for(var i=0;i<5;i++){var k=kp[i];k.p.rotation.z=Math.sin(t*1.2+k.ph)*.012+Math.sin(t*13+k.ph*2)*.25*ks*(i%2?1:-1);}});
  hit('h63_keys',KX,1.5,KZ-.15,.55,function(){ks=1;sfx('pick');for(var i=0;i<4;i++)(function(i){setTimeout(function(){tone(2400+i*310,1900+i*200,.07,'square',.015);},i*55);})(i);C.toast(['🔑 חמישה מפתחות על לוח. אף אחד לא זוכר איזה מהם של איזו מכונית.','🔑 קשקוש מפתחות. הרכב היחיד שנמצא כאן הוא זה שאין לו מפתח.'][rnd(2)]);});
  reg('garage_keys','garage');}catch(e){ERR('keys',e);}

/* 3. יציאת האדומים: מטוס נייר תלוי מהתקרה בחוט, מקיף לאט */
try{var PX=-8.2,PZ=-1.1,pg=grp(PX,3.2,PZ,0),pa=new T.Group(),pb=new T.Group(),sp2=0,pang=0;
  pg.add(pa);cy(pg,.02,.02,M(0x333333,.5),0,-.01,0);
  bx(pa,.003,.8,.003,M(0xdddddd,.8),.4,-.3,0).rotation.z=-.5;
  pb.position.set(.62,-.7,0);pa.add(pb);
  var pm=new T.MeshStandardMaterial({color:0xf8f4ea,roughness:.9,side:T.DoubleSide});
  var pw=new T.Mesh(new T.ConeGeometry(1,1,3),pm);pw.scale.set(.09,.26,.012);pw.rotation.x=PI/2;pb.add(pw);
  var pk=new T.Mesh(UB,new T.MeshStandardMaterial({color:0xcfc8b8,roughness:.9}));pk.scale.set(.004,.04,.23);pk.position.set(0,-.02,0);pb.add(pk);
  A.push(function(t){if(!near(PX,PZ,7))return;sp2=Math.max(0,sp2-.012);pang+=.016*(.35+sp2*3);pa.rotation.y=pang;pb.rotation.z=.18+Math.sin(t*.9)*.05+sp2*.25;pb.rotation.x=Math.sin(t*1.3)*.04;pb.rotation.y=0;});
  hit('h63_plane',PX,2.2,PZ,.9,function(){sp2=1.5;sfx('pick');tone(300,900,.35,'sine',.03);C.toast(['✈️ מטוס נייר תלוי בחוט. הוא עושה סיבוב מוצלח, אבל לא נוחת לעולם.','✈️ גלגול קטן באוויר. מי שקיפל אותו בבירור לא ויתר על שיעורי הבית.'][rnd(2)]);});
  reg('exitr_plane','exit_r');}catch(e){ERR('plane',e);}

/* 4. מבוא המגדל: גלגל ספרים מסתובב עם ארבעה מדפים, נסחר בלחיצה */
try{var WX=1.7,WZ=-9.4,wg=grp(WX,0,WZ,0),wr=new T.Group(),wv=0;
  cy(wg,.3,.06,M(0x3a2410,.7),0,.03,0);cy(wg,.04,1.3,M(0x5a3a1e,.6),0,.7,0);cy(wg,.28,.05,M(0x3a2410,.7),0,1.4,0);
  wr.position.set(0,.95,0);wg.add(wr);
  var bkc=[0x8b3a3a,0x3a6b8b,0x5b8b3a,0x8b6b3a,0x6b3a8b,0x2a2a4a];
  for(var sd=0;sd<4;sd++){var sh=new T.Group();sh.rotation.y=sd*PI/2;wr.add(sh);
    bx(sh,.34,.02,.22,M(0x5a3a1e,.6),0,0,.16);bx(sh,.34,.14,.01,M(0x5a3a1e,.6),0,.07,.265);
    for(var bk=0;bk<4;bk++)bx(sh,.05,.1+.02*((bk+sd)%3),.12,M(bkc[(bk+sd)%6],.7),-.12+bk*.075,.06+.01*((bk+sd)%3),.15);}
  A.push(function(t){if(!near(WX,WZ,7))return;wv=Math.max(0,wv-.012);wr.rotation.y+=.016*(.18+wv*5);});
  hit('h63_bookwheel',WX,1.1,WZ,.55,function(){wv=1.2;sfx('pick');tone(200,420,.5,'triangle',.03);C.toast(['📚 גלגל ספרים. סיבוב אחד ואתם כבר בפרק אחר.','📚 ארבעה מדפים על ציר. הספרן קורא לזה "גישה מהירה".'][rnd(2)]);});
  reg("tower_bookwheel","tower");}catch(e){ERR('bookwheel',e);}

if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
