/* wing_r14_garden: ריצה 7 - הגן. 3 משחקי חדר חדשים (אגם, ורדים, חממה) + 4 עצמים (פנס, מריצה, עז, ערסל). הכל גלוי רק כשהשחקן בגן; אנימציה רק בגן. */
addWing('r14_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r14:garden-'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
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
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

function R(key,room){C.feat=C.feat||{};C.feat['garden_r14_'+key]=room;C.feats=C.feats||[];C.feats.push('r14:garden-'+key);}

/* 1. g_court: ציפור רחצה בבריכת ציפורים */
(function(){
  var X=15.2,Z=12.6,g=G(X,0,Z,0),st=M(0x9a9a94,.9),wt=M(0x4a8ac8,.3),bd=M(0x8a5a3a,.8),bk=M(0xf0a020,.6);
  Cy(g,.1,.7,st,0,.35,0);Cy(g,.32,.08,st,0,.74,0);Cy(g,.26,.02,wt,0,.79,0);
  var b=new T.Group();b.position.set(.12,.88,0);g.add(b);El(b,.07,.055,.05,bd,0,0,0);El(b,.04,.04,.04,bd,.07,.04,0);Bx(b,.04,.012,.012,bk,.12,.04,0);
  var k0=0;
  C.items.g14_birdbath=function(){k0=gt+2;C.sfx('chat');C.toast('🐦 דרור מתיז מים מהבריכה, מנער כנפיים ומצייץ: "ציוץ! קר!"');tone(1800,.08,'sine',.03);tone(2200,.08,'sine',.03,.12);tone(1900,.1,'sine',.03,.25);};
  hit('g14_birdbath',X,.9,Z,.45);
  anim(function(t){var q=k0>t;b.position.y=.88+(q?Math.abs(Math.sin(t*14))*.03:0);b.rotation.z=q?Math.sin(t*20)*.2:0;b.rotation.y=Math.sin(t*.8)>.5?.5:0;});
  R('birdbath','g_court');
})();

/* 2. g_pond: צב על סלע */
(function(){
  var X=43.1,Z=-1.6,g=G(X,0,Z,.6),rk=M(0x77756e,.95),sh=M(0x4a6a2a,.8),sk=M(0x8aa860,.8);
  El(g,.5,.2,.4,rk,0,.1,0);
  var t=new T.Group();t.position.set(0,.28,0);g.add(t);El(t,.22,.12,.17,sh,0,.04,0);
  var hd=new T.Group();hd.position.set(.2,.03,0);t.add(hd);El(hd,.07,.05,.05,sk,0,0,0);
  [[.1,.1],[.1,-.1],[-.1,.1],[-.1,-.1]].forEach(function(p){El(t,.05,.03,.04,sk,p[0],-.04,p[1]);});
  var k0=0;
  C.items.g14_turtle=function(){k0=gt+2.5;C.sfx('pick');C.toast('🐢 הצב מכנס את הראש לשריון. אחרי רגע מציץ: "אני לא ממהר, ואתם?"');tone(200,.2,'triangle',.04);};
  hit('g14_turtle',X,.4,Z,.45);
  anim(function(tm){var q=k0>tm;hd.position.x=q?.06:.2+Math.sin(tm*.7)*.015;});
  R('turtle','g_pond');
})();

/* 3. g_green: פח השקייה עם טפטוף */
(function(){
  var X=21.6,Z=32.4,g=G(X,0,Z,-.5),mt=M(0x5a7a8a,.5),wd=M(0x8a5a30,.9),wt=M(0x6ab0e8,.3);
  Cy(g,.2,.35,wd,0,.18,0);Bx(g,.5,.2,.28,mt,0,.55,0);Bx(g,.28,.05,.05,mt,.38,.6,0).rotation.z=-.5;
  var h=mesh(g,new T.TorusGeometry(.12,.015,5,10,PI),mt,-.0,.66,0);
  var d=mesh(g,new T.SphereGeometry(.025,6,5),wt,.5,.6,0);var d2=d.clone();g.add(d2);
  C.items.g14_watercan=function(){k0=gt+2.5;C.sfx('pick');C.toast('💧 המזלף מטפטף על העציץ. "טיפ טיפ" - עוד קצת וצמח הבזיליקום מחייך.');tone(900,.05,'sine',.04);tone(700,.06,'sine',.04,.2);tone(900,.05,'sine',.04,.4);};
  var k0=0;hit('g14_watercan',X,.55,Z,.4);
  anim(function(t){var f=(t*1.6)%1,f2=(t*1.6+.5)%1,e=k0>t?3:1;d.position.set(.5,.6-f*.55,0);d.visible=true;d2.position.set(.5,.6-f2*.55,0);d.scale.setScalar(e);d2.scale.setScalar(e);});
  R('watercan','g_green');
})();

/* 4. g_veg: עורב על יתד ליד הדחליל */
(function(){
  var X=27.2,Z=-8.4,g=G(X,0,Z,.4),wd=M(0x6a4a2a,.95),bl=M(0x15151a,.6),bk=M(0xd09020,.6);
  Cy(g,.04,1.0,wd,0,.5,0);
  var c=new T.Group();c.position.set(0,1.08,0);g.add(c);El(c,.13,.09,.08,bl,0,0,0);El(c,.06,.06,.06,bl,.12,.06,0);Bx(c,.07,.015,.02,bk,.2,.05,0);Bx(c,.12,.02,.04,bl,-.15,-.01,0).rotation.z=.3;
  var k0=0;
  C.items.g14_crow=function(){k0=gt+2.2;C.sfx('chat');C.toast('🐦‍⬛ קרא! העורב מזנק, מקיף את הדחליל ונוחת חזרה. הדחליל לא זז. כצפוי.');tone(450,.15,'sawtooth',.04);tone(420,.15,'sawtooth',.04,.22);};
  hit('g14_crow',X,1.1,Z,.4);
  anim(function(t){var q=(k0-t)/2.2;if(q<=0){c.position.set(0,1.08,0);c.rotation.set(0,Math.sin(t*.6)>.7?.6:0,0);return;}var u=1-q,s=Math.sin(u*PI);c.position.set(Math.sin(u*PI*2)*.6,1.08+s*.7,(Math.cos(u*PI*2)-1)*.6);c.rotation.set(0,u*PI*2,0);});
  R('crow','g_veg');
})();

/* 5. g_stable: ינשוף על קורה */
(function(){
  var X=42.0,Z=28.0,g=G(X,0,Z,-PI/2),wd=M(0x6a4a2a,.95),br=M(0x8a6a48,.9),ey=M(0xf0d040,.5),dk=M(0x111111,.5),bk=M(0xd09020,.6);
  Cy(g,.05,1.5,wd,0,.75,0);Bx(g,.6,.05,.07,wd,0,1.52,0);
  var o=new T.Group();o.position.set(0,1.7,0);g.add(o);El(o,.1,.16,.09,br,0,0,0);
  var hd=new T.Group();hd.position.set(0,.2,0);o.add(hd);El(hd,.09,.08,.08,br,0,0,0);
  El(hd,.025,.025,.01,ey,-.04,.02,.075);El(hd,.025,.025,.01,ey,.04,.02,.075);El(hd,.01,.01,.01,dk,-.04,.02,.083);El(hd,.01,.01,.01,dk,.04,.02,.083);Bx(hd,.015,.025,.015,bk,0,-.01,.08);
  var k0=0;
  C.items.g14_owl=function(){k0=gt+3;C.sfx('chat');C.toast('🦉 הינשוף מסובב את הראש כמעט עד הסוף: "הוּ-הוּ. אני ער כל הלילה, וגם אתם."');tone(330,.4,'sine',.05);tone(300,.5,'sine',.05,.5);};
  hit('g14_owl',X,1.8,Z,.4);
  anim(function(t){var q=k0>t;hd.rotation.y=q?Math.sin((3-(k0-t))*3)*2.2:Math.sin(t*.5)*.4;});
  R('owl','g_stable');
})();

/* 6. g_rose: גמד גינה עם פנס */
(function(){
  var X=14.4,Z=-8.3,g=G(X,0,Z,.5),bl=M(0x2a5ab0,.7),rd=M(0xc82a2a,.7),sk=M(0xf0c8a0,.8),wh=M(0xf4f4f0,.9),gl=new T.MeshStandardMaterial({color:0xffe090,emissive:0xffc040,emissiveIntensity:.9,roughness:.4}),dk=M(0x333333);
  Cy(g,.1,.3,bl,0,.15,0);El(g,.1,.12,.08,rd,0,.38,0);
  var hd=new T.Group();hd.position.set(0,.52,0);g.add(hd);El(hd,.065,.06,.06,sk,0,0,0);El(hd,.06,.05,.05,wh,0,-.04,.02);mesh(hd,new T.ConeGeometry(.07,.2,6),rd,0,.14,0);
  Bx(g,.03,.14,.03,dk,.12,.34,.04);mesh(g,GB,gl,.12,.24,.04).scale.set(.06,.08,.06);
  var k0=0;
  C.items.g14_gnome=function(){k0=gt+2;C.sfx('ok');C.toast('🧙 גמד הגינה מהנהן בכובעו האדום: "ראיתי הכול, ואני לא מספר לאף אחד."');tone(520,.1,'triangle',.04);tone(660,.15,'triangle',.04,.12);};
  hit('g14_gnome',X,.4,Z,.35);
  anim(function(t){var q=k0>t;hd.rotation.x=q?Math.sin(t*12)*.25:0;gl.emissiveIntensity=.8+Math.sin(t*3)*.15;});
  R('gnome','g_rose');
})();

/* 7. g_orchard: סל תפוחים; לחיצה מגלגלת תפוח */
(function(){
  var X=31.6,Z=4.4,g=G(X,0,Z,0),wv=M(0x9a6a30,.9),ap=M(0xc82a20,.5),lf=M(0x3a8a20,.8);
  var bs=mesh(g,new T.CylinderGeometry(.3,.22,.25,10),wv,0,.13,0);
  [[0,.28,0],[.12,.27,.1],[-.12,.27,-.08],[.05,.3,-.12]].forEach(function(p){El(g,.08,.075,.08,ap,p[0],p[1],p[2]);});
  var a=new T.Group();a.position.set(.45,.08,.2);g.add(a);El(a,.08,.075,.08,ap,0,0,0);Bx(a,.04,.015,.02,lf,0,.08,0);
  var k0=0;
  C.items.g14_apples=function(){k0=gt+2;C.sfx('pick');C.toast('🍎 תפוח מתגלגל מהסל. בחנוכה אוכלים סופגניות, אבל תפוח עם דבש זה גם טעים.');tone(600,.08,'triangle',.04);tone(500,.08,'triangle',.04,.15);};
  hit('g14_apples',X,.35,Z,.45);
  anim(function(t){var q=(k0-t)/2;if(q<=0){a.position.set(.45,.08,.2);a.rotation.z=0;return;}var u=1-q;a.position.set(.45+u*.5,.08,.2+Math.sin(u*PI)*.15);a.rotation.z=-u*8;});
  R('apples','g_orchard');
})();
}catch(e){console.warn('r14_garden',e);}
});
