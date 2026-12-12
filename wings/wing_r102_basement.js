addWing('r102_basement',function(C){
  /* ריצה 102: מרתף. שני משחקים חדשים (50/50; CASTLE.r102force=true כופה), שלושה חפצים מונפשים ותיקון חתול הפחם והיונה. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r102_'+k]=room;C.feats.push('r102:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gTor=new T.TorusGeometry(1,.03,6,20);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r102=1;root.userData.r102root=1;scene.add(root);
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
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r102force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r102games=C.r102games||{};C.r102games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* הדוד: "גומות הגחלים" - מנקלה קטנה (קלה) 4 גומות לכל צד, שלוש גחלים בכל גומה. זורעים נגד כיוון השעון; מנצח מי שבמחסן שלו יותר גחלים */
  variant('b_boiler','mancala',function(box,g){
    head(box,'🔥 גומות הגחלים','בתורכם מרימים את כל הגחלים מאחת הגומות שלכם (השורה התחתונה) וזורעים אותן אחת אחת: ימינה, אל המחסן שלכם, ואז הלאה לשורה העליונה. נחתה האחרונה במחסן שלכם? תור נוסף. נחתה בגומה ריקה שלכם? אתם לוקחים אותה ואת מה שמולה. מי שבמחסנו יותר גחלים בסוף, מנצח. הפסדתם? מתחילים מחדש.');
    var st,turn,over;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box),
      grid=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(56px,64px);gap:2px;width:100%;max-width:296px;box-sizing:border-box;justify-content:center;direction:ltr;margin:8px auto',null,box);
    function reset(){st=[3,3,3,3,0,3,3,3,3,0];turn=1;over=false;draw();}
    function side(i,who){return who===1?i>=0&&i<=3:i>=5&&i<=8;}
    function sow(s,i,who){var n=s[i],own=who===1?4:9,opp=who===1?9:4,p=i;s[i]=0;while(n>0){p=(p+1)%10;if(p===opp)continue;s[p]++;n--;}
      var extra=p===own;if(!extra&&side(p,who)&&s[p]===1&&s[8-p]>0){s[own]+=s[8-p]+1;s[p]=0;s[8-p]=0;}return extra;}
    function sum(s,a,b){var t=0;for(var i=a;i<=b;i++)t+=s[i];return t;}
    function ended(){return sum(st,0,3)===0||sum(st,5,8)===0;}
    function finish(){st[4]+=sum(st,0,3);st[9]+=sum(st,5,8);for(var i=0;i<10;i++)if(i!==4&&i!==9)st[i]=0;over=true;draw();
      if(st[4]>st[9]){blip(600,900,.15);g.later(function(){g.win('המחסן שלכם מלא יותר.');},600);}else g.later(reset,2400);}
    function cell(txt,col,row,rs,own,pit,i){var b=el('button',BTN+'min-width:0;font-size:22px;font-weight:bold;'+(pit?'border-radius:50%;':'')+'grid-column:'+col+';grid-row:'+row+(rs?'/span 2':'')+';'+(own?'background:rgba(255,160,60,.28);':''),txt,grid);
      if(i!=null)b.onclick=function(){tap(i);};else b.disabled=true;return b;}
    function draw(){grid.textContent='';
      cell(st[9],1,1,true,false,false,null);cell(st[4],6,1,true,true,false,null);
      for(var k=0;k<4;k++){cell(st[8-k],k+2,1,false,false,true,null);cell(st[k],k+2,2,false,true,true,k);}
      info.textContent=over?(st[4]>st[9]?'ניצחתם '+st[4]+' מול '+st[9]:'הדוד ניצח '+st[9]+' מול '+st[4]+'. מתחילים מחדש.'):(turn===1?'תורכם. המחסן שלכם בימין ('+st[4]+'), של הדוד בשמאל ('+st[9]+').':'הדוד חושב...');}
    function tap(i){if(g.dead||over||turn!==1)return;if(!st[i]){blip(200,150,.1);return;}
      var ex=sow(st,i,1);blip(420+st[4]*20,0,.06);if(ended()){finish();return;}if(!ex)turn=2;draw();if(turn===2)g.later(ai,800);}
    function ai(){if(g.dead||over)return;var m=[],best=-1,bi=null;for(var i=5;i<=8;i++)if(st[i])m.push(i);if(!m.length){finish();return;}
      var pick=m[Math.floor(Math.random()*m.length)];
      if(Math.random()<.55){m.forEach(function(i){var s=st.slice(),ex=sow(s,i,2),v=s[9]-st[9]+(ex?3:0);if(v>best){best=v;bi=i;}});pick=bi;}
      var ex2=sow(st,pick,2);blip(300,0,.06);if(ended()){finish();return;}if(!ex2)turn=1;draw();if(turn===2)g.later(ai,800);}
    reset();
    g.solve=function(){st=[0,0,0,0,15,0,0,0,0,3];finish();};
  });

  /* המחסן: "ארגזים בארגז" - מסדרים חמישה ארגזי קורות (I, L, J, S, O) בתוך מגש 4x5 בלי חורים. מסובבים ולוחצים על תא כדי להניח */
  variant('b_storage','packcrates',function(box,g){
    head(box,'📦 ארגזים בארגז','יש חמישה ארגזי קורות בצורות שונות ומגש ריק בן 4 על 5. בחרו ארגז, סובבו אותו עם הכפתור, ולחצו על תא במגש כדי להניח אותו (התא שלוחצים עליו הוא הפינה השמאלית-עליונה של הארגז). לחיצה על ארגז שהונח מחזירה אותו. צריך למלא את המגש כולו.');
    var R=4,Cc=5,SH=[[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[2,0],[2,1]],[[0,1],[1,1],[2,1],[2,0]],[[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[1,0],[1,1]]],
      COL=['#4aa3df','#e8a33d','#8e6bd1','#58b368','#df5a5a'],NM=['I','L','J','S','O'];
    function norm(s){var mr=1e9,mc=1e9;s.forEach(function(p){mr=Math.min(mr,p[0]);mc=Math.min(mc,p[1]);});return s.map(function(p){return[p[0]-mr,p[1]-mc];}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});}
    function rot(s){return norm(s.map(function(p){return[p[1],-p[0]];}));}
    function rots(s){var o=[s=norm(s)];for(var i=0;i<3;i++){s=rot(s);if(!o.some(function(x){return JSON.stringify(x)===JSON.stringify(s);}))o.push(s);}return o;}
    var sol=null;
    (function(){var b=[],i,used=[];for(i=0;i<R;i++)b.push([-1,-1,-1,-1,-1]);var cur=[];
      function go(k){if(k===5){sol=cur.map(function(x){return{p:x.p,cells:x.cells.slice()};});return true;}var r0=-1,c0=-1,r,c;for(r=0;r<R&&r0<0;r++)for(c=0;c<Cc;c++)if(b[r][c]<0){r0=r;c0=c;break;}
        for(var p=0;p<5;p++){if(used[p])continue;var rs=rots(SH[p]);for(var q=0;q<rs.length;q++){var s=rs[q],ok=true,cells=[];for(var j=0;j<4;j++){var rr=r0+s[j][0]-s[0][0],cc=c0+s[j][1]-s[0][1];if(rr<0||rr>=R||cc<0||cc>=Cc||b[rr][cc]>=0){ok=false;break;}cells.push([rr,cc]);}
          if(ok){cells.forEach(function(x){b[x[0]][x[1]]=p;});used[p]=1;cur.push({p:p,cells:cells});if(go(k+1))return true;cur.pop();used[p]=0;cells.forEach(function(x){b[x[0]][x[1]]=-1;});}}}return false;}
      go(0);})();
    var board,shape,placed,sel,over=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box),
      grid=el('div','display:grid;grid-template-columns:repeat(5,48px);grid-auto-rows:48px;gap:3px;justify-content:center;direction:ltr;margin:6px 0',null,box),
      tray=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:8px 0',null,box),
      bar=el('div','display:flex;justify-content:center;gap:8px;margin-top:6px',null,box);
    function init(){board=[];for(var r=0;r<R;r++)board.push([-1,-1,-1,-1,-1]);shape=SH.map(function(s){return norm(s);});placed=[false,false,false,false,false];sel=0;over=false;draw();}
    function draw(){grid.textContent='';
      for(var r=0;r<R;r++)for(var c=0;c<Cc;c++)(function(r,c){var v=board[r][c],b=el('button','padding:0;width:48px;height:48px;border-radius:8px;border:2px solid rgba(255,255,255,.2);cursor:pointer;touch-action:manipulation;background:'+(v>=0?COL[v]:'rgba(255,255,255,.07)'),null,grid);b.onclick=function(){tapCell(r,c);};})(r,c);
      tray.textContent='';
      for(var p=0;p<5;p++)(function(p){var b=el('button','padding:4px;width:62px;height:62px;border-radius:12px;position:relative;cursor:pointer;touch-action:manipulation;border:2px solid '+(sel===p?'#ffd470':'rgba(255,255,255,.25)')+';background:rgba(255,255,255,.08);opacity:'+(placed[p]?'.3':'1'),null,tray);
        shape[p].forEach(function(q){el('div','position:absolute;width:12px;height:12px;border-radius:2px;background:'+COL[p]+';left:'+(7+q[1]*12)+'px;top:'+(7+q[0]*12)+'px',null,b);});
        b.onclick=function(){if(g.dead||over||placed[p])return;sel=p;draw();};})(p);
      var left=placed.filter(function(x){return!x;}).length;
      info.textContent=over?'המגש מלא!':'ארגזים שנותרו: '+left;}
    function tapCell(r,c){if(g.dead||over)return;var v=board[r][c];
      if(v>=0){for(var i=0;i<R;i++)for(var j=0;j<Cc;j++)if(board[i][j]===v)board[i][j]=-1;placed[v]=false;sel=v;blip(300,0,.06);draw();return;}
      if(placed[sel]){blip(200,150,.1);return;}
      var s=shape[sel],cells=s.map(function(q){return[r+q[0]-s[0][0],c+q[1]-s[0][1]];});
      for(var k=0;k<4;k++){var a=cells[k][0],b=cells[k][1];if(a<0||a>=R||b<0||b>=Cc||board[a][b]>=0){info.textContent='הארגז לא נכנס שם.';blip(200,150,.15);return;}}
      cells.forEach(function(x){board[x[0]][x[1]]=sel;});placed[sel]=true;blip(480+sel*50,0,.07);
      var nx=-1;for(var p=0;p<5;p++)if(!placed[p]){nx=p;break;}if(nx>=0)sel=nx;draw();
      if(nx<0)fin();}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל הארגזים נכנסו למגש.');},500);}
    init();
    var b1=el('button',BTN+'padding:0 14px;font-size:15px','🔄 סובבו ארגז',bar);b1.onclick=function(){if(g.dead||over||placed[sel])return;shape[sel]=rot(shape[sel]);draw();};
    var b2=el('button',BTN+'padding:0 14px;font-size:15px','↩️ מההתחלה',bar);b2.onclick=function(){if(g.dead||over)return;init();};
    g.solve=function(){init();sol.forEach(function(x){x.cells.forEach(function(q){board[q[0]][q[1]]=x.p;});placed[x.p]=true;});fin();};
  });
  /* ===== חפצים ===== */
  var POS={ck:[5.32,1.8,23.9,PI/2],tub:[-10.6,0,34.6],cac:[-4.45,.6,33.3]};
  /* המחסן: שעון קוקייה על הקיר. הדלת נפתחת, ציפור יוצאת וקוראת, והמטוטלת מתנדנדת */
  try{var qc=gp(POS.ck[0],POS.ck[1],POS.ck[2],POS.ck[3]),pend=new T.Group(),hand1=new T.Group(),hand2=new T.Group(),door=new T.Group(),bird=new T.Group(),
      wd=sm(0x5a3a1e,.8),wd2=sm(0x7a5230,.8),cr=sm(0xefe3c0,.6),gd=sm(0xc9a24a,.35,.7),yl=sm(0xd9a441,.7),dk=sm(0x1a1208,.6);
    ad(qc,gB,wd,.26,.3,.12,0,0,0);ad(qc,gB,wd2,.3,.02,.15,0,-.16,0);
    var rl=ad(qc,gB,wd2,.2,.025,.17,-.095,.17,0);rl.rotation.z=.85;var rr=ad(qc,gB,wd2,.2,.025,.17,.095,.17,0);rr.rotation.z=-.85;
    ad(qc,gB,wd,.08,.02,.1,0,.255,0);
    var dl=ad(qc,gC,cr,.075,.012,.075,0,-.03,.062);dl.rotation.x=PI/2;var rim=ad(qc,gC,gd,.082,.01,.082,0,-.03,.058);rim.rotation.x=PI/2;
    for(var h=0;h<12;h++){var a=h/12*PI*2;ad(qc,gB,dk,.004,.01,.002,Math.sin(a)*.06,-.03+Math.cos(a)*.06,.07).rotation.z=-a;}
    hand1.position.set(0,-.03,.072);qc.add(hand1);ad(hand1,gB,dk,.005,.05,.002,0,.025,0);
    hand2.position.set(0,-.03,.075);qc.add(hand2);ad(hand2,gB,dk,.004,.034,.002,0,.017,0);
    ad(qc,gS,gd,.007,.007,.007,0,-.03,.078);
    ad(qc,gB,dk,.07,.07,.05,0,.085,.04);
    door.position.set(-.04,.085,.066);qc.add(door);ad(door,gB,wd2,.075,.075,.008,.0375,0,0);ad(door,gS,gd,.006,.006,.006,.06,0,.008);
    bird.position.set(0,.07,.0);qc.add(bird);ad(bird,gS,yl,.022,.02,.03,0,0,0);ad(bird,gS,yl,.015,.015,.015,0,.022,.015);ad(bird,gK,sm(0xe07a30,.6),.006,.02,.006,0,.022,.04).rotation.x=PI/2;ad(bird,gK,yl,.012,.04,.008,0,-.005,-.03).rotation.x=-PI/2.2;
    ad(bird,gS,dk,.003,.003,.003,.01,.027,.028);ad(bird,gS,dk,.003,.003,.003,-.01,.027,.028);
    pend.position.set(0,-.17,.04);qc.add(pend);ad(pend,gC,gd,.002,.1,.002,0,-.05,0);ad(pend,gC,gd,.028,.006,.028,0,-.11,0).rotation.x=PI/2;
    [-.08,.08].forEach(function(x,i){ad(qc,gC,gd,.0015,.2+i*.05,.0015,x,-.26-i*.025,.03);var cn=ad(qc,gK,sm(0x6a4a2a,.8),.022,.05,.022,x,-.37-i*.05,.03);cn.rotation.x=PI;});
    var ph=-1,ck1=0,ck2=0,trig=0,t0=-99;
    anims.push(function(t){if(!near(POS.ck[0],POS.ck[2],9))return;
      pend.rotation.z=.32*Math.sin(t*3.1);hand1.rotation.z=-t*.05;hand2.rotation.z=-t*.6;
      if(trig){t0=t;trig=0;ck1=ck2=0;}else if(t-t0>16){t0=t;ck1=ck2=0;}
      var p=t-t0,o=p<.6?p/.6:p<3.4?1:p<4?1-(p-3.4)/.6:0;
      door.rotation.y=-o*1.8;var out=p>.8&&p<3.2?Math.min(1,(p-.8)/.4):p>=3.2&&p<3.6?1-(p-3.2)/.4:0;
      bird.position.z=.0+.075*out;bird.position.y=.07+.004*Math.sin(t*14)*out;bird.rotation.x=out&&p<3?.18*Math.sin(p*9):0;bird.visible=out>0.02;
      if(p>1.1&&!ck1){ck1=1;blip(784,622,.18);}if(p>1.9&&!ck2){ck2=1;blip(784,622,.18);}});
    item('b102_cuckoo',POS.ck[0]+.15,POS.ck[1]-.02,POS.ck[2],.6,['שעון קוקייה 🕰️ מעץ אגוז, תלוי בקיר המחסן. כל כמה שניות הדלת קטנה נפתחת והציפור יוצאת.','קוּ-קוּ! הציפור יצאה, קדה והסתתרה. הזמן במרתף עובר לאט, אבל השעון מתעקש.','המטוטלת מתנדנדת ושני משקלי האצטרובל תלויים בשרשרת.'],function(){trig=1;});
    F('obj_cuckoo','b_storage');}catch(e){console.error('r102 cuckoo',e);}
  /* חדר הכביסה: גיגית פח עם מי סבון, קרש כביסה ובועות סבון עולות */
  try{var qt=gp(POS.tub[0],POS.tub[1],POS.tub[2],0),burst=0,
      gOpen=new T.CylinderGeometry(1,.8,1,18,1,true),mt=new T.MeshStandardMaterial({color:0xa4aaae,roughness:.4,metalness:.65,side:T.DoubleSide}),
      bm=new T.MeshStandardMaterial({color:0xcfe9f5,roughness:.08,transparent:true,opacity:.46,depthWrite:false}),
      sd=sm(0xf4f8fa,.9),wt=sm(0xb4e2ee,.15,0,0x1a4050),wb=sm(0xb89a66,.85);
    [[-.32,-.22],[.32,-.22],[-.32,.22],[.32,.22]].forEach(function(p){ad(qt,gB,sm(0x7a5230,.8),.06,.5,.06,p[0],.25,p[1]);});
    ad(qt,gB,sm(0x8a6238,.85),.78,.05,.6,0,.52,0);
    ad(qt,gOpen,mt,.34,.28,.34,0,.69,0);ad(qt,gC,mt,.27,.01,.27,0,.55,0);var rg=ad(qt,gTor,mt,.345,.345,.345,0,.83,0);rg.rotation.x=PI/2;
    ad(qt,gC,wt,.31,.004,.31,0,.79,0);
    [[.0,0,.1],[.1,.04,-.05],[-.12,.03,.0],[.05,-.08,.0],[-.04,.1,.06]].forEach(function(s,i){ad(qt,gS,sd,.07+i*.004,.045,.07,s[0]+.0,.815,s[1]*1.2+s[2]);});
    var wbd=ad(qt,gB,wb,.2,.3,.02,.08,.9,-.24);wbd.rotation.x=-.45;
    for(var r=0;r<6;r++){var rb=ad(qt,gB,sm(0x8a6a3c,.8),.19,.012,.012,.08,.8+r*.04,-.2-r*.021);rb.rotation.x=-.45;}
    ad(qt,gB,sm(0xe8d9a8,.6),.07,.025,.045,-.2,.57,.18);
    var bb=[];for(var b=0;b<6;b++){var m=ad(qt,gS,bm,.04,.04,.04,0,.9,0);bb.push({m:m,ph:b*1.7,sp:.16+.03*b,ox:(b%3-1)*.07,oz:(b%2?.05:-.05)});}
    anims.push(function(t){if(!near(POS.tub[0],POS.tub[2],8))return;var k=burst>0?2.5:1;burst=Math.max(0,burst-.016);
      for(var i=0;i<bb.length;i++){var o=bb[i],f=((t*o.sp*k+o.ph)%1.6)/1.6,y=.88+f*.95;o.m.position.set(o.ox+.04*Math.sin(t*1.3+o.ph)*(1+f),y,o.oz+.04*Math.cos(t*1.1+o.ph));var s=(.032+.035*Math.sin(Math.min(1,f*1.3)*PI*.6+.3))*(f>.93?Math.max(0,(1-f)/.07):1);o.m.scale.set(s,s,s);}});
    item('b102_tub',POS.tub[0],.95,POS.tub[2],.7,['גיגית כביסה מפח 🫧 עם מי סבון וקרש כביסה. מהקצף עולות בועות ומתפוצצות באוויר.','הבועות היו צבעוניות לשנייה אחת, ואז פוף.','על הקצף צף פלח סבון. מישהו עוד מכבס כאן ביד.'],function(){burst=2;blip(900,1200,.06);});
    F('obj_washtub','b_laundry');}catch(e){console.error('r102 tub',e);}
  /* קקטוס פורח בעציץ חרס, הפרח נפתח ונסגר לאט */
  try{var qk=gp(POS.cac[0],POS.cac[1],POS.cac[2],0),fl=[],cm=new T.MeshStandardMaterial({roughness:.8,map:C.canvasTex(64,64,function(c,w,h2){c.fillStyle='#4f8a46';c.fillRect(0,0,w,h2);c.fillStyle='#3a6e36';for(var x=0;x<w;x+=8)c.fillRect(x,0,3,h2);c.fillStyle='#f2efd8';for(var y=4;y<h2;y+=10)for(var x2=4;x2<w;x2+=8)c.fillRect(x2+((y/10)%2)*4,y,1,2);})}),
      pt=sm(0xb5603a,.85),pk=sm(0xe66c9c,.6,0,0x3a0a1a);
    [[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]].forEach(function(p){ad(qk,gB,sm(0x6a4a2a,.85),.03,.6,.03,p[0],-.3,p[1]);});
    ad(qk,gB,sm(0x7a5230,.85),.32,.025,.32,0,-.012,0);
    ad(qk,gC,pt,.07,.1,.07,0,.06,0);ad(qk,gC,pt,.085,.03,.085,0,.125,0);ad(qk,gC,sm(0x3a2a1c,1),.075,.005,.075,0,.142,0);
    ad(qk,gC,cm,.055,.30,.055,0,.29,0);ad(qk,gS,cm,.055,.05,.055,0,.44,0);
    ad(qk,gC,cm,.022,.1,.022,-.075,.3,0).rotation.z=PI/2;ad(qk,gC,cm,.022,.14,.022,-.115,.35,0);ad(qk,gS,cm,.022,.02,.022,-.115,.42,0);
    ad(qk,gC,cm,.02,.08,.02,.07,.27,0).rotation.z=PI/2;ad(qk,gC,cm,.02,.1,.02,.105,.32,0);ad(qk,gS,cm,.02,.02,.02,.105,.37,0);
    var fg=new T.Group();fg.position.set(0,.5,0);qk.add(fg);ad(fg,gS,sm(0xf7d84a,.5),.012,.012,.012,0,0,0);
    for(var k2=0;k2<6;k2++){var pg=new T.Group();pg.rotation.y=k2/6*PI*2;fg.add(pg);var pet=ad(pg,gS,pk,.012,.003,.03,0,0,.03);fl.push(pet);}
    anims.push(function(t){if(!near(POS.cac[0],POS.cac[2],8))return;var o=.5+.5*Math.sin(t*.55);for(var i=0;i<fl.length;i++){fl[i].rotation.x=-(1-o)*1.2;fl[i].scale.z=.03*(.7+.3*o);}fg.scale.setScalar(.7+.5*o);});
    item('b102_cactus',POS.cac[0],.4,POS.cac[2],.5,['קקטוס בעציץ חרס 🌵 עם פרח ורוד אחד. פורח במרתף בלי שמש, כנראה מתוך עקשנות.','הפרח נפתח ונסגר לאט, כמו נשימה.','הקוצים לבנים וקטנים. מי שמלטף אותו פעם אחת לא ישכח.'],function(){blip(500,700,.08);});
    F('obj_cactus','b_vault');}catch(e){console.error('r102 cactus',e);}
  /* ===== תיקוני ריצה 101 ===== */
  /* חתול הפחם: היה בתוך ארגז הפחם. מעבירים אותו עם הארגז שלו אל רצפה פנויה ליד המיכל, והפגיעה יחד איתו.
     חלון היונה: הדוד הנחושתי וצינור חסמו אותו. מעבירים את החלון והיונה לקיר הצפוני של חדר הכביסה, פנוי. */
  try{var r1=null;scene.children.forEach(function(o){if(o.userData&&o.userData.r101root)r1=o;});
    function mvHit(key,x,y,z){scene.children.forEach(function(o){if(o.userData&&o.userData.item===key)o.position.set(x,FY+y,z);});}
    if(r1){r1.children.forEach(function(o){
      if(Math.abs(o.position.x+3.7)<.02&&Math.abs(o.position.z-28.3)<.02){o.position.set(-1.7,FY,28.8);o.rotation.y=.5;}
      if(Math.abs(o.position.x+13.7)<.02&&Math.abs(o.position.z-31.6)<.02){o.position.set(-6.5,FY+.3,30.3);o.rotation.y=-PI/2;}});}
    mvHit('b101_blackcat',-1.7,.7,28.8);mvHit('b101_pigeon',-6.5,2.2,30.8);
    F('fix_cat_pigeon','b_boiler');}catch(e){console.error('r102 fix',e);}
  }catch(e){console.error('r102_basement',e);}
});
