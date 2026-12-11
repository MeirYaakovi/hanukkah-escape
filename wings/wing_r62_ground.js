/* wing_r62_ground (ריצה 62): קומת הקרקע. 2 משחקי חדר (studio "כיול מסך הצילום", tower "שעון המגדל"; מתחלפים 50/50 עם הקיים, CASTLE.r62force כופה) + 4 חפצים h62_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r62_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r62:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r62_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
function MB(h){var k='b'+h;return MC[k]||(MC[k]=new T.MeshBasicMaterial({color:h}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UN=new T.CylinderGeometry(1,.55,1,8,1,true),UT=new T.TorusGeometry(1,.08,6,16);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r62=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r62_'+key]=room;}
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
    if(old&&!C.r62force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR62=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r62games=C.r62games||{})[id]=f;reg(key,id);
}

/* הפקה: כיול מסך הצילום. שלושה מחוונים (אדום, ירוק, כחול) מתאימים צבע לדוגמה; בודקים עם "אשרו" (סטייה של עד 1 בכל ערוץ) */
try{variant('studio','studio_calibrate',function(box,g){
  head(box,'🎚️ כיול מסך הצילום','התאימו את הצבע שמשמאל לצבע הדוגמה שמימין בעזרת שלושת המחוונים, ואז לחצו "אשרו כיול".');
  var tg=[rnd(16),rnd(16),rnd(16)],cur=[8,8,8],i;
  if(Math.abs(tg[0]-8)<4&&Math.abs(tg[1]-8)<4&&Math.abs(tg[2]-8)<4){tg[0]=(tg[0]+8)%16;}
  function css(a){return 'rgb('+a[0]*17+','+a[1]*17+','+a[2]*17+')';}
  var row=el('div','display:flex;gap:10px;justify-content:center;margin-bottom:10px;direction:ltr',null,box);
  var sc=el('div','width:110px;height:70px;border-radius:12px;border:2px solid rgba(255,255,255,.4);max-width:40vw',null,row);
  var st2=el('div','width:110px;height:70px;border-radius:12px;border:2px solid rgba(255,255,255,.4);max-width:40vw;background:'+css(tg),null,row);
  var sl=[],cols=['#ff6a6a','#6aff8a','#6aa8ff'],nm=['אדום','ירוק','כחול'];
  function paint(){sc.style.background=css(cur);}
  for(i=0;i<3;i++)(function(k){
    var r=el('label','display:flex;align-items:center;gap:8px;margin:6px auto;max-width:300px;direction:rtl;font-size:15px',null,box);
    el('span','width:46px;color:'+cols[k],nm[k],r);
    var inp=el('input','flex:1;min-width:0;height:36px;accent-color:'+cols[k],null,r);inp.type='range';inp.min=0;inp.max=15;inp.step=1;inp.value=cur[k];inp.setAttribute('aria-label',nm[k]);inp.style.direction='ltr';
    inp.oninput=function(){cur[k]=+inp.value;paint();};sl.push(inp);})(i);
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:8px 0',null,box);
  var ok=el('button',BTN+'display:block;margin:0 auto;padding:0 22px;font-size:17px','אשרו כיול',box);
  ok.onclick=function(){if(g.won)return;var off=0;for(var k=0;k<3;k++)if(Math.abs(cur[k]-tg[k])>1)off++;
    if(!off){msg.textContent='🎉 הצבעים מכוילים!';sfx('ok');g.later(function(){g.win('מסך הצילום כויל.');},500);}
    else{msg.textContent='עדיין '+(off===1?'ערוץ אחד':off+' ערוצים')+' רחוקים מהדוגמה.';sfx('bad');}};
  paint();
  g.solve=function(){for(var k=0;k<3;k++){cur[k]=tg[k];sl[k].value=tg[k];}paint();ok.onclick();};
});}catch(e){ERR('game studio',e);}

