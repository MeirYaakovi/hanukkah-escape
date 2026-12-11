/* wing_r73_garden: ריצה 73 - הגן. 2 משחקים (g_pond שייטת הברווזים, g_court גדרות אלכסוניות; 50/50, CASTLE.r73force) + 4 עצמים. */
addWing('r73_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r73=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F60(key,room){C.feat=C.feat||{};C.feat['garden_r73_'+key]=room;C.feats=C.feats||[];C.feats.push('r73:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r73force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR73=true;C.r73games=C.r73games||{};C.r73games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F60('game_'+key,id);
}




/* משחק 1. g_pond: "שייטת הברווזים" - ספינות קרב 6x6 עם ברווזים. אין נגיעה בין ברווזים (גם באלכסון), לפי הסכומים בצדדים */
variant('g_pond','duck-fleet',function(box,g){
  var N=6,SZ=[3,2,2,1,1],sol,rs,cs,st0=[],sel=[];
  function rnd(n){return Math.floor(Math.random()*n);}
  function gen(){
    for(var tries=0;tries<200;tries++){
      sol=[];for(var r=0;r<N;r++)sol.push([0,0,0,0,0,0]);var okAll=true;
      for(var k=0;k<SZ.length&&okAll;k++){var placed=false;
        for(var a=0;a<60&&!placed;a++){var h=Math.random()<.5,r0=rnd(h?N:N-SZ[k]+1),c0=rnd(h?N-SZ[k]+1:N),cl=[];
          for(var i=0;i<SZ[k];i++)cl.push([r0+(h?0:i),c0+(h?i:0)]);
          var fine=cl.every(function(p){for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){var rr=p[0]+dr,cc=p[1]+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&sol[rr][cc])return false;}return true;});
          if(fine){cl.forEach(function(p){sol[p[0]][p[1]]=1;});placed=true;}}
        if(!placed)okAll=false;}
      if(okAll)break;}
    rs=[];cs=[];for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sol[r][c];rs.push(s);}
    for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=sol[r][c];cs.push(s);}
    var all=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sol[r][c])all.push([r,c]);
    st0=[];for(var r=0;r<N;r++)st0.push([0,0,0,0,0,0]);
    for(var i=0;i<2;i++){var p=all.splice(rnd(all.length),1)[0];st0[r=p[0]][p[1]]=1;}
    sel=st0.map(function(x){return x.slice();});}
  gen();
  head(box,'🦆 שייטת הברווזים','באגם שוחים שלושה סוגי שיירות: שיירה של שלושה ברווזים, שתי שיירות של שניים ושני ברווזים בודדים, כולן בקו ישר. אסור ששיירות ייגעו זו בזו, גם לא בפינה. המספרים בצדדים אומרים כמה ברווזים יש בכל שורה ובכל עמודה. לחיצה: ברווז, לחיצה נוספת: מים, ועוד אחת: ריק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,36px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[],rl=[],cl=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:36px;height:36px;min-height:36px;min-width:36px;font-size:20px;background:#1f4a6a',null,gr);
      b.onclick=function(){if(g.won||st0[r][c])return;sel[r][c]=(sel[r][c]+1)%3;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);
    rl.push(el('div','display:flex;align-items:center;justify-content:center;font-size:17px;color:#ffe9b0;font-weight:bold',null,gr));}
  for(var c=0;c<N;c++)cl.push(el('div','text-align:center;font-size:17px;color:#ffe9b0;font-weight:bold;padding-top:2px',null,gr));
  function cnt(){var a=[],b=[];for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sel[r][c]===1?1:0;a.push(s);}for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=sel[r][c]===1?1:0;b.push(s);}return [a,b];}
  function fleetOk(){var seen=[],sizes=[];for(var r=0;r<N;r++){seen.push([0,0,0,0,0,0]);}
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sel[r][c]===1&&!seen[r][c]){var q=[[r,c]],cmp=[];seen[r][c]=1;
      while(q.length){var p=q.pop();cmp.push(p);for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){var rr=p[0]+dr,cc=p[1]+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&sel[rr][cc]===1&&!seen[rr][cc]){seen[rr][cc]=1;q.push([rr,cc]);}}}
      var rr0=cmp[0][0],cc0=cmp[0][1],sameR=cmp.every(function(p){return p[0]===rr0;}),sameC=cmp.every(function(p){return p[1]===cc0;});
      if(!sameR&&!sameC)return false;var ks=cmp.map(function(p){return sameR?p[1]:p[0];}).sort(function(a,b){return a-b;});
      if(ks[ks.length-1]-ks[0]!==cmp.length-1)return false;sizes.push(cmp.length);}
    sizes.sort();return sizes.join()==='1,1,2,2,3';}
  function ok(){var s=cnt();for(var i=0;i<N;i++)if(s[0][i]!==rs[i]||s[1][i]!==cs[i])return false;return fleetOk();}
  function paint(){var s=cnt();for(var r=0;r<N;r++){for(var c=0;c<N;c++){var v=sel[r][c];cells[r][c].textContent=v===1?'🦆':v===2?'🌊':'';cells[r][c].style.background=st0[r][c]?'#7a6a1a':v===1?'#2a6a9a':v===2?'#15354f':'#1f4a6a';}
      rl[r].textContent=(s[0][r]===rs[r]?'✓ ':'')+rs[r];rl[r].style.color=s[0][r]===rs[r]?'#8f8':s[0][r]>rs[r]?'#f88':'#ffe9b0';}
    for(var c=0;c<N;c++){cl[c].textContent=(s[1][c]===cs[c]?'✓ ':'')+cs[c];cl[c].style.color=s[1][c]===cs[c]?'#8f8':s[1][c]>cs[c]?'#f88':'#ffe9b0';}}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל השיירות שוחות בסדר מושלם, בלי נגיעות, והסכומים מסתדרים. הברווזים מצקצקים בהערכה.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c]?1:0;paint();if(ok())g.win('השייטת במקומה.');};
});

