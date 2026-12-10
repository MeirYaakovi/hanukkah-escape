/* wing_r45_garden: 2 משחקי חדר (g_rose עציצים לפי גובה, g_court עצרו את המטוטלת; CASTLE.r45force=true כופה) + 4 עצמים (שבלול, נמלים, תרנגולת דוגרת, שן הארי). */
addWing('r45_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r45:garden:'+id);}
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
function F45(key,room){C.feat=C.feat||{};C.feat['garden_r45_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR45&&!C.r45force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR45=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r45games=C.r45games||{})[id]=nf;F45('game_'+key,id);
}



/* 1. g_rose: "עציצים לפי גובה" - החליפו שכנים עד שהעציצים מסודרים מהנמוך לגבוה */
variant('g_rose','potsort',function(box,g){
  var n=5,h=[1,2,3,4,5],i,bt=[],sw=0;
  do{for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=h[i];h[i]=h[j];h[j]=t;}}while(h.every(function(v,k){return v===k+1;}));
  var info=head(box,'🪴 עציצים לפי גובה','לחצו על עציץ כדי להחליף אותו עם שכנו מימין. סדרו מהנמוך לגבוה, משמאל לימין.');
  var wrap=el('div','display:flex;flex-direction:row;direction:ltr;gap:6px;justify-content:center;align-items:flex-end;max-width:320px;height:130px;margin:10px auto',null,box);
  function paint(){bt.forEach(function(b,k){b.style.height=(30+h[k]*18)+'px';b.textContent='🌷'.repeat(1);b.style.background=h[k]===k+1?'#2f7a3a':'#7a4a26';});info.textContent='החלפות: '+sw;}
  function ok(){return h.every(function(v,k){return v===k+1;});}
  for(i=0;i<n;i++)(function(k){var b=el('button',BT+'flex:1;min-width:44px;font-size:22px',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;var o=k<n-1?k+1:k-1,t=h[k];h[k]=h[o];h[o]=t;sw++;C.sfx('pick');paint();if(ok())g.tm.push(setTimeout(function(){g.win('העציצים עומדים בשורה מסודרת, מהקטן עד הגבוה.');},300));};})(i);
  paint();
  g.solve=function(){h=[1,2,3,4,5];paint();g.win('העציצים עומדים בשורה מסודרת, מהקטן עד הגבוה.');};
});

/* 2. g_court: "עצרו את המטוטלת" - לחצו כשהסמן באזור הירוק, שלוש פעמים ברצף */
variant('g_court','pendulum',function(box,g){
  var need=3,got=0,p=0,dir=1,sp=.018,zone=.18,zc=.2+Math.random()*.6,iv;
  var info=head(box,'⛲ עצרו את המטוטלת','לחצו "עצור" כשהסמן בתוך האזור הירוק. שלוש פעמים ברצף. החמצה מאפסת.');
  var bar=el('div','position:relative;height:34px;max-width:300px;margin:10px auto;border-radius:10px;background:#2a2a38;border:2px solid rgba(255,255,255,.3);direction:ltr',null,box);
  var zn=el('div','position:absolute;top:0;bottom:0;background:#2f9a4a;opacity:.85',null,bar);
  var mk=el('div','position:absolute;top:-3px;bottom:-3px;width:6px;margin-left:-3px;background:#ffe9b0;border-radius:3px',null,bar);
  function place(){zc=.2+Math.random()*.6;zn.style.left=((zc-zone/2)*100)+'%';zn.style.width=(zone*100)+'%';}
  place();
  var b=el('button',BT+'display:block;margin:10px auto;width:180px;height:56px;font-size:20px;background:#5a3a8a',null,box);b.textContent='עצור';
  iv=setInterval(function(){if(g.dead){clearInterval(iv);return;}p+=dir*(sp+got*.006);if(p>=1){p=1;dir=-1;}if(p<=0){p=0;dir=1;}mk.style.left=(p*100)+'%';},30);
  g.tm.push(iv);
  b.onclick=function(){if(g.won)return;if(Math.abs(p-zc)<=zone/2){got++;C.sfx('pick');tone(500+got*150,.15,'sine',.05);info.textContent='פגיעה! '+got+' מתוך '+need;place();
      if(got>=need){clearInterval(iv);g.tm.push(setTimeout(function(){g.win('המטוטלת נעצרה במדויק, והמזרקה פורצת בזרם.');},300));}}
    else{got=0;C.toast('החטאתם, מתחילים מחדש');info.textContent='החמצה. 0 מתוך '+need;}};
  g.solve=function(){clearInterval(iv);g.win('המטוטלת נעצרה במדויק, והמזרקה פורצת בזרם.');};
});