/* מבוא המגדל: שעון המגדל. נתונה שעה, ויש להציג על השעון את השעה שהייתה כמה דקות קודם */
try{variant('tower','tower_clock',function(box,g){
  head(box,'🕰️ שעון המגדל','השעון תקוע על שעה לא נכונה. הציגו עליו את השעה הנכונה לפי הרמז, ואז לחצו "אשרו".');
  var H=1+rnd(12),Mi=5*rnd(12),D=[25,35,40,50,55,65,70,85][rnd(8)];
  var tot=((H%12)*60+Mi-D+1440)%720,th=Math.floor(tot/60)||12,tm=tot%60;
  var hh=12,mm=0;
  function p2(n){return (n<10?'0':'')+n;}
  el('div','text-align:center;font-size:16px;line-height:1.5;margin-bottom:6px;color:#ffe9b0','השעה עכשיו '+H+':'+p2(Mi)+'. הציגו על השעון את השעה שהייתה לפני '+D+' דקות.',box);
  var NS='http://www.w3.org/2000/svg';
  var sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','-60 -60 120 120');sv.style.cssText='display:block;margin:0 auto;width:170px;height:170px;max-width:60vw';box.appendChild(sv);
  function se(t,at,par){var e=document.createElementNS(NS,t);for(var k in at)e.setAttribute(k,at[k]);(par||sv).appendChild(e);return e;}
  se('circle',{r:56,fill:'#2a2118',stroke:'#c9a24b','stroke-width':3});
  for(var q=0;q<12;q++){var a=q*30*PI/180;se('line',{x1:Math.sin(a)*46,y1:-Math.cos(a)*46,x2:Math.sin(a)*52,y2:-Math.cos(a)*52,stroke:'#e8d9b0','stroke-width':q%3?1.5:3});}
  var hand=se('line',{x1:0,y1:0,x2:0,y2:-28,stroke:'#fff','stroke-width':4,'stroke-linecap':'round'}),mh=se('line',{x1:0,y1:0,x2:0,y2:-44,stroke:'#ffd36a','stroke-width':2.5,'stroke-linecap':'round'});
  se('circle',{r:3,fill:'#c9a24b'});
  var lab=el('div','text-align:center;font-size:20px;font-weight:bold;direction:ltr;margin:4px 0',null,box);
  function paint(){hand.setAttribute('transform','rotate('+((hh%12)*30+mm*.5)+')');mh.setAttribute('transform','rotate('+(mm*6)+')');lab.textContent=hh+':'+p2(mm);}
  var bar=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:4px 0',null,box);
  function mk(t,fn,lbl){var b=el('button',BTN+'padding:0 10px;font-size:16px',t,bar);b.setAttribute('aria-label',lbl);b.onclick=function(){if(g.won)return;fn();sfx('pick');tone(300,260,.05,'square',.03);paint();};return b;}
  mk('שעה −',function(){hh=hh===1?12:hh-1;},'שעה אחורה');mk('שעה +',function(){hh=hh===12?1:hh+1;},'שעה קדימה');
  mk('5ד −',function(){mm=(mm+55)%60;},'חמש דקות אחורה');mk('5ד +',function(){mm=(mm+5)%60;},'חמש דקות קדימה');
  var msg=el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);
  var ok=el('button',BTN+'display:block;margin:0 auto;padding:0 22px;font-size:17px','אשרו',box);
  ok.onclick=function(){if(g.won)return;if(hh===th&&mm===tm){msg.textContent='🎉 השעון מכוון!';sfx('ok');tone(660,880,.3,'sine',.06);g.later(function(){g.win('שעון המגדל כוון.');},500);}
    else{msg.textContent='לא בדיוק. בדקו שוב את החישוב.';sfx('bad');}};
  paint();
  g.solve=function(){hh=th;mm=tm;paint();ok.onclick();};
});}catch(e){ERR('game tower',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}


/* 1. סלון: דינוזאור קפיצי צעצוע שמתנדנד */
try{var dg=grp(-2.35,0,1.2,.6),db=0;
  var gm=M(0x2f9a4a,.6),gm2=M(0x8a8f96,.4,.6);
  cy(dg,.17,.025,M(0xc04040,.7),0,.013,0);
  cy(dg,.035,.26,gm2,0,.15,0);
  for(var u=0;u<3;u++){var tr=new T.Mesh(UT,gm2);tr.scale.setScalar(.05);tr.rotation.x=PI/2;tr.position.y=.06+u*.07;dg.add(tr);}
  var dbody=new T.Group();dbody.position.y=.28;dg.add(dbody);
  sp(dbody,.2,.13,.11,gm,0,.15,0);sp(dbody,.11,.1,.09,gm,.2,.3,0);sp(dbody,.07,.05,.07,M(0x9be08a,.6),.3,.27,0);sp(dbody,.1,.06,.1,M(0xc8f0a8,.6),.04,.09,0);
  sp(dbody,.025,.025,.025,MB(0xffffff),.24,.36,.075);sp(dbody,.025,.025,.025,MB(0xffffff),.24,.36,-.075);sp(dbody,.012,.012,.012,MB(0x111111),.265,.36,.078);sp(dbody,.012,.012,.012,MB(0x111111),.265,.36,-.078);
  sp(dbody,.05,.04,.03,gm,-.22,.12,0).rotation.z=.4;sp(dbody,.04,.02,.05,M(0xe8d048,.7),-.02,.27,0);sp(dbody,.04,.02,.05,M(0xe8d048,.7),.07,.27,0);
  bx(dbody,.02,.02,.2,gm2,.14,.3,0);
  anim.dg=function(t){if(!inRoom('hall'))return;var a=db>t?(db-t)/2.4:0;dbody.rotation.z=Math.sin(t*(a>0?7:1.1))*(.04+a*.4);dbody.position.y=.28-(a>0?Math.abs(Math.sin(t*7))*.03*a:0);};
  hit('h62_dino',-2.35,.5,1.2,.5,function(){db=NOW+2.4;sfx('pick');tone(260,420,.12,'square',.03);setTimeout(function(){tone(420,300,.15,'square',.03);},130);say(['🦖 דינוזאור קפיצי. טורף רק גזרים, ורק בדמיון.','🦖 הדינוזאור מתנדנד בגאווה: "אני הכי מפחיד בסלון!"','🦖 רועם בקול פיפס קטן. מצמרר.']);});
  reg('hall_dino','hall');}catch(e){ERR('dino',e);}
/* 2. מוסך: חישוק כדורסל על הקיר הצפוני; לחיצה זורקת כדור */
try{var hp=grp(7.4,0,4.62,0),hbl,ht=-9;
  bx(hp,1.1,.75,.05,M(0xf2f2f2,.5),0,2.72,.025);bx(hp,1.0,.65,.02,M(0x1f3a78,.5),0,2.72,.055);bx(hp,.42,.3,.012,M(0xf2f2f2,.5),0,2.62,.07);bx(hp,.36,.24,.012,M(0xd23a2a,.6),0,2.62,.08);
  var rim=new T.Mesh(UT,M(0xe8641c,.4,.3));rim.scale.setScalar(.2);rim.rotation.x=PI/2;rim.position.set(0,2.42,.3);hp.add(rim);
  bx(hp,.04,.04,.2,M(0xe8641c,.4,.3),0,2.42,.12);
  var net=new T.Mesh(UN,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,side:T.DoubleSide}));net.scale.set(.2,.32,.2);net.position.set(0,2.25,.3);hp.add(net);
  hbl=sp(hp,.12,.12,.12,M(0xd8651e,.8),0,1.5,1.5);hbl.visible=false;
  anim.hp=function(t){if(!inRoom('garage'))return;if(!hbl.visible&&ht<0)return;var p=(t-ht)/1.5;if(p<0||p>1){if(hbl.visible)hbl.visible=false;ht=-9;return;}hbl.visible=true;
    if(p<.6){var q=p/.6;hbl.position.set(.5*(1-q),1.5+(2.55-1.5)*q+Math.sin(PI*q)*.7,1.7+(.3-1.7)*q);}else{var q2=(p-.6)/.4;hbl.position.set(0,2.5-q2*1.0,.3);}hbl.rotation.x=t*8;};
  hit('h62_hoop',7.4,2.5,5.0,.9,function(){ht=NOW;sfx('pick');tone(200,320,.25,'sine',.05);setTimeout(function(){tone(520,380,.1,'triangle',.05);sfx('ok');},900);say(['🏀 שלוש נקודות! המכונית ביציעים מוחאת כפיים.','🏀 סל נקי. רק רשת, בלי טיפה של שמן.','🏀 הכדור נכנס. השמן במוסך לא ממש יודע כדורסל.']);});
  reg('garage_hoop','garage');}catch(e){ERR('hoop',e);}
