addWing('r107_basement',function(C){
  /* ריצה 107: מרתף. שני משחקים חדשים (50/50; CASTLE.r107force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r107_'+k]=room;C.feats.push('r107:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r107=1;root.userData.r107root=1;scene.add(root);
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
      if(old&&!C.r107force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r107games=C.r107games||{};C.r107games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  var SVGNS='http://www.w3.org/2000/svg';
  /* חדר הדוודים: "מדי לחץ" (קקוראסו) - סומנו משבצות כך שסכום משקלי העמודות בכל שורה וסכום משקלי השורות בכל עמודה יתאימו למספרים בשוליים */
  variant('b_boiler','pressuregauges',function(box,g){
    head(box,'🧭 מדי לחץ','כל משבצת שווה את מספר העמודה שלה (בשורה העליונה) ואת מספר השורה שלה (בצד). לחצו כדי להדליק או לכבות משבצת. סכום הערכים הדולקים בכל שורה ובכל עמודה צריך להתאים למספר בשוליים.');
    var N=5,sel,rc,cc,sol,over=false;
    var wrap=el('div','display:grid;grid-template-columns:repeat('+(N+2)+',44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function gen(){var i,j;do{sel=[];rc=[];cc=[];for(i=0;i<N;i++){sel.push([]);rc.push(0);cc.push(0);}
      for(i=0;i<N;i++)for(j=0;j<N;j++){var on=Math.random()<.5;sel[i][j]=on;if(on){rc[i]+=j+1;cc[j]+=i+1;}}
      var tot=rc.reduce(function(s,x){return s+x;},0);}while(tot<22||tot>44);
      sol=sel.map(function(r){return r.slice();});
      for(i=0;i<N;i++)for(j=0;j<N;j++)sel[i][j]=false;
      /* סדר מתחיל ריק */}
    function sums(){var r=[],c=[],i,j;for(i=0;i<N;i++){r.push(0);c.push(0);}for(i=0;i<N;i++)for(j=0;j<N;j++)if(sel[i][j]){r[i]+=j+1;c[j]+=i+1;}return [r,c];}
    function okAll(){var x=sums(),i;for(i=0;i<N;i++)if(x[0][i]!==rc[i]||x[1][i]!==cc[i])return false;return true;}
    function draw(){wrap.textContent='';var x=sums(),i,j,B='width:44px;height:44px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;';
      el('div',B,null,wrap);for(j=0;j<N;j++)el('div',B+'font-size:15px;opacity:.7',String(j+1),wrap);el('div',B,null,wrap);
      for(i=0;i<N;i++){el('div',B+'font-size:15px;opacity:.7',String(i+1),wrap);
        for(j=0;j<N;j++)(function(a,b){var on=sel[a][b];
          var c=el('button',BTN+B+'background:'+(on?'#e8a42b':'rgba(255,255,255,.07)')+';color:#2a1a00;font-size:18px;font-weight:bold',on?'●':'',wrap);
          c.onclick=function(){if(g.dead||over)return;sel[a][b]=!sel[a][b];C.sfx('pick');blip(sel[a][b]?420:300,0,.05);draw();if(okAll())fin();};})(i,j);
        el('div',B+'font-size:18px;font-weight:bold;color:'+(x[0][i]===rc[i]?'#7be08a':'#ffd470'),String(rc[i]),wrap);}
      el('div',B,null,wrap);for(j=0;j<N;j++)el('div',B+'font-size:18px;font-weight:bold;color:'+(x[1][j]===cc[j]?'#7be08a':'#ffd470'),String(cc[j]),wrap);el('div',B,null,wrap);
      info.textContent=over?'כל המדים מכוילים!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הלחץ במדים מדויק.');},500);}
    gen();draw();
    g.solve=function(){sel=sol.map(function(r){return r.slice();});draw();if(okAll())fin();};
  });
  /* המחבוא: "קווי לחם" (סלאנט) - בכל משבצת נוטים קו באלכסון; המספרים בפינות אומרים כמה קווים נוגעים בפינה. אסור ליצור לולאה סגורה */
  variant('b_secret','slantseams',function(box,g){
    head(box,'⚒️ קווי הלחמה','לחצו על משבצת כדי להציב בה קו נטוי בכיוון אחד, שוב לכיוון השני, ושוב כדי למחוק. המספר בכל פינה אומר כמה קווים נוגעים בה. אסור שהקווים ייסגרו ללולאה.');
    var N=5,S=48,PD=22,sol,st,clue,over=false,svg,msg;
    var holder=el('div','position:relative;width:'+(N*S+2*PD)+'px;height:'+(N*S+2*PD)+'px;margin:8px auto;direction:ltr',null,box);
    svg=document.createElementNS(SVGNS,'svg');svg.setAttribute('width',N*S+2*PD);svg.setAttribute('height',N*S+2*PD);svg.style.cssText='position:absolute;left:0;top:0;pointer-events:none';holder.appendChild(svg);
    msg=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function vk(i,j){return i*(N+1)+j;}
    function find(p,x){while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;}
    function loops(a){var p=[],i,j,bad=false;for(i=0;i<(N+1)*(N+1);i++)p.push(i);
      for(i=0;i<N;i++)for(j=0;j<N;j++){var v=a[i][j];if(!v)continue;var u=v===1?vk(i,j):vk(i,j+1),w=v===1?vk(i+1,j+1):vk(i+1,j),ru=find(p,u),rw=find(p,w);if(ru===rw)bad=true;else p[ru]=rw;}
      return bad;}
    function counts(a){var c=[],i,j;for(i=0;i<=N;i++){c.push([]);for(j=0;j<=N;j++)c[i].push(0);}
      for(i=0;i<N;i++)for(j=0;j<N;j++){var v=a[i][j];if(v===1){c[i][j]++;c[i+1][j+1]++;}else if(v===2){c[i][j+1]++;c[i+1][j]++;}}return c;}
    function gen(){var i,j;do{sol=[];for(i=0;i<N;i++){sol.push([]);for(j=0;j<N;j++)sol[i].push(ri(1,2));}}while(loops(sol));
      var c=counts(sol);clue=[];for(i=0;i<=N;i++){clue.push([]);for(j=0;j<=N;j++)clue[i].push(Math.random()<.6?c[i][j]:-1);}
      st=[];for(i=0;i<N;i++){st.push([]);for(j=0;j<N;j++)st[i].push(0);}}
    function okAll(){var i,j;for(i=0;i<N;i++)for(j=0;j<N;j++)if(!st[i][j])return false;if(loops(st))return false;var c=counts(st);
      for(i=0;i<=N;i++)for(j=0;j<=N;j++)if(clue[i][j]>=0&&c[i][j]!==clue[i][j])return false;return true;}
    function mk(tag,at){var e=document.createElementNS(SVGNS,tag);for(var k in at)e.setAttribute(k,at[k]);svg.appendChild(e);return e;}
    function draw(){while(svg.firstChild)svg.removeChild(svg.firstChild);var i,j,c=counts(st),lp=loops(st);
      mk('rect',{x:PD,y:PD,width:N*S,height:N*S,fill:'rgba(255,255,255,.05)',stroke:'rgba(255,255,255,.25)'});
      for(i=0;i<N;i++)for(j=0;j<N;j++){var v=st[i][j];if(!v)continue;var x0=PD+j*S,y0=PD+i*S;
        mk('line',{x1:v===1?x0:x0+S,y1:y0,x2:v===1?x0+S:x0,y2:y0+S,stroke:lp?'#ff8a70':'#ffcf5a','stroke-width':6,'stroke-linecap':'round'});}
      for(i=0;i<=N;i++)for(j=0;j<=N;j++){if(clue[i][j]<0)continue;var ok=c[i][j]===clue[i][j];
        mk('circle',{cx:PD+j*S,cy:PD+i*S,r:11,fill:ok?'#1f6b3a':'#222a38',stroke:ok?'#7be08a':'#8aa0c8','stroke-width':2});
        var t=mk('text',{x:PD+j*S,y:PD+i*S+5,'text-anchor':'middle','font-size':14,'font-weight':'bold',fill:'#fff'});t.textContent=String(clue[i][j]);}
      msg.textContent=over?'כל התפרים חוברו!':(lp?'יש לולאה סגורה, תקנו אותה.':'');}
    function build(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){
      var bt=el('button',BTN+'position:absolute;left:'+(PD+b*S)+'px;top:'+(PD+a*S)+'px;width:'+S+'px;height:'+S+'px;background:transparent;border:1px solid rgba(255,255,255,.12);border-radius:0;z-index:2',null,holder);
      bt.setAttribute('aria-label','תא '+(a+1)+','+(b+1));
      bt.onclick=function(){if(g.dead||over)return;st[a][b]=(st[a][b]+1)%3;C.sfx('pick');blip(260+st[a][b]*120,0,.05);draw();if(okAll())fin();};})(i,j);}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל התפרים חוברו.');},500);}
    gen();build();draw();
    g.solve=function(){st=sol.map(function(r){return r.slice();});draw();if(okAll())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* היקב: חפרפרת שמציצה מתל עפר */
  try{var q1=gp(-9.9,0,24.0,PI/2),mole=new T.Group(),l1=0,hide=0,ph=0;
    ad(q1,gK,sm(0x5a3d26,1),.45,.28,.45,0,.14,0);ad(q1,gS,sm(0x6a4a30,1),.2,.06,.2,.3,.03,.1);ad(q1,gS,sm(0x6a4a30,1),.12,.05,.12,-.32,.02,-.1);
    mole.position.set(0,.22,0);q1.add(mole);
    ad(mole,gS,sm(0x4a4048,.9),.16,.14,.14,0,0,0);ad(mole,gS,sm(0xe9a3a8,.7),.04,.04,.04,0,-.02,.14);
    ad(mole,gS,sm(0x111111,.5),.015,.015,.015,-.06,.05,.12);ad(mole,gS,sm(0x111111,.5),.015,.015,.015,.06,.05,.12);
    ad(mole,gS,sm(0xe9a3a8,.7),.05,.03,.025,-.15,-.06,.05);ad(mole,gS,sm(0xe9a3a8,.7),.05,.03,.025,.15,-.06,.05);
    function setM(p){mole.position.y=.05+p*.3;mole.scale.y=.2+p*.8;mole.visible=p>.03;}setM(0);
    anims.push(function(t){if(!near(-9.9,24,9))return;var dt=Math.min(.1,t-l1);l1=t;if(hide>0){hide-=dt;setM(Math.max(0,hide>0?0:0));return;}
      ph=Math.max(0,Math.sin(t*.7)*1.6);var p=Math.min(1,ph);setM(p);mole.rotation.y=.4*Math.sin(t*1.3)*p;});
    item('b107_mole',-9.9,.3,24.0,.8,['חפרפרת ⛏️ מציצה מתל עפר בתוך היקב. היא מחפשת את המחסן של הענבים.','הסתתרה! היא תחזור בעוד שנייה, מסוקרנת מדי.','חפרפרת רואה רע, אבל שומעת הכול.'],function(){hide=2.2;blip(250,160,.08);});
    F('obj_mole','b_cellar');}catch(e){console.error('r107 mole',e);}
  /* הכספת: רדיו ישן עם מציג רמות וקרן קסם */
  try{var q2=gp(-3.9,0,33.8,PI/2),bars=[],l2=0,boost=0,eyeM=sm(0x33ff66,.4,0,0x22cc44);
    ad(q2,gB,sm(0x7a4a24,.7),.6,.36,.26,0,.18+.55,0);ad(q2,gB,sm(0x4a2c14,.8),.7,.5,.4,0,.25,0);
    ad(q2,gB,sm(0x1d1710,.9),.28,.24,.01,-.12,.73,.135);ad(q2,gC,sm(0xe8d8a8,.5,.3),.07,.02,.07,.2,.73,.14).rotation.x=PI/2;
    ad(q2,gS,eyeM,.025,.025,.012,.2,.84,.135);ad(q2,gC,sm(0xaaaaaa,.3,.7),.005,.5,.005,.2,1.2,.0).rotation.z=-.4;
    for(var bi=0;bi<5;bi++){bars.push(ad(q2,gB,sm(0xffcf5a,.5,0,0x553300),.03,1,.01,-.2+bi*.06,.65,.145));}
    anims.push(function(t){if(!near(-3.9,33.8,9))return;var dt=Math.min(.1,t-l2);l2=t;boost=Math.max(0,boost-dt*.6);
      for(var i=0;i<5;i++){var h=.04+(.05+boost*.07)*(.5+.5*Math.sin(t*(3+i*1.3)+i));bars[i].scale.y=h;bars[i].position.y=.62+h/2;}});
    item('b107_radio',-3.9,.9,33.8,.8,['רדיו ישן 📻 מנגן רחש של תחנה רחוקה. עין הקסם הירוקה מהבהבת.','הגברת עוצמה! העמודים קופצים בקצב של מרש.','אנטנה אחת, אפס תחנות ברורות, הרבה אווירה.'],function(){boost=1;blip(520,780,.09);});
    F('obj_radio','b_vault');}catch(e){console.error('r107 radio',e);}
  /* המחסן: גלגל מזל על מעמד */
  try{var q3=gp(9.4,0,27.0,-PI/2),wh=new T.Group(),sg=new T.Group(),l3=0,spd=0,wa=0,seg=new T.CylinderGeometry(1,1,1,3,1,false,0,PI/4),sc=[0xe5484d,0xf2c230,0x3e8ef0,0x43b86a];
    ad(q3,gB,sm(0x4a3220,.8),.5,.06,.5,0,.03,0);ad(q3,gB,sm(0x4a3220,.8),.06,1.0,.06,0,.5,0);
    wh.position.set(0,1.05,.06);q3.add(wh);sg.rotation.x=PI/2;wh.add(sg);
    for(var wi=0;wi<8;wi++){var wd=ad(sg,seg,sm(sc[wi%4],.6),.4,.03,.4,0,0,0);wd.rotation.y=wi*PI/4;}
    ad(wh,gC,sm(0xd4a82a,.3,.8),.04,.05,.04,0,0,.03).rotation.x=PI/2;
    ad(q3,gK,sm(0x222,.5),.03,.08,.02,0,1.52,.1).rotation.z=PI;
    anims.push(function(t){if(!near(9.4,27,9))return;var dt=Math.min(.1,t-l3);l3=t;if(spd>.02){spd=Math.max(0,spd-dt*(spd>1?1.2:.6));wa+=dt*spd;wh.rotation.z=-wa;}else if(spd>0)spd=0;});
    item('b107_prizewheel',9.4,1.0,27.0,.8,['גלגל מזל 🎡 צבעוני במחסן החנוכה. כל הפרסים הם סופגניות.','הגלגל מסתובב ומתקתק... נעצר על סופגנייה! כמעט תמיד.','הפרס הגדול הוא עוד סיבוב.'],function(){spd=9;blip(400,700,.08);});
    F('obj_prizewheel','b_storage');}catch(e){console.error('r107 wheel',e);}
  /* חדר הכביסה: מנורת לבה עם בועות עולות */
  try{var q4=gp(-11.4,0,34.6,PI/2),bl=[],l4=0,cm=0,lm=[sm(0xff5a3a,.4,0,0xaa2200),sm(0x4a8aff,.4,0,0x1144aa),sm(0x7af07a,.4,0,0x22aa33)];
    ad(q4,gB,sm(0x6a4a2a,.9),.4,.3,.4,0,.15,0);ad(q4,gC,sm(0x333344,.5,.5),.12,.05,.12,0,.33,0);
    ad(q4,gK,glass(0xddeeff,.25),.1,.35,.1,0,.55,0).scale.x=.1;
    for(var li=0;li<3;li++)bl.push(ad(q4,gS,lm[0],.05,.05,.05,0,.4,0));
    ad(q4,gC,sm(0x333344,.5,.5),.04,.04,.04,0,.76,0);
    anims.push(function(t){if(!near(-11.4,34.6,9))return;for(var i=0;i<3;i++){var p=.5+.5*Math.sin(t*(.5+i*.17)+i*2);bl[i].position.y=.4+p*.3;bl[i].position.x=.015*Math.sin(t+i);var s=.05+.02*(1-p);bl[i].scale.set(s,s*1.2,s);}});
    item('b107_lava',-11.4,.45,34.6,.8,['מנורת לבה 🌋 מבעבעת ליד הכביסה. היא מרגיעה את הגרביים.','החלפת צבע! הבועות כבר אוהבות את הגוון החדש.','בועה עולה, בועה יורדת, אף אחד לא ממהר.'],function(){cm=(cm+1)%3;for(var i=0;i<3;i++)bl[i].material=lm[cm];blip(330,440,.07);});
    F('obj_lava','b_laundry');}catch(e){console.error('r107 lava',e);}
  }catch(e){console.error('r107_basement',e);}
});
