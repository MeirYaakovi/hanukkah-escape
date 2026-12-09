/* wing_r13_garden: ריצה 13 - הגן. 2 משחקי חדר חדשים (g_court פנסי המזרקה, g_orchard מגדל האגוזים; מתחלפים עם הקיימים, CASTLE.r13force=true כופה) + 4 עצמים (קוי, גמד, תוכי, סוס נדנדה). */
addWing('r13_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r13:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function F13(key,room){C.feat=C.feat||{};C.feat['garden_r13_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR13&&!C.r13force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR13=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F13('game_'+key,id);
}

/* 1. g_court: "אריחי המזרקה" - 3x3 אריחים מוארים; לחיצה הופכת את האריח ושכניו (למעלה/למטה/ימין/שמאל). מכבים את כולם. פתיר תמיד: מתחילים מלוח כבוי ולוחצים לחיצות אקראיות */
variant('g_court','fountaintiles',function(box,g){
  var info=head(box,'⛲ אריחי המזרקה','תשעה אריחים מוארים סביב המזרקה. לחיצה על אריח הופכת אותו ואת השכנים שלו (למעלה, למטה, ימין, שמאל). כבו את כולם.');
  var on=[],bt=[],presses=[],i,moves=0;
  for(i=0;i<9;i++)on.push(0);
  function flip(k,rec){var r=Math.floor(k/3),c=k%3;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(function(p){if(p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3){var q=p[0]*3+p[1];on[q]^=1;}});}
  var tries=0;do{presses=[];for(i=0;i<9;i++)if(Math.random()<.5)presses.push(i);presses.forEach(function(k){flip(k);});tries++;}while(on.every(function(v){return !v;})&&tries<20);
  if(on.every(function(v){return !v;})){flip(4);presses=[4];}
  var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function paint(){bt.forEach(function(b,k){b.style.background=on[k]?'#e8b020':'#2a2f3a';b.textContent=on[k]?'💡':'';});}
  function press(k){if(g.won)return;flip(k);moves++;C.sfx('pick');paint();info.textContent='מהלכים: '+moves;
    if(on.every(function(v){return !v;}))g.tm.push(setTimeout(function(){g.win('כל האריחים כבו והמזרקה זרמה בשקט. בחצר נשארו רק הכוכבים.');},250));}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'width:70px;height:70px;font-size:30px',null,grid);bt.push(b);b.onclick=function(){press(k);};})(i);
  paint();
  g.solve=function(){var need=[],k;
    /* מסלול הפתרון: משחזרים את הלחיצות ההתחלתיות מחדש (כל לחיצה היא היפוך עצמי) */
    var left=presses.slice();var cnt={};for(k=0;k<moves;k++){}
    /* מחשבים לפי מצב נוכחי: מבצעים Gauss-free brute force על 512 צירופים */
    var m,j,st;for(m=0;m<512;m++){st=on.slice();for(j=0;j<9;j++)if(m>>j&1){var r=Math.floor(j/3),c=j%3;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(function(p){if(p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3)st[p[0]*3+p[1]]^=1;});}
      if(st.every(function(v){return !v;})){for(j=0;j<9;j++)if(m>>j&1)bt[j].click();return;}}
  };
});

/* 2. g_orchard: "מגדל האגוזים" - האנוי עם 3 אגוזים בגדלים שונים; מעבירים את כולם לגדם הימני, גדול אף פעם לא על קטן */
variant('g_orchard','nuttower',function(box,g){
  var info=head(box,'🌰 מגדל האגוזים','העבירו את שלושת האגוזים מהגדם השמאלי לגדם הימני. מזיזים אגוז אחד בכל פעם, ואגוז גדול אף פעם לא מונח על קטן. לחצו על גדם לבחירה ואז על גדם יעד.');
  var pegs=[[3,2,1],[],[]],sel=-1,cols=[],mv=0;
  var row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(var i=0;i<3;i++)(function(k){var c=el('button',BT+'width:92px;height:150px;background:#3a2c1c;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;padding-bottom:6px;gap:3px',null,row);cols.push(c);c.onclick=function(){tap(k);};})(i);
  function paint(){cols.forEach(function(c,k){c.textContent='';c.style.borderColor=sel===k?'#ffe9b0':'rgba(255,255,255,.3)';pegs[k].forEach(function(d){el('div','height:22px;border-radius:11px;background:#b4743a;border:1px solid #6a4020;width:'+(24+d*20)+'px',null,c);});});}
  function tap(k){if(g.won)return;
    if(sel<0){if(!pegs[k].length){C.sfx('bad');return;}sel=k;C.sfx('pick');paint();return;}
    if(sel===k){sel=-1;paint();return;}
    var a=pegs[sel],b=pegs[k],d=a[a.length-1];
    if(b.length&&b[b.length-1]<d){C.sfx('bad');info.textContent='אגוז גדול לא מונח על קטן.';sel=-1;paint();return;}
    a.pop();b.push(d);sel=-1;mv++;C.sfx('pick');info.textContent='מהלכים: '+mv;paint();
    if(pegs[2].length===3)g.tm.push(setTimeout(function(){g.win('מגדל האגוזים עבר לגדם הימני. הסנאים מסתכלים בהערכה.');},250));}
  paint();
  g.solve=function(){pegs[0]=[3,2,1];pegs[1]=[];pegs[2]=[];sel=-1;paint();
    var seq=[[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]];seq.forEach(function(s){cols[s[0]].click();cols[s[1]].click();});};
});

