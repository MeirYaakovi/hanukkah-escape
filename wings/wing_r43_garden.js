/* wing_r43_garden: ריצה 40 - הגן. 2 משחקי חדר (g_orchard קליעה לסל, g_veg חידת הערוגות; 50/50 מול הקיים, CASTLE.r43force כופה) + 4 עצמים (קיפוד (g_orchard), צב (g_veg), ארנב (g_stable), אמבט ציפורים (g_green)). */
addWing('r43_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r43=1;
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
function F40(key,room){C.feat=C.feat||{};C.feat['garden_r43_'+key]=room;C.feats=C.feats||[];C.feats.push('r43:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r43force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR43=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F40('game_'+key,id);
}

/* משחק 1. g_orchard: "קליעה לסל" - בוחרים זווית וכוח, זורקים תפוח אל הסל. 3 סלים במרחקים שונים */
variant('g_orchard','basket-cannon',function(box,g){
  var rounds=3,done=0,D=0,sol=null,W=300,H=130,SC=2.8;
  head(box,'🍎 קליעה לסל','בחרו זווית וכוח וזרקו תפוח אל הסל. ככל שהכוח גדול יותר התפוח עף רחוק יותר, וזווית של כ-45 מעלות מגיעה הכי רחוק. צריך לקלוע '+rounds+' סלים.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var cv=el('canvas','display:block;margin:6px auto;background:#9ad0f0;border-radius:10px;max-width:100%',null,box);cv.width=W;cv.height=H;var cx=cv.getContext('2d');
  function sl(lbl,mn,mx,v){var w=el('div','display:flex;align-items:center;gap:8px;direction:rtl;margin:4px 6px',null,box);var l=el('span','min-width:96px;font-size:15px',lbl,w);var r=el('input','flex:1;min-width:0;height:48px;touch-action:manipulation',null,w);r.type='range';r.min=mn;r.max=mx;r.step=1;r.value=v;return {r:r,l:l,lbl:lbl};}
  var sa=sl('זווית',15,75,45),sp=sl('כוח',30,100,60);
  function lab(){sa.l.textContent='זווית '+sa.r.value+'°';sp.l.textContent='כוח '+sp.r.value;}
  sa.r.oninput=sp.r.oninput=lab;lab();
  var go=el('button',BT+'display:block;margin:8px auto;min-height:48px;padding:8px 26px;font-size:17px;background:#b8561e','🍎 זרקו!',box);
  function rng(a,p){return p*p*Math.sin(2*a*PI/180)/100;}
  function newRound(){var a=25+Math.floor(Math.random()*41),p=50+Math.floor(Math.random()*51);D=rng(a,p);sol={a:a,p:p};if(D<25||D>96)return newRound();}
  function draw(tr){cx.clearRect(0,0,W,H);cx.fillStyle='#6aae4a';cx.fillRect(0,H-14,W,14);cx.fillStyle='#8a5a30';cx.fillRect(8,H-24,14,10);
    var bx=D*SC+10;cx.fillStyle='#c8883a';cx.fillRect(bx-12,H-30,24,16);cx.fillStyle='#8a5a30';cx.fillRect(bx-12,H-30,24,4);
    if(tr){cx.fillStyle='#d82a2a';tr.forEach(function(q){cx.beginPath();cx.arc(q[0],q[1],3,0,7);cx.fill();});}}
  function sh(sync){if(g.won)return;var a=+sa.r.value,p=+sp.r.value,R=rng(a,p),pts=[],th=a*PI/180;
    pts=[];for(var j=0;j<=24;j++){var k=R*j/24,h=Math.tan(th)*k*(1-k/R);pts.push([10+k*SC,H-18-h*SC*.7]);}
    draw(pts);
    if(Math.abs(R-D)<=3.5){done++;C.sfx('ok');if(done>=rounds){var m='שלושה סלים מלאים! הפרדס מוחא כפיים והתפוחים שמחים.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));return;}
      st.textContent='קלעתם! סל '+done+' מתוך '+rounds+'. הסל זז למרחק חדש.';newRound();g.tm.push(setTimeout(function(){draw();},sync?0:700));}
    else{C.sfx('bad');st.textContent=R<D?'קצר מדי. הוסיפו כוח או כוונו קרוב יותר ל-45 מעלות.':'ארוך מדי. הורידו כוח או שנו זווית.';}}
  go.onclick=function(){sh();};
  newRound();draw();
  g.solve=function(){for(var i=0;i<rounds+1&&!g.won;i++){sa.r.value=sol.a;sp.r.value=sol.p;lab();sh(true);}};
});

/* משחק 2. g_veg: "חידת הערוגות" - ארבעה ירקות בארבע ערוגות לפי רמזי היגיון */
variant('g_veg','bed-logic',function(box,g){
  var AN=['🥕 גזר','🍅 עגבניה','🥦 ברוקולי','🌽 תירס'],NA=['הגזר','העגבניה','הברוקולי','התירס'],PM=[];
  (function p(a,r){if(!r.length){PM.push(a);return;}r.forEach(function(x,i){p(a.concat([x]),r.filter(function(_,j){return j!==i;}));});})([],[0,1,2,3]);
  var sol=PM[Math.floor(Math.random()*24)],cl=[];
  function ok(c,s){if(c.t==='at')return s[c.a]===c.k;if(c.t==='not')return s[c.a]!==c.k;if(c.t==='lt')return s[c.a]<s[c.b];if(c.t==='adj')return Math.abs(s[c.a]-s[c.b])===1;return Math.abs(s[c.a]-s[c.b])>1;}
  function txt(c){if(c.t==='at')return NA[c.a]+' בערוגה '+(c.k+1);if(c.t==='not')return NA[c.a]+' לא בערוגה '+(c.k+1);if(c.t==='lt')return 'מספר הערוגה של '+NA[c.a]+' קטן ממספר הערוגה של '+NA[c.b];if(c.t==='adj')return NA[c.a]+' ו'+NA[c.b]+' בערוגות סמוכות';return NA[c.a]+' ו'+NA[c.b]+' לא בערוגות סמוכות';}
  function cnt(cs){return PM.filter(function(s){return cs.every(function(c){return ok(c,s);});}).length;}
  var all=[];for(var a=0;a<4;a++){for(var k=0;k<4;k++){all.push({t:'at',a:a,k:k});all.push({t:'not',a:a,k:k});}for(var b=0;b<4;b++)if(b!==a){all.push({t:'lt',a:a,b:b});if(b>a){all.push({t:'adj',a:a,b:b});all.push({t:'nadj',a:a,b:b});}}}
  all=all.filter(function(c){return ok(c,sol)&&c.t!=='at';}).sort(function(){return Math.random()-.5;});
  for(var i=0;i<all.length&&cnt(cl)>1;i++){if(cnt(cl.concat([all[i]]))<cnt(cl))cl.push(all[i]);}
  for(var q=cl.length-1;q>=0;q--){var t2=cl.slice();t2.splice(q,1);if(cnt(t2)===1)cl=t2;}
  var cur=[-1,-1,-1,-1];
  head(box,'🥕 חידת הערוגות','ארבעה ירקות, ארבע ערוגות. שתלו כל ירק בערוגה אחרת לפי הרמזים. לחצו על מספר הערוגה בשורת הירק.');
  var lg=el('div','direction:rtl;font-size:15px;line-height:1.5;margin:4px 8px',null,box);cl.forEach(function(c){el('div','background:#3a2a1a;border-radius:8px;padding:4px 8px;margin:3px 0','• '+txt(c),lg);});
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl;margin-top:6px',null,box);
  var gr=el('div','display:grid;grid-template-columns:84px repeat(4,50px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
  el('div','',null,gr);for(var h=1;h<=4;h++)el('div','text-align:center;font-size:14px;opacity:.8','ערוגה '+h,gr);
  function paint(){bs.forEach(function(r,a){r.forEach(function(b,k){b.style.background=cur[a]===k?'#b8561e':'#2f5a2a';b.textContent=cur[a]===k?AN[a].split(' ')[0]:'';});});}
  for(var a2=0;a2<4;a2++)(function(a){el('div','font-size:14px;display:flex;align-items:center;justify-content:flex-end;direction:rtl',AN[a],gr);bs[a]=[];
    for(var k=0;k<4;k++)(function(k){var b=el('button',BT+'width:50px;height:48px;font-size:24px;background:#2f5a2a;',null,gr);bs[a].push(b);b.onclick=function(){if(g.won)return;cur[a]=cur[a]===k?-1:k;paint();chk();};})(k);})(a2);
  paint();
  function chk(sync){if(cur.indexOf(-1)>=0){st.textContent='';return;}
    var used={};cur.forEach(function(x){used[x]=1;});if(Object.keys(used).length<4){st.textContent='שני ירקות באותה ערוגה. כל ירק צריך ערוגה משלו.';return;}
    if(cl.every(function(c){return ok(c,cur);})){var m='כל הירקות בערוגות! הדחליל מהנהן בגאווה והעורבים מתייאשים.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));}
    else{C.sfx('bad');st.textContent='עוד לא. אחד הרמזים לא מתקיים.';}}
  g.solve=function(){cur=sol.slice();paint();chk(true);};
});

/* 3. g_orchard: קיפוד בין עלים; מרחרח, ובלחיצה מתכדר לכדור */
(function(){
  var X=28.6,Z=9.5,g=G(X,0,Z,.7),bd=M(0x6a4a30,.95),sp=M(0x3a2a1a,.95),fc=M(0xd8b890,.9),bk=M(0x111111,.5),lf=M(0xb8741e,.9);
  var body=new T.Group();body.position.y=.12;g.add(body);El(body,.2,.12,.13,bd,0,0,0);
  for(var i=0;i<7;i++){var c=Cn(body,.03,.1,sp,-.14+i*.045,.1+Math.sin(i/6*PI)*.03,(i%2?.04:-.04));c.rotation.z=.4-i*.1;}
  var hd=new T.Group();hd.position.set(.2,-.02,0);body.add(hd);El(hd,.08,.06,.06,fc,.02,0,0);El(hd,.015,.015,.015,bk,.1,0,0);El(hd,.012,.012,.012,bk,.05,.03,.04);El(hd,.012,.012,.012,bk,.05,.03,-.04);
  El(g,.12,.01,.1,lf,-.1,.01,.2);El(g,.1,.01,.08,lf,.3,.01,-.2);
  var k0=0;
  C.items.g43_hedgehog=function(){k0=gt+3;C.sfx('chat');C.toast('🦔 הקיפוד מתכדר לכדור קוצני. הוא מבקש שתעדכנו אותו כשהמשימה הבאה תסתיים.');tone(300,.15,'sine',.03);tone(240,.2,'sine',.03,.15);};
  hit('g43_hedgehog',X,.18,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3);hd.position.x=.2-(q>0?.12:0);hd.rotation.z=q>0?-.3:Math.sin(t*5)*.08;body.scale.set(1,1+(q>0?.25:0),1+(q>0?.1:0));body.position.y=.12+(q>0?.03:0);});
  F40('hedgehog','g_orchard');
})();

/* 4. g_veg: צב שזוחל לאט במעגל; בלחיצה מכנס ראש */
(function(){
  var CX=30.2,CZ=-3.2,g=G(CX,0,CZ,0),sh=M(0x5a7a32,.8),dk=M(0x3a5a22,.85),sk=M(0x9aa862,.85),bk=M(0x111111,.5),tt=new T.Group();g.add(tt);
  var dome=El(tt,.22,.13,.18,sh,0,.14,0);for(var i=0;i<5;i++)El(tt,.05,.02,.05,dk,(i-2)*.07,.26-Math.abs(i-2)*.02,(i%2?.04:-.04));
  Cy(tt,.04,.04,sk,.12,.05,.1);Cy(tt,.04,.04,sk,.12,.05,-.1);Cy(tt,.04,.04,sk,-.12,.05,.1);Cy(tt,.04,.04,sk,-.12,.05,-.1);
  var hd=new T.Group();hd.position.set(.2,.12,0);tt.add(hd);El(hd,.07,.05,.05,sk,.04,0,0);El(hd,.012,.012,.012,bk,.09,.02,.03);El(hd,.012,.012,.012,bk,.09,.02,-.03);
  var k0=0,ang=0,lt=0;
  C.items.g43_tortoise=function(){k0=gt+3;C.sfx('chat');C.toast('🐢 הצב מכניס את הראש פנימה ומחכה שהאיום יעבור. האיום הוא אתם, והוא מתחיל להבין.');tone(220,.2,'sine',.03);tone(180,.25,'sine',.03,.2);};
  var h=hit('g43_tortoise',CX+.6,.2,CZ,.45);
  anim(function(t){var dt=Math.min(.1,t-lt);lt=t;var q=Math.max(0,(k0-t)/3);if(q<=0)ang+=dt*.22;var x=Math.cos(ang)*.42,z=Math.sin(ang)*.42;tt.position.set(x,0,z);tt.rotation.y=-ang-PI/2;hd.scale.setScalar(q>0?.25:1);hd.position.x=q>0?.1:.2+Math.sin(t*1.5)*.02;tt.rotation.z=Math.sin(t*2)*.02;h.position.set(CX+x,.2,CZ+z);});
  F40('tortoise','g_veg');
})();

/* 5. g_stable: ארנב שמכרסם גזר; לחיצה: קפיצה והזזת אוזניים */
(function(){
  var X=36.4,Z=31.6,g=G(X,0,Z,-.9),fr=M(0xd8d0c0,.95),pk=M(0xe8a8a0,.9),bk=M(0x111111,.5),or=M(0xe8741e,.7),gn=M(0x3a8a3a,.8);
  var rb=new T.Group();g.add(rb);El(rb,.16,.11,.1,fr,0,.13,0);El(rb,.04,.04,.04,fr,-.16,.15,0);
  var hd=new T.Group();hd.position.set(.15,.22,0);rb.add(hd);El(hd,.07,.06,.055,fr,0,0,0);El(hd,.012,.012,.012,bk,.05,.015,.04);El(hd,.012,.012,.012,bk,.05,.015,-.04);El(hd,.012,.01,.012,pk,.07,-.005,0);
  var e1=El(hd,.02,.1,.012,fr,-.02,.12,.03),e2=El(hd,.02,.1,.012,fr,-.02,.12,-.03);El(hd,.01,.07,.008,pk,-.02,.12,.035);
  var cr=new T.Group();cr.position.set(.26,.12,0);rb.add(cr);Cn(cr,.025,.12,or,0,0,0).rotation.z=-PI/2;El(cr,.02,.03,.02,gn,-.07,0,0);
  var k0=0;
  C.items.g43_rabbit=function(){k0=gt+3;C.sfx('chat');C.toast('🐇 הארנב קופץ, מניף אוזניים ובורח עם הגזר. תוך שנייה הוא חוזר, כי שכח את הגזר השני.');tone(500,.06,'triangle',.03);tone(700,.08,'triangle',.03,.1);tone(900,.08,'triangle',.03,.2);};
  hit('g43_rabbit',X,.25,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3);hd.rotation.z=q>0?0:Math.abs(Math.sin(t*6))*.25;hd.position.y=.22+(q>0?.02:0);e1.rotation.z=Math.sin(t*1.3)*.1+(q>0?Math.sin(t*14)*.3:0);e2.rotation.z=Math.sin(t*1.1)*.1+(q>0?-Math.sin(t*14)*.3:0);rb.position.y=q>0?Math.abs(Math.sin(t*8))*.18*q:0;});
  F40('rabbit','g_stable');
})();

/* 6. g_green: אמבט ציפורים מאבן עם ציפור שמתיזה מים */
(function(){
  var X=19.4,Z=31.2,g=G(X,0,Z,0),st=M(0x9a9a92,.9),wt=M(0x6ab4e8,.15),bl=M(0x3a6ac8,.7),or=M(0xf0a020,.6),wh=M(0xf4f4f0,.8),bk=M(0x111111,.5);
  Cy(g,.2,.06,st,0,.03,0);Cy(g,.07,.55,st,0,.33,0);Cy(g,.3,.06,st,0,.64,0);Cy(g,.26,.03,st,0,.68,0);var w=Cy(g,.24,.01,wt,0,.7,0);
  var rp=new T.Mesh(new T.RingGeometry(.9,1,16),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}));rp.rotation.x=-PI/2;rp.position.y=.715;g.add(rp);
  var bd=new T.Group();bd.position.set(.14,.74,0);g.add(bd);El(bd,.05,.04,.035,bl,0,.03,0);El(bd,.03,.03,.03,bl,.05,.07,0);Cn(bd,.01,.03,or,.09,.07,0).rotation.z=-PI/2;El(bd,.04,.012,.03,wh,0,.02,0);El(bd,.008,.008,.008,bk,.07,.08,.02);
  var ds=[];for(var i=0;i<4;i++)ds.push(El(g,.012,.016,.012,wt,0,.8,0));
  var k0=0;
  C.items.g43_birdbath=function(){k0=gt+3;C.sfx('chat');C.toast('🐦 הציפור מתיזה מים לכל עבר ומתנהגת כאילו זה בכלל לא היה מתוכנן. הטיפות מלאות הבעת ביטחון.');for(var i=0;i<4;i++)tone(1000+i*200,.05,'sine',.02,i*.07);};
  hit('g43_birdbath',X,.8,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);bd.rotation.z=q>0?Math.sin(t*16)*.25:Math.max(0,Math.sin(t*1.1))*.2;bd.position.y=.74+(q>0?Math.abs(Math.sin(t*10))*.02:0);var u=(t*.5)%1;rp.scale.setScalar(.12+u*.2*(q>0?1.6:1));rp.material.opacity=.5*(1-u);
    ds.forEach(function(d,i){d.visible=q>0;if(q>0){var v=((t*2.2+i*.25)%1),a=i*1.57+.6;d.position.set(.14+Math.cos(a)*v*.25,.78+Math.sin(v*PI)*.18,Math.sin(a)*v*.25);}});});
  F40('birdbath','g_green');
})();
}catch(e){console.warn('r43_garden',e);}
});
