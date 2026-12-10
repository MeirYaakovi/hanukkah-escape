/* wing_r41_garden: 2 משחקי חדר (g_stable ערימות חציר, g_pond אורות האגם; CASTLE.r41force=true כופה) + 4 עצמים (פנסי נייר, פרה, אנפה, עכביש). */
addWing('r41_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r41:garden:'+id);}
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
function F41(key,room){C.feat=C.feat||{};C.feat['garden_r41_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR41&&!C.r41force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR41=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r41games=C.r41games||{})[id]=nf;F41('game_'+key,id);
}


/* 1. g_stable: "ערימות חציר" - ניים: 13 קשרי חציר, לוקחים 1-3, מי שלוקח את האחרון מנצח */
variant('g_stable','haynim',function(box,g){
  var n=13,busy=false;
  head(box,'🌾 ערימות חציר','יש 13 חבילות קש. כל תור לוקחים 1 עד 3 חבילות, והסוס לוקח אחריכם. מי שלוקח את החבילה האחרונה מנצח!');
  var st=el('div','text-align:center;font-size:30px;min-height:70px;margin:6px 0;letter-spacing:2px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box),bt=[];
  function paint(){var s='',i;for(i=0;i<n;i++)s+='🌾';st.textContent=s||'—';bt.forEach(function(b,k){b.disabled=(k+1>n)||busy;b.style.opacity=b.disabled?.4:1;});}
  function reset(){n=13;busy=false;paint();}
  function horse(){var t=n%4;if(t===0)t=1+Math.floor(Math.random()*Math.min(3,n));n-=t;C.toast('🐴 הסוס לקח '+t);paint();busy=false;paint();}
  for(var i=1;i<=3;i++)(function(k){var b=el('button',BT+'width:72px;height:56px;font-size:20px;font-weight:bold;background:#6a4a2a','קח '+k,row);bt.push(b);
    b.onclick=function(){if(g.won||busy||k>n)return;C.sfx('pick');n-=k;paint();
      if(n===0){g.tm.push(setTimeout(function(){g.win('לקחתם את החבילה האחרונה והסוס מצטנף בקש בשמחה.');},300));return;}
      busy=true;paint();g.tm.push(setTimeout(function(){if(g.dead)return;horse();if(n===0){C.toast('הסוס לקח את האחרונה, מתחילים מחדש');reset();}},600));};})(i);
  paint();
  g.solve=function(){n=0;paint();g.win('לקחתם את החבילה האחרונה והסוס מצטנף בקש בשמחה.');};
});

/* 2. g_pond: "אורות האגם" - סימון: חוזרים על רצף של שלושה עד חמישה עלי שושן מוארים */
variant('g_pond','lotusseq',function(box,g){
  var cols=['#d8508a','#e8c020','#3a9ae0','#4ac060'],seq=[],pos=0,show=false,bt=[],i,len=4;
  for(i=0;i<len;i++)seq.push(Math.floor(Math.random()*4));
  head(box,'🪷 אורות האגם','עלי השושן נדלקים בזה אחר זה. זכרו את הסדר ולחצו עליהם באותו סדר.');
  var inf=el('div','text-align:center;font-size:16px;min-height:24px;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:260px;margin:8px auto',null,box);
  function lit(k,on){bt[k].style.opacity=on?1:.45;bt[k].style.boxShadow=on?'0 0 18px '+cols[k]:'none';}
  function play(){show=true;pos=0;inf.textContent='צפו...';seq.forEach(function(k,j){g.tm.push(setTimeout(function(){if(g.dead)return;lit(k,1);tone(400+k*120,.25,'sine',.05);},500+j*700));g.tm.push(setTimeout(function(){lit(k,0);},500+j*700+450));});
    g.tm.push(setTimeout(function(){if(g.dead)return;show=false;inf.textContent='עכשיו אתם!';},500+seq.length*700));}
  for(i=0;i<4;i++)(function(k){var b=el('button',BT+'height:70px;font-size:28px;background:'+cols[k]+';opacity:.45','🪷',wrap);bt.push(b);
    b.onclick=function(){if(g.won||show)return;C.sfx('pick');lit(k,1);g.tm.push(setTimeout(function(){lit(k,0);},200));
      if(seq[pos]===k){pos++;if(pos>=seq.length)g.tm.push(setTimeout(function(){g.win('כל האורות נדלקו בסדר הנכון, והאגם נוצץ.');},300));}
      else{C.toast('טעות, צפו שוב');g.tm.push(setTimeout(play,500));show=true;}};})(i);
  g.tm.push(setTimeout(play,300));
  g.solve=function(){g.win('כל האורות נדלקו בסדר הנכון, והאגם נוצץ.');};
});

/* 3. g_court: שרשרת פנסי נייר מתנדנדת בין שני עמודים */
(function(){
  var X=23.4,Z=7.5,g=G(X,0,Z,PI/2),wd=M(0x6a4a2a,.9),cl=[0xe83a2a,0xe8c020,0x3a9ae0,0x4ac060].map(function(c){return new T.MeshBasicMaterial({color:c});}),ln=[];
  Cy(g,.05,2.3,wd,-1.5,1.15,0);Cy(g,.05,2.3,wd,1.5,1.15,0);
  var sw=new T.Group();sw.position.set(0,2.25,0);g.add(sw);
  Bx(sw,3,.015,.015,wd,0,-.1,0);
  for(var i=0;i<4;i++){var l=new T.Group();l.position.set(-1.1+i*.73,-.12,0);sw.add(l);El(l,.1,.13,.1,cl[i],0,-.15,0);Cy(l,.02,.04,wd,0,-.02,0);ln.push(l);}
  C.items.g41_lanterns=function(){lz=gt+2.5;C.sfx('chat');C.toast('🏮 שרשרת פנסי נייר צבעוניים מתנדנדת ברוח בין שני עמודים.');tone(880,.06,'sine',.02);tone(1100,.06,'sine',.02,.09);};
  var lz=0;hit('g41_lanterns',X,1.9,Z,.9);
  anim(function(t){var a=lz>t?.3:.07;ln.forEach(function(l,i){l.rotation.z=Math.sin(t*1.6+i*.9)*a;});});
  F41('court-lanterns','g_court');
})();

/* 4. g_stable: פרה לועסת */
(function(){
  var X=34.4,Z=28.6,g=G(X,0,Z,-PI/2),wh=M(0xf4f0e8,.85),bk=M(0x222222,.85),pk=M(0xe8a0a0,.8),hn=M(0xe8dcc0,.7);
  var by=new T.Group();g.add(by);
  El(by,.32,.3,.55,wh,0,.85,0);El(by,.12,.12,.12,bk,.2,.95,.15);El(by,.1,.1,.1,bk,-.2,.9,-.2);
  [[-.2,-.35],[.2,-.35],[-.2,.35],[.2,.35]].forEach(function(p){Cy(by,.05,.55,wh,p[0],.28,p[1]);});
  Cy(by,.02,.4,wh,0,.8,-.7).rotation.x=.3;
  var hd=new T.Group();hd.position.set(0,1.0,.6);by.add(hd);
  El(hd,.15,.15,.2,wh,0,0,.05);El(hd,.1,.08,.08,pk,0,-.07,.22);El(hd,.03,.03,.03,bk,-.06,.05,.2);El(hd,.03,.03,.03,bk,.06,.05,.2);Cn(hd,.025,.1,hn,-.12,.14,0).rotation.z=.6;Cn(hd,.025,.1,hn,.12,.14,0).rotation.z=-.6;
  var jw=El(hd,.07,.03,.07,pk,0,-.12,.18);
  C.items.g41_cow=function(){cz=gt+2;C.sfx('chat');C.toast('🐄 פרה לועסת חציר ומביטה בכם. מוווו!');tone(180,.5,'sawtooth',.03);};
  var cz=0;hit('g41_cow',X,.9,Z,.7);
  anim(function(t){var a=cz>t;jw.position.x=Math.sin(t*(a?8:3))*.03;hd.rotation.x=a?Math.sin(t*3)*.15:Math.sin(t*.7)*.05;});
  F41('stable-cow','g_stable');
})();

/* 5. g_pond: אנפה עומדת על רגל אחת */
(function(){
  var X=43.4,Z=-4.0,g=G(X,0,Z,-PI/2),gy=M(0x9aa8b4,.85),wh=M(0xeeeeee,.8),yl=M(0xe8b830,.6),dk=M(0x222222,.8);
  Cy(g,.012,.7,yl,0,.35,0);
  var bd=new T.Group();bd.position.set(0,.78,0);g.add(bd);
  El(bd,.13,.1,.2,gy,0,0,0);Cn(bd,.07,.2,gy,0,.0,-.22).rotation.x=-PI/2-.3;
  var nk=new T.Group();nk.position.set(0,.05,.15);bd.add(nk);
  Cy(nk,.015,.3,wh,0,.15,0);var hd=new T.Group();hd.position.set(0,.33,0);nk.add(hd);
  El(hd,.035,.03,.04,wh,0,0,0);Cn(hd,.01,.14,yl,0,0,.09).rotation.x=PI/2;El(hd,.015,.015,.01,dk,.025,.01,.03);El(hd,.015,.015,.01,dk,-.025,.01,.03);
  C.items.g41_heron=function(){hz=gt+2;C.sfx('chat');C.toast('🪶 אנפה אפורה עומדת על רגל אחת בשפת האגם ומחכה לדג. ששש...');tone(500,.05,'triangle',.02);};
  var hz=0;hit('g41_heron',X,.8,Z,.5);
  anim(function(t){var a=hz>t;nk.rotation.x=a?.5+Math.sin(t*10)*.3:Math.sin(t*.6)*.05;hd.rotation.y=Math.sin(t*.5)*.6;});
  F41('pond-heron','g_pond');
})();

/* 6. g_green: עכביש יורד על חוט מעמוד */
(function(){
  var X=17.2,Z=30.8,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),bk=M(0x1a1a1a,.7),th=new T.MeshBasicMaterial({color:0xe8e8e8});
  Cy(g,.05,2.2,wd,0,1.1,0);Bx(g,.5,.05,.05,wd,.25,2.2,0);
  var th1=Bx(g,.006,1,.006,th,.45,1.7,0),sp=new T.Group();g.add(sp);
  El(sp,.05,.045,.06,bk,0,0,0);El(sp,.03,.03,.03,bk,0,.01,.06);
  for(var i=-1;i<=1;i+=2)for(var j=0;j<4;j++){var l=Bx(sp,.1,.008,.008,bk,i*.08,0,-.03+j*.025);l.rotation.z=i*.4;}
  C.items.g41_spider=function(){sz=gt+2;C.sfx('chat');C.toast('🕷 עכביש קטן יורד על חוט משי. אל פחד, הוא אוכל רק זבובים.');tone(1800,.04,'sine',.015);};
  var sz=0;hit('g41_spider',X+.45,1.4,Z,.45);
  anim(function(t){var a=sz>t,y=a?1.0+Math.abs(Math.sin(t*6))*.5:1.5+Math.sin(t*.7)*.25;sp.position.set(.45,y,0);th1.scale.y=2.2-y;th1.position.set(.45,(2.2+y)/2,0);sp.rotation.y=t*(a?4:.5);});
  F41('green-spider','g_green');
})();
}catch(e){console.warn('r41_garden',e);}
});
