/* wing_r51_garden: 2 משחקי חדר (g_pond קפיצות הצפרדעים, g_stable השלמת רצף; CASTLE.r51force=true כופה) + 4 עצמים (חבל כביסה, ביבר, לטאה, שועל). */
addWing('r51_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r51:garden:'+id);}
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
function F42(key,room){C.feat=C.feat||{};C.feat['garden_r51_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR51&&!C.r51force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR51=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r51games=C.r51games||{})[id]=nf;F42('game_'+key,id);
}




/* 2. g_stable: "מספרי הדוכנים" - משלימים את המספר החסר ברצף */
variant('g_stable','stallseq',function(box,g){
  var rd=0,ans=0,bt=[];
  head(box,'🔢 מספרי הדוכנים','על שלטי הדוכנים חסר מספר אחד. בחרו את המספר שמשלים את הרצף. שלוש שאלות.');
  var q=el('div','text-align:center;font-size:26px;color:#ffe9b0;direction:ltr;margin:10px 0;letter-spacing:2px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:240px;margin:8px auto',null,box);
  function R(n){return Math.floor(Math.random()*n);}
  function gen(){var s=[],st=2+R(4),a0=1+R(9),k,geo=rd===1,ar=rd===2;
    for(k=0;k<5;k++){s.push(geo?a0*Math.pow(2,k)%1000:ar?a0+st*k+(k>2?st*(k-2):0):a0+st*k);}
    var h=1+R(3);ans=s[h];s[h]='?';
    q.textContent=s.join('  ,  ');
    var o=[ans],t;while(o.length<4){t=ans+(R(9)-4)*(1+R(2));if(t>0&&o.indexOf(t)<0)o.push(t);}
    o.sort(function(){return Math.random()-.5;});
    bt.forEach(function(b,k2){b.textContent=o[k2];b.onclick=function(){if(g.won)return;if(o[k2]===ans){C.sfx('pick');rd++;if(rd>=3)g.win('כל השלטים תוקנו! הסוסים צוהלים.');else gen();}else{C.toast('לא מתאים לרצף');tone(200,.2,'square',.03);}};});}
  for(var i=0;i<4;i++)bt.push(el('button',BT+'height:52px;font-size:22px;font-weight:bold;background:#6a4a2a',null,wrap));
  gen();
  g.solve=function(){g.win('כל השלטים תוקנו! הסוסים צוהלים.');};
});

/* 3. g_court: חבל כביסה עם בגדים מתנופפים */
(function(){
  var X=15.3,Z=11.9,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),rp=M(0xcfc3a0,.9),cl=[0xd8402a,0x3a7ac8,0xe8c040,0x4aa860,0xf0e8d8].map(function(c){return new T.MeshBasicMaterial({color:c,side:T.DoubleSide});});
  Cy(g,.04,2,wd,-1.1,1,0);Cy(g,.04,2,wd,1.1,1,0);
  Bx(g,2.2,.015,.015,rp,0,1.9,0);
  var sw=[],pg=new T.PlaneGeometry(.38,.5);
  for(var i=0;i<3;i++){var p=new T.Group();p.position.set(-.7+i*.7,1.9,0);g.add(p);var m=mesh(p,pg,cl[i],0,-.25,0);m.scale.set(1,i%2?.8:1,1);sw.push(p);}
  var bz=0;C.items.g51_laundry=function(){bz=gt+4;C.sfx('chat');C.toast('🧺 כביסה מתנופפת על החבל. הרוח מביאה ריח של סבון ושל סופגניות.');tone(500,.06,'sine',.02);tone(650,.06,'sine',.02,.08);};
  hit('g51_laundry',X,1.5,Z,.9);
  anim(function(t){var k=bz>t?.5:.14;for(var i=0;i<3;i++)sw[i].rotation.x=Math.sin(t*(2.2+i*.3)+i)*k;});
  F42('court-laundry','g_court');
})();

