addWing('r107_floor2',function(C){
  /* ריצה 107: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r107force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var SQX=-7.0,SQZ=-31.1,LHX=7.0,LHZ=-31.0,OCX=-8.2,OCZ=-24.5,WMX=9.0,WMZ=-19.0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r107_'+k]=room;C.feats.push('r107:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r107=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r107force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR107=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r107games=C.r107games||{};C.r107games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* המסדרון: חמשת הנרות. נר אחד בכל שורה, עמודה ואזור צבע, ושני נרות לא נוגעים אחד בשני (גם באלכסון) */
  variant('f2_hall','fivecandles',function(box,g){
    head(box,'🕯️ חמשת הנרות','הציבו נר אחד בכל שורה, בכל עמודה ובכל אזור צבע. שני נרות לא יכולים לגעת זה בזה, גם לא בפינה.');
    var N=5,COL=['#8e3b46','#3b6ea8','#3f8f5a','#a8832e','#7a4aa0'],sol=[],reg=[],cur=[],cells=[],i,r,c,ok;
    do{sol=[];ok=true;var cols=[0,1,2,3,4];for(i=4;i>0;i--){var j=ri(0,i),t=cols[i];cols[i]=cols[j];cols[j]=t;}
      for(r=0;r<4;r++)if(Math.abs(cols[r]-cols[r+1])<2)ok=false;}while(!ok);
    for(r=0;r<N;r++)sol.push(r*N+cols[r]);
    for(i=0;i<25;i++)reg.push(-1);
    sol.forEach(function(q,k){reg[q]=k;});
    var left=20,guard=0;
    while(left>0&&guard++<2000){var q=ri(0,24);if(reg[q]>=0)continue;var qr=(q/5)|0,qc=q%5,nb=[];
      if(qr>0)nb.push(reg[q-5]);if(qr<4)nb.push(reg[q+5]);if(qc>0)nb.push(reg[q-1]);if(qc<4)nb.push(reg[q+1]);
      nb=nb.filter(function(v){return v>=0;});if(!nb.length)continue;reg[q]=nb[ri(0,nb.length-1)];left--;}
    for(i=0;i<25;i++)cur.push(0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,56px);gap:4px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<25;i++)(function(q){var b=el('button',BTN+'width:56px;height:56px;font-size:26px;background:'+COL[reg[q]]+';border-width:3px',null,grid);cells[q]=b;b.setAttribute('aria-label','משבצת '+((q/5|0)+1)+','+(q%5+1));
      b.onclick=function(){if(g.dead)return;cur[q]=cur[q]?0:1;snd(cur[q]?520:330,0,.06,'triangle');draw();};})(i);
    function bad(){var b=[],a,k,n=0;for(a=0;a<25;a++)b.push(false);
      var rs=[0,0,0,0,0],cs=[0,0,0,0,0],gs=[0,0,0,0,0],lst=[];
      for(a=0;a<25;a++)if(cur[a]){rs[(a/5)|0]++;cs[a%5]++;gs[reg[a]]++;lst.push(a);n++;}
      for(a=0;a<25;a++)if(cur[a]&&(rs[(a/5)|0]>1||cs[a%5]>1||gs[reg[a]]>1))b[a]=true;
      for(a=0;a<lst.length;a++)for(k=a+1;k<lst.length;k++){var p=lst[a],q=lst[k];if(Math.abs(((p/5)|0)-((q/5)|0))<2&&Math.abs(p%5-q%5)<2){b[p]=b[q]=true;}}
      return {b:b,n:n};}
    function draw(){var s=bad(),any=false;
      for(var a=0;a<25;a++){cells[a].textContent=cur[a]?'🕯️':'';cells[a].style.borderColor=s.b[a]?'#ff5a5a':'rgba(255,255,255,.3)';if(s.b[a])any=true;}
      if(s.n===5&&!any&&!g.dead){C.sfx('ok');info.textContent='חמישה נרות, כולם במקומם!';g.later(function(){g.win('חמשת הנרות הודלקו.');},450);}
      else info.textContent='נרות: '+s.n+' מתוך 5'+(any?'. מסגרת אדומה: התנגשות.':'');}
    draw();
    g.solve=function(){for(var a=0;a<25;a++)cur[a]=sol.indexOf(a)>=0?1:0;draw();};
  });
  /* חדר המוזיקה: שביל הצלילים. מסלול אחד דרך כל 16 המשבצות לפי מספרים נתונים (חידוש לפי הידאטו) */
  variant('f2_music','notepath',function(box,g){
    head(box,'🎵 שביל הצלילים','התחילו ב-1 וסעו משבצת אחר משבצת, למעלה, למטה או הצידה, עד 16, כך שכל משבצת תיבקר פעם אחת. המספרים הצהובים חייבים להופיע בדיוק בתורם. הקישו על המשבצת האחרונה כדי לחזור צעד.');
    var N=4,path=[],sol=[],clue={},cur=[],cells=[],i,tries=0,nbr=function(q){var o=[],r=(q/4)|0,c=q%4;if(r>0)o.push(q-4);if(r<3)o.push(q+4);if(c>0)o.push(q-1);if(c<3)o.push(q+1);return o;};
    function dfs(p,used){if(p.length===16)return true;var o=nbr(p[p.length-1]).filter(function(x){return !used[x];});
      for(var a=o.length-1;a>0;a--){var b=ri(0,a),t=o[a];o[a]=o[b];o[b]=t;}
      for(var k=0;k<o.length;k++){used[o[k]]=1;p.push(o[k]);if(dfs(p,used))return true;p.pop();used[o[k]]=0;}return false;}
    var st=ri(0,15),u={};u[st]=1;sol=[st];dfs(sol,u);
    var steps=[2,3,4,5,6,7,8,9,10,11,12,13,14,15];for(i=steps.length-1;i>0;i--){var jj=ri(0,i),tt=steps[i];steps[i]=steps[jj];steps[jj]=tt;}
    clue[sol[0]]=1;clue[sol[15]]=16;for(i=0;i<4;i++)clue[sol[steps[i]-1]]=steps[i];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<16;i++)(function(q){var b=el('button',BTN+'width:62px;height:62px;font-size:22px;font-weight:bold',null,grid);cells[q]=b;b.setAttribute('aria-label','משבצת '+((q/4|0)+1)+','+(q%4+1));b.onclick=function(){tap(q);};})(i);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','התחלה מחדש',box);rs.onclick=function(){if(g.dead)return;path=[];snd(260,0,.08,'triangle');draw();};
    function nextClueCell(n){for(var k in clue)if(clue[k]===n)return +k;return -1;}
    function tap(q){if(g.dead)return;var L=path.length;
      if(L&&path[L-1]===q){path.pop();snd(240,0,.05,'triangle');draw();return;}
      var okm=false;
      if(!L)okm=clue[q]===1;
      else if(path.indexOf(q)<0&&nbr(path[L-1]).indexOf(q)>=0){var nc=nextClueCell(L+1);okm=(clue[q]===undefined&&nc<0)||clue[q]===L+1;}
      if(okm){path.push(q);snd(300+path.length*28,0,.07,'triangle');}else snd(150,0,.1,'square');
      draw();}
    function draw(){var L=path.length;
      for(var a=0;a<16;a++){var idx=path.indexOf(a),b=cells[a];
        b.textContent=idx>=0?String(idx+1):(clue[a]!==undefined?String(clue[a]):'');
        b.style.background=idx>=0?(idx===L-1?'rgba(120,220,140,.55)':'rgba(120,170,255,.35)'):(clue[a]!==undefined?'rgba(255,200,60,.28)':'rgba(255,255,255,.1)');
        b.style.color=clue[a]!==undefined?'#ffe27a':'#fff';}
      if(L===16&&!g.dead){C.sfx('ok');info.textContent='המנגינה שלמה!';g.later(function(){g.win('שביל הצלילים הושלם.');},450);}
      else info.textContent=L?('צעד '+L+' מתוך 16'):'התחילו במשבצת 1';}
    draw();
    g.solve=function(){path=sol.slice();draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* המרפסת: סנאי על גזע שמכרסם אגוז */
  try{var sq=gp(SQX,0,SQZ,PI/2),sbd=new T.Group(),stl=new T.Group(),shd=new T.Group(),sac=new T.Group(),sqp=0,sbr=sm(0x9a5a2a,.9),sbl=sm(0xe8d4b0,.9),sdk=sm(0x6a3a1a,.9);
    ad(sq,gC,wood,.17,.18,.17,0,.09,0);ad(sq,gC,sm(0xc8a070,.9),.15,.01,.15,0,.185,0);
    sbd.position.set(0,.185,0);sq.add(sbd);
    ad(sbd,gS,sbr,.09,.12,.075,0,.14,0);ad(sbd,gS,sbl,.05,.08,.04,.05,.13,0);
    shd.position.set(.05,.26,0);sbd.add(shd);
    ad(shd,gS,sbr,.055,.05,.05,0,0,0);ad(shd,gS,sbl,.025,.02,.03,.04,-.02,0);
    ad(shd,gS,sdk,.012,.012,.012,.06,-.005,.02);ad(shd,gS,sdk,.012,.012,.012,.06,-.005,-.02);
    ad(shd,gK,sbr,.012,.04,.012,-.01,.05,.025);ad(shd,gK,sbr,.012,.04,.012,-.01,.05,-.025);
    stl.position.set(-.07,.1,0);sbd.add(stl);
    ad(stl,gS,sbr,.05,.15,.045,-.02,.12,0).rotation.z=.2;ad(stl,gS,sm(0xb87a40,.9),.035,.1,.03,-.02,.2,0).rotation.z=.2;
    sac.position.set(.09,.2,0);sbd.add(sac);ad(sac,gS,sm(0x8a5a2a,.7),.022,.03,.022,0,0,0);ad(sac,gK,sm(0x5a3a1a,.8),.016,.012,.016,0,.03,0);
    ad(sbd,gS,sbr,.02,.05,.015,.07,.18,.04);ad(sbd,gS,sbr,.02,.05,.015,.07,.18,-.04);
    sq.scale.set(1.6,1.6,1.6);
    anims.push(function(t){if(!near(SQX,SQZ,6))return;sqp=Math.max(0,sqp-.012);
      stl.rotation.z=Math.sin(t*1.7)*.15+sqp*Math.sin(t*14)*.25;shd.rotation.z=Math.sin(t*5)*.05-sqp*.15;
      sac.position.y=.2+Math.abs(Math.sin(t*5))*.012+sqp*Math.abs(Math.sin(t*9))*.06;sbd.position.y=.185+sqp*Math.abs(Math.sin(t*9))*.03;});
    item('f107_squirrel',SQX,.55,SQZ,.45,['סנאי 🐿️ יושב על גזע ומכרסם אגוז, והזנב שלו מנופף כמו דגל.','הוא אוסף אגוזים לחורף, אבל שכח איפה החבא את הראשונים.','סנאי מומחה בחיפוש. את הנרות הוא כבר לא מחפש.'],function(){sqp=1.2;snd(900,1100,.05,'square');});
    F('squirrel','f2_balc');}catch(e){}
  /* חדר המשחקים: מגדלור מיניאטורי עם קרן מסתובבת */
  try{var lh=gp(LHX,0,LHZ,0),lbm=new T.Group(),lhp=0,lwh=sm(0xf4f0e6,.8),lrd=sm(0xc8302a,.7),lbe=sm(0xfff2b0,.3,0,0xffe080);
    ad(lh,gC,sm(0x4a4a50,.9),.2,.04,.2,0,.02,0);
    ad(lh,gC,lwh,.12,.14,.12,0,.11,0).scale.set(.12,.14,.12);
    ad(lh,gK,lrd,.1,.12,.1,0,.3,0).scale.set(.09,.1,.09);
    for(var ls=0;ls<4;ls++){var sy=.1+ls*.14,rd=.12-ls*.012;ad(lh,gC,ls%2?lwh:lrd,rd,.14,rd,0,sy+.07,0).scale.set(rd,.14,rd);}
    ad(lh,gC,sm(0x2a2a30,.8),.095,.03,.095,0,.69,0);
    ad(lh,gC,sm(0x8fd0f0,.1,0,0x204050),.06,.07,.06,0,.74,0).material.transparent=true;
    ad(lh,gK,lrd,.085,.08,.085,0,.82,0);
    lbm.position.set(0,.74,0);lh.add(lbm);
    var bmM=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide});
    ad(lbm,gB,bmM,.9,.02,.1,.5,0,0);ad(lbm,gB,bmM,.9,.02,.1,-.5,0,0);
    ad(lbm,gS,lbe,.03,.03,.03,0,0,0);
    lh.scale.set(1.4,1.4,1.4);
    anims.push(function(t){if(!near(LHX,LHZ,6))return;lhp=Math.max(0,lhp-.01);lbm.rotation.y=t*(1.2+lhp*5);});
    item('f107_lighthouse',LHX,.6,LHZ,.5,['מגדלור 🗼 קטן עם קרן מסתובבת. הוא מכוון אל ספינות שלא הגיעו.','הקרן עושה סיבוב שלם בכל כמה שניות, ולא מוותרת על אף שחקן.','אין מסביב ים, אבל המגדלור לא מתלונן.'],function(){lhp=1.4;snd(520,780,.12,'sine');});
    F('lighthouse','f2_games');}catch(e){}
  /* חדר האמבטיה: תמנון צעצוע על שרפרף מגלגל זרועות */
  try{var oc=gp(OCX,0,OCZ,.5),otn=[],ocp=0,opr=sm(0x8a4aa8,.5),olt=sm(0xc890d8,.5),owh=sm(0xffffff,.4),bk=sm(0x111111,.4),k8;
    ad(oc,gC,wood,.2,.03,.2,0,.3,0);for(var os2=0;os2<3;os2++)ad(oc,gC,wood,.018,.3,.018,Math.cos(os2*2.09)*.14,.15,Math.sin(os2*2.09)*.14);
    ad(oc,gS,opr,.13,.14,.13,0,.5,0);
    ad(oc,gS,owh,.03,.035,.02,.1,.52,.06);ad(oc,gS,owh,.03,.035,.02,.1,.52,-.06);
    ad(oc,gS,bk,.014,.018,.01,.12,.52,.06);ad(oc,gS,bk,.014,.018,.01,.12,.52,-.06);
    for(k8=0;k8<8;k8++){var tg=new T.Group();tg.position.set(Math.cos(k8*.785)*.1,.34,Math.sin(k8*.785)*.1);tg.rotation.y=-k8*.785;oc.add(tg);
      var t2=new T.Group();t2.position.set(0,0,0);tg.add(t2);
      ad(t2,gC,k8%2?opr:olt,.022,.15,.022,.04,-.02,0).rotation.z=-.5;
      var t3=new T.Group();t3.position.set(.09,-.1,0);t2.add(t3);ad(t3,gC,k8%2?opr:olt,.015,.1,.015,.03,-.04,0).rotation.z=-.3;
      otn.push({a:t2,b:t3,ph:k8*.8});}
    anims.push(function(t){if(!near(OCX,OCZ,6))return;ocp=Math.max(0,ocp-.01);var amp=.18+ocp*.45;
      for(var q=0;q<8;q++){var o=otn[q];o.a.rotation.z=Math.sin(t*2+o.ph)*amp;o.b.rotation.z=Math.sin(t*2.6+o.ph+1)*amp*1.4;}});
    item('f107_octopus',OCX,.45,OCZ,.4,['תמנון 🐙 סגול על שרפרף. שמונה זרועות, ואף אחת לא מחזיקה מגבת.','הוא מנופף בכל הזרועות בבת אחת, כמו מנצח על תזמורת.','כל זרוע מחזיקה נר דמיוני, ויחד יש שמונה. סימן טוב.'],function(){ocp=1.5;snd(350,260,.15,'sine');});
    F('octopus','f2_bath');}catch(e){}
  /* חדר הילדים: טחנת רוח צעצוע עם כנפיים מסתובבות */
  try{var wm=gp(WMX,0,WMZ,PI),wrt=new T.Group(),wmp=0,wsp=0,wb=[0xd8283a,0x2a62c8,0xe8b030,0x2f9e5a];
    ad(wm,gC,wood,.2,.03,.2,0,.015,0);
    ad(wm,gC,sm(0xe8dcc0,.9),.1,.34,.1,0,.2,0).scale.set(.1,.34,.1);
    ad(wm,gK,sm(0xb04a30,.7),.13,.14,.13,0,.44,0);
    ad(wm,gB,sm(0x4a2a1a,.8),.04,.07,.02,.09,.1,0);
    wrt.position.set(.11,.42,0);wm.add(wrt);
    ad(wrt,gC,metal,.012,.05,.012,0,0,0).rotation.z=PI/2;
    for(var wi=0;wi<4;wi++){var arm=new T.Group();arm.rotation.x=wi*PI/2;wrt.add(arm);
      ad(arm,gB,wood,.012,.34,.012,0,.17,0);ad(arm,gB,sm(wb[wi],.7),.012,.15,.07,0,.22,.045);}
    anims.push(function(t){if(!near(WMX,WMZ,6))return;wmp=Math.max(0,wmp-.008);wsp+=(.012+wmp*.12)*(.7+.3*Math.sin(t*.7));wrt.rotation.x=wsp;});
    item('f107_windmill',WMX,.45,WMZ,.4,['טחנת רוח 🌬️ קטנה. הכנפיים מסתובבות גם בלי רוח, כנראה מהתרגשות.','היא טוחנת קמח דמיוני לסופגניות של חנוכה.','ככל שמפעילים אותה חזק יותר, היא מסתובבת מהר יותר ואז נרגעת.'],function(){wmp=1.2;snd(420,640,.12,'triangle');});
    F('windmill','f2_nurs');}catch(e){}
});