/* 3. g_rose: שבלול זוחל על עלה */
(function(){
  var X=17.5,Z=-4.5,g=G(X,0,Z,.6),gn=M(0x3a7a2e,.9),sh=M(0xa0703a,.7),bd=M(0xc8b890,.8),dk=M(0x222222,.6);
  var lf=Bx(g,.5,.02,.28,gn,0,.35,0);Bx(g,.05,.35,.05,gn,-.25,.17,0);
  var sn=new T.Group();sn.position.set(0,.4,0);g.add(sn);
  El(sn,.12,.025,.04,bd,0,0,0);El(sn,.05,.05,.03,sh,-.03,.06,0);El(sn,.03,.03,.025,sh,-.03,.06,0.001);
  var ey=El(sn,.01,.025,.01,bd,.1,.04,.015);El(sn,.01,.025,.01,bd,.1,.04,-.015);
  C.items.g45_snail=function(){sz=gt+2;C.sfx('chat');C.toast('🐌 שבלול חרוץ מושך את הקרניים פנימה. "אני לא איטי, אני נהנה מהדרך."');tone(300,.25,'sine',.02);};
  var sz=0;hit('g45_snail',X,.45,Z,.4);
  anim(function(t){var a=sz>t;sn.position.x=Math.sin(t*(a?.1:.25))*.15;ey.scale.y=a?.3:1;});
  F45('rose-snail','g_rose');
})();

/* 4. g_veg: תל נמלים עם שביל נמלים */
(function(){
  var X=27,Z=-7.5,g=G(X,0,Z,0),sd=M(0x8a6a44,.95),dk=M(0x1a1008,.9),an=[];
  var h=Cn(g,.35,.28,sd,0,.14,0);for(var i=0;i<5;i++)El(g,.05,.03,.05,dk,Math.cos(i)*.2,.02,Math.sin(i)*.2);
  for(i=0;i<5;i++)an.push(El(g,.035,.022,.022,dk,0,.03,0));
  C.items.g45_ants=function(){az=gt+2;C.sfx('chat');C.toast('🐜 נמלים נושאות פירורים בשורה ישרה. "אנחנו עובדות, לא מצלמות!"');tone(900,.06,'square',.01);tone(950,.06,'square',.01,.1);};
  var az=0;hit('g45_ants',X,.2,Z,.5);
  anim(function(t){var f=az>t?3:1;for(var k=0;k<5;k++){var u=t*.5*f+k*.55;an[k].position.set(Math.cos(u)*(.3+.02*k)+0,.02,Math.sin(u)*(.3+.02*k));an[k].rotation.y=-u;}});
  F45('veg-ants','g_veg');
})();

/* 5. g_stable: תרנגולת דוגרת על קש */
(function(){
  var X=37,Z=32,g=G(X,0,Z,-.7),st=M(0xd8bb60,.95),rd=M(0xa8542e,.85),ye=M(0xe8a830,.6),rc=M(0xcc2222,.7),dk=M(0x111111,.5);
  var nest=Cy(g,.3,.1,st,0,.05,0);
  var bd=El(g,.2,.15,.16,rd,0,.22,0);
  var hd=new T.Group();hd.position.set(.17,.34,0);g.add(hd);
  El(hd,.06,.06,.05,rd,0,0,0);El(hd,.025,.04,.015,rc,0,.06,0);Cn(hd,.018,.05,ye,.07,-.01,0).rotation.z=-PI/2;El(hd,.01,.01,.01,dk,.04,.02,.04);
  El(g,.08,.1,.02,rd,-.18,.3,0).rotation.z=.5;
  C.items.g45_hen=function(){hz=gt+2;C.sfx('chat');C.toast('🐔 תרנגולת דוגרת מקרקרת בכעס: "קוד-קוד! הביצים שלי, לא של השופט!"');tone(500,.1,'square',.02);tone(430,.1,'square',.02,.12);tone(500,.1,'square',.02,.24);};
  var hz=0;hit('g45_hen',X,.3,Z,.45);
  anim(function(t){var a=hz>t;hd.position.y=.34+Math.sin(t*(a?14:1.5))*(a?.025:.008);bd.scale.y=.15+Math.sin(t*1.2)*.006;});
  F45('stable-hen','g_stable');
})();

/* 6. g_court: שן הארי עם זרעים מרחפים */
(function(){
  var X=22,Z=6.6,g=G(X,0,Z,0),gn=M(0x3a7a2e,.9),wh=M(0xf4f0e0,.6),sd=[];
  Cy(g,.012,.5,gn,0,.25,0);for(var i=0;i<8;i++){var a=i/8*PI*2;var s=Cy(g,.003,.07,wh,Math.cos(a)*.05,.55+Math.sin(a*2)*.02,Math.sin(a)*.05);s.rotation.z=Math.cos(a)*1.2;s.rotation.x=Math.sin(a)*1.2;}
  El(g,.03,.03,.03,wh,0,.52,0);
  for(i=0;i<4;i++)sd.push(El(g,.012,.012,.012,wh,0,1,0));
  C.items.g45_dandelion=function(){dz=gt+2;C.sfx('chat');C.toast('🌼 נשיפה קלה, וזרעי שן הארי עפים לכל עבר. תבקשו משאלה.');tone(1200,.2,'sine',.015);tone(1500,.25,'sine',.015,.12);};
  var dz=0;hit('g45_dandelion',X,.5,Z,.35);
  anim(function(t){var a=dz>t;for(var k=0;k<4;k++){var u=(t*(a?.9:.25)+k*.25)%1;sd[k].position.set(Math.sin(u*6+k)*.15*(a?1.6:1)+u*.5,.55+u*.7,Math.cos(u*5+k)*.15);sd[k].visible=true;}});
  F45('court-dandelion','g_court');
})();
}catch(e){console.warn('r45_garden',e);}
});