/* 4. g_pond: ביבר על הגדה לועס ענף */
(function(){
  var X=41.6,Z=-.1,g=G(X,0,Z,2.4),br=M(0x7a4a2a,.9),dk=M(0x4a2c18,.9),wh=M(0xf4ead8,.8),bk=M(0x111111,.6),wd=M(0x8a6a3a,.9);
  var by=new T.Group();by.position.set(0,.2,0);g.add(by);
  El(by,.26,.17,.17,br,0,0,0);
  var hd=new T.Group();hd.position.set(.26,.04,0);by.add(hd);
  El(hd,.11,.09,.1,br,0,0,0);El(hd,.012,.025,.018,wh,.1,-.05,.03);El(hd,.012,.025,.018,wh,.1,-.05,-.03);El(hd,.014,.014,.014,bk,.1,.02,.05);El(hd,.014,.014,.014,bk,.1,.02,-.05);El(hd,.022,.016,.025,bk,.12,.0,0);
  var tl=Bx(by,.28,.03,.16,dk,-.4,-.09,0);tl.rotation.z=.2;
  var st=Cy(hd,.012,.3,wd,.13,-.06,0);st.rotation.x=PI/2;st.rotation.z=.2;
  C.items.g51_beaver=function(){cz=gt+3;C.sfx('chat');C.toast('🦫 ביבר חרוץ לועס ענף על גדת האגם. הסכר שלו כמעט גמור.');tone(180,.05,'square',.03);tone(190,.05,'square',.03,.12);tone(180,.05,'square',.03,.24);};
  var cz=0;hit('g51_beaver',X,.3,Z,.55);
  anim(function(t){var a=cz>t;hd.rotation.z=Math.sin(t*(a?16:5))*(a?.08:.04);tl.rotation.z=.2+Math.sin(t*(a?3:1))*.1;});
  F42('pond-beaver','g_pond');
})();

/* 5. g_green: לטאה ירוקה על אבן שמש */
(function(){
  var X=19.4,Z=29.2,g=G(X,0,Z,.5),st=M(0x8a8a82,.95),gr=M(0x4aa04a,.7),lg=M(0x8acb60,.7),bk=M(0x111111,.6);
  Cy(g,.4,.14,st,0,.07,0);
  var by=new T.Group();by.position.set(0,.2,0);g.add(by);
  El(by,.12,.03,.045,gr,0,0,0);El(by,.04,.028,.035,gr,.14,.005,0);El(by,.006,.006,.006,bk,.165,.02,.02);El(by,.006,.006,.006,bk,.165,.02,-.02);
  El(by,.03,.012,.03,lg,.06,-.02,.05);El(by,.03,.012,.03,lg,.06,-.02,-.05);El(by,.03,.012,.03,lg,-.06,-.02,.05);El(by,.03,.012,.03,lg,-.06,-.02,-.05);
  var tl=new T.Group();tl.position.set(-.12,0,0);by.add(tl);var tc=Cn(tl,.02,.28,gr,-.14,0,0);tc.rotation.z=PI/2;
  C.items.g51_lizard=function(){lz=gt+3;C.sfx('chat');C.toast('🦎 לטאה ירוקה מתחממת על אבן בשמש. היא עושה שכיבות סמיכה כשאתם מסתכלים.');tone(1200,.04,'sine',.015);tone(1400,.04,'sine',.015,.07);};
  var lz=0;hit('g51_lizard',X,.3,Z,.5);
  anim(function(t){var a=lz>t;by.position.y=.2+(a?Math.abs(Math.sin(t*7))*.04:0);tl.rotation.y=Math.sin(t*(a?6:1.3))*.35;});
  F42('green-lizard','g_green');
})();

/* 6. g_stable: שועל מציץ מאחורי החציר */
(function(){
  var X=41.2,Z=16.6,g=G(X,0,Z,PI+.5),hy=M(0xd8b848,.95),fr=M(0xd8601c,.85),wh=M(0xf4ead8,.9),bk=M(0x111111,.6);
  Bx(g,.8,.5,.4,hy,0,.25,0);
  var hd=new T.Group();hd.position.set(.1,.62,0);g.add(hd);
  El(hd,.1,.08,.08,fr,0,0,0);El(hd,.07,.04,.06,wh,.06,-.03,0);El(hd,.015,.015,.015,bk,.15,-.02,0);
  var e1=Cn(hd,.03,.09,fr,-.02,.1,.05),e2=Cn(hd,.03,.09,fr,-.02,.1,-.05);
  El(hd,.01,.01,.01,bk,.07,.03,.04);El(hd,.01,.01,.01,bk,.07,.03,-.04);
  var tl=El(g,.22,.07,.07,fr,-.5,.2,0);El(g,.07,.05,.06,wh,-.69,.2,0);
  C.items.g51_fox=function(){fz=gt+3;C.sfx('chat');C.toast('🦊 שועל סקרן מציץ מאחורי בייל החציר. התרנגולות לא ישנות הלילה.');tone(900,.1,'triangle',.03);tone(700,.12,'triangle',.03,.12);};
  var fz=0;hit('g51_fox',X,.6,Z,.55);
  anim(function(t){var a=fz>t;hd.rotation.z=Math.sin(t*(a?4:1.1))*.18;hd.position.y=.62+(a?Math.sin(t*6)*.03:0);e1.rotation.x=Math.max(0,Math.sin(t*2.3))*.3;tl.rotation.z=Math.sin(t*(a?5:1.6))*.25;});
  F42('stable-fox','g_stable');
})();
}catch(e){console.warn('r51_garden',e);}
});
