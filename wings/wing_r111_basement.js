addWing('r111_basement',function(C){
  /* ריצה 111: מרתף. שני משחקים חדשים (50/50; CASTLE.r111force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r111_'+k]=room;C.feats.push('r111:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gTor=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r111=1;root.userData.r111root=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r111force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r111games=C.r111games||{};C.r111games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,200);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* דוד הקיטור: "דליפות קיטור" - שולה מוקשים 6x6 עם שש דליפות. פותחים כל משבצת בטוחה; המספר אומר כמה דליפות צמודות (כולל אלכסון) */
  variant('b_boiler','steamleaks',function(box,g){
    head(box,'💨 דליפות קיטור','בלוח מסתתרות שש דליפות קיטור. לחצו על משבצת כדי לפתוח אותה: המספר שבה אומר כמה דליפות יש במשבצות הסמוכות לה, גם באלכסון. פתחו את כל המשבצות הבטוחות בלי לפתוח דליפה. כפתור הדגל מאפשר לסמן משבצת חשודה.');
    var N=6,M=6,mine=null,rev,flg,over=false,flagMode=false,NC=['','#6ad0ff','#7aff9a','#ff9a6a','#c58aff','#ffd470','#6ad0c0','#fff','#aaa'];
    var gr=el('div','display:grid;grid-template-columns:repeat('+N+',46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var fb=el('button',BTN+'display:block;margin:6px auto;padding:0 16px;font-size:16px',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function fresh(){rev=[];flg=[];for(var i=0;i<N;i++){rev.push([]);flg.push([]);for(var j=0;j<N;j++){rev[i].push(false);flg[i].push(false);}}mine=null;over=false;}
    function nb(i,j,f){for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var x=i+a,y=j+b;if(x>=0&&y>=0&&x<N&&y<N)f(x,y);}}
    function gen(ai,aj){mine=[];var i,j;for(i=0;i<N;i++){mine.push([]);for(j=0;j<N;j++)mine[i].push(false);}
      var cand=[];for(i=0;i<N;i++)for(j=0;j<N;j++)if(Math.abs(i-ai)>1||Math.abs(j-aj)>1)cand.push([i,j]);
      for(var k=0;k<M;k++){var p=cand.splice(ri(0,cand.length-1),1)[0];mine[p[0]][p[1]]=true;}}
    function cnt(i,j){var c=0;nb(i,j,function(x,y){if(mine[x][y])c++;});return c;}
    function open(i,j){var st=[[i,j]];while(st.length){var p=st.pop(),a=p[0],b=p[1];if(rev[a][b])continue;rev[a][b]=true;flg[a][b]=false;if(cnt(a,b)===0)nb(a,b,function(x,y){if(!rev[x][y]&&!mine[x][y])st.push([x,y]);});}}
    function safeLeft(){var n=0;for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!mine[i][j]&&!rev[i][j])n++;return n;}
    function draw(){gr.textContent='';fb.textContent=flagMode?'🚩 מצב דגל: דלוק':'🚩 מצב דגל: כבוי';fb.style.background=flagMode?'rgba(255,120,80,.35)':'rgba(255,255,255,.1)';
      for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var r=rev[a][b],m=mine&&mine[a][b],t='',bg='rgba(255,255,255,.1)',col='#fff';
        if(r){bg='rgba(20,30,40,.55)';var c=cnt(a,b);t=c?String(c):'';col=NC[c];}
        else if(over&&m){bg='rgba(230,90,60,.6)';t='💨';}
        else if(flg[a][b])t='🚩';
        var c2=el('button',BTN+'width:46px;height:46px;font-size:'+(r?20:18)+'px;font-weight:bold;background:'+bg+';color:'+col,t,gr);
        c2.onclick=function(){click(a,b);};})(i,j);}
    function click(a,b){if(g.dead||over||rev[a][b])return;
      if(flagMode){flg[a][b]=!flg[a][b];C.sfx('pick');draw();return;}
      if(flg[a][b])return;
      if(!mine)gen(a,b);
      if(mine[a][b]){over=true;C.sfx('bad');blip(200,120,.2);draw();info.textContent='פששש! דליפה. מתחילים לוח חדש...';g.later(function(){fresh();info.textContent='';draw();},1300);return;}
      open(a,b);C.sfx('pick');blip(300+cnt(a,b)*60,0,.05);
      if(safeLeft()===0){over=true;draw();info.textContent='כל הצינורות אטומים!';blip(600,900,.15);g.later(function(){g.win('כל הדליפות אותרו.');},500);return;}
      draw();}
    fb.onclick=function(){if(g.dead||over)return;flagMode=!flagMode;draw();};
    fresh();draw();
    g.solve=function(){if(!mine)gen(0,0);for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!mine[i][j])open(i,j);over=true;draw();info.textContent='כל הצינורות אטומים!';g.later(function(){g.win('כל הדליפות אותרו.');},300);};
  });
  /* הכספת: "מיזוג מטבעות" - 2048 קטן: מחליקים מטבעות לכל כיוון, זוג זהה מתמזג לערך כפול. מגיעים למטבע 64 */
  variant('b_vault','coinmerge',function(box,g){
    head(box,'🪙 מיזוג מטבעות','לחצו על חץ והמטבעות כולם יחליקו לכיוון. שני מטבעות עם אותו ערך שנפגשים מתמזגים לאחד כפול. אחרי כל מהלך מופיע מטבע חדש. הגיעו למטבע 64. אם הלוח נתקע מתחילים מחדש.');
    var N=4,B,over=false,CO={2:'#8a6a3a',4:'#a8804a',8:'#c89a4a',16:'#d9a838',32:'#ecc030',64:'#ffe14a'};
    var gr=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:4px;justify-content:center;direction:ltr;margin:8px 0;background:rgba(0,0,0,.3);padding:6px;border-radius:12px;width:max-content;max-width:100%;box-sizing:border-box;margin-left:auto;margin-right:auto',null,box);
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(2,52px);gap:4px;justify-content:center;direction:ltr;margin:6px auto',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function empty(){var r=[];for(var i=0;i<N;i++){r.push([0,0,0,0]);}return r;}
    function spawn(){var e=[];for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!B[i][j])e.push([i,j]);if(!e.length)return;var p=e[ri(0,e.length-1)];B[p[0]][p[1]]=Math.random()<.85?2:4;}
    function start(){B=empty();spawn();spawn();over=false;info.textContent='';draw();}
    function line(a){var v=a.filter(function(x){return x;}),o=[],i=0,mv=false;while(i<v.length){if(i+1<v.length&&v[i]===v[i+1]){o.push(v[i]*2);i+=2;}else{o.push(v[i]);i++;}}while(o.length<N)o.push(0);for(i=0;i<N;i++)if(o[i]!==a[i])mv=true;return [o,mv];}
    function mvB(d){var ch=false,i,j;/* d: 0 שמאלה,1 ימינה,2 למעלה,3 למטה */
      for(i=0;i<N;i++){var a=[];for(j=0;j<N;j++)a.push(d<2?B[i][d?N-1-j:j]:B[d===2?j:N-1-j][i]);
        var r=line(a);if(r[1])ch=true;var o=r[0];for(j=0;j<N;j++){if(d<2)B[i][d?N-1-j:j]=o[j];else B[d===2?j:N-1-j][i]=o[j];}}
      return ch;}
    function hasMove(){for(var i=0;i<N;i++)for(var j=0;j<N;j++){if(!B[i][j])return true;if(i<N-1&&B[i][j]===B[i+1][j])return true;if(j<N-1&&B[i][j]===B[i][j+1])return true;}return false;}
    function best(){var m=0;B.forEach(function(r){r.forEach(function(v){if(v>m)m=v;});});return m;}
    function draw(){gr.textContent='';B.forEach(function(r){r.forEach(function(v){el('div','width:62px;height:62px;border-radius:'+(v?'50%':'10px')+';display:flex;align-items:center;justify-content:center;font-size:'+(v>=16?22:24)+'px;font-weight:bold;color:'+(v?'#2a1a00':'transparent')+';background:'+(v?CO[v]||'#fff':'rgba(255,255,255,.07)')+';'+(v?'border:3px solid #fff5':'') ,v?String(v):'',gr);});});}
    function move(d){if(g.dead||over)return;if(!mvB(d)){return;}spawn();C.sfx('pick');blip(300+best()*4,0,.05);draw();
      if(best()>=64){over=true;info.textContent='מטבע 64! מבריק.';blip(600,900,.15);g.later(function(){g.win('המטבעות התמזגו.');},500);return;}
      if(!hasMove()){over=true;info.textContent='הלוח נתקע. מתחילים מחדש...';g.later(start,1200);}}
    var ar=[['',null],['⬆️',2],['',null],['⬅️',0],['⬇️',3],['➡️',1]];
    ar.forEach(function(p){if(p[1]==null){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:52px',p[0],pad);b.onclick=function(){move(p[1]);};});
    start();
    g.solve=function(){B=empty();B[0][0]=32;B[0][1]=32;draw();over=false;move(0);};
  });

  /* ===== חפצים ===== */
  var POS={fountain:[5.95,36.4,PI/2],hen:[-5.65,28.1,-PI/2],candy:[5.95,27.7,PI/2],fryer:[-4.3,24.35,PI/2]};
  /* חדר: מזרקת שוקולד עם שלוש קערות וטיפות יורדות */
  try{var P1=POS.fountain,q1=gp(P1[0],0,P1[1],P1[2]||0),sp1=1,l1=0,dr=[];
    ad(q1,gB,sm(0x6a4a2a,.85),.66,.7,.66,0,.35,0);ad(q1,gB,sm(0xd8ccb0,.9),.74,.04,.74,0,.72,0);
    var ch=sm(0x3a1c0c,.25,.1),pl=sm(0xc8c8d0,.3,.7);
    ad(q1,gC,pl,.22,.03,.22,0,.76,0);ad(q1,gC,pl,.025,.5,.025,0,1.0,0);
    ad(q1,gC,ch,.2,.035,.2,0,.9,0);ad(q1,gC,ch,.14,.035,.14,0,1.08,0);ad(q1,gC,ch,.08,.035,.08,0,1.24,0);
    ad(q1,gS,ch,.04,.05,.04,0,1.3,0);
    var TR=[[.2,.9,.78],[.14,1.08,.9],[.08,1.24,1.08]];
    for(var i=0;i<9;i++){var d=ad(q1,gS,ch,.016,.022,.016,0,1,0);d.userData.a=i*2.1;d.userData.t=i%3;dr.push(d);}
    for(var i=0;i<6;i++){var a=i*PI/3;ad(q1,gC,sm(0xb0302a,.7),.03,.04,.03,Math.cos(a)*.27,.76+.04,Math.sin(a)*.27);ad(q1,gS,sm(0x2a8a3a,.7),.015,.015,.015,Math.cos(a)*.27,.82,Math.sin(a)*.27);}
    anims.push(function(t){if(!near(P1[0],P1[1],9))return;var dt=Math.min(.1,t-l1);l1=t;sp1=Math.max(1,sp1-dt*1.5);
      for(var i=0;i<dr.length;i++){var o=dr[i],tr=TR[o.userData.t],ph=((t*.7*sp1+o.userData.a)%1);ph=ph<0?ph+1:ph;var a=o.userData.a*3+i;
        o.position.set(Math.cos(a)*tr[0]*(1+ph*.05),tr[1]-ph*(tr[1]-tr[2]),Math.sin(a)*tr[0]*(1+ph*.05));}});
    item('b111_chocfountain',P1[0],.95,P1[1],.8,['מזרקת שוקולד 🍫 שלוש קערות, זרם חם, וכמה תותים שמחכים בסבלנות.','לחצתם על מתג הזרם: השוקולד זורם מהר כמו נחל.','מישהו כבר טבל כאן סופגנייה. אפשר לראות לפי הטיפות.'],function(){sp1=5;blip(500,700,.08);});
    F('obj_chocfountain','b_secret');}catch(e){console.error('r111 fountain',e);}
  /* תרנגולת עץ מנקרת */
  try{var P2=POS.hen,q2=gp(P2[0],0,P2[1],P2[2]||0),hh=new T.Group(),l2=0,sp2=1,ph2=0;
    ad(q2,gB,sm(0x7a5430,.8),.5,.5,.4,0,.25,0);
    ad(q2,gB,sm(0xc09a60,.8),.46,.025,.34,0,.52,0);
    ad(q2,gS,sm(0xa04a2a,.8),.1,.08,.065,0,.62,0);
    hh.position.set(.08,.66,0);q2.add(hh);ad(hh,gS,sm(0xa04a2a,.8),.035,.04,.035,0,0,0);ad(hh,gK,sm(0xe0b030,.6),.012,.04,.012,.05,-.01,0).rotation.z=-PI/2;ad(hh,gB,sm(0xd03030,.6),.01,.025,.02,0,.045,0);
    ad(q2,gB,sm(0xe8d8a0,.8),.012,.12,.012,-.12,.58,0).rotation.z=.4;
    ad(q2,gC,sm(0x555,.5,.5),.005,.2,.005,.0,.42,.14);
    var wt=ad(q2,gS,sm(0x333,.5,.6),.03,.03,.03,0,.28,.14);
    anims.push(function(t){if(!near(P2[0],P2[1],9))return;var dt=Math.min(.1,t-l2);l2=t;sp2=Math.max(1,sp2-dt*.8);ph2+=dt*sp2*5;var pk=Math.max(0,Math.sin(ph2));hh.rotation.z=-pk*.9;wt.position.x=.04*Math.sin(ph2+1.6);wt.position.y=.4-.03*pk;});
    item('b111_hen',P2[0],.7,P2[1],.7,['תרנגולת עץ 🐔 מנקרת מגירת גרגרים. התזמון שלה מצוין.','נקרה מהר! הגרגרים מאיימים לברוח.','היא אף פעם לא ממלאת את הבטן. זה עץ.'],function(){sp2=3;blip(900,0,.04);});
    F('obj_hen','b_cellar');}catch(e){console.error('r111 hen',e);}
  /* מכונת צמר גפן */
  try{var P3=POS.candy,q3=gp(P3[0],0,P3[1],P3[2]||0),sp=new T.Group(),l3=0,sp3=1,ang3=0,pf,gr3=0;
    ad(q3,gB,sm(0xd8344a,.5),.55,.6,.55,0,.3,0);ad(q3,gB,sm(0xeee8dc,.4),.5,.03,.5,0,.61,0);
    ad(q3,gC,sm(0xe8eaee,.4,.3),.3,.12,.3,0,.68,0);ad(q3,gC,sm(0xffb6d5,.9),.26,.03,.26,0,.745,0);
    sp.position.set(0,.76,0);q3.add(sp);
    for(var i=0;i<6;i++){var a=i*PI/3,f=ad(sp,gS,sm(0xffa8cc,.95),.08,.05,.08,Math.cos(a)*.17,0,Math.sin(a)*.17);}
    ad(sp,gC,sm(0xaaaaaa,.4,.6),.02,.03,.02,0,0,0);
    ad(q3,gB,sm(0xffe0a0,.6),.12,.05,.02,0,.5,.28);
    var stick=ad(q3,gC,sm(0xe8d8b0,.8),.008,.14,.008,.34,.68,0);stick.rotation.z=.3;
    pf=ad(q3,gS,sm(0xffb6d5,.95),.07,.07,.07,.37,.8,0);
    anims.push(function(t){if(!near(P3[0],P3[1],9))return;var dt=Math.min(.1,t-l3);l3=t;sp3=Math.max(1,sp3-dt*.7);ang3+=dt*6*sp3;sp.rotation.y=ang3;gr3=(gr3+dt*.1)%1;var s=.07+.05*gr3+(sp3>1.5?.01*Math.sin(t*20):0);pf.scale.set(s,s,s);});
    item('b111_candy',P3[0],.75,P3[1],.7,['מכונת צמר גפן 🍭 מסתובבת וסוגרת עננים ורודים סביב מקל.','הכל סוכר! הענן גדל מהר.','יש שם מנה אחת מוכנה. אל תגידו לאף אחד.'],function(){sp3=4;gr3=Math.min(1,gr3+.3);blip(700,1000,.08);});
    F('obj_candy','b_storage');}catch(e){console.error('r111 candy',e);}
  /* סיר סופגניות מטוגנות */
  try{var P4=POS.fryer,q4=gp(P4[0],0,P4[1],P4[2]||0),l4=0,fl=0,dn=[],bb=[];
    ad(q4,gB,sm(0x3a3a42,.5,.4),.6,.5,.6,0,.25,0);ad(q4,gC,sm(0x8a8a94,.35,.7),.27,.2,.27,0,.6,0);
    ad(q4,gC,sm(0xd8a020,.3),.245,.01,.245,0,.69,0);
    for(var i=0;i<3;i++){var a=i*2.1,dn1=ad(q4,gTor,sm(0xc88a3a,.7),.055,.055,.03,Math.cos(a)*.1,.71,Math.sin(a)*.1);dn1.rotation.x=PI/2;dn1.userData.a=a;dn.push(dn1);}
    for(var i=0;i<5;i++){var b=ad(q4,gS,sm(0xffe9a0,.3),.012,.012,.012,0,.7,0);b.userData.a=i*1.7;bb.push(b);}
    ad(q4,gB,sm(0x222222,.6),.05,.04,.04,.32,.7,0);ad(q4,gB,sm(0x222222,.6),.28,.015,.015,.2,.69,0);
    anims.push(function(t){if(!near(P4[0],P4[1],9))return;var dt=Math.min(.1,t-l4);l4=t;fl=Math.max(0,fl-dt*1.2);
      for(var i=0;i<dn.length;i++){var o=dn[i],a=o.userData.a+t*.3;o.position.x=Math.cos(a)*.1;o.position.z=Math.sin(a)*.1;o.position.y=.705+.008*Math.sin(t*2+i*2)+(i===0?Math.sin(Math.min(1,fl)*PI)*.25:0);o.rotation.y=i===0?fl*PI*4:0;}
      for(var j=0;j<bb.length;j++){var ph=(t*.8+bb[j].userData.a)%1;bb[j].position.set(Math.cos(bb[j].userData.a*5)*.18,.7+ph*.04,Math.sin(bb[j].userData.a*5)*.18);var s=.012*(1-Math.abs(ph*2-1));bb[j].scale.set(s+.002,s+.002,s+.002);}});
    item('b111_fryer',P4[0],.75,P4[1],.7,['סיר טיגון 🍩 סופגניות צפות בשמן חם, ובועות קטנות מקשקשות מסביב.','הופה! סופגנייה התהפכה באוויר.','הריח כאן מטריף. רק לא לגעת בשמן.'],function(){fl=1;blip(400,600,.08);});
    F('obj_fryer','b_boiler');}catch(e){console.error('r111 fryer',e);}
  }catch(e){console.error('r111_basement',e);}
});