/* משחק 2. g_court: "גדרות אלכסוניות" - בכל משבצת גדר אלכסונית אחת. המספרים בפינות אומרים כמה גדרות נוגעות בעמוד, ואסור שהגדרות ייסגרו לדיר */
variant('g_court','slant-fences',function(box,g){
  var N=5,V=N+1,sol,clue,sel,CS=46,uf;
  function fnd(a){while(uf[a]!==a){uf[a]=uf[uf[a]];a=uf[a];}return a;}
  function gen(){
    for(;;){uf=[];for(var i=0;i<V*V;i++)uf.push(i);sol=[];var good=true;
      for(var r=0;r<N&&good;r++){sol.push([]);for(var c=0;c<N;c++){var f=Math.random()<.5?1:0,a,b,a2,b2;
        function ends(t){return t?[r*V+c+1,(r+1)*V+c]:[r*V+c,(r+1)*V+c+1];}
        var e=ends(f);if(fnd(e[0])===fnd(e[1])){f=1-f;e=ends(f);if(fnd(e[0])===fnd(e[1])){good=false;break;}}
        uf[fnd(e[0])]=fnd(e[1]);sol[r].push(f);}}
      if(good)break;}
    clue=[];for(var i=0;i<V*V;i++)clue.push(-1);
    var cnt=vcount(sol);for(var i=0;i<V*V;i++)if(Math.random()<.7)clue[i]=cnt[i];
    sel=[];for(var r=0;r<N;r++)sel.push([-1,-1,-1,-1,-1]);}
  function vcount(m){var a=[];for(var i=0;i<V*V;i++)a.push(0);
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(m[r][c]<0)continue;var e=m[r][c]?[r*V+c+1,(r+1)*V+c]:[r*V+c,(r+1)*V+c+1];a[e[0]]++;a[e[1]]++;}return a;}
  function loopy(m){uf=[];for(var i=0;i<V*V;i++)uf.push(i);
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(m[r][c]<0)continue;var e=m[r][c]?[r*V+c+1,(r+1)*V+c]:[r*V+c,(r+1)*V+c+1];if(fnd(e[0])===fnd(e[1]))return true;uf[fnd(e[0])]=fnd(e[1]);}return false;}
  gen();
  head(box,'🚧 גדרות אלכסוניות','בכל משבצת מקימים גדר אחת באלכסון, בכיוון שתבחרו. המספר בעיגול אומר כמה גדרות נוגעות בעמוד הזה. אסור שהגדרות יסגרו יחד לדיר סגור, כי הכבשים רוצים לצאת. לחיצה: גדר אחת, לחיצה נוספת: הגדר השנייה, ועוד אחת: ריק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var W=N*CS,wrap=el('div','position:relative;width:'+W+'px;height:'+W+'px;margin:18px auto;direction:ltr;background:#3d5a24;border-radius:6px',null,box),cells=[],cls=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'position:absolute;left:'+(c*CS)+'px;top:'+(r*CS)+'px;width:'+CS+'px;height:'+CS+'px;font-size:40px;line-height:1;background:rgba(0,0,0,.12);border-radius:0;border:1px solid rgba(255,255,255,.18);color:#e9c98a',null,wrap);
      b.onclick=function(){if(g.won)return;sel[r][c]=sel[r][c]<1?sel[r][c]+1:-1;if(sel[r][c]<0)sel[r][c]=-1;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  for(var i=0;i<V*V;i++){var vr=Math.floor(i/V),vc=i%V,d=el('div','position:absolute;pointer-events:none;width:22px;height:22px;border-radius:11px;background:#14230a;border:1px solid #9c9;font-size:13px;font-weight:bold;display:flex;align-items:center;justify-content:center;color:#ffe9b0;left:'+(vc*CS-11)+'px;top:'+(vr*CS-11)+'px',null,wrap);
    if(clue[i]<0)d.style.display='none';cls.push(d);}
  function paint(){var cnt=vcount(sel);for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c];cells[r][c].textContent=v===0?'╲':v===1?'╱':'';}
    for(var i=0;i<V*V;i++)if(clue[i]>=0){cls[i].textContent=clue[i];cls[i].style.color=cnt[i]===clue[i]?'#8f8':cnt[i]>clue[i]?'#f88':'#ffe9b0';}
    st.textContent=loopy(sel)?'הגדרות סגרו דיר. פתחו אותו.':'';}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sel[r][c]<0)return false;if(loopy(sel))return false;var cnt=vcount(sel);for(var i=0;i<V*V;i++)if(clue[i]>=0&&cnt[i]!==clue[i])return false;return true;}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('הגדרות עומדות, אין דיר סגור והעמודים מרוצים. הכבשים יוצאות לרעות.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(ok())g.win('הגדר שלמה.');};
});