/* 3. g_pond: דג קוי כתום קופץ מהמים מדי כמה שניות; לחיצה: הוא מתיז */
(function(){
  var X=40.5,Z=-3.2,g=G(X,0,Z,0),or=M(0xe8641a,.5),wt=M(0xf4f0e8,.5),ring=new T.MeshBasicMaterial({color:0xcfe8f4,transparent:true,opacity:.6,depthWrite:false});
  var fish=new T.Group();g.add(fish);El(fish,.2,.06,.07,or,0,0,0);El(fish,.07,.04,.05,wt,.06,.02,0);
  var tl=Bx(fish,.12,.01,.1,or,-.22,0,0);var rg=mesh(g,new T.RingGeometry(.1,.14,14),ring,0,.05,0);rg.rotation.x=-PI/2;rg.visible=false;
  var k0=-99;
  C.items.g13_koi=function(){k0=gt-5.2;C.sfx('pick');C.toast('🐟 דג קוי קופץ מהמים ומתיז טיפות. הברווזים נעלבים.');tone(520,.08,'sine',.04);tone(700,.1,'sine',.03,.1);tone(380,.15,'triangle',.03,.25);};
  hit('g13_koi',X,.3,Z,.6);
  anim(function(t){var p=((t-k0)%6)/6,u=p<.25?p/.25:-1;
    if(u<0){fish.visible=false;rg.visible=false;return;}
    var h=Math.sin(u*PI);fish.visible=true;fish.position.set(Math.cos(u*PI)*-.3,.02+h*.45,0);fish.rotation.z=Math.cos(u*PI)*.9;tl.rotation.y=Math.sin(t*30)*.5;
    rg.visible=u<.15||u>.85;rg.scale.setScalar(1+(u>.85?(u-.85)*12:u*4));});
  F13('pond-koi','g_pond');
})();

/* 4. g_rose: גמד גן עם פנס, מנופף ביד ובלחיצה מחייך ומהמהם */
(function(){
  var X=23.0,Z=-.8,g=G(X,0,Z,-.6),rd=M(0xc42020,.7),bl=M(0x2a5aa8,.8),sk=M(0xf0c8a0,.8),wh=M(0xf4f4ee,.9),gr=M(0x4a8a3a,.9),gl=new T.MeshStandardMaterial({color:0xffd070,emissive:0xffa020,emissiveIntensity:.8});
  Cy(g,.07,.06,gr,0,.03,0).scale.x=.14;Cy(g,.05,.22,bl,0,.17,0);Cy(g,.07,.12,bl,0,.08,0);El(g,.07,.07,.06,sk,0,.34,0);
  Bx(g,.1,.04,.04,wh,0,.29,.06);Cn(g,.075,.2,rd,0,.5,0);
  var arm=new T.Group();arm.position.set(.06,.24,0);g.add(arm);Bx(arm,.12,.03,.03,bl,.05,0,0);El(arm,.025,.025,.025,sk,.12,0,0);
  Bx(g,.015,.2,.015,M(0x5a3a1a,.9),-.1,.18,.04);El(g,.04,.045,.04,gl,-.1,.3,.04);
  var k0=0;
  C.items.g13_gnome=function(){k0=gt+2.5;C.sfx('chat');C.toast('🧙 גמד הגן מחייך ומהמהם: "מעוז צור ישועתי". מישהו הציץ מאחורי הוורדים.');tone(392,.2,'triangle',.04);tone(440,.2,'triangle',.04,.22);tone(523,.35,'triangle',.04,.44);};
  hit('g13_gnome',X,.3,Z,.4);
  anim(function(t){var q=k0>t;arm.rotation.z=(q?.9:.4)+Math.sin(t*(q?9:2))*(q?.4:.2);g.rotation.y=-.6+(q?Math.sin(t*6)*.12:0);});
  F13('rose-gnome','g_rose');
})();