/* 3. ארכיון: מנורת קריאה תלויה מתנדנדת; לחיצה מדליקה ומכבה */
try{var lp=grp(-7,0,5.2,0),lon=true,lsw=0,lshade;
  var ly=new T.Group();ly.position.y=3.2;lp.add(ly);
  bx(ly,.012,.7,.012,M(0x222222,.6),0,-.35,0);
  var lgeo=new T.CylinderGeometry(.35,1,1,14,1,true);
  var mOn=new T.MeshStandardMaterial({color:0x2f8a56,roughness:.5,emissive:0x2f8a56,emissiveIntensity:.6,side:T.DoubleSide}),mOff=new T.MeshStandardMaterial({color:0x1e4a32,roughness:.6,side:T.DoubleSide});
  lshade=new T.Mesh(lgeo,mOn);lshade.scale.set(.24,.2,.24);lshade.position.y=-.8;ly.add(lshade);
  var bulb=sp(ly,.05,.05,.05,MB(0xffe08a),0,-.86,0);cy(ly,.03,.05,M(0xc9a24b,.4,.6),0,-.68,0);
  anim.lp=function(t){if(!inRoom('archive'))return;var a=Math.sin(t*1.2)*(.03+(lsw>t?(lsw-t)*.08:0));ly.rotation.z=a;ly.rotation.x=Math.cos(t*.9)*.02;};
  hit('h62_readlamp',-7,2.35,5.2,.75,function(){lon=!lon;lsw=NOW+2.5;lshade.material=lon?mOn:mOff;bulb.material=lon?MB(0xffe08a):MB(0x5a5440);sfx('pick');tone(lon?700:400,lon?900:300,.08,'square',.03);say(lon?['💡 מנורת הקריאה דלקה. עכשיו אפשר לקרוא את האותיות הקטנות.','💡 האור חזר. הספרים נושמים לרווחה.']:['🌙 המנורה כבתה. הארכיון נהיה סודי יותר.','🌙 חושך. מישהו כאן ממלמל "ששש".']);});
  reg('archive_readlamp','archive');}catch(e){ERR('readlamp',e);}
