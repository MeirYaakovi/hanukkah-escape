addWing('r66_basement',function(C){
  /* ריצה 66: מרתף. שני משחקים חדשים (b_cellar הזזת החביות, b_secret מראות האור; מתחלפים 50/50 עם הקיים, CASTLE.r66force=true כופה) ועוד שלושה חפצים וצליל: צינור דואר פנאומטי, גולם חימר, שדון כביסה, קרקוש צינורות. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r66_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r66_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r66:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r66=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);if(fn)fn();else C.sfx('pick');};ihit(key,x,y,z,r);}
  function tn2(f,d,ty,v,dl){try{if(typeof tone==='function')tone(f,d,ty||'sine',v||.05,dl||0);}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r66force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r66games=C.r66games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,200);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחק: הזזת החביות ביקב (סוקובן) ===== */
  try{variant('b_cellar','barrels',function(box,g){
    head(box,'🛢️ הזזת החביות','דחפו את שתי החביות אל הסימנים ◎ שעל רצפת היקב. אפשר רק לדחוף (לא למשוך), ואי אפשר לדחוף שתי חביות יחד.');
    var LV=['####  ','# ◎#  ','#  ###','#*@  #','#  $ #','#  ###','####  '];
    // ◎ יעד, * חבית על יעד, $ חבית, @ שחקן
    var W=6,H=7,walls={},goals={},bx0=[],px0,x,y,ch;
    for(y=0;y<H;y++)for(x=0;x<W;x++){ch=LV[y].charAt(x);if(ch==='#')walls[x+','+y]=1;
      if(ch==='◎'||ch==='*')goals[x+','+y]=1;if(ch==='$'||ch==='*')bx0.push([x,y]);if(ch==='@')px0=[x,y];}
    var inn={},fq=[[px0[0],px0[1]]],fi;inn[px0[0]+','+px0[1]]=1;
    for(fi=0;fi<fq.length;fi++){[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=fq[fi][0]+d[0],b=fq[fi][1]+d[1],k=a+','+b;if(a<0||b<0||a>=W||b>=H||walls[k]||inn[k])return;inn[k]=1;fq.push([a,b]);});}
    var px,py,bs,mv,hist=[];
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:4px;min-height:22px',null,box);
    var gr=el('div','display:grid;grid-template-columns:repeat('+W+',38px);gap:2px;justify-content:center;direction:ltr;margin:6px auto',null,box);
    var cells=[];for(y=0;y<H;y++)for(x=0;x<W;x++){cells.push(el('div','width:38px;height:38px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:24px;line-height:1',null,gr));}
    function hasB(a,b){for(var i=0;i<bs.length;i++)if(bs[i][0]===a&&bs[i][1]===b)return i;return -1;}
    function paint(){var n=0;for(y=0;y<H;y++)for(x=0;x<W;x++){var c=cells[y*W+x],k=x+','+y;
      if(walls[k]){c.style.background='#6a625a';c.textContent='';c.style.visibility='visible';}
      else{c.style.visibility=inn[k]?'visible':'hidden';c.style.background='#4a3a28';c.textContent=goals[k]?'◎':'';c.style.color='#ffd24a';}
      if(hasB(x,y)>=0){c.textContent='🛢️';c.style.background=goals[k]?'#6a7a2a':'#7a4a1c';}
      if(x===px&&y===py){c.textContent='🧑';}
      c.setAttribute('aria-label',walls[k]?'קיר':hasB(x,y)>=0?'חבית':x===px&&y===py?'אתה':goals[k]?'יעד':'רצפה');}
      for(var i=0;i<bs.length;i++)if(goals[bs[i][0]+','+bs[i][1]])n++;return n;}
    function reset(){px=px0[0];py=px0[1];bs=bx0.map(function(b){return b.slice();});mv=0;hist=[];paint();info.textContent='צעדים: 0';}
    function step(dx,dy,quiet){var nx=px+dx,ny=py+dy,k=nx+','+ny;if(walls[k])return false;var i=hasB(nx,ny);
      if(i>=0){var tx=nx+dx,ty=ny+dy;if(walls[tx+','+ty]||hasB(tx,ty)>=0)return false;hist.push([px,py,i,bs[i][0],bs[i][1]]);bs[i][0]=tx;bs[i][1]=ty;if(!quiet){C.sfx('pick');tn2(140,.1,'triangle',.06);}}
      else hist.push([px,py,-1,0,0]);
      px=nx;py=ny;mv++;return true;}
    function check(){var n=paint();info.textContent='צעדים: '+mv+' · חביות במקום: '+n+'/2';
      if(n===bs.length){info.textContent='כל החביות במקומן!';g.later(function(){g.win('החביות הונחו על סימניהן והמעבר ביקב נפתח.');},450);}}
    function mvE(dx,dy){if(g.dead)return;if(step(dx,dy))check();else{C.sfx('bad');}}
    function undo(){if(g.dead||!hist.length)return;var h=hist.pop();if(h[2]>=0){bs[h[2]][0]=h[3];bs[h[2]][1]=h[4];}px=h[0];py=h[1];mv--;paint();info.textContent='צעדים: '+mv;}
    var pad=el('div','display:grid;grid-template-columns:repeat(3,52px);gap:4px;justify-content:center;direction:ltr;margin:6px auto',null,box);
    function pb(t,dx,dy,lab){var b=el('button',BTN+'width:52px;height:48px',t,pad);b.setAttribute('aria-label',lab);b.onclick=function(){mvE(dx,dy);};return b;}
    el('div','',null,pad);pb('▲',0,-1,'למעלה');el('div','',null,pad);pb('◀',-1,0,'שמאלה');pb('▼',0,1,'למטה');pb('▶',1,0,'ימינה');
    var rw=el('div','display:flex;gap:8px;justify-content:center;margin-top:4px',null,box);
    var ub=el('button',BTN+'font-size:15px;padding:0 14px','↶ צעד אחורה',rw);ub.onclick=undo;
    var rs=el('button',BTN+'font-size:15px;padding:0 14px','↺ מההתחלה',rw);rs.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){reset();var key=function(p,b){return p[0]+','+p[1]+'|'+b.map(function(q){return q[0]+','+q[1];}).sort().join(';');};
      var D=[[0,-1,'u'],[0,1,'d'],[-1,0,'l'],[1,0,'r']],q=[[px,py,bs.map(function(b){return b.slice();}),[]]],seen={},h,path=null,j;seen[key([px,py],bs)]=1;
      for(h=0;h<q.length&&!path;h++){var s=q[h];for(j=0;j<4;j++){var nx=s[0]+D[j][0],ny=s[1]+D[j][1];if(walls[nx+','+ny])continue;var nb=s[2].map(function(b){return b.slice();}),bi=-1,i2;
          for(i2=0;i2<nb.length;i2++)if(nb[i2][0]===nx&&nb[i2][1]===ny)bi=i2;
          if(bi>=0){var tx=nx+D[j][0],ty=ny+D[j][1],bad=walls[tx+','+ty];for(i2=0;i2<nb.length;i2++)if(nb[i2][0]===tx&&nb[i2][1]===ty)bad=1;if(bad)continue;nb[bi][0]=tx;nb[bi][1]=ty;}
          var ks=key([nx,ny],nb);if(seen[ks])continue;seen[ks]=1;var p2=s[3].concat([j]);
          if(nb.every(function(b){return goals[b[0]+','+b[1]];})){path=p2;break;}q.push([nx,ny,nb,p2]);}}
      (path||[]).forEach(function(j2){step(D[j2][0],D[j2][1],true);});paint();g.win('החביות הונחו על סימניהן והמעבר ביקב נפתח.');};
  });}catch(e){ERR('barrels',e);}

  /* ===== משחק: מראות האור במעבר הסודי ===== */
  try{variant('b_secret','mirrors',function(box,g){
    head(box,'🪞 מראות האור','הפנס משמאל שולח קרן. לחצו על מראה כדי להפוך את הנטייה שלה, וכוונו את הקרן אל המנורה 🕎 שבצד ימין. הקרן נעצרת בקיר ■.');
    var N=7,ROW=1,TG=[6,4],MS=[[0,1],[2,5],[2,2],[0,2],[6,5]],WS=[[6,1],[3,2],[5,1],[3,4]],ST=21,mir={},walls={},cells={},i,x,y;
    WS.forEach(function(c){walls[c[0]+','+c[1]]=1;});
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:4px;min-height:22px',null,box);
    var wrap=el('div','display:flex;align-items:center;justify-content:center;direction:ltr;gap:2px;margin:6px 0',null,box);
    var lampCol=el('div','display:flex;flex-direction:column;justify-content:flex-start;width:26px;height:'+(N*34)+'px;padding-top:'+(ROW*34+4)+'px;box-sizing:border-box;font-size:22px',null,wrap);lampCol.textContent='🔦';
    var gr=el('div','display:grid;grid-template-columns:repeat('+N+',32px);gap:2px',null,wrap);
    for(y=0;y<N;y++)for(x=0;x<N;x++){var c=el('div','width:32px;height:32px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;line-height:1;background:#2a2630;color:#fff;user-select:none;touch-action:manipulation',null,gr);cells[x+','+y]=c;
      if(walls[x+','+y]){c.textContent='■';c.style.background='#444';c.style.color='#777';c.setAttribute('aria-label','קיר');}}
    MS.forEach(function(m,j){var c=cells[m[0]+','+m[1]];c.style.cursor='pointer';c.style.border='1px solid rgba(255,255,255,.3)';c.setAttribute('role','button');c.setAttribute('aria-label','מראה');c.onclick=function(){if(g.dead)return;mir[m[0]+','+m[1]]^=1;C.sfx('pick');tn2(mir[m[0]+','+m[1]]?600:480,.07,'triangle',.04);paint();};});
    cells[TG[0]+','+TG[1]].textContent='🕎';
    function trace(){var x=-1,y=ROW,dx=1,dy=0,seen={},n=0,lit=[];while(n++<80){x+=dx;y+=dy;if(x<0||y<0||x>=N||y>=N)return{hit:false,lit:lit};
        if(walls[x+','+y])return{hit:false,lit:lit};lit.push(x+','+y);if(x===TG[0]&&y===TG[1])return{hit:true,lit:lit};
        var m=mir[x+','+y];if(m!=null){var t=dx;if(m===0){dx=-dy;dy=-t;}else{dx=dy;dy=t;}}
        var k=x+','+y+','+dx+','+dy;if(seen[k])return{hit:false,lit:lit};seen[k]=1;}return{hit:false,lit:lit};}
    function paint(){var r=trace(),k;for(k in cells){if(walls[k])continue;var c=cells[k],lit=r.lit.indexOf(k)>=0;c.style.background=lit?'#7a6320':'#2a2630';
        if(mir[k]!=null)c.textContent=mir[k]?'\\':'/';}
      cells[TG[0]+','+TG[1]].style.background=r.hit?'#b8860b':(r.lit.indexOf(TG[0]+','+TG[1])>=0?'#7a6320':'#2a2630');
      if(r.hit){info.textContent='הקרן הדליקה את המנורה!';if(!g.won){g.later(function(){g.win('הקרן פגעה במנורה והמעבר הסודי נפתח.');},500);}}else info.textContent='הקרן עוד לא הגיעה למנורה';return r.hit;}
    function setM(mask){MS.forEach(function(m,j){mir[m[0]+','+m[1]]=(mask>>j)&1;});}
    var rs=el('button',BTN+'font-size:15px;padding:0 14px;margin:6px auto;display:block','↺ מהתחלה',box);rs.onclick=function(){if(g.dead)return;setM(ST);paint();};
    setM(ST);paint();
    g.solve=function(){for(var m=0;m<32;m++){setM(m);if(trace().hit){paint();return;}}};
  });}catch(e){ERR('mirrors',e);}

  /* ===== חפצים ===== */
  /* basement_hall: צינור דואר פנאומטי עם קפסולה */
  try{var a1=gp(0,0,18.7,0),cap,capT=0,capDir=1,brass=sm(0xb08a3a,.35,.7),cop=sm(0x8a5a30,.4,.6);
    var tube=ad(a1,gC,sm(0xa8a8a0,.3,.6),.07,20,.07,0,2.95,0);tube.rotation.z=PI/2;
    for(var bi=-8;bi<=8;bi+=4){ad(a1,gB,sm(0x333333,.6,.4),.04,.22,.05,bi,3.06,0);ad(a1,gC,sm(0x333333,.6,.4),.085,.03,.085,bi,2.95,0).rotation.z=PI/2;}
    cap=new T.Group();cap.position.set(-9.5,2.95,.09);a1.add(cap);
    var cb=ad(cap,gC,sm(0xe8d8a0,.4,.3),.045,.2,.045,0,0,0);cb.rotation.z=PI/2;ad(cap,gS,brass,.05,.05,.05,.1,0,0);ad(cap,gS,brass,.05,.05,.05,-.1,0,0);
    [-10,10].forEach(function(px){ad(a1,gB,brass,.4,.3,.3,px,2.9,.05);ad(a1,gC,cop,.1,.05,.1,px,2.72,.05);ad(a1,gS,sm(0xe8e0c0,.3),.06,.06,.02,px,2.9,.21);});
    var tg=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#2a1c10';c.fillRect(0,0,w,h);c.fillStyle='#e8c870';c.font='bold 30px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('דואר פנימי',w/2,h/2);});
    var tp=new T.Mesh(gP,new T.MeshBasicMaterial({map:tg}));tp.scale.set(.5,.12,1);tp.position.set(10,2.58,.211);a1.add(tp);
    a1.userData.r66=1;var capFrom=-9.5,capTo=9.5;
    anims.push(function(t){if(!inRoom('basement_hall'))return;var u=capT-t;if(u>0){var p=1-u/2.2;cap.position.x=capDir>0?capFrom+(capTo-capFrom)*p:capTo-(capTo-capFrom)*p;cap.rotation.x=t*14;}else if(u>-.05){cap.rotation.x=0;}});
    item('b66_pneumatic',10,2.6,18.8,.9,['צינור דואר פנאומטי 📮. הקפסולה נשאבת לאורך המסדרון בשריקה.','בתוך הקפסולה פתק: "אל: משפחת מכבי. מאת: המרתף. נא לא לשאול."','מי שולח הודעות בצינור כשיש כאן אפס קליטה? בדיוק.'],function(){capDir=capDir>0?-1:1;capT=(C._now66||0)+2.2;C.sfx('pick');for(var i=0;i<8;i++)tn2(300+i*70,.15,'sine',.035,i*.24);tn2(190,.25,'triangle',.06,2.1);});
    F('obj_pneumatic','basement_hall');}catch(e){ERR('pneumatic',e);}
  /* b_secret: גולם חימר בגומחה */
  try{var a2=gp(9.6,0,37.15,PI),clay=sm(0x8a6a4c,.95),eyeM=new T.MeshStandardMaterial({color:0x331a00,emissive:0xffa020,emissiveIntensity:.8,roughness:.5}),gl=0;
    ad(a2,gB,sm(0x5a5650,.9),.7,.35,.7,0,.175,0);
    ad(a2,gB,clay,.34,.5,.2,0,.62,0);ad(a2,gB,clay,.4,.12,.22,0,.9,0);
    ad(a2,gB,clay,.1,.42,.12,-.26,.7,0);ad(a2,gB,clay,.1,.42,.12,.26,.7,0);ad(a2,gB,clay,.12,.12,.13,-.26,.46,0);ad(a2,gB,clay,.12,.12,.13,.26,.46,0);
    ad(a2,gB,clay,.12,.3,.14,-.09,.3,.02).position.y=.37;ad(a2,gB,clay,.12,.3,.14,.09,.3,.02);
    var gh=new T.Group();gh.position.set(0,1.1,0);a2.add(gh);ad(gh,gB,clay,.26,.26,.24,0,0,0);
    ad(gh,gB,eyeM,.05,.025,.02,-.06,.03,.125);ad(gh,gB,eyeM,.05,.025,.02,.06,.03,.125);ad(gh,gB,sm(0x3a2a1c,.9),.1,.02,.02,0,-.06,.125);
    var fg=C.canvasTex(128,64,function(c,w,h){c.fillStyle='#6a4c32';c.fillRect(0,0,w,h);c.fillStyle='#d9c08a';c.font='bold 36px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('אמת',w/2,h/2+2);});
    var fp=new T.Mesh(gP,new T.MeshBasicMaterial({map:fg}));fp.scale.set(.15,.065,1);fp.position.set(0,.1,.1255);gh.add(fp);
    a2.userData.r66=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;var f=gl>t;eyeM.emissiveIntensity=f?1.6+Math.sin(t*20)*.5:.7+Math.sin(t*1.4)*.25;gh.rotation.y=f?Math.sin(t*3)*.4:Math.sin(t*.5)*.05;});
    item('b66_golem',9.6,.8,37.15,.7,['גולם חימר עומד בגומחה 🗿. עיניו נוצצות, ועל מצחו חרוטה מילה.','הוא שומר על המעבר ולא מדבר. הוא רק מסתכל בך מהצד.','אם תמחק את האות הראשונה, הוא יהפוך לסתם בובה. לא נוגעים!'],function(){gl=(C._now66||0)+2.5;C.sfx('pick');tn2(80,.6,'sawtooth',.05);tn2(70,.6,'sawtooth',.05,.3);});
    F('obj_golem','b_secret');}catch(e){ERR('golem',e);}
  /* b_laundry: שדון כביסה על סל עם גרב */
  try{var a3=gp(-6.2,0,36.8,-PI*.75),sw=0,hatG;
    var wk=sm(0xb89050,.9);ad(a3,gC,wk,.28,.34,.28,0,.17,0);ad(a3,gC,sm(0x8a6a38,.9),.3,.03,.3,0,.34,0);
    ad(a3,gC,sm(0x2a5a9a,.8),.1,.26,.1,0,.5,0);
    ad(a3,gS,sm(0xf0c8a0,.7),.075,.075,.07,0,.7,0);ad(a3,gS,sm(0xf0c8a0,.7),.016,.016,.016,0,.7,.07);
    ad(a3,gC,sm(0xf4f4f0,.95),.07,.1,.04,0,.64,.04).scale.z=.5;
    hatG=new T.Group();hatG.position.set(0,.75,0);a3.add(hatG);var hc=new T.Mesh(new T.ConeGeometry(1,1,10),sm(0xc01c28,.7));hc.scale.set(.09,.24,.09);hc.position.y=.12;hatG.add(hc);
    ad(a3,gB,sm(0xc01c28,.7),.04,.04,.1,-.09,.58,.06);
    var sock=ad(a3,gB,sm(0xe8e0d0,.9),.045,.17,.04,.1,.52,.1);sock.rotation.z=-.4;ad(a3,gB,sm(0x7a1226,.9),.047,.05,.042,.115,.45,.1).rotation.z=-.4;
    ad(a3,gS,sm(0x111111,.4),.008,.008,.008,-.025,.71,.07);ad(a3,gS,sm(0x111111,.4),.008,.008,.008,.025,.71,.07);
    a3.userData.r66=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;var j=sw>t;hatG.rotation.z=j?Math.sin(t*22)*.25:Math.sin(t*1.1)*.03;a3.position.y=FY+(j?Math.abs(Math.sin(t*12))*.04:0);});
    item('b66_gnome',-6.2,.6,36.8,.6,['שדון כביסה בכובע אדום 🧦. הוא יושב בסל ומחזיק גרב בודדת.','"זה לא אני שגנבתי את הגרב השנייה", הוא לוחש. אף אחד לא שאל.','השדון מחייך כאילו יודע איפה כל הגרביים האבודות בעולם.'],function(){sw=(C._now66||0)+1.6;C.sfx('pick');tn2(900,.06,'triangle',.04);tn2(1100,.06,'triangle',.04,.1);tn2(1300,.08,'triangle',.04,.2);});
    F('obj_gnome','b_laundry');}catch(e){ERR('gnome',e);}
  /* b_boiler: קרקוש צינורות. צליל בלבד */
  try{var nk2=12;
    anims.push(function(t){if(!inRoom('b_boiler'))return;if(t<nk2)return;nk2=t+16+Math.random()*14;
      var n=2+Math.floor(Math.random()*3);for(var i=0;i<n;i++){tn2(210+Math.random()*60,.12,'square',.035,i*.22);tn2(420,.05,'triangle',.03,i*.22);}tn2(70,.7,'sine',.06,n*.22);});
    F('snd_pipes','b_boiler');}catch(e){ERR('pipes',e);}
  C.winAnim.push(function(t){C._now66=t;});
  }catch(e){console.error('r66_basement',e);}
});