/* 5. g_green: תוכי צבעוני על מוט בחממה; מזיז ראש ובלחיצה מצפצף */
(function(){
  var X=15.2,Z=22.4,g=G(X,0,Z,PI/2),wd=M(0x6a4a2a,.9),gn=M(0x28a040,.7),rd=M(0xd02828,.7),yl=M(0xf0c020,.7),bk=M(0x2a2a2a,.6),wh=M(0xffffff,.6);
  Cy(g,.05,.06,wd,0,.03,0).scale.x=.18;Cy(g,.02,1.1,wd,0,.55,0);Bx(g,.03,.03,.34,wd,0,1.1,0);
  var bd=new T.Group();bd.position.set(0,1.28,0);g.add(bd);
  El(bd,.07,.1,.07,gn,0,0,0);Bx(bd,.04,.02,.2,rd,0,-.09,-.14).rotation.x=.4;Bx(bd,.05,.1,.03,yl,.07,0,0);
  var hd=new T.Group();hd.position.set(0,.1,.02);bd.add(hd);El(hd,.055,.055,.055,rd,0,0,0);El(hd,.014,.014,.014,wh,.045,.01,.03);El(hd,.014,.014,.014,wh,-.045,.01,.03);Cn(hd,.02,.05,bk,0,-.02,.07).rotation.x=PI/2;
  var k0=0;
  C.items.g13_parrot=function(){k0=gt+2;C.sfx('chat');C.toast('🦜 התוכי צורח: "חנוכה שמח! נר שלישי!" ומיד מתבייש.');tone(900,.07,'square',.03);tone(1200,.07,'square',.03,.1);tone(1000,.12,'square',.03,.2);tone(1400,.15,'square',.03,.38);};
  hit('g13_parrot',X,1.25,Z,.45);
  anim(function(t){var q=k0>t;hd.rotation.y=Math.sin(t*(q?14:1.4))*(q?.5:.6);hd.rotation.x=q?Math.sin(t*18)*.3:0;bd.position.y=1.28+(q?Math.abs(Math.sin(t*12))*.03:0);});
  F13('green-parrot','g_green');
})();

/* 6. g_stable: סוס נדנדה מעץ ליד הגדר; לחיצה מנדנדת וצוהלת */
(function(){
  var X=42.2,Z=24.9,g=G(X,0,Z,-PI/2),wd=M(0x9a6a30,.85),br=M(0x6a3a1a,.85),rd=M(0xc03030,.8),dk=M(0x1a1a1a,.8),wh=M(0xf4f0e0,.8);
  var rk=new T.Group();g.add(rk);
  var s1=mesh(rk,new T.TorusGeometry(.5,.025,5,14,PI),wd,0,.5,.16);s1.rotation.z=PI;var s2=mesh(rk,new T.TorusGeometry(.5,.025,5,14,PI),wd,0,.5,-.16);s2.rotation.z=PI;
  var body=new T.Group();body.position.y=.5;rk.add(body);
  El(body,.3,.14,.1,br,0,.3,0);Bx(body,.05,.2,.05,br,.25,.12,.08);Bx(body,.05,.2,.05,br,.25,.12,-.08);Bx(body,.05,.2,.05,br,-.25,.12,.08);Bx(body,.05,.2,.05,br,-.25,.12,-.08);
  var nk=Bx(body,.1,.28,.08,br,.28,.5,0);nk.rotation.z=-.4;El(body,.09,.07,.06,br,.4,.62,0);Bx(body,.04,.1,.02,dk,.31,.7,0);
  Bx(body,.14,.03,.2,rd,0,.45,0);Bx(body,.03,.22,.025,dk,-.3,.4,0).rotation.z=.4;El(body,.015,.015,.015,wh,.43,.65,.05);
  var k0=0;
  C.items.g13_rockhorse=function(){k0=gt+4;C.sfx('chat');C.toast('🐴 סוס הנדנדה מתנדנד וצוהל: "יה-יה-יה". הילדים שכחו אותו כאן לפני שנה.');tone(600,.15,'sawtooth',.03);tone(800,.2,'sawtooth',.03,.15);tone(500,.3,'sawtooth',.03,.35);};
  hit('g13_rockhorse',X,.6,Z,.55);
  anim(function(t){var k=Math.max(0,k0-t)/4;rk.rotation.z=Math.sin(t*(2+k*2))*(.015+k*.2);});
  F13('stable-rockhorse','g_stable');
})();
}catch(e){console.warn('r13_garden',e);}
});