/* 4. מרפסת הבריכה (אדומים): כוכב ים על הרצפה */
try{var sf=grp(-9.35,.02,-12.75,.4),sw=0,sbod=new T.Group();sf.add(sbod);
  var sm=M(0xe8703a,.85),sm2=M(0xf4d08a,.9);
  for(var u=0;u<5;u++){var ar=new T.Group();ar.rotation.y=u*PI*2/5;sbod.add(ar);var a1=sp(ar,.22,.04,.065,sm,.15,.04,0);sp(ar,.04,.02,.02,sm2,.12,.085,0);sp(ar,.03,.015,.015,sm2,.22,.075,0);}
  sp(sbod,.08,.05,.08,sm,0,.05,0);
  anim.sf=function(t){if(!inRoom('pool_r'))return;sbod.rotation.y=sw>t?Math.sin(t*14)*.4*(sw-t):0;sbod.scale.setScalar(1+(sw>t?Math.sin(t*10)*.06:0));};
  hit('h62_starfish',-9.35,.2,-12.75,.55,function(){sw=NOW+1.6;sfx('pick');tone(500,700,.15,'sine',.03);say(['⭐ כוכב ים. הכוכב היחיד שאפשר לאסוף בלי נקודות.','⭐ כוכב ים על הרצפה. הוא טוען שהוא ירד לכאן מהשמיים.','⭐ הוא זז בערך אחד לשעה. זה היה זינוק.']);});
  reg('pool_r_starfish','pool_r');}catch(e){ERR('starfish',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
