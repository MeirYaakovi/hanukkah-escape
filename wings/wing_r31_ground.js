/* wing_r31_ground (ריצה 29): קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r31force כופה):
   "הסדרה החסרה" (hall, השלמת סדרות מספרים) ו"מערבל הצבעים" (pool_b, ערבוב צבעי יסוד)
   + גלובוס מסתובב (archive), ערימת צמיגים (garage), כריש מתנפח (pool_b), מתלה מעילים (exit_b).
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשפעילות או כשהחדר קרוב. */
addWing('r31_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r31_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r31_'+key]=room;C.feats.push('r31:ground-'+key);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r31force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR31=true;f.isR24=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: הסדרה החסרה (סלון). משלימים את המספר החסר בסדרה, שלוש סדרות נכונות ברצף ===== */
try{variant('hall','seqgap',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔢 הסדרה החסרה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על קיר הסלון נחרטה סדרת מספרים והמספר האחרון נמחק. מצאו את הכלל והשלימו אותו. שלוש סדרות נכונות ברצף פותחות את החידה, ותשובה שגויה מאפסת את הרצף.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var sq=el('div','text-align:center;font-size:24px;font-weight:bold;letter-spacing:1px;direction:ltr;margin:6px 0 10px;color:#fff',null,box);
  var og=el('div','display:grid;grid-template-columns:repeat(2,92px);gap:8px;justify-content:center;direction:ltr',null,box);
  var streak=0,ans=0,bs=[];
  function mk(){var t=rnd(5),a,d,s=[],i;
    if(t===0){a=2+rnd(9);d=2+rnd(6);for(i=0;i<6;i++)s.push(a+d*i);}
    else if(t===1){a=1+rnd(3);d=2+rnd(2);for(i=0;i<6;i++)s.push(a*Math.pow(d,i));}
    else if(t===2){a=1+rnd(3);for(i=0;i<6;i++)s.push((a+i)*(a+i));}
    else if(t===3){var x=1+rnd(3),y=2+rnd(4);s=[x,y];for(i=2;i<6;i++)s.push(s[i-1]+s[i-2]);}
    else{a=3+rnd(8);var p=2+rnd(3),q=5+rnd(4);s=[a];for(i=1;i<6;i++)s.push(s[i-1]+(i%2?p:q));}
    ans=s[5];var opts=[ans],tries=0;while(opts.length<4&&tries++<50){var o=ans+(rnd(9)-4)*(1+rnd(3));if(o>0&&opts.indexOf(o)<0)opts.push(o);}
    while(opts.length<4)opts.push(ans+opts.length*7);
    opts.sort(function(){return Math.random()-.5;});
    sq.textContent=s.slice(0,5).join('  ,  ')+'  ,  ❓';
    for(i=0;i<4;i++){bs[i].textContent=String(opts[i]);bs[i].dataset.v=opts[i];}
    st.textContent='רצף נכון: '+streak+' מתוך 3';}
  for(var k=0;k<4;k++)(function(i){var b=el('button',BTN+'font-size:24px;font-weight:bold;height:60px',null,og);bs.push(b);
    b.onclick=function(){if(g.won||g.dead)return;
      if(+b.dataset.v===ans){streak++;sfx('pick');tone(520+streak*120,700+streak*120,.12,'triangle',.05);
        if(streak>=3){g.won=true;st.textContent='🎉 שלוש סדרות נכונות! הקיר נפתח';sfx('ok');g.later(function(){g.dead=true;done('השלמתם את הסדרות בסלון.');},350);}else mk();}
      else{streak=0;sfx('bad');tone(200,120,.2,'sawtooth',.05);mk();st.textContent='לא נכון, הרצף התאפס';}};})(k);
  mk();
  g.solve=function(){for(var n=0;n<3&&!g.won;n++){for(var i=0;i<4;i++)if(+bs[i].dataset.v===ans){bs[i].onclick();break;}}};
});}catch(e){ERR('seqgap',e);}

