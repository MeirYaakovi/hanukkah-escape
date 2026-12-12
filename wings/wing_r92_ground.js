/* wing_r92_ground: קומת הקרקע, ריצה 92. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r92force כופה, CASTLE.r92games[id]):
   "גלגל הצופן" (archive, צופן הזזה באותיות עבריות), "שרשרת המילים" (pool_r, אות אחרונה פותחת את המילה הבאה)
   + 4 אביזרים: שולחן איפור עם נורות (studio), שעון נוכחות (garage), גרגרי אבק בקרן אור (tower), שממית על הקיר (archive). בלי אורות. */

addWing('r92_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r92_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r92gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function pick(a){return a[rnd(a.length)];}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r92_'+key]=room;C.feats.push('r92:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r92force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR92=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r92games=C.r92games||{};C.r92games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: גלגל הצופן (archive). פענוח צופן הזזה באותיות עבריות ===== */
try{variant('archive','cipher',function(box,done,g){
  var AL='אבגדהוזחטיכלמנסעפצקרשת',N=AL.length;
  var WORDS=['נרות','חנוכה','גבורה','מנורה','לביבה','הדלקה','ברכה','סביבה','שמחה','תפילה'];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔡 גלגל הצופן',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הארכיונאי הזיז כל אות במילה קדימה באותו מספר צעדים באלפבית (אחרי ת חוזרים אל א). סובבו את הגלגל עד שהשורה התחתונה הופכת למילה מחג החנוכה, ואז אשרו.',box);
  var enc=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin:6px 0',null,box);
  var dec=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin:6px 0',null,box);
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);
  var ctl=el('div','display:flex;gap:10px;justify-content:center;align-items:center;margin:8px 0',null,box);
  var bm=el('button',BTN+'width:64px',null,ctl);bm.textContent='▶';bm.setAttribute('aria-label','צעד אחד אחורה');
  var sh=el('div','min-width:92px;text-align:center;font-size:17px;font-weight:bold;direction:rtl',null,ctl);
  var bp=el('button',BTN+'width:64px',null,ctl);bp.textContent='◀';bp.setAttribute('aria-label','צעד אחד קדימה');
  var ok=el('button',BTN+'display:block;margin:10px auto;width:200px;height:52px;background:rgba(255,200,80,.25)',null,box);ok.textContent='פענחתי';
  var W='',K=0,S=0,eb=[],db=[];
  function cell(par,c){return el('div','width:40px;height:48px;border-radius:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:bold',c,par);}
  function setup(){W=pick(WORDS);K=1+rnd(N-1);S=0;enc.textContent='';dec.textContent='';eb=[];db=[];
    for(var i=0;i<W.length;i++){eb.push(cell(enc,AL[(AL.indexOf(W[i])+K)%N]));db.push(cell(dec,'?'));}
    for(var j=0;j<eb.length;j++)eb[j].style.background='rgba(120,180,255,.2)';
    show();}
  function show(){sh.textContent='הזזה: '+S;for(var i=0;i<W.length;i++){var c=eb[i].textContent;db[i].textContent=AL[(AL.indexOf(c)-S+N*2)%N];}}
  bp.onclick=function(){if(g.dead)return;S=(S+1)%N;tone(500,560,.05,'triangle',.04);show();};
  bm.onclick=function(){if(g.dead)return;S=(S+N-1)%N;tone(560,500,.05,'triangle',.04);show();};
  ok.onclick=function(){if(g.won||g.dead||g.busy)return;
    if(S===K){info.textContent='🎉 המילה נפתחה: '+W;sfx('ok');g.busy=1;g.later(function(){g.win('פענחתם את צופן הארכיונאי.');},600);}
    else{info.textContent='השורה התחתונה אינה מילה. המשיכו לסובב.';tone(200,150,.12,'sawtooth',.04);}};
  setup();
  g.solve=function(){if(g.busy)return;S=K;show();ok.onclick();};
});}catch(e){ERR('cipher',e);}

