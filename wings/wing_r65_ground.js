/* wing_r65_ground (ריצה 65): קומת הקרקע. משחק חדר "שומרי המגדל" (tower; מתחלף 50/50 מול הקיים, CASTLE.r65force כופה) + חפצים h65_: אופניים במוסך, דיוקן עם עיניים עוקבות במבוא המגדל, שואב רובוטי ביציאת האדומים, ברבור מתנפח במרפסת הכחולה, וצליל צעדים בארכיון. בלי אורות חדשים, אנימציות רק בחדר הנוכחי. */
addWing('r65_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id,room){(C.feats=C.feats||[]).push('r65:ground:'+id);C.feat=C.feat||{};C.feat['ground_r65_'+id]=room;}
function ERR(n,e){console.error('r65_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),PG=new T.PlaneGeometry(1,1),UT=new T.TorusGeometry(1,.08,6,16);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r65=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol,dl){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(dl||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
function reg(key,room){F(key,room);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחק חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!old.isR65&&!C.r65force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR65=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r65games=C.r65games||{})[id]=f;reg(key,id);
}

/* מבוא המגדל: שומרי המגדל. ארבעה אבירים על לוח 3x3 מחליפים צדדים בקפיצות פרש */
try{variant('tower','tower_knights',function(box,g){
  head(box,'♞ שומרי המגדל','שני אבירים זהובים עומדים למעלה ושני כחולים למטה. כל אביר זז כמו פרש בשחמט: שני צעדים לכיוון אחד וצעד לצד, בצורת L. החליפו ביניהם. לחצו על אביר ואז על משבצת מסומנת.');
  var K=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
  var START='G.G'+'...'+'B.B',st,sel=-1,mv=0;var GOAL='B.B'+'...'+'G.G';
  var res=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:6px;color:#ffd9a0',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:0 auto 8px',null,box),bt=[],i;
  function nb(i){var r=Math.floor(i/3),c=i%3,o=[],k;for(k=0;k<8;k++){var rr=r+K[k][0],cc=c+K[k][1];if(rr>=0&&rr<3&&cc>=0&&cc<3)o.push(rr*3+cc);}return o;}
  function paint(){var ok=sel>=0?nb(sel):[];for(var j=0;j<9;j++){var c=st[j],b=bt[j],hl=ok.indexOf(j)>=0&&st[j]==='.';
    b.textContent=c==='.'?(hl?'•':''):'♞';b.style.color=c==='G'?'#ffd24a':'#6ab0ff';b.style.fontSize='34px';
    b.style.background=j===sel?'rgba(255,233,176,.35)':hl?'rgba(120,220,120,.25)':((Math.floor(j/3)+j%3)%2?'rgba(255,255,255,.06)':'rgba(255,255,255,.14)');
    b.setAttribute('aria-label',c==='G'?'אביר זהוב':c==='B'?'אביר כחול':hl?'משבצת אפשרית':'משבצת ריקה');}
    res.textContent='מהלכים: '+mv;}
  function reset(){st=START.split('');sel=-1;mv=0;paint();}
  function tap(j){if(g.won)return;
    if(st[j]!=='.'){sel=sel===j?-1:j;sfx('pick');paint();return;}
    if(sel<0||nb(sel).indexOf(j)<0){sfx('bad');return;}
    st[j]=st[sel];st[sel]='.';sel=-1;mv++;sfx('pick');tone(300,360,.07,'triangle',.04);paint();
    if(st.join('')===GOAL){res.textContent='🎉 האבירים החליפו צדדים ב-'+mv+' מהלכים!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('האבירים החליפו עמדות והשער נפתח.');},500);}}
  for(i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;padding:0',null,bd);b.onclick=function(){tap(i);};bt.push(b);})(i);
  var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(!g.won)reset();};
  reset();
  g.solve=function(){reset();var seen={},q=[[START,[]]],h,path=null;seen[START]=1;
    for(h=0;h<q.length&&!path;h++){var s=q[h][0].split(''),a;for(a=0;a<9;a++){if(s[a]==='.')continue;nb(a).forEach(function(b){if(path||s[b]!=='.')return;var n=s.slice();n[b]=n[a];n[a]='.';var k=n.join('');if(seen[k])return;seen[k]=1;var p=q[h][1].concat([[a,b]]);if(k===GOAL)path=p;else q.push([k,p]);});}}
    (path||[]).forEach(function(m){sel=m[0];tap(m[1]);});g.win('האבירים החליפו עמדות והשער נפתח.');};
});}catch(e){ERR('game tower',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function lookTarget(){try{return window.camera||C.camera||null;}catch(e){return null;}}
/* 1. מוסך: אופניים נשענים על הקיר, פעמון וגלגל מסתובב */
try{var gb=grp(11.9,0,9.8,0),bk=0,wf=[],bell;
  var tir=M(0x1a1a1a,.9),frm=M(0x2a8a5a,.4,.5),chr=M(0xb8bcc2,.25,.8);
  [-.45,.45].forEach(function(z){var w=new T.Group();w.position.set(0,.33,z);gb.add(w);var t=new T.Mesh(UT,tir);t.scale.set(.31,.31,.31);t.rotation.y=PI/2;w.add(t);
    for(var s=0;s<4;s++){var sk=bx(w,.01,.6,.01,chr,0,0,0);sk.rotation.x=s*PI/4;}cy(w,.02,.05,chr,0,0,0).rotation.z=PI/2;wf.push(w);});
  bx(gb,.04,.04,.7,frm,0,.55,0).rotation.x=-.2;bx(gb,.04,.5,.04,frm,0,.55,.18).rotation.x=.12;bx(gb,.04,.04,.6,frm,0,.38,-.05);
  bx(gb,.04,.35,.04,frm,0,.6,-.4);bx(gb,.5,.03,.03,chr,0,.88,.38);
  bx(gb,.14,.04,.26,M(0x222222,.7),0,.82,-.32);
  bell=cy(gb,.03,.02,M(0xd4af37,.3,.8),.14,.9,.38);
  anim.bike=function(t){if(!inRoom('garage'))return;var s=bk>t,sp=s?(bk-t)*12:0;wf[0].rotation.x=wf[1].rotation.x=-sp;};
  hit('h65_bike',11.9,.7,9.8,.9,function(){bk=NOW+2;sfx('pick');tone(1800,1400,.35,'sine',.05);tone(1800,1400,.35,'sine',.05,.18);say(['🚲 אופניים ירוקים נשענים על הקיר. הפעמון עדיין מצלצל, והמושב מחכה לרוכב.','🚲 המכונאי: "זה לא רכב, זה אופניים. אצלי זה נחשב תיקון קל."']);});
  reg('garage_bike','garage');}catch(e){ERR('bike',e);}
/* 2. מבוא המגדל: דיוקן עם עיניים שעוקבות אחרי השחקן */
try{var pt=grp(-3.52,2.4,-7.0,PI/2),ey=[],pe=0;pt.scale.setScalar(.78);
  bx(pt,.62,.82,.04,M(0xd4af37,.35,.7),0,0,.0);
  var tx=C.canvasTex(256,320,function(c,w,h){c.fillStyle='#2c2218';c.fillRect(0,0,w,h);c.fillStyle='#5a4630';c.beginPath();c.ellipse(w/2,h*.62,95,120,0,0,7);c.fill();
    c.fillStyle='#e0b894';c.beginPath();c.ellipse(w/2,h*.38,56,70,0,0,7);c.fill();c.fillStyle='#7a1226';c.fillRect(w/2-45,h*.2,90,24);c.fillStyle='#f0f0f0';c.beginPath();c.ellipse(w/2-22,h*.36,13,9,0,0,7);c.ellipse(w/2+22,h*.36,13,9,0,0,7);c.fill();
    c.strokeStyle='#5a2a14';c.lineWidth=5;c.beginPath();c.moveTo(w/2-22,h*.5);c.quadraticCurveTo(w/2,h*.55,w/2+22,h*.5);c.stroke();});
  var pl=new T.Mesh(PG,new T.MeshBasicMaterial({map:tx}));pl.scale.set(.52,.7,1);pl.position.set(0,0,.025);pt.add(pl);
  [-1,1].forEach(function(s){ey.push(sp(pt,.011,.011,.006,MB(0x101010),s*.045,.098,.027));});
  anim.pt=function(t){if(!inRoom('tower'))return;var cm=lookTarget();if(!cm)return;var a=Math.max(-1,Math.min(1,(cm.position.z+7.0)/3)),b=Math.max(-1,Math.min(1,(cm.position.y-2.4)/2));
    for(var k=0;k<2;k++){ey[k].position.x=(k?.045:-.045)+a*.012;ey[k].position.y=.098+b*.006;}
    pt.rotation.z=pe>t?Math.sin(t*30)*.02:0;};
  hit('h65_portrait',-3.4,2.3,-7.0,.8,function(){pe=NOW+1.2;sfx('pick');tone(160,120,.3,'triangle',.04);say(['🖼️ דיוקן האציל מהמבוא. העיניים שלו עוקבות אחריכם לכל מקום.','🖼️ האציל לא מצמץ כבר מאתיים שנה, וגם לא מתכוון להתחיל.','🖼️ "אל תסתכלו עליי ככה", הוא כמעט אמר. אולי.']);});
  reg('tower_portrait','tower');}catch(e){ERR('portrait',e);}
/* 3. יציאת האדומים: שואב אבק רובוטי שחג על הרצפה */
try{var rv=grp(-8.4,0,-1.4,0),rt=new T.Group(),rl=0,rcx=-8.4,rcz=-1.4;
  rv.add(rt);cy(rt,.17,.07,M(0x3a3f47,.4,.4),0,.045,0);cy(rt,.14,.012,M(0xd62828,.5),0,.085,0);cy(rt,.025,.015,MB(0x35e08a),.07,.09,0);
  bx(rt,.12,.03,.02,M(0x151515,.6),.0,.03,.16);
  anim.rv=function(t){if(!inRoom('exit_r'))return;var k=rl>t,s=t*(k?1.3:.35);rv.position.x=rcx+Math.cos(s)*.5;rv.position.z=rcz+Math.sin(s)*.5;rv.rotation.y=-s+PI;rt.rotation.y=k?t*10:0;};
  hit('h65_roomba',-8.4,.2,-1.4,.9,function(){rl=NOW+3;sfx('pick');tone(900,500,.25,'square',.03);tone(500,900,.25,'square',.03,.25);say(['🤖 שואב אבק רובוטי חג על הרצפה. הוא מצא פירור וזה היום הגדול שלו.','🤖 "בוּפּ." הוא נתקל ברגל השולחן בפעם האלף.']);});
  reg('exit_r_roomba','exit_r');}catch(e){ERR('roomba',e);}
/* 4. מרפסת הבריכה (כחולים): ברבור מתנפח צף ומתנדנד */
try{var sw=grp(6.4,.05,-8.6,PI*.8),sb=new T.Group(),sk=0,wh=M(0xf6f6f6,.5),pk=M(0xff9a3c,.5);
  sw.add(sb);sp(sb,.38,.2,.24,wh,0,.22,0);sp(sb,.1,.24,.1,wh,.3,.45,0);sp(sb,.09,.08,.08,wh,.34,.7,0);bx(sb,.1,.025,.05,pk,.42,.69,0);
  sp(sb,.02,.02,.02,MB(0x111111),.38,.73,.05);sp(sb,.02,.02,.02,MB(0x111111),.38,.73,-.05);sp(sb,.16,.1,.05,wh,-.05,.32,.2).rotation.z=.3;sp(sb,.16,.1,.05,wh,-.05,.32,-.2).rotation.z=-.3;
  anim.sw=function(t){if(!inRoom('pool_b'))return;var k=sk>t;sb.position.y=Math.sin(t*(k?4:1.1))*.03;sb.rotation.z=Math.sin(t*(k?3.4:.9)+1)*(k?.1:.04);sb.rotation.x=Math.cos(t*.8)*.03;};
  hit('h65_swan',6.4,.4,-8.6,.9,function(){sk=NOW+2.5;sfx('pick');tone(500,300,.25,'sawtooth',.04);tone(450,250,.3,'sawtooth',.04,.2);say(['🦢 ברבור מתנפח מרחף ליד הבריכה. הוא מעדיף שיקראו לו "הברבור המלכותי".','🦢 הצפירה שלו נשמעת כמו כלי נשיפה אבוד.']);});
  reg('pool_b_swan','pool_b');}catch(e){ERR('swan',e);}
/* 5. ארכיון: צליל. צעדי עקבים רחוקים וקצרים מדי פעם */
try{var nx=18;
  anim.step=function(t){if(!inRoom('archive'))return;if(t<nx)return;nx=t+24+Math.random()*20;for(var i=0;i<5;i++)tone(220-i*8,120,.05,'square',.03,i*.42);};
  reg('archive_footsteps','archive');}catch(e){ERR('footsteps',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