/* 3. g_green: שעון חול ענק על עמוד עץ; בלחיצה מתהפך והחול מתחיל לזלוג */
(function(){
  var X=20.3,Z=20.2,g=G(X,0,Z,0),wd=M(0x7a5230,.9),gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,metalness:0,transparent:true,opacity:.28,depthWrite:false}),sd=M(0xd09a30,1),k0=-30,fk=-9,ori=0;
  Cy(g,.3,.12,M(0x8a8a86,.95),0,.06,0);Cy(g,.07,.7,wd,0,.47,0);
  var fr=new T.Group();fr.position.y=1.35;g.add(fr);
  Cy(fr,.26,.05,wd,0,-.5,0);Cy(fr,.26,.05,wd,0,.5,0);
  [[.2,.2],[-.2,.2],[.2,-.2],[-.2,-.2]].forEach(function(p){Cy(fr,.015,1.0,wd,p[0],0,p[1]);});
  var b1=El(fr,.19,.3,.19,gl,0,.27,0),b2=El(fr,.19,.3,.19,gl,0,-.27,0);Cy(fr,.025,.06,gl,0,0,0);
  var st=El(g,.15,.2,.15,sd,0,1.62,0),sb=El(g,.16,.1,.16,sd,0,1.1,0),sm=Cy(g,.008,.5,sd,0,1.1,0);
  C.items.g73_hourglass=function(){k0=gt;fk=gt;ori++;C.sfx('chat');C.toast('⏳ שעון החול מתהפך. החול זולג בסבלנות של גנן, וכל גרגיר יודע בדיוק לאן הוא הולך. הזמן, אגב, מכוון לפי הדובדבנים.');tone(520,.12,'sine',.03);tone(390,.2,'sine',.03,.2);};
  hit('g73_hourglass',X,1.35,Z,.55);
  anim(X,Z,function(t){var rot=ori?Math.min(1,(t-fk)/.9):1,e=rot*rot*(3-2*rot);fr.rotation.z=ori?(ori-1)*PI+PI*e:0;
    var f=ori?(rot<1?0:Math.min(1,(t-k0-.9)/18)):Math.min(1,t/40),sy=.02+.22*(1-f),by=.02+.2*f;
    st.visible=sb.visible=rot>=1;sm.visible=rot>=1&&f<1;
    st.scale.set(.15,sy,.15);st.position.y=1.38+sy;sb.scale.set(.16,by,.16);sb.position.y=.81+by;sm.scale.y=1;});
  F60('hourglass','g_green');
})();