/* ===== משחק 2: שרשרת המילים (pool_r). האות האחרונה של מילה היא האות הראשונה של הבאה ===== */
try{variant('pool_r','chain',function(box,done,g){
  var POOL=['נרות','תפוח','חנוכה','הדלקה','הלל','לביבה','ברכה','הוד','דלת','תמר','רימון','נס','סביבון','שמן','נר','מנורה','אור','רוח','חלה','הר','רגל','לחם','מים','מעוז','זית'];
  var FIN={'ן':'נ','ם':'מ','ך':'כ','ף':'פ','ץ':'צ'};
  function nl(c){return FIN[c]||c;}
  function fst(w){return nl(w[0]);}function lst(w){return nl(w[w.length-1]);}
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔗 שרשרת המילים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','סדרו את כל המילים בשרשרת אחת: האות האחרונה של כל מילה היא האות הראשונה של המילה שאחריה. אפשר להתחיל מכל מילה, ואותיות סופיות נחשבות כרגילות.',box);
  var line=el('div','min-height:34px;margin:8px 0;padding:6px;background:rgba(255,255,255,.07);border-radius:10px;text-align:center;font-size:18px;line-height:1.6',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var grid=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0',null,box);
  var rs=el('button',BTN+'display:block;margin:6px auto;width:150px;height:48px;font-size:15px',null,box);rs.textContent='התחלה מחדש';
  var ws=[],used=[],bs=[];
  function path(ws2){var n=ws2.length,res=null;
    (function dfs(seq,u){if(res)return;if(seq.length===n){res=seq.slice();return;}
      for(var i=0;i<n;i++){if(u[i])continue;if(seq.length&&lst(ws2[seq[seq.length-1]])!==fst(ws2[i]))continue;u[i]=1;seq.push(i);dfs(seq,u);seq.pop();u[i]=0;}})([],[]);
    return res;}
  function gen(){for(var t=0;t<400;t++){var p=POOL.slice().sort(function(){return Math.random()-.5;}).slice(0,6);if(path(p))return p;}
    return ['נר','רוח','חלה','הר','רגל','לחם'];}
  function setup(){ws=gen();used=[];bs=[];grid.textContent='';st.textContent='בחרו מילה ראשונה.';render();
    ws.forEach(function(w,i){var b=el('button',BTN+'min-width:84px;height:52px;padding:0 10px',w,grid);b.onclick=function(){tap(i);};bs.push(b);});render();}
  function render(){line.textContent=used.length?used.map(function(i){return ws[i];}).join('  ←  '):'השרשרת ריקה';
    bs.forEach(function(b,i){var u=used.indexOf(i)>=0;b.disabled=u;b.style.opacity=u?'.3':'1';});}
  function tap(i){if(g.won||g.dead||g.busy)return;if(used.indexOf(i)>=0)return;
    if(used.length&&lst(ws[used[used.length-1]])!==fst(ws[i])){st.textContent='אי אפשר: '+ws[used[used.length-1]]+' מסתיימת ב"'+ws[used[used.length-1]].slice(-1)+'" ו'+ws[i]+' מתחילה ב"'+ws[i][0]+'".';tone(200,150,.1,'sawtooth',.04);return;}
    used.push(i);tone(500+used.length*60,560+used.length*60,.07,'triangle',.05);render();
    if(used.length===ws.length){st.textContent='🎉 כל החוליות מחוברות.';sfx('ok');g.busy=1;g.later(function(){g.win('חיברתם את שרשרת המילים.');},600);}
    else{var rest=ws.map(function(w,j){return j;}).filter(function(j){return used.indexOf(j)<0&&lst(ws[used[used.length-1]])===fst(ws[j]);});
      st.textContent=rest.length?'המשיכו מ"'+ws[i].slice(-1)+'".':'הגעתם למבוי סתום. התחילו מחדש.';}}
  rs.onclick=function(){if(g.busy)return;used=[];st.textContent='בחרו מילה ראשונה.';render();};
  setup();
  g.solve=function(){if(g.busy)return;used=[];var p=path(ws);for(var k=0;k<p.length;k++)tap(p[k]);};
});}catch(e){ERR('chain',e);}

/* ===== אביזרים ===== */

/* 1. חדר ההפקה: שולחן איפור הוליוודי על הקיר המערבי, מראה עם מסגרת נורות. לחיצה: כיבוי, לחיצה נוספת: ריצת נורות */
try{var VX=-3.6,VZ=7.4,vg=grp(VX,0,VZ,PI/2),vb=[],vstate=0,vt0=0;
  var vwood=M(0x5a3a22,.6),vdark=M(0x2a1c12,.6);
  var von=new T.MeshBasicMaterial({color:0xffe2a0}),voff=new T.MeshBasicMaterial({color:0x6b6354});
  bx(vg,1.2,.04,.46,vwood,0,.74,.23);
  bx(vg,.05,.72,.05,vdark,-.55,.36,.06);bx(vg,.05,.72,.05,vdark,.55,.36,.06);bx(vg,.05,.72,.05,vdark,-.55,.36,.4);bx(vg,.05,.72,.05,vdark,.55,.36,.4);
  bx(vg,.42,.12,.38,vwood,0,.66,.23);bx(vg,.03,.03,.01,M(0xc9a24b,.3,.8),0,.66,.43);
  var mt=C.canvasTex(256,200,function(c,w,h){var gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#c9d0d6');gr.addColorStop(.5,'#aab3ba');gr.addColorStop(1,'#d8dde1');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(30,0);c.lineTo(80,0);c.lineTo(20,h);c.lineTo(0,h);c.fill();c.beginPath();c.moveTo(120,0);c.lineTo(135,0);c.lineTo(75,h);c.lineTo(60,h);c.fill();});
  bx(vg,1.0,.82,.03,vdark,0,1.32,.03);
  var mp=new T.Mesh(new T.PlaneGeometry(.92,.74),new T.MeshBasicMaterial({map:mt,color:0xdddddd}));mp.position.set(0,1.32,.05);vg.add(mp);
  var vbp=[];for(var vi=0;vi<4;vi++){vbp.push([-.5,.98+vi*.2]);vbp.push([.5,.98+vi*.2]);}for(var vj=0;vj<4;vj++)vbp.push([-.3+vj*.2,1.76]);
  vbp.forEach(function(q){var b=new T.Mesh(US,von);b.scale.set(.026,.026,.026);b.position.set(q[0],q[1],.07);vg.add(b);vb.push(b);});
  /* שרשרת הנורות מסודרת בהיקף: עמודה שמאל למעלה, עליון, עמודה ימין למטה */
  var vorder=[0,2,4,6,8,9,10,11,7,5,3,1];
  bx(vg,.07,.03,.06,M(0xe8e4dc,.5),-.4,.775,.2);cy(vg,.04,.07,M(0xcfa86a,.3,.2),-.2,.8,.3);
  var vglass=new T.MeshStandardMaterial({color:0xb87a3a,roughness:.1,transparent:true,opacity:.75});cy(vg,.03,.1,vglass,.2,.83,.28);cy(vg,.012,.03,M(0x222222,.4),.2,.9,.28);
  cy(vg,.05,.09,M(0xc8c0b0,.7),.4,.825,.18);for(var vk=0;vk<4;vk++){var br=bx(vg,.01,.1,.01,M(0x333333,.8),.385+vk*.01,.92,.18);br.rotation.z=(vk-1.5)*.15;}
  cy(vg,.18,.04,M(0x8a2a2a,.9),0,.43,.76);cy(vg,.17,.02,vwood,0,.47,.76);[[.12,.12],[-.12,.12],[.12,-.12],[-.12,-.12]].forEach(function(q){cy(vg,.012,.42,vdark,q[0]*1.1,.21,.76+q[1]*1.1);});
  var vkey='';
  A.push(function(t){if(!near(VX,VZ,7))return;if(vstate===2&&t-vt0>3.2)vstate=0;var st=vstate,k=st===2?Math.floor((t-vt0)*10):0,key=st+'_'+k;if(key===vkey)return;vkey=key;
    for(var i=0;i<12;i++){var on=st===0?true:st===1?false:(((k-i)%4)+4)%4===0;vb[vorder[i]].material=on?von:voff;}});
  hit('h92_vanity',VX+.3,1.3,VZ,.8,function(){vstate=(vstate===0?1:vstate===1?2:0);if(vstate===2)vt0=NOW;vkey='';
    sfx('pick');tone(vstate===1?900:1200,vstate===1?500:1600,.08,'square',.03);
    C.toast(vstate===1?'💡 המתג מקליק, כל הנורות כבות. המראה הופכת לזכוכית אפורה.':vstate===2?'💡 הנורות רצות סביב המסגרת כמו בהקרנת בכורה, ואז חוזרות לדלוק.':'💡 הנורות דולקות באור חם. שולחן איפור כזה עומד בכל חדר הלבשה של תיאטרון.');});
  reg('studio_vanity','studio');}catch(e){ERR('vanity',e);}

/* 2. מוסך: שעון נוכחות על הקיר הדרומי. לחיצה: הכרטיס נדחס פנימה, חותמת בצליל מכני ומציגה שעה אמיתית */
try{var CX=7.25,CZ=10.6,cg=grp(CX,0,CZ,PI),ccan=null,cctx=null,ctex,cpunch=-9,clast=0,ccard;
  var cmet=M(0x7d8479,.45,.5);
  bx(cg,.28,.4,.11,cmet,0,1.45,.055);bx(cg,.3,.03,.13,M(0x5a6056,.5,.5),0,1.66,.06);bx(cg,.3,.03,.13,M(0x5a6056,.5,.5),0,1.24,.06);
  ccan=document.createElement('canvas');ccan.width=192;ccan.height=96;cctx=ccan.getContext('2d');ctex=new T.CanvasTexture(ccan);
  function cdraw(txt){cctx.fillStyle='#14201a';cctx.fillRect(0,0,192,96);cctx.fillStyle='#7dff9a';cctx.font='bold 54px monospace';cctx.textAlign='center';cctx.textBaseline='middle';cctx.fillText(txt,96,42);cctx.font='bold 16px sans-serif';cctx.fillStyle='#4fbf68';cctx.fillText('כניסה / יציאה',96,80);ctex.needsUpdate=true;}
  function cnow(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
  cdraw(cnow());
  var cpan=new T.Mesh(new T.PlaneGeometry(.2,.1),new T.MeshBasicMaterial({map:ctex}));cpan.position.set(0,1.56,.115);cg.add(cpan);
  var cplate=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#e8e2d0';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font='bold 36px sans-serif';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('שעון נוכחות',w/2,h/2);});
  var cpl=new T.Mesh(new T.PlaneGeometry(.2,.05),new T.MeshBasicMaterial({map:cplate}));cpl.position.set(0,1.46,.115);cg.add(cpl);
  bx(cg,.14,.018,.04,M(0x0a0a0a,.9),0,1.36,.12);
  ccard=bx(cg,.07,.16,.004,M(0xe9dfc4,.9),0,1.45,.1);ccard.visible=false;
  bx(cg,.3,.02,.07,cmet,-.36,1.28,.04);bx(cg,.3,.2,.01,M(0x5a6056,.6),-.36,1.38,.01);
  for(var cq=0;cq<4;cq++)bx(cg,.07,.12,.004,M(cq%2?0xe9dfc4:0xd9cfa8,.9),-.45+cq*.06,1.35,.045);
  cy(cg,.012,.012,M(0xd62828,.4),.1,1.62,.115).rotation.x=PI/2;
  A.push(function(t){if(!near(CX,CZ,7))return;var e=t-cpunch;
    if(e>=0&&e<1.0){ccard.visible=true;ccard.position.y=1.45-.06*(e<.3?e/.3:e<.6?1:1-(e-.6)/.4);cg.position.x=CX+(e>.3&&e<.4?(Math.floor(e*100)%2?.004:-.004):0);}
    else if(ccard.visible){ccard.visible=false;cg.position.x=CX;}
    if(t-clast>2&&e>1.2){clast=t;var s=cnow();if(cctx.__s!==s){cctx.__s=s;cdraw(s);}}});
  hit('h92_timeclock',CX,1.45,CZ-.3,.7,function(){cpunch=NOW;cdraw(cnow());tone(110,60,.12,'square',.07);setTimeout(function(){tone(2400,1200,.04,'square',.03);},180);setTimeout(function(){tone(600,380,.12,'triangle',.04);},330);
    var d=new Date();C.toast(pick(['🕒 קליק-טראנק. הכרטיס נחתם: '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+'. המוסך רושם כניסה, אבל אף אחד לא רשם יציאה.','🕒 החותמת קפצה על הכרטיס. אם הטירה הייתה משלמת שכר שעתי, הייתם כבר מרוויחים יפה.','🕒 שעון נוכחות מכני, כזה שהיה תלוי בכל מוסך. הכרטיס נדחס פנימה ויצא עם חותמת טרייה.']));});
  reg('garage_timeclock','garage');}catch(e){ERR('timeclock',e);}

/* 3. מבוא המגדל: גרגרי אבק מרחפים בקרן האור ליד החלון המזרחי. לחיצה: משב אוויר מערבל אותם */
try{var DNx=2.0,DNz=-8.4,DN=70,dgeo=new T.BufferGeometry(),dpos=new Float32Array(DN*3),dbase=[],dgust=0,dlast=0;
  var dtx=C.canvasTex(32,32,function(c,w,h){var gr=c.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,245,220,1)');gr.addColorStop(1,'rgba(255,245,220,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);});
  for(var di=0;di<DN;di++){dbase.push([DNx+(Math.random()-.5)*2.2,.5+Math.random()*2.3,DNz+(Math.random()-.5)*2.6,Math.random()*6.28,.3+Math.random()*.7]);}
  dgeo.setAttribute('position',new T.BufferAttribute(dpos,3));
  var dpts=new T.Points(dgeo,new T.PointsMaterial({map:dtx,size:.045,transparent:true,opacity:.7,depthWrite:false,sizeAttenuation:true,color:0xfff0cc}));
  dpts.frustumCulled=false;dpts.userData.r92gr=1;dpts.userData.keep=true;scene.add(dpts);
  function dstep(t){for(var i=0;i<DN;i++){var b=dbase[i],k=b[3]+t*.25*b[4],g=dgust;
    dpos[i*3]=b[0]+Math.sin(k)*.25+g*Math.sin(t*5+i)*.5;dpos[i*3+1]=b[1]+Math.sin(k*.7+i)*.18+g*.3*Math.sin(t*4+i*2);dpos[i*3+2]=b[2]+Math.cos(k*.9)*.25+g*Math.cos(t*5+i)*.5;}
    dgeo.attributes.position.needsUpdate=true;}
  dstep(0);
  A.push(function(t){if(!near(DNx,DNz,6))return;dgust=Math.max(0,dgust-.012);dpts.visible=true;if(dgust>0||t-dlast>.05){dlast=t;dstep(t);}});
  hit('h92_dust',DNx-.1,1.9,DNz-.2,.5,function(){dgust=1;sfx('pick');tone(180,90,.5,'sine',.02);
    C.toast(pick(['✨ גרגרי אבק בקרן האור מהחלון. נשיפה קלה וכולם מסתחררים, ואז שוקעים לאט.','✨ אבק ישן של טירה. בכל קרן שמש הוא נראה כמו כוכבים קטנים שמרחפים בלי סוף.','✨ מצפים רגע שהאוויר יירגע, והגרגרים חוזרים לצוף במסלולים איטיים.']));});
  reg('tower_dust','tower');}catch(e){ERR('dust',e);}

/* 4. ארכיון: שממית על הקיר המערבי. זנב מתנדנד, לחיצה: נמלטת במהירות לאורך הקיר ושבה לאט */
try{var GX=-13.02,GZ=9.2,GY=1.75,gg=grp(GX,GY,GZ,PI/2),gk=new T.Group(),gt0=-99,gtail=[],glegs=[];
  gg.add(gk);
  var gsk=M(0xc7b496,.8),gdk=M(0x8a7458,.85),geye=M(0x111111,.3);
  sp(gk,.05,.014,.011,gsk,0,0,.012);var gh=sp(gk,.026,.012,.01,gsk,.065,0,.011);
  sp(gk,.004,.004,.004,geye,.072,.008,.019);sp(gk,.004,.004,.004,geye,.072,-.008,.019);
  [[.01,.004],[-.012,-.004],[.025,.0]].forEach(function(q){sp(gk,.007,.005,.003,gdk,q[0],q[1],.022);});
  var gtl=[[-.07,.011],[-.105,.008],[-.135,.005],[-.16,.003]];
  gtl.forEach(function(q,i){var s=sp(gk,.02,q[1],q[1],gsk,q[0],0,.01);gtail.push(s);});
  for(var gq=0;gq<4;gq++){var gxs=gq<2?.035:-.03,gsd=gq%2?1:-1;var up=new T.Group();up.position.set(gxs,gsd*.012,.01);gk.add(up);
    bx(up,.006,.026,.004,gsk,0,gsd*.012,0);bx(up,.02,.004,.004,gsk,gq<2?.008:-.008,gsd*.026,0);glegs.push([up,gsd,gq]);}
  A.push(function(t){if(!near(GX,GZ,8))return;var e=t-gt0,x=0,sp2=0;
    if(e>=0&&e<.5){x=(e/.5)*.9;sp2=1;}else if(e>=.5&&e<5.5){x=.9;}else if(e>=5.5&&e<11.5){x=.9*(1-(e-5.5)/6);sp2=.25;}
    gk.position.x=x;gk.position.y=Math.sin(t*.7)*.002+(sp2?Math.sin(t*20)*.003:0);
    var sw=Math.sin(t*(sp2?18:1.6))*(sp2?.5:.2);for(var i=0;i<gtail.length;i++)gtail[i].position.y=Math.sin(sw+i*.5)*.012*i*(sp2?1.5:1);
    gh.rotation.z=Math.sin(t*.9)*.15;gh.position.y=Math.sin(t*.9)*.004;
    for(var j=0;j<glegs.length;j++)glegs[j][0].rotation.z=sp2?Math.sin(t*22+glegs[j][2]*1.6)*.7:0;});
  hit('h92_gecko',GX+.12,GY,GZ-.1,.55,function(){gt0=NOW;sfx('pick');tone(2400,3200,.05,'sine',.02);setTimeout(function(){tone(2800,3500,.04,'sine',.02);},90);
    C.toast(pick(['🦎 שממית בצבע חול. היא נמלטה לאורך הקיר בקפיצות קצרות ונעצרה בלי תנועה. הזנב עוד רועד.','🦎 שממית בית רגילה, כזו שאוכלת יתושים בלילה. הכפות הרחבות נצמדות לטיח כמו מאוורר קטן.','🦎 הרגע ניסיתם לתפוס שממית על קיר. היא קפאה במקום וחוזרת לאט רק כשהחדר שוב שקט.']));});
  reg('archive_gecko','archive');}catch(e){ERR('gecko',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
