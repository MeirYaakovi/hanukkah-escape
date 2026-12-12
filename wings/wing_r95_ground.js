/* wing_r95_ground: קומת הקרקע, ריצה 95. שני משחקי חדר (50/50 מול הקיים, CASTLE.r95force כופה, CASTLE.r95games[id]): מנעול הצמיגים (garage) ושקילת גלגלי הצלה (pool_r) + 4 אביזרים: גרמופון (hall), גלגל מזל (tower), צב (pool_r), קיפוד (exit_b). בלי אורות. */

addWing('r95_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r95_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r95gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r95_'+key]=room;C.feats.push('r95:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r95force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR95=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r95games=C.r95games||{};C.r95games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: מנעול הצמיגים (garage). מאסטרמיינד: 4 צבעים שונים מתוך 5 ===== */
try{variant('garage','tirelock',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🛞 מנעול הצמיגים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','לארבעה צמיגים יש סדר צבעים סודי, וכל צבע מופיע פעם אחת לכל היותר. לוחצים על צמיג כדי להחליף לו צבע, ובודקים. ● אומר צבע נכון במקום הנכון, ○ אומר צבע נכון במקום אחר.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var hist=el('div','display:flex;flex-direction:column;gap:3px;align-items:center;margin:4px 0;direction:ltr;min-height:60px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
  var COLS=['🔴','🟡','🟢','🔵','🟣'],secret,cur=[0,1,2,3],tries=0,bs=[];
  function newSecret(){var a=[0,1,2,3,4];for(var i=4;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}secret=a.slice(0,4);tries=0;hist.textContent='';info();}
  function info(){st.textContent='ניסיונות: '+tries;}
  function paint(){for(var i=0;i<4;i++)bs[i].textContent=COLS[cur[i]];}
  function check(){if(g.won||g.dead)return;var ex=0,mi=0;for(var i=0;i<4;i++){if(cur[i]===secret[i])ex++;else if(secret.indexOf(cur[i])>=0)mi++;}
    tries++;var r=el('div','font-size:17px;letter-spacing:2px;white-space:nowrap',cur.map(function(v){return COLS[v];}).join('')+'  '+new Array(ex+1).join('●')+new Array(mi+1).join('○')+(ex+mi?'':'—'));
    hist.appendChild(r);while(hist.childNodes.length>6)hist.removeChild(hist.firstChild);info();tone(400+ex*120,450+ex*120,.08,'triangle',.05);
    if(ex===4){st.textContent='🎉 המנעול נפתח אחרי '+tries+' ניסיונות';sfx('ok');g.later(function(){g.win('פיצחתם את מנעול הצמיגים.');},500);}}
  for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:58px;height:58px;font-size:28px',null,row);bs.push(b);b.setAttribute('aria-label','צמיג '+(i+1));b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%5;paint();};})(i);
  var ck=el('button',BTN+'width:150px;height:46px;display:block;margin:6px auto 0','בדקו את המנעול',box);ck.onclick=check;
  newSecret();paint();
  g.solve=function(){cur=secret.slice();paint();check();};
});}catch(e){ERR('tirelock',e);}

/* ===== משחק 2: שקילת הגלגלים (pool_r). 9 גלגלי הצלה, אחד כבד יותר. שתי שקילות בלבד ===== */
try{variant('pool_r','floatweigh',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','⚖️ שקילת גלגלי הצלה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','תשעה גלגלי הצלה נראים זהים, אבל אחד מהם כבד יותר. לוחצים על גלגל כדי לשים אותו בכף שמאל, בכף ימין או להוריד. יש רק שתי שקילות, ואז מסמנים את הכבד.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:40px;line-height:1.3;margin:2px 0',null,box);
  var scale=el('div','text-align:center;font-size:30px;margin:2px 0;line-height:34px','⚖️',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var side=[],heavy,used=0,pick=false,bs=[];
  function reset(){heavy=rnd(9);side=[];for(var i=0;i<9;i++)side.push(0);used=0;pick=false;scale.textContent='⚖️';paint();info();}
  function info(){st.textContent=pick?'לחצו על הגלגל הכבד':'שקילות שנותרו: '+(2-used);}
  function paint(){for(var i=0;i<9;i++){var b=bs[i],s=side[i];b.textContent=(s===1?'⬅️':s===2?'➡️':'')+'🛟'+(i+1);b.style.background=s===1?'rgba(90,170,255,.35)':s===2?'rgba(255,170,90,.35)':'rgba(255,255,255,.1)';}wb.style.opacity=pick?.5:1;}
  function weigh(){if(g.won||g.dead)return;if(pick){return;}var L=[],R=[];for(var i=0;i<9;i++){if(side[i]===1)L.push(i);if(side[i]===2)R.push(i);}
    if(!L.length||L.length!==R.length){st.textContent='שמים אותו מספר גלגלים בכל כף.';tone(200,150,.1,'sawtooth',.04);return;}
    var lw=L.indexOf(heavy)>=0,rw=R.indexOf(heavy)>=0;used++;scale.textContent=lw?'⬇️⚖️⬆️':rw?'⬆️⚖️⬇️':'⚖️ שווה';tone(300,lw||rw?200:350,.15,'triangle',.05);
    for(var k=0;k<9;k++)side[k]=0;paint();if(used>=2){pick=true;}
    st.textContent=(lw?'הכף השמאלית ירדה למטה. ':rw?'הכף הימנית ירדה למטה. ':'שתי הכפות שוות. ')+(pick?'נגמרו השקילות. בחרו את הכבד.':'שקילות שנותרו: 1');paint();}
  function tap(i){if(g.won||g.dead)return;if(pick){doPick(i);return;}side[i]=(side[i]+1)%3;paint();}
  function doPick(i){if(g.won||g.dead)return;if(i===heavy){st.textContent='🎉 זה הכבד!';sfx('ok');g.later(function(){g.win('מצאתם את גלגל ההצלה הכבד.');},500);}else{st.textContent='לא זה. הגלגלים עורבבו מחדש.';tone(200,140,.2,'sawtooth',.05);g.later(reset,1200);}}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:76px;height:46px;font-size:16px',null,grid);bs.push(b);b.onclick=function(){tap(i);};})(i);
  var r2=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var wb=el('button',BTN+'width:110px;height:44px;font-size:15px','שקלו',r2),pk=el('button',BTN+'width:130px;height:44px;font-size:15px','אני יודע מי',r2);
  wb.onclick=weigh;pk.onclick=function(){if(g.won)return;pick=true;info();paint();};
  reset();
  g.solve=function(){reset();function set(L,R){side=side.map(function(){return 0;});L.forEach(function(v){side[v]=1;});R.forEach(function(v){side[v]=2;});}
    set([0,1,2],[3,4,5]);var h=heavy;weigh();var grp=h<3?[0,1,2]:h<6?[3,4,5]:[6,7,8];set([grp[0]],[grp[1]]);weigh();doPick(h);};
});}catch(e){ERR('floatweigh',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,6);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. הסלון: גרמופון עם תקליט מסתובב וחצוצרה, לחיצה מנגנת/עוצרת */
try{var GX=1.1,GZ=2.25,gg=grp(GX,0,GZ,PI),gon=0,gsp=0,gang=0,gLast=0,rec,gseq=0;
  bx(gg,.36,.7,.3,M(0x5a3418,.6),0,.35,0);bx(gg,.4,.04,.34,M(0x7a4a22,.5),0,.72,0);bx(gg,.12,.02,.02,M(0x222,.5),0,.5,.16);
  cy(gg,.15,.018,M(0x2a2a2a,.5,.3),0,.75,0);rec=cy(gg,.135,.012,M(0x0b0b0b,.3,.3),0,.77,0);cy(rec,.045,1.8,M(0xc03020,.6),0,.7,0);
  cy(gg,.012,.1,M(0xb8923a,.3,.8),-.17,.82,.0);
  bx(gg,.14,.012,.012,M(0xb8923a,.3,.8),-.1,.88,0).rotation.z=-.3;
  var hgm=M(0xd8b04a,.25,.85);cy(gg,.015,.2,hgm,.1,.88,-.08);
  var horn=new T.Mesh(UCONE,hgm);horn.scale.set(.2,.34,.2);horn.position.set(.16,1.08,-.1);horn.rotation.z=-PI/2+.5;gg.add(horn);
  A.push(function(t){if(!near(GX,GZ,7))return;var dt=Math.min(.1,t-gLast);gLast=t;gsp+=((gon?6:0)-gsp)*Math.min(1,dt*3);gang+=gsp*dt;rec.rotation.y=gang;});
  var GN=[392,440,523,440,392,330,392,523];
  hit('h95_gramophone',GX,.9,GZ,.55,function(){gon=gon?0:1;sfx('pick');if(gon){var my=++gseq;for(var i=0;i<8;i++)(function(i){setTimeout(function(){if(gon&&my===gseq)tone(GN[i],GN[i]*.995,.28,'triangle',.03);},i*260);})(i);setTimeout(function(){if(my===gseq)gon=0;},2200);}else gseq++;
    C.toast(gon?['🎶 הגרמופון מנגן ניגון ישן וחרישי. התקליט מסתובב והמחט מרשרשת.','🎶 מישהו סובב את הידית, והסלון התמלא בצליל של פעם.'][rnd(2)]:'🎶 הגרמופון נעצר. התקליט עוד מסתובב קצת מהתנופה.');});
  reg('hall_gramophone','hall');}catch(e){ERR('gramophone',e);}

/* 2. מבוא המגדל: גלגל מזל על בסיס, מסתובב בלחיצה ומכריז על פרס */
try{var WX=1.75,WZ=-10.3,wg=grp(WX,0,WZ,0),wrot=0,wvel=0,wLast=0,WP=['סופגנייה','דמי חנוכה','סביבון','נר נוסף','גבינה','בלון','מתנה','עוד פעם'],WC=['#e8605a','#f0c040','#4aa0e8','#58c058','#c070e0','#f08a30','#40b8b0','#e0e0e0'],wspin=false;
  bx(wg,.4,.05,.3,M(0x4a2f18,.7),0,.025,0);cy(wg,.035,1.3,M(0x7a4a22,.6),0,.7,0);
  var wtex=C.canvasTex(256,256,function(c,w,h){c.translate(w/2,h/2);for(var i=0;i<8;i++){var s=PI/4;c.fillStyle=WC[i];c.beginPath();c.moveTo(0,0);c.arc(0,0,124,i*s,(i+1)*s);c.fill();c.save();c.rotate(i*s+s/2);c.fillStyle='#222';c.font='bold 22px sans-serif';c.textAlign='right';c.textBaseline='middle';c.fillText(WP[i],112,0);c.restore();}c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(0,0,124,0,PI*2);c.stroke();});
  var wdisc=new T.Mesh(new T.CircleGeometry(.4,16),new T.MeshBasicMaterial({map:wtex}));wdisc.position.set(0,1.45,.05);wg.add(wdisc);
  cy(wg,.05,.05,M(0xb8923a,.3,.8),0,1.45,.055).rotation.x=PI/2;
  cn(wg,.035,.1,M(0xd03030,.5),0,1.9,.06,PI,0);
  A.push(function(t){if(!near(WX,WZ,8))return;var dt=Math.min(.1,t-wLast);wLast=t;if(wspin){wrot+=wvel*dt;wvel*=Math.exp(-dt*.7);wdisc.rotation.z=wrot;if(wvel<.12){wspin=false;var th=(((PI/2-wrot)%(PI*2))+PI*2)%(PI*2),idx=Math.floor((((PI*2-th)%(PI*2))/(PI/4)))%8;tone(500,700,.15,'triangle',.04);C.toast('🎡 הגלגל נעצר על: '+WP[idx]+(idx===7?'. סיבוב נוסף כבר מחכה לכם.':'. אין באמת פרס, אבל הכבוד שלכם עלה.'));}else if(((wrot*4/PI)|0)!==wtk){wtk=(wrot*4/PI)|0;tone(900,700,.02,'square',.012);}}});
  var wtk=0;
  hit('h95_wheel',WX,1.45,WZ,.6,function(){if(wspin)return;wvel=9+Math.random()*5;wspin=true;sfx('pick');});
  reg('tower_wheel','tower');}catch(e){ERR('wheel',e);}

/* 3. מרפסת בריכה אדומה: צב קטן; לחיצה מפעילה אותו לצעדים איטיים קדימה ואחורה */
try{var UX=-9.9,UZ=-12.95,ug=grp(UX,0,UZ,0),ub=new T.Group(),uT0=-99,uleg=[],uhead;
  ub.position.y=.05;ug.add(ub);
  var us=M(0x4a7a3a,.8),us2=M(0x7a6a30,.8),us3=M(0x8aa860,.8);
  var shell=sp(ub,.17,.09,.13,us,0,.06,0);sp(ub,.14,.03,.11,us2,0,.01,0);
  for(var ui=0;ui<4;ui++){var lg=sp(ub,.04,.03,.04,us3,(ui%2?.09:-.09),0,(ui<2?.1:-.1));uleg.push(lg);}
  uhead=sp(ub,.045,.04,.04,us3,.2,.07,0);sp(ub,.008,.008,.008,M(0x111111,.4),.235,.085,.025);sp(ub,.008,.008,.008,M(0x111111,.4),.235,.085,-.025);
  A.push(function(t){if(!near(UX,UZ,7))return;var e=t-uT0,w=e>=0&&e<4;var u=w?Math.sin(e/4*PI):0;ub.position.x=u*.45;ub.position.y=.05;for(var i=0;i<4;i++)uleg[i].position.z=(i<2?.1:-.1)+(w?Math.sin(t*5+i*PI/2)*.03:0);uhead.position.x=.2+(w?.03*Math.sin(t*3):.0)-(w?0:Math.sin(t*.8)*.005);});
  hit('h95_turtle',UX+.1,.12,UZ,.45,function(){uT0=NOW;sfx('pick');tone(250,320,.2,'sine',.03);C.toast(['🐢 צב קטן יצא לטיול. הוא יגיע לאן שהוא הולך, כנראה אחרי הארוחה.','🐢 הצב הלך חצי מטר קדימה וחזר. לדבריו, זו הייתה דרך ארוכה.'][rnd(2)]);});
  reg('poolr_turtle','pool_r');}catch(e){ERR('turtle',e);}

/* 4. יציאת הכחולים: קיפוד קטן שמתכדר בלחיצה */
try{var KX=6.0,KZ=-0.3,hg=grp(KX,0,KZ,0.4),hT0=-99,hbody,hhead,hsp=[];
  hbody=new T.Group();hbody.position.y=.12;hg.add(hbody);
  var hm=M(0x6a4a30,.9),hs=M(0x3a2818,.9),hf=M(0xd8b890,.8);
  sp(hbody,.16,.1,.11,hm,0,0,0);
  for(var hi=0;hi<18;hi++){var ha=.35+(hi%9)/8*(PI-.7),nx=-Math.cos(ha)/.16,ny=Math.sin(ha)/.1,nl=Math.sqrt(nx*nx+ny*ny);nx/=nl;ny/=nl;var hz=hi<9?-.045:.045;cn(hbody,.025,.08,hs,Math.cos(ha)*-.16+0,Math.sin(ha)*.1,hz,0,Math.atan2(-nx,ny));}
  hhead=new T.Group();hhead.position.set(.14,-.02,0);hbody.add(hhead);sp(hhead,.07,.055,.055,hf,0,0,0);sp(hhead,.015,.015,.015,M(0x111111,.4),.075,.0,0);sp(hhead,.012,.012,.012,M(0x111111,.4),.04,.02,.03);sp(hhead,.012,.012,.012,M(0x111111,.4),.04,.02,-.03);
  A.push(function(t){if(!near(KX,KZ,7))return;var e=t-hT0,c=e>=0&&e<4?Math.min(1,Math.min(e/.4,(4-e)/.5)):0;hhead.scale.setScalar(1-c*.85);hhead.position.x=.14-c*.12;hbody.scale.set(1-c*.15,1+c*.4,1+c*.2);hbody.position.y=.12+c*.03;hg.position.y=0;});
  hit('h95_hedgehog',KX,.2,KZ,.5,function(){hT0=NOW;sfx('pick');tone(900,300,.2,'square',.015);C.toast(['🦔 קיפוד קטן ליד היציאה. כשנגעתם בו הוא התכדר לכדור קוצים וחיכה שתלכו.','🦔 הקיפוד התקפל לכדור. הוא לא מפחד, הוא פשוט מעדיף להיות לבד כרגע.'][rnd(2)]);});
  reg('exitb_hedgehog','exit_b');}catch(e){ERR('hedgehog',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
