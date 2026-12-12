addWing('r97_basement',function(C){
  /* ריצה 97: מרתף. שני משחקים חדשים (50/50; CASTLE.r97force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r97_'+k]=room;C.feats.push('r97:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r97=1;root.userData.r97root=1;scene.add(root);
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
      if(old&&!C.r97force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r97games=C.r97games||{};C.r97games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);setTimeout(inst,700);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* היקב: "חביות באי-שוויון" - ריבוע לטיני 4 על 4 עם סימני גדול/קטן בין משבצות סמוכות */
  variant('b_cellar','barrelineq',function(box,g){
    head(box,'🛢️ חביות באי-שוויון','בכל שורה ובכל עמודה צריכים להופיע המספרים 1 עד 4, בלי חזרות. הסימנים בין המשבצות אומרים מי קטן ממי: הפינה הצרה של הסימן מצביעה על המספר הקטן. מספרים עם מסגרת לבנה קבועים. לחצו על משבצת כדי להחליף מספר.');
    var sol,v,fx,sg,over=false,N=4;
    var gr=el('div','display:grid;grid-template-columns:repeat(7,auto);justify-content:center;align-items:center;direction:ltr;margin:10px 0;gap:0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    /* sg: רשימת {a:[r,c],b:[r,c]} כאשר ערך a קטן מערך b */
    function find(a,b){for(var i=0;i<sg.length;i++){var s=sg[i];if((s.a[0]===a[0]&&s.a[1]===a[1]&&s.b[0]===b[0]&&s.b[1]===b[1])||(s.a[0]===b[0]&&s.a[1]===b[1]&&s.b[0]===a[0]&&s.b[1]===a[1]))return s;}return null;}
    function sigOk(s){var x=v[s.a[0]][s.a[1]],y=v[s.b[0]][s.b[1]];return !x||!y||x<y;}
    function dup(i,j){var x=v[i][j];if(!x)return false;for(var k=0;k<N;k++){if(k!==j&&v[i][k]===x)return true;if(k!==i&&v[k][j]===x)return true;}return false;}
    function okAll(){var i,j;for(i=0;i<N;i++)for(j=0;j<N;j++){if(!v[i][j]||dup(i,j))return false;}
      for(i=0;i<sg.length;i++)if(!sigOk(sg[i]))return false;return true;}
    function draw(){gr.textContent='';var i,j;
      for(i=0;i<N;i++){
        for(j=0;j<N;j++){(function(a,b){var x=v[a][b],e=x&&dup(a,b);
          var c=el('button',BTN+'width:44px;height:44px;font-size:20px;'+(fx[a][b]?'border-color:#fff;background:rgba(255,255,255,.2);':'')+(e?'border-color:#ff6a5a;':''),x?String(x):'',gr);
          c.onclick=function(){if(g.dead||over||fx[a][b])return;v[a][b]=(v[a][b]+1)%5;C.sfx('pick');blip(260+v[a][b]*90,0,.05);draw();if(okAll())fin();};})(i,j);
          if(j<N-1){var sp=el('div','width:20px;height:44px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold',null,gr);var s=find([i,j],[i,j+1]);if(s){sp.textContent=s.a[1]<s.b[1]?'<':'>';sp.style.color=sigOk(s)?'#ffd470':'#ff6a5a';}}}
        if(i<N-1){for(j=0;j<N;j++){var vs=el('div','width:44px;height:20px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold',null,gr);var s2=find([i,j],[i+1,j]);if(s2){vs.textContent=s2.a[0]<s2.b[0]?'∧':'∨';vs.style.color=sigOk(s2)?'#ffd470':'#ff6a5a';}
          if(j<N-1)el('div','',null,gr);}}}
      info.textContent=over?'כל החביות מסודרות!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל החביות מסודרות לפי הסימנים.');},500);}
    function gen(){var p=shuf([1,2,3,4]),r=shuf([0,1,2,3]),c=shuf([0,1,2,3]),i,j;sol=[];
      for(i=0;i<N;i++){sol.push([]);for(j=0;j<N;j++)sol[i].push(p[(r[i]+c[j])%4]);}
      var pairs=[];for(i=0;i<N;i++)for(j=0;j<N;j++){if(j<N-1)pairs.push([[i,j],[i,j+1]]);if(i<N-1)pairs.push([[i,j],[i+1,j]]);}
      shuf(pairs);sg=[];pairs.slice(0,9).forEach(function(q){var x=sol[q[0][0]][q[0][1]],y=sol[q[1][0]][q[1][1]];sg.push(x<y?{a:q[0],b:q[1]}:{a:q[1],b:q[0]});});
      v=[];fx=[];for(i=0;i<N;i++){v.push([0,0,0,0]);fx.push([0,0,0,0]);}
      shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,3).forEach(function(p2){var a=p2>>2,b=p2&3;v[a][b]=sol[a][b];fx[a][b]=1;});draw();}
    gen();
    g.solve=function(){for(var i=0;i<N;i++)v[i]=sol[i].slice();draw();if(okAll())fin();};
  });
  /* מחסן החנוכה: "לולאת הנרות" - לולאה אחת סגורה על רשת נקודות 5 על 5, כך שמספר בכל משבצת אומר כמה מצלעותיה בלולאה */
  variant('b_storage','candleloop',function(box,g){
    head(box,'🕎 לולאת הנרות','חברו נקודות סמוכות בקווים כך שייווצר מסלול אחד סגור, בלי הסתעפויות ובלי חציות. המספר בתוך משבצת אומר כמה מארבע צלעותיה הן חלק מהמסלול. לחצו על צלע כדי להוסיף או להסיר קו.');
    var N=4,H,V,clue,over=false,bs;
    var wrap=el('div','display:flex;justify-content:center;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var NS='http://www.w3.org/2000/svg',S=56,O=24;
    function mk(){H=[];V=[];for(var i=0;i<=N;i++){H.push([0,0,0,0]);}for(i=0;i<N;i++)V.push([0,0,0,0,0]);}
    function cnt(r,c){return H[r][c]+H[r+1][c]+V[r][c]+V[r][c+1];}
    function deg(r,c){var d=0;if(c>0)d+=H[r][c-1];if(c<N)d+=H[r][c];if(r>0)d+=V[r-1][c];if(r<N)d+=V[r][c];return d;}
    function okAll(){var r,c,tot=0;
      for(r=0;r<N;r++)for(c=0;c<N;c++)if(clue[r][c]>=0&&cnt(r,c)!==clue[r][c])return false;
      var sr=-1,sc=-1;
      for(r=0;r<=N;r++)for(c=0;c<=N;c++){var d=deg(r,c);if(d!==0&&d!==2)return false;if(d===2){tot++;if(sr<0){sr=r;sc=c;}}}
      if(tot<4)return false;
      /* מעבר לאורך המסלול */
      var pr=-1,pc=-1,cr=sr,cc=sc,n=0;
      do{var nx=null;
        if(cc<N&&H[cr][cc]&&!(pr===cr&&pc===cc+1))nx=[cr,cc+1];
        else if(cc>0&&H[cr][cc-1]&&!(pr===cr&&pc===cc-1))nx=[cr,cc-1];
        else if(cr<N&&V[cr][cc]&&!(pr===cr+1&&pc===cc))nx=[cr+1,cc];
        else if(cr>0&&V[cr-1][cc]&&!(pr===cr-1&&pc===cc))nx=[cr-1,cc];
        if(!nx)return false;pr=cr;pc=cc;cr=nx[0];cc=nx[1];n++;if(n>40)return false;}while(!(cr===sr&&cc===sc));
      return n===tot;}
    function mkEl(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);par.appendChild(e);return e;}
    function draw(){wrap.textContent='';var sz=O*2+S*N,svg=mkEl('svg',{viewBox:'0 0 '+sz+' '+sz,width:Math.min(300,sz+20),height:Math.min(300,sz+20)},wrap),r,c;svg.style.direction='ltr';svg.style.touchAction='manipulation';
      for(r=0;r<N;r++)for(c=0;c<N;c++){if(clue[r][c]>=0){var t=mkEl('text',{x:O+c*S+S/2,y:O+r*S+S/2+7,'text-anchor':'middle','font-size':22,'font-weight':'bold',fill:cnt(r,c)===clue[r][c]?'#7aff9a':(cnt(r,c)>clue[r][c]?'#ff6a5a':'#ffd470')},svg);t.textContent=String(clue[r][c]);}}
      function seg(x1,y1,x2,y2,on,fn){mkEl('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:on?'#ffcf5a':'rgba(255,255,255,.18)','stroke-width':on?6:3,'stroke-linecap':'round'},svg);
        var h=mkEl('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'transparent','stroke-width':30,'stroke-linecap':'butt',style:'cursor:pointer'},svg);h.onclick=fn;}
      for(r=0;r<=N;r++)for(c=0;c<N;c++)(function(a,b){seg(O+b*S+7,O+a*S,O+(b+1)*S-7,O+a*S,H[a][b],function(){tog(H,a,b);});})(r,c);
      for(r=0;r<N;r++)for(c=0;c<=N;c++)(function(a,b){seg(O+b*S,O+a*S+7,O+b*S,O+(a+1)*S-7,V[a][b],function(){tog(V,a,b);});})(r,c);
      for(r=0;r<=N;r++)for(c=0;c<=N;c++)mkEl('circle',{cx:O+c*S,cy:O+r*S,r:4,fill:deg(r,c)>2?'#ff6a5a':'#fff','pointer-events':'none'},svg);
      info.textContent=over?'הלולאה נסגרה!':'';}
    function tog(A,a,b){if(g.dead||over)return;A[a][b]^=1;C.sfx('pick');blip(300+(A[a][b]?200:0),0,.04);draw();if(okAll())fin();}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הלולאה סגורה ומספרי הנרות מתאימים.');},500);}
    function gen(){var tries=0;
      while(tries++<500){var inn=[],i,j;for(i=0;i<N;i++)inn.push([0,0,0,0]);var r0=ri(0,3),c0=ri(0,3);inn[r0][c0]=1;var sz=ri(7,11),n=1,guard=0;
        while(n<sz&&guard++<200){var r=ri(0,3),c=ri(0,3);if(inn[r][c])continue;var adj=(r>0&&inn[r-1][c])||(r<3&&inn[r+1][c])||(c>0&&inn[r][c-1])||(c<3&&inn[r][c+1]);if(adj){inn[r][c]=1;n++;}}
        function I(r,c){return r>=0&&r<N&&c>=0&&c<N&&inn[r][c]?1:0;}
        mk();var r2,c2;for(r2=0;r2<=N;r2++)for(c2=0;c2<N;c2++)H[r2][c2]=I(r2-1,c2)^I(r2,c2);
        for(r2=0;r2<N;r2++)for(c2=0;c2<=N;c2++)V[r2][c2]=I(r2,c2-1)^I(r2,c2);
        var ok=true;for(r2=0;r2<=N&&ok;r2++)for(c2=0;c2<=N;c2++){var d=deg(r2,c2);if(d!==0&&d!==2){ok=false;break;}}
        if(!ok)continue;
        clue=[];for(r2=0;r2<N;r2++){clue.push([]);for(c2=0;c2<N;c2++)clue[r2].push(Math.random()<.78?cnt(r2,c2):-1);}
        if(!okAll())continue;
        bs={H:H.map(function(x){return x.slice();}),V:V.map(function(x){return x.slice();})};mk();draw();return;}
      /* גיבוי: ריבוע 2 על 2 במרכז */
      mk();H[1][1]=H[1][2]=H[3][1]=H[3][2]=0;H[1][1]=H[1][2]=1;H[3][1]=H[3][2]=1;V[1][1]=V[2][1]=V[1][3]=V[2][3]=1;
      clue=[];for(var a=0;a<N;a++){clue.push([]);for(var b=0;b<N;b++)clue[a].push(cnt(a,b));}
      bs={H:H.map(function(x){return x.slice();}),V:V.map(function(x){return x.slice();})};mk();draw();}
    gen();
    g.solve=function(){H=bs.H.map(function(x){return x.slice();});V=bs.V.map(function(x){return x.slice();});draw();if(okAll())fin();};
  });

  /* ===== חפצים ===== */
  /* חדר הדוודים: שעון מעורר עם פעמונים ופטיש */
  try{var q1=gp(-2.6,0,25.9,-.5),ac=new T.Group(),hm,l1=0,rg=0,hd,mn;
    ad(q1,gB,sm(0x5a3a22,.9),.5,.35,.4,0,.175,0);q1.add(ac);ac.position.set(0,.35,0);
    var cb=sm(0xc0392b,.45,.3);ad(ac,gC,cb,.13,.04,.13,0,.14,0).rotation.x=PI/2;ad(ac,gC,sm(0xf5f0e0,.6),.108,.02,.108,0,.14,.045).rotation.x=PI/2;
    ad(ac,gB,sm(0x222222,.5),.006,.07,.004,0,.17,.058);hd=ad(ac,gB,sm(0x222222,.5),.004,.09,.004,0,.17,.058);
    ad(ac,gC,sm(0x222222,.5),.015,.03,.015,-.09,.015,0);ad(ac,gC,sm(0x222222,.5),.015,.03,.015,.09,.015,0);
    var bl1=new T.Mesh(new T.SphereGeometry(1,8,5,0,PI*2,0,PI/2),sm(0xd4af37,.3,.8));bl1.scale.set(.05,.04,.05);bl1.position.set(-.06,.27,0);ac.add(bl1);
    var bl2=bl1.clone();bl2.position.x=.06;ac.add(bl2);ad(ac,gC,sm(0x222222,.5),.006,.03,.006,0,.27,0);
    hm=new T.Group();hm.position.set(0,.3,0);ac.add(hm);ad(hm,gC,sm(0x222222,.5),.004,.07,.004,0,.03,0);ad(hm,gS,sm(0x333333,.5),.02,.015,.02,0,.07,0);
    anims.push(function(t){if(!near(-2.6,25.9,9))return;var dt=Math.min(.1,t-l1);l1=t;rg=Math.max(0,rg-dt);
      var rr=rg>0;hm.rotation.z=rr?Math.sin(t*38)*.55:Math.sin(t*2.2)*.06;ac.position.x=rr?Math.sin(t*45)*.006:0;ac.rotation.z=rr?Math.sin(t*40)*.02:0;
      hd.rotation.z=-t*(rr?3:.3);hd.position.set(0,.17,.058);bl1.position.y=bl2.position.y=.27+(rr?.004*Math.sin(t*50):0);});
    item('b97_alarm',-2.6,.6,25.9,.7,['שעון מעורר ⏰ על ארגז עץ בחדר הדוודים. המחוגים מתקדמים, והפטיש רוטט בין הפעמונים.','דרררינג! הוא התעורר ורעד כל כולו.','אף אחד לא כיוון אותו. הוא פשוט אוהב לצלצל.'],function(){rg=2.2;blip(1400,1500,.1);setTimeout(function(){blip(1400,1500,.1);},180);});
    F('obj_alarm','b_boiler');}catch(e){console.error('r97 alarm',e);}
  /* הכספת: מפת אוצר על שולחן עם איקס זוהר */
  try{var q2=gp(3.7,0,35.2,.4),l2=0,fx2=0,xm,fm,fl;
    ad(q2,gB,sm(0x4a2e18,.85),.9,.05,.6,0,.7,0);[[-.4,-.25],[.4,-.25],[-.4,.25],[.4,.25]].forEach(function(p){ad(q2,gB,sm(0x3a2412,.9),.05,.7,.05,p[0],.35,p[1]);});
    ad(q2,gB,sm(0xe3cf9a,.95),.7,.008,.46,0,.729,0);
    ad(q2,gB,sm(0x8a5a2a,.9),.02,.01,.4,-.2,.735,0);ad(q2,gB,sm(0x3a7a9a,.9),.2,.01,.15,.1,.735,.08);ad(q2,gB,sm(0x4a8a4a,.9),.14,.01,.1,-.1,.735,-.1);
    var xmat=new T.MeshStandardMaterial({color:0xcc1111,emissive:0xff2200,emissiveIntensity:.5,roughness:.6});
    xm=new T.Group();xm.position.set(.2,.745,-.12);q2.add(xm);var xa=ad(xm,gB,xmat,.1,.008,.016,0,0,0);xa.rotation.y=PI/4;var xb=ad(xm,gB,xmat,.1,.008,.016,0,0,0);xb.rotation.y=-PI/4;
    ad(q2,gC,sm(0xe8dcc0,.7),.03,.07,.03,-.3,.77,.2);fm=ad(q2,gK,new T.MeshBasicMaterial({color:0xffb030}),.014,.04,.014,-.3,.84,.2);
    anims.push(function(t){if(!near(3.7,35.2,9))return;var dt=Math.min(.1,t-l2);l2=t;fx2=Math.max(0,fx2-dt*.8);
      xmat.emissiveIntensity=.4+.35*Math.sin(t*2.2)+fx2*1.6;xm.scale.setScalar(1+.12*Math.sin(t*2.2)+fx2*.5);xm.rotation.y=fx2>0?fx2*PI*.5:0;
      fm.scale.set(.014*(1+.15*Math.sin(t*17)),.04*(1+.2*Math.sin(t*13+1)),.014);fm.position.x=-.3+.004*Math.sin(t*9);});
    item('b97_map',3.7,.8,35.2,.8,['מפת אוצר 🗺️ פרושה על שולחן, והאיקס האדום זוהר ופועם. נר קטן מאיר אותה.','האיקס התנפח והבזיק. נראה שמישהו סימן את המקום הנכון.','המפה לא אומרת איפה היא נמצאת. רק "כאן".'],function(){fx2=1.4;blip(500,800,.1);});
    F('obj_map','b_vault');}catch(e){console.error('r97 map',e);}
  /* חדר הכביסה: מובייל מטוסי נייר מסתובב */
  try{var q3=gp(-7.0,0,32.4,0),pl=[],l3=0,sv=1,ang=0,mb=new T.Group();
    ad(q3,gC,sm(0x555555,.5,.6),.01,.4,.01,0,3.1,0);mb.position.set(0,2.6,0);q3.add(mb);ad(mb,gC,sm(0x8a6a3a,.8),.4,.012,.4,0,.18,0);
    var pc=[0xf6f6f0,0xffd9a0,0xa0d8ff];
    for(var pi=0;pi<3;pi++){var pg=new T.Group(),a0=pi*2.09;pg.position.set(Math.cos(a0)*.32,0,Math.sin(a0)*.32);mb.add(pg);pg.scale.setScalar(1.6);
      ad(pg,gC,sm(0xdddddd,.9),.003,.17,.003,0,.1,0);
      var pw=ad(pg,gK,sm(pc[pi],.8),.05,.22,.012,0,-.08,0);pw.rotation.x=-PI/2;var wg=ad(pg,gB,sm(pc[pi],.8),.22,.006,.1,0,-.09,.03);
      pl.push({g:pg,a:a0,ph:pi*1.7});}
    anims.push(function(t){if(!near(-7.0,32.4,10))return;var dt=Math.min(.1,t-l3);l3=t;sv=Math.max(1,sv-dt*.8);ang+=dt*.5*sv;mb.rotation.y=ang;
      for(var i=0;i<3;i++){var p=pl[i];p.g.position.y=.1*Math.sin(t*1.1+p.ph);p.g.rotation.z=.18*Math.sin(t*1.3+p.ph);p.g.rotation.y=PI/2;}});
    item('b97_planes',-7.0,2.5,32.4,.8,['מובייל של שלושה מטוסי נייר ✈️ מסתובב מעל חדר הכביסה. מישהו קיפל אותם מדפי הוראות.','הם הסתובבו מהר וטסו בעיגול. איזה טיסה!','מטוס נייר לא מגיע רחוק במרתף, אבל אפשר לנסות.'],function(){sv=5;blip(700,1000,.08);});
    F('obj_planes','b_laundry');}catch(e){console.error('r97 planes',e);}
  /* מסדרון הקטקומבות: פנס נייר אדום תלוי מתנדנד */
  try{var q4=gp(3.0,0,20.6,0),ln=new T.Group(),l4=0,sw=0,lm;
    ad(q4,gC,sm(0x444444,.5,.6),.006,.3,.006,0,3.3,0);ln.position.set(0,3.15,0);q4.add(ln);
    lm=new T.MeshStandardMaterial({color:0xcc2222,emissive:0xff3311,emissiveIntensity:.55,roughness:.6});
    ad(ln,gS,lm,.2,.26,.2,0,-.28,0);ad(ln,gC,sm(0xd4af37,.4,.7),.1,.02,.1,0,-.03,0);ad(ln,gC,sm(0xd4af37,.4,.7),.1,.02,.1,0,-.54,0);
    ad(ln,gC,sm(0xd4af37,.5,.6),.004,.12,.004,0,-.62,0);ad(ln,gK,sm(0xd4af37,.5,.6),.02,.08,.02,0,-.7,0).rotation.x=PI;
    ad(ln,gB,sm(0xffe9b0,.5,0,0xffd070),.1,.004,.1,0,-.28,0);
    anims.push(function(t){if(!near(3.0,20.6,10))return;var dt=Math.min(.1,t-l4);l4=t;sw=Math.max(0,sw-dt*.5);
      var a=(.05+.25*sw)*Math.sin(t*(1.6+sw*.5));ln.rotation.z=a;ln.rotation.x=a*.4;lm.emissiveIntensity=.5+.15*Math.sin(t*3.1)+sw*.3;});
    item('b97_lantern',3.0,2.7,20.6,.8,['פנס נייר אדום 🏮 תלוי מהתקרה ומתנדנד לאט. הוא מאיר את הקטקומבות באור חם.','הפנס התנדנד חזק יותר ונצץ באדום.','אין בו נר. כנראה האור בא מהקסם של המקום.'],function(){sw=1;blip(600,420,.1);});
    F('obj_lantern','basement_hall');}catch(e){console.error('r97 lantern',e);}
  }catch(e){console.error('r97_basement',e);}
});