/* 4. g_pond: מגדלור גינה קטן עם אלומת אור מסתובבת */
(function(){
  var X=43.4,Z=-6.4,g=G(X,0,Z,0),wh=M(0xf4f0e8,.8),rd=M(0xc03a2a,.8),st=M(0x6a6a68,.95),lamp=new T.MeshBasicMaterial({color:0xfff2b0}),k0=-9;
  El(g,.5,.18,.5,st,0,.05,0);Cy(g,.26,.25,rd,0,.2,0).scale.set(.26,.25,.26);
  var tw=new T.Mesh(new T.CylinderGeometry(.16,.24,1,10),wh);tw.position.y=.85;g.add(tw);
  var tw2=new T.Mesh(new T.CylinderGeometry(.19,.21,.25,10),rd);tw2.position.y=.75;g.add(tw2);
  Cy(g,.24,.05,M(0x2a2a2a,.6),0,1.37,0);var lm=El(g,.1,.1,.1,lamp,0,1.46,0);
  Cy(g,.14,.14,new T.MeshStandardMaterial({color:0xcfe8f0,transparent:true,opacity:.35,roughness:.1,depthWrite:false}),0,1.46,0);
  Cn(g,.17,.2,rd,0,1.65,0);
  var bm=new T.Group();bm.position.y=1.46;g.add(bm);
  var bc=new T.Mesh(new T.ConeGeometry(.28,2.4,10,1,true),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.16,depthWrite:false,side:2,blending:T.AdditiveBlending}));bc.rotation.z=PI/2;bc.position.x=1.2;bm.add(bc);
  C.items.g73_lighthouse=function(){k0=gt+5;C.sfx('chat');C.toast('🗼 המגדלור הקטן מזרז את האלומה. הוא מתכוון להזהיר מפני סלעים, אבל כאן יש רק ברווזים, והם לא מתרגשים.');tone(130,.8,'sawtooth',.03);tone(110,1,'sawtooth',.03,.9);};
  hit('g73_lighthouse',X,1.0,Z,.6);
  var a=0,lt=0;
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/5);var dt=Math.min(.1,t-lt);lt=t;a+=dt*(.8+q*4);bm.rotation.y=a;lm.scale.setScalar(.1*(1+.15*Math.sin(t*6)*(q>0?1:0)));});
  F60('lighthouse','g_pond');
})();

