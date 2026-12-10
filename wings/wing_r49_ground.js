/* wing_r49_ground: קומת הקרקע, ריצה 49. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r49force כופה):
   "חידת הסכומים" (exit_r) ו"ערימת הסופגניות" (hall) + 4 אביזרים (archive, garage, pool_b, exit_b). בלי אורות, גאומטריות משותפות. */
addWing('r49_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r49_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r49=1;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r49_'+key]=room;C.feats.push('r49:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r49force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR49=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r49games=C.r49games||{};C.r49games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: חידת הסכומים (exit_r). רשת 3x3, כל תא 1-3, סכומי שורות ועמודות ===== */
try{variant('exit_r','sumgrid',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔢 חידת הסכומים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','בכל תא מספר בין 1 ל-3 (לחיצה מחליפה). סכום כל שורה וכל עמודה צריך להתאים למספר שבשוליים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var sol=[],cur=[],i,j;
  for(i=0;i<9;i++){sol.push(1+rnd(3));cur.push(1);}
  var rs=[],cs=[];for(i=0;i<3;i++){rs.push(sol[i*3]+sol[i*3+1]+sol[i*3+2]);cs.push(sol[i]+sol[i+3]+sol[i+6]);}
  if(cur.every(function(v,k){return v===sol[k];})){sol[0]=2;rs[0]++;cs[0]++;}
  var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr;margin:0 auto',null,box),cells=[],rl=[],cl=[];
  function chk(){var ok=true,r,c;for(r=0;r<3;r++){var s=cur[r*3]+cur[r*3+1]+cur[r*3+2];rl[r].style.background=s===rs[r]?'rgba(80,200,110,.5)':'rgba(255,255,255,.1)';if(s!==rs[r])ok=false;}
    for(c=0;c<3;c++){var s2=cur[c]+cur[c+3]+cur[c+6];cl[c].style.background=s2===cs[c]?'rgba(80,200,110,.5)':'rgba(255,255,255,.1)';if(s2!==cs[c])ok=false;}
    if(ok&&!g.won){st.textContent='🎉 כל הסכומים מתאימים';sfx('ok');g.later(function(){g.win('פתרתם את חידת הסכומים ביציאת האדומים.');},400);}else if(!ok)st.textContent='';}
  for(i=0;i<3;i++){for(j=0;j<3;j++)(function(k){var b=el('button',BTN+'height:56px;width:56px;font-size:22px;font-weight:bold',null,grid);b.textContent=cur[k];cells.push(b);b.setAttribute('aria-label','תא '+(k+1));
      b.onclick=function(){if(g.won||g.dead)return;cur[k]=cur[k]%3+1;b.textContent=cur[k];tone(300+cur[k]*80,320+cur[k]*80,.06,'triangle',.04);chk();};})(i*3+j);
    var r=el('div','height:56px;width:56px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;border-radius:12px;color:#ffe9b0',rs[i],grid);rl.push(r);}
  for(j=0;j<3;j++)cl.push(el('div','height:48px;width:56px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;border-radius:12px;color:#ffe9b0',cs[j],grid));
  chk();
  g.solve=function(){for(var k=0;k<9&&!g.won;k++){while(cur[k]!==sol[k])cells[k].onclick();}};
});}catch(e){ERR('sumgrid',e);}



/* 2. מוסך: ארגז כלים אדום פתוח עם מכסה שנפתח ונסגר */
try{var KX=11.8,KZ=8.1,kg=grp(KX,0,KZ,-PI/2),kl=new T.Group(),kt=0,kk=0;
  bx(kg,.7,.28,.34,M(0xb02a22,.5,.3),0,.14,0);bx(kg,.62,.02,.28,M(0x221111,.9),0,.285,0);bx(kg,.3,.03,.03,M(0x888890,.3,.8),0,.36,0);
  bx(kg,.02,.1,.02,M(0x888890,.3,.8),-.14,.32,0);bx(kg,.02,.1,.02,M(0x888890,.3,.8),.14,.32,0);
  kl.position.set(0,.28,-.17);kg.add(kl);bx(kl,.7,.025,.34,M(0xc93228,.5,.3),0,0,.17);kl.rotation.x=-1.4;
  A.push(function(t){if(!near(KX,KZ,7))return;if(kt>0){kt=Math.max(0,kt-.016);kl.rotation.x=-1.4+Math.sin((1-kt/1.2)*PI)*1.3;}});
  hit('h49_toolbox',KX-.2,.5,KZ,.55,function(){kt=1.2;sfx('pick');tone(180,120,.25,'square',.03);C.toast(['🧰 ארגז כלים אדום. המכסה נטרק, ובפנים רק ברגים בלי ברגים.','🧰 כל הכלים מסודרים, חוץ מזה שחסר מפתח ברגים. הוא כנראה תלוי על הלוח.'][rnd(2)]);});
  reg('garage_toolbox','garage');}catch(e){ERR('toolbox',e);}


/* 4. יציאת כחולים: תיבת דואר עם דגל שמתרומם ומתיישר */
try{var EX=4.85,EZ=-0.15,eg=grp(EX,0,EZ,PI/2),ef=new T.Group(),et=0;
  cy(eg,.05,1.0,M(0x5a3a1e,.6),0,.5,0);bx(eg,.34,.24,.5,M(0x2c6fbf,.5,.2),0,1.12,0);sp(eg,.17,.12,.25,M(0x2c6fbf,.5,.2),0,1.24,0).scale.y=.1;
  bx(eg,.02,.06,.2,M(0x111111,.9),0,1.15,.251);
  ef.position.set(.18,1.15,.1);eg.add(ef);bx(ef,.015,.2,.015,M(0xeeeeee,.6),0,.1,0);bx(ef,.015,.07,.1,M(0xe0463a,.5),0,.2,.045);ef.rotation.z=0;
  A.push(function(t){if(!near(EX,EZ,7))return;if(et>0){et=Math.max(0,et-.016);ef.rotation.z=-Math.sin(Math.min(1,(1.5-et)*2)*PI/2)*1.4*(et>.5?1:et*2);}else ef.rotation.z=0;});
  hit('h49_mailbox',EX+.1,1.1,EZ,.55,function(){et=1.5;sfx('pick');tone(700,500,.2,'triangle',.04);C.toast(['📮 תיבת דואר כחולה. הדגל קפץ למעלה, אבל אין בפנים אלא פרסומות.','📮 מישהו שלח מכתב לצוות הכחול. אף אחד לא יודע מי.'][rnd(2)]);});
  reg('exitb_mailbox','exit_b');}catch(e){ERR('mailbox',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