/* ===== משחק 2: מערבל הצבעים (מרפסת כחולים). בוחרים צבעי יסוד כך שהתערובת תתאים לדוגמה. 3 סבבים ===== */
try{variant('pool_b','colormix',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎨 מערבל הצבעים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הצבעים של מגבות הבריכה דהו. הדליקו צבעי יסוד (אדום, צהוב, כחול) כך שהתערובת תהיה כמו הדוגמה, ולחצו "מזגו". שלושה צבעים נכונים מצילים את המגבות.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:16px;justify-content:center;align-items:center;margin-bottom:10px;direction:ltr',null,box);
  var tg=el('div','width:76px;height:76px;border-radius:14px;border:3px solid #fff',null,row);
  el('div','font-size:22px','→',row);
  var mx=el('div','width:76px;height:76px;border-radius:14px;border:3px dashed rgba(255,255,255,.5)',null,row);
  var prim=[[229,57,53],[253,216,53],[30,136,229]],names=['אדום','צהוב','כחול'],cols=['#e53935','#fdd835','#1e88e5'];
  var targets=[[1,1,0],[0,1,1],[1,0,1],[1,1,1]],tcol=['rgb(241,136,44)','rgb(60,170,80)','rgb(135,55,170)','rgb(110,75,50)'];
  var order=[0,1,2,3].sort(function(){return Math.random()-.5;}).slice(0,3),round=0,sel=[0,0,0],bs=[];
  var pr=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box);
  function paint(){var n=0,c=[0,0,0],i;for(i=0;i<3;i++){bs[i].style.background=sel[i]?cols[i]:'rgba(255,255,255,.1)';bs[i].style.color=sel[i]&&i===1?'#222':'#fff';if(sel[i]){n++;for(var j=0;j<3;j++)c[j]+=prim[i][j];}}
    mx.style.background=n?('rgb('+c.map(function(v){return Math.round(v/n);}).join(',')+')'):'transparent';}
  function show(){sel=[0,0,0];tg.style.background=tcol[order[round]];paint();st.textContent='סבב '+(round+1)+' מתוך 3';}
  for(var k=0;k<3;k++)(function(i){var b=el('button',BTN+'width:84px;height:56px;font-size:16px;font-weight:bold',names[i],pr);bs.push(b);b.setAttribute('aria-label',names[i]);
    b.onclick=function(){if(g.won||g.dead)return;sel[i]^=1;sfx('pick');tone(300+i*120,300+i*120,.05,'triangle',.04);paint();};})(k);
  var mb=el('button',BTN+'display:block;margin:12px auto 0;padding:0 24px;font-size:17px;font-weight:bold','🪣 מזגו',box);
  mb.onclick=function(){if(g.won||g.dead)return;var t=targets[order[round]],ok=true;for(var i=0;i<3;i++)if(!!sel[i]!==!!t[i])ok=false;
    if(!ok){sfx('bad');tone(200,130,.2,'sawtooth',.05);st.textContent='הצבע לא תואם, נסו שוב';return;}
    sfx('pick');round++;
    if(round>=3){g.won=true;st.textContent='🎉 המגבות חזרו לצבעיהן!';sfx('ok');g.later(function(){g.dead=true;done('ערבבתם את צבעי המגבות.');},350);}else show();};
  show();
  g.solve=function(){for(var n=0;n<3&&!g.won;n++){var t=targets[order[round]];for(var i=0;i<3;i++){sel[i]=t[i]?1:0;}mb.onclick();}};
});}catch(e){ERR('colormix',e);}

/* 1. ארכיון: גלובוס על מעמד, מסתובב לאט, לחיצה = סיבוב מהיר */
try{var gl=grp(-12.1,0,6.0,PI/2),gs=null,gspin=0;
  cy(gl,.16,.03,M(0x3a2618,.8),0,.015,0);cy(gl,.025,.5,M(0x3a2618,.8),0,.27,0);
  var gmm=new T.Group();gmm.position.y=.72;gmm.rotation.z=.4;gl.add(gmm);gs=new T.Group();gmm.add(gs);
  sp(gs,.2,.2,.2,M(0x2a6fb0,.6),0,0,0);
  sp(gs,.08,.04,.1,M(0x3f9a4e,.8),.14,.1,.08);sp(gs,.07,.06,.05,M(0x3f9a4e,.8),-.12,.02,.14);sp(gs,.06,.1,.06,M(0xc9a35a,.8),.02,-.1,-.17);sp(gs,.07,.04,.07,M(0x3f9a4e,.8),-.1,.12,-.12);
  var gr=bx(gmm,.02,.5,.02,M(0xd6a418,.4,.6),0,0,0);
  A.push(function(t){if(!gs)return;if(gspin>0){gspin-=.012;gs.rotation.y+=.25*Math.min(1,gspin*2);}else gs.rotation.y+=.004;});
  hit('r31_globe',-12.1,.8,6.0,.5,function(){gspin=1;sfx('pick');tone(300,700,.4,'sine',.05);C.toast(['🌍 הגלובוס מסתובב. ארכיונאי מצביע על ים ואומר: "פה בדיוק הוחבא האוצר, או שזה סתם כחול".','🌍 וווש. כל היבשות עברו מול העיניים תוך שנייה, וגם לא מצאתם את החידה הבאה.'][rnd(2)]);});
  reg('archive_globe','archive');}catch(e){ERR('globe',e);}