/* 5. g_veg: שלוש אלומות חיטה קשורות נשענות על הקיר; בלחיצה מתנדנדות ברוח */
(function(){
  var X=32.4,Z=-5.8,g=G(X,0,Z,0),st=M(0xe0a830,.95),ear=M(0xb87a1c,.9),tie=M(0x6a3a1e,.9),k0=-9,sh=[];
  [[-.4,0,.12],[.4,0,-.12],[0,.15,0]].forEach(function(p,i){var s=new T.Group();s.position.set(p[0],0,p[1]);g.add(s);var b=new T.Group();s.add(b);b.rotation.z=p[2];
    Cy(b,.1,.9,st,0,.45,0);Cn(b,.2,.4,st,0,.18,0).rotation.x=PI;Cy(b,.115,.05,tie,0,.5,0);
    Cn(b,.17,.4,ear,0,1.1,0);for(var k=0;k<5;k++){var a=k*1.26;El(b,.02,.14,.02,ear,Math.cos(a)*.1,1.22,Math.sin(a)*.1).rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4);}
    sh.push(b);});
  Cy(g,.012,1.1,M(0x5a3a1e,.9),.62,.55,.28).rotation.z=.12;
  C.items.g73_sheaves=function(){k0=gt+3;C.sfx('chat');C.toast('🌾 האלומות מתנדנדות ברוח וממלמלות על הקציר. אחת מהן טוענת שהיא באמת חיטה, ושתיים האחרות סתם שחת.');tone(400,.1,'triangle',.02);tone(480,.1,'triangle',.02,.15);tone(360,.2,'triangle',.02,.3);};
  hit('g73_sheaves',X,.7,Z,.8);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3);for(var i=0;i<3;i++){sh[i].rotation.x=Math.sin(t*.8+i*2)*.01+q*Math.sin(t*9+i*1.3)*.1;}});
  F60('sheaves','g_veg');
})();

/* 6. g_orchard: חצוצרת פליז על חצובה; בלחיצה תקיעה וגלי קול מתרחבים */
(function(){
  var X=39.4,Z=10.2,g=G(X,0,Z,PI*.25),wd=M(0x6a4a26,.9),br=M(0xd8a830,.35,.7),k0=-9,ring=[];
  [0,2.09,4.19].forEach(function(a){var l=Cy(g,.02,1.0,wd,Math.cos(a)*.12,.5,Math.sin(a)*.12);l.rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2);});
  var hn=new T.Group();hn.position.y=1.05;g.add(hn);
  var tb=Cy(hn,.03,.7,br,0,0,0);tb.rotation.z=PI/2;
  var bl=new T.Mesh(new T.ConeGeometry(.2,.4,12,1,true),new T.MeshStandardMaterial({color:0xd8a830,roughness:.35,metalness:.7,side:2}));bl.rotation.z=-PI/2;bl.position.x=.5;hn.add(bl);
  var lp=new T.Mesh(new T.TorusGeometry(.12,.015,6,14),br);lp.position.set(-.15,0,0);hn.add(lp);Cy(hn,.04,.06,br,-.38,0,0).rotation.z=PI/2;
  for(var i=0;i<3;i++){var r=new T.Mesh(new T.RingGeometry(.9,1,16),new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:0,depthWrite:false,side:2}));r.rotation.y=PI/2;r.position.set(.75,0,0);hn.add(r);ring.push(r);}
  hn.rotation.z=.15;
  C.items.g73_horn=function(){k0=gt+2.5;C.sfx('chat');C.toast('📯 טה-טה-טה-טההה! החצוצרה מכריזה על הגעת חנוכה לפרדס. התפוחים מוחאים כפיים בשקט, ככל שאפשר לתפוחים.');tone(392,.25,'sawtooth',.035);tone(392,.25,'sawtooth',.035,.3);tone(523,.6,'sawtooth',.035,.6);};
  hit('g73_horn',X,1.1,Z,.7);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/2.5);hn.rotation.z=.15+q*Math.sin(t*20)*.03;
    for(var i=0;i<3;i++){var r=ring[i];if(q<=0){r.visible=false;continue;}r.visible=true;var u=((2.5-q)*1.2+i*.33)%1;r.position.x=.75+u*.5;r.scale.setScalar(.2+u*.5);r.material.opacity=.4*(1-u);}});
  F60('horn','g_orchard');
})();
}catch(e){console.warn('r73_garden',e);}
});
