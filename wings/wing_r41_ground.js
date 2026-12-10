/* wing_r41_ground (ריצה 41): קומת הקרקע. 2 משחקי חדר (studio "פענוח ההקלטה", exit_r "מאזני הסופגניות"; מתחלפים 50/50 עם הקיים, CASTLE.r41force כופה) + 5 חפצים h41_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r41_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r41:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r41_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r41=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r41_'+key]=room;}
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
    if(old&&!C.r41force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR41=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r41games=C.r41games||{})[id]=f;reg(key,id);
}
/* חדר ההפקה: פענוח ההקלטה. 4 צבעים שונים בסדר סודי; כל בדיקה מגלה כמה במקום הנכון */
try{variant('studio','studio_decode',function(box,g){
  head(box,'🎚️ פענוח ההקלטה','ארבעת הערוצים מחוברים בסדר סודי של ארבעה צבעים שונים. לחצו על משבצת כדי להחליף צבע, ואז "בדיקה". המערכת תגיד כמה צבעים נמצאים במקום הנכון.');
  var COL=['#e5484d','#f5c518','#30a46c','#3b82f6'],NM=['אדום','צהוב','ירוק','כחול'],i;
  var sec=[0,1,2,3];for(i=3;i>0;i--){var j=rnd(i+1),t=sec[i];sec[i]=sec[j];sec[j]=t;}
  var gs=[0,0,0,0],hist=el('div','font-size:14px;text-align:center;min-height:20px;margin-bottom:6px;line-height:1.6',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),cs=[];
  var chk=el('button',BTN+'font-size:16px;padding:0 18px;margin:12px auto 0;display:block','בדיקה',box);
  var n=0;
  function paint(){cs.forEach(function(x,k){x.style.background=COL[gs[k]];x.setAttribute('aria-label','ערוץ '+(k+1)+': '+NM[gs[k]]);});}
  function check(){if(g.won)return;var ok=0;for(var k=0;k<4;k++)if(gs[k]===sec[k])ok++;n++;
    el('div',null,'ניסיון '+n+': '+gs.map(function(c){return NM[c];}).join(' ')+' - '+ok+' במקום',hist);
    if(ok===4){sfx('ok');tone(600,900,.25,'triangle',.05);g.later(function(){g.win('פענחתם את ההקלטה.');},450);}else{sfx('bad');}}
  for(i=0;i<4;i++)(function(k){var x=el('button',BTN+'width:64px;height:64px;border-radius:50%','',row);cs.push(x);
    x.onclick=function(){if(g.won)return;gs[k]=(gs[k]+1)%4;sfx('pick');tone(300+gs[k]*90,340+gs[k]*90,.07,'triangle',.04);paint();};})(i);
  chk.onclick=check;paint();
  g.solve=function(){for(var k=0;k<4;k++)gs[k]=sec[k];paint();check();};
});}catch(e){ERR('game studio',e);}
/* יציאת האדומים: מאזני הסופגניות. תשע סופגניות, אחת כבדה. שני שקילות ואז מצביעים */
try{variant('exit_r','exit_r_scales',function(box,g){
  head(box,'⚖️ מאזני הסופגניות','אחת מתשע הסופגניות כבדה יותר. לחצו על סופגניה כדי להניח אותה בצד שמאל, בצד ימין או להוריד. יש לכם רק שתי שקילות. אחרי זה לחצו "זו הכבדה" ובחרו סופגניה. טעות מערבבת מחדש.');
  var heavy=rnd(9),side=[0,0,0,0,0,0,0,0,0],left=2,acc=false,i;
  var st=el('div','text-align:center;font-size:15px;min-height:40px;margin-bottom:8px;line-height:1.4','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box),cs=[];
  var bar=el('div','display:flex;gap:8px;justify-content:center;margin-top:10px',null,box);
  var wb=el('button',BTN+'font-size:15px;padding:0 14px','⚖️ שקלו',bar),ab=el('button',BTN+'font-size:15px;padding:0 14px','🎯 זו הכבדה',bar);
  function mark(s){return s===1?'◀':s===2?'▶':'';}
  function paint(){cs.forEach(function(x,k){x.textContent='🍩'+mark(side[k]);x.style.background=side[k]===1?'rgba(59,130,246,.45)':side[k]===2?'rgba(229,72,77,.45)':'rgba(255,255,255,.1)';x.style.outline=acc?'2px dashed #ffe9b0':'';x.setAttribute('aria-label','סופגניה '+(k+1)+(side[k]===1?', בצד שמאל':side[k]===2?', בצד ימין':''));});
    wb.style.opacity=left>0?'1':'.35';ab.style.background=acc?'rgba(255,217,102,.4)':'rgba(255,255,255,.1)';}
  function weigh(){if(g.won||acc)return;if(left<=0){st.textContent='נגמרו השקילות. לחצו "זו הכבדה".';sfx('bad');return;}
    var L=0,R=0,nl=0,nr=0;side.forEach(function(s,k){var w=k===heavy?2:1;if(s===1){L+=w;nl++;}if(s===2){R+=w;nr++;}});
    if(nl!==nr||!nl){st.textContent='שימו אותו מספר סופגניות בכל צד (לפחות אחת).';sfx('bad');return;}
    left--;sfx('pick');tone(200,L>R?160:L<R?260:200,.3,'sine',.05);
    st.textContent=(L>R?'⚖️ הצד השמאלי כבד יותר':L<R?'⚖️ הצד הימני כבד יותר':'⚖️ המאזניים מאוזנים')+' (נשארו '+left+' שקילות)';}
  function accuse(k){if(g.won)return;if(k===heavy){st.textContent='🎉 נכון! זו הכבדה.';sfx('ok');g.later(function(){g.win('מצאתם את הסופגניה הכבדה.');},450);}
    else{st.textContent='לא זו. הסופגניות עורבבו, נסו שוב.';sfx('bad');heavy=rnd(9);side=side.map(function(){return 0;});left=2;acc=false;paint();}}
  for(i=0;i<9;i++)(function(k){var x=el('button',BTN+'width:64px;height:56px;font-size:20px','',grid);cs.push(x);
    x.onclick=function(){if(g.won)return;if(acc){accuse(k);return;}side[k]=(side[k]+1)%3;sfx('pick');paint();};})(i);
  wb.onclick=weigh;ab.onclick=function(){if(g.won)return;acc=!acc;st.textContent=acc?'בחרו את הסופגניה הכבדה.':'';paint();};
  st.textContent='שקילות שנותרו: 2';paint();
  g.solve=function(){accuse(heavy);};
});}catch(e){ERR('game exit_r',e);}

/* ===== חפצים ===== */
var anim={};
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: גלובוס מסתובב על כן */
try{var gb=grp(1.5,0,1.4,0),gs;
  cy(gb,.2,.03,M(0x4a3020,.8),0,.015,0);cy(gb,.025,.55,M(0x4a3020,.8),0,.3,0);
  gs=new T.Group();gs.position.y=.8;gs.rotation.z=.4;gb.add(gs);
  sp(gs,.22,.22,.22,M(0x2a6fb0,.6),0,0,0);sp(gs,.1,.07,.1,M(0x3f9a4a,.8),.1,.08,.15);sp(gs,.08,.1,.07,M(0x3f9a4a,.8),-.14,-.05,.1);sp(gs,.07,.06,.09,M(0x3f9a4a,.8),.06,.1,-.17);
  anim.gb=function(t){if(!inRoom('hall'))return;gs.rotation.y=t*.8;};
  hit('h41_globe',1.5,.8,1.4,.7,function(){sfx('pick');tone(500,800,.2,'sine',.04);say(['🌍 גלובוס מסתובב. כל היבשות נראות מעט כמו סופגניה.','🌍 על הגלובוס מסומן "כאן הטירה". הוא לא מדויק בכלל.']);});
  reg('hall_globe','hall');}catch(e){ERR('globe',e);}
/* 2. מוסך: גלגל שיניים גדול מסתובב על הקיר המזרחי */
try{var gr=grp(12.45,1.9,5.7,-PI/2),gw;
  gw=new T.Group();gr.add(gw);cy(gw,.28,.06,M(0x8a8f96,.4,.7),0,0,0).rotation.x=PI/2;
  for(var q=0;q<8;q++){var a=q*PI/4,tb=bx(gw,.1,.1,.06,M(0x8a8f96,.4,.7),Math.cos(a)*.32,Math.sin(a)*.32,0);tb.rotation.z=a;}
  cy(gw,.07,.08,M(0xb5651d,.5,.5),0,0,.02).rotation.x=PI/2;
  anim.gr=function(t){if(!inRoom('garage'))return;gw.rotation.z=t*.7;};
  hit('h41_gearwall',12.3,1.9,5.7,.7,function(){sfx('pick');tone(150,220,.2,'square',.03);say(['⚙️ גלגל שיניים ענק על הקיר. הוא מסתובב, אבל לא מחובר לשום דבר.','⚙️ המכונאי אומר: "זה לקישוט. כולם נשארים ממורמרים כשמנסים להשתמש בו."']);});
  reg('garage_gearwall','garage');}catch(e){ERR('gearwall',e);}
/* 3. חדר ההפקה: מכונת פופקורן עם גרגרים קופצים */
try{var pk=grp(-.3,0,5.1,PI),kn=[];
  bx(pk,.55,.05,.45,M(0x7a1e1e,.7),0,.03,0);bx(pk,.5,.5,.4,M(0xb02a2a,.6),0,.3,0);bx(pk,.46,.4,.36,M(0xe8e4d8,.3),0,.75,0).material=new T.MeshStandardMaterial({color:0xfff6dc,roughness:.3,transparent:true,opacity:.6});
  bx(pk,.56,.05,.46,M(0xffd23a,.5),0,.97,0);
  for(var u=0;u<4;u++){var k=sp(pk,.035,.035,.035,M(0xfff3c4,.9),(u-1.5)*.07,.6,0);kn.push(k);}
  anim.pk=function(t){if(!inRoom('studio'))return;for(var u=0;u<4;u++){var p=(t*1.3+u*.25)%1;kn[u].position.y=.58+Math.sin(p*PI)*.28;kn[u].position.x=(u-1.5)*.08+Math.sin(t*3+u)*.03;}};
  hit('h41_popcorn',-.3,.7,5.1,.7,function(){sfx('pick');tone(900,1300,.08,'square',.04);say(['🍿 מכונת פופקורן. הגרגרים קופצים ומחכים לתורם.','🍿 התיבה מלאה לצפייה בהקלטה. אל תאכלו את הראיות.']);});
  reg('studio_popcorn','studio');}catch(e){ERR('popcorn',e);}
/* 4. מרפסת בריכה כחולה: צב מטייל במעגל באגן */
try{var tg=grp(8.7,0,-5.5,0),tt;
  tt=new T.Group();tt.position.y=.1;tg.add(tt);
  sp(tt,.17,.07,.13,M(0x3f7a3a,.7),0,.05,0);sp(tt,.07,.05,.06,M(0x8fb35a,.7),.2,.05,0);
  [[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]].forEach(function(p){sp(tt,.05,.02,.035,M(0x8fb35a,.7),p[0],.02,p[1]);});
  sp(tt,.03,.015,.015,M(0x8fb35a,.7),-.2,.04,0);
  anim.tt=function(t){if(!inRoom('pool_b'))return;var a=t*.5;tt.position.x=Math.cos(a)*.3;tt.position.z=Math.sin(a)*.3;tt.rotation.y=-a-PI/2;tt.position.y=.1+Math.sin(t*2)*.012;};
  hit('h41_turtle',8.7,.2,-5.5,.8,function(){sfx('pick');tone(260,330,.2,'sine',.04);say(['🐢 צב מטייל לאט בעיגול. הוא לא ממהר לשום מקום.','🐢 הצב מביט בך ברוגע. לדעתו גם החנוכה הוא עניין של סבלנות.']);});
  reg('pool_b_turtle','pool_b');}catch(e){ERR('turtle',e);}
/* 5. יציאת הכחולים: מטרונום על מדף */
try{var mt=grp(8.2,0,-.6,0),pd;
  bx(mt,.3,.05,.3,M(0x4a3020,.8),0,.45,0);bx(mt,.5,.45,.4,M(0x6a4a2a,.8),0,.2,0);
  var body=new T.Mesh(new T.CylinderGeometry(.05,.14,.55,4),M(0x3a2a1a,.7));body.position.y=.76;mt.add(body);
  pd=new T.Group();pd.position.set(0,.55,.12);mt.add(pd);bx(pd,.015,.5,.015,M(0xc0c0c8,.3,.8),0,.25,0);bx(pd,.06,.04,.04,M(0xffd23a,.4,.6),0,.4,0);
  anim.mt=function(t){if(!inRoom('exit_b'))return;pd.rotation.z=Math.sin(t*3.2)*.5;};
  hit('h41_metronome',8.2,.8,-.6,.6,function(){sfx('pick');tone(1000,900,.05,'square',.05);say(['🎼 מטרונום: טיק-טק, טיק-טק. הקצב קבוע כמו שעון.','🎼 המטרונום סופר ללא הפסקה. אפילו מתייוון לא מצליח להפריע לו.']);});
  reg('exit_b_metronome','exit_b');}catch(e){ERR('metronome',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