/* 2. מוסך: ערימת צמיגים, לחיצה = העליון מתנדנד ומקפץ */
try{var tg2=grp(12.1,0,9.9,0),tt=[],tw=0,tm=M(0x1a1a1e,.95);
  for(var ti=0;ti<4;ti++){var tr=new T.Mesh(new T.TorusGeometry(.26,.1,6,14),tm);tr.rotation.x=PI/2;tr.position.y=.1+ti*.19;tg2.add(tr);tt.push(tr);}
  cy(tg2,.12,.02,M(0xb8b8c0,.3,.8),0,.8,0).visible=false;
  var tcap=cy(tg2,.09,.015,M(0xc0392b,.5),0,.9,0);tcap.visible=false;
  A.push(function(t){if(tw>0){tw-=.02;var p=Math.sin((1-tw)*PI);tt[3].position.y=.1+3*.19+p*.35;tt[3].rotation.z=Math.sin(t*20)*.2*p;tt[3].position.x=Math.sin(t*14)*.04*p;if(tw<=0){tt[3].position.y=.67;tt[3].rotation.z=0;tt[3].position.x=0;}}});
  hit('r31_tires',12.1,.5,9.9,.5,function(){if(tw>0)return;tw=1;sfx('pick');tone(150,90,.2,'square',.06);setTimeout(function(){tone(180,100,.15,'square',.05);},250);C.toast(['🛞 הצמיג העליון קפץ וחזר למקום. המכונאי: "בדיוק ככה קופץ הקורס הבא של התקציב".','🛞 בום, בום. ערימת הצמיגים עמדה בזה, הרצפה פחות.'][rnd(2)]);});
  reg('garage_tires','garage');}catch(e){ERR('tires',e);}

/* 3. מרפסת כחולים: כריש מתנפח צף, מתנדנד, לחיצה = כריש נושך את האוויר */
try{var sk=grp(9.4,0,-8.7,PI*.75),skw=0,skb=null;
  var sm=M(0x6a8fb8,.5),sw=M(0xf5f5f5,.5);
  skb=new T.Group();skb.position.y=.35;sk.add(skb);
  sp(skb,.55,.2,.2,sm,0,0,0);sp(skb,.4,.08,.17,sw,.05,-.1,0);
  var fin=bx(skb,.04,.2,.14,sm,-.05,.22,0);fin.rotation.z=-.3;var tail=bx(skb,.04,.2,.12,sm,-.55,.05,0);tail.rotation.z=.4;
  sp(skb,.03,.03,.02,M(0x111111,.4),.42,.05,.14);sp(skb,.03,.03,.02,M(0x111111,.4),.42,.05,-.14);
  var jaw=bx(skb,.15,.025,.14,M(0xffffff,.4),.52,-.04,0);
  cy(sk,.18,.03,M(0x2a7ad6,.5),0,.02,0).visible=false;
  A.push(function(t){skb.position.y=.35+Math.sin(t*1.3)*.03;skb.rotation.z=Math.sin(t*.9)*.05;if(skw>0){skw-=.025;jaw.rotation.z=Math.sin((1-skw)*PI*6)*.35;skb.rotation.y=Math.sin((1-skw)*PI)*.4;}else if(jaw.rotation.z!==0){jaw.rotation.z=0;skb.rotation.y=0;}});
  hit('r31_shark',9.4,.4,-8.7,.55,function(){if(skw>0)return;skw=1;sfx('pick');tone(200,400,.15,'sawtooth',.05);setTimeout(function(){tone(400,150,.2,'sawtooth',.05);},200);C.toast(['🦈 הכריש המתנפח נשך את האוויר. אף אחד לא נבהל חוץ מהברווז.','🦈 "אני לא מסוכן, אני מתנפח". הכריש ממשיך להתנדנד ליד הבריכה.'][rnd(2)]);});
  reg('pool_b_shark','pool_b');}catch(e){ERR('shark',e);}

/* 4. יציאת כחולים: מתלה מעילים עם כובע ומעיל מתנדנד */
try{var cr2=grp(5.1,0,-2.85,0),cc=null,cw=0,wd=M(0x5a3a22,.8);
  cy(cr2,.025,1.5,wd,0,.75,0);cy(cr2,.16,.03,wd,0,.02,0);
  for(var hk=0;hk<4;hk++){var h2=bx(cr2,.2,.025,.025,wd,0,1.42,0);h2.rotation.y=hk*PI/2+.4;h2.position.y=1.42-(hk%2)*.05;}
  cc=new T.Group();cc.position.set(.1,1.4,.02);cr2.add(cc);
  bx(cc,.16,.5,.08,M(0x7a2430,.85),0,-.25,0);bx(cc,.05,.3,.06,M(0x7a2430,.85),-.1,-.2,0);bx(cc,.05,.3,.06,M(0x7a2430,.85),.1,-.2,0);
  var hat=cy(cr2,.1,.07,M(0x1c3a6b,.8),-.1,1.52,0);cy(cr2,.15,.015,M(0x1c3a6b,.8),-.1,1.49,0);
  A.push(function(t){if(cw>0){cw-=.015;cc.rotation.z=Math.sin((1-cw)*PI*5)*.35*cw;}else if(cc.rotation.z!==0)cc.rotation.z=0;});
  hit('r31_coatrack',5.1,1.1,-2.85,.5,function(){cw=1;sfx('pick');tone(260,330,.12,'triangle',.05);C.toast(['🧥 המעיל התנדנד על המתלה. בכיס נמצאה כרטיסייה של חניון, תקפה עד שנת אלפיים.','🧥 הכובע על המתלה לא הוזז. אפשר להוריד אותו, אבל מי יעז.'][rnd(2)]);});
  reg('exit_b_coatrack','exit_b');}catch(e){ERR('coatrack',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
