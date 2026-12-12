addWing('r91_x1',function(C){
  /* ריצה 91 (תוספת x1): משחק מרתף "באולינג העכבר" (b_cellar, 50/50, CASTLE.r91force=true כופה) + פיל צעצוע בחדר הילדים. */
  try{
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['extra_r91_x1_'+k]=room;C.feats.push('r91:extra_r91_x1_'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function blip(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.08);}}catch(e){}}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r91games=C.r91games||{};C.r91games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;nf.isR91=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחק: באולינג העכבר (קיילס). שבעה פינים בשורה; בכל תור מפילים פין אחד או שני פינים שכנים שעדיין עומדים. מי שמפיל את האחרון מנצח ===== */
  var GR=[0];(function(){for(var n=1;n<=12;n++){var s={},a;for(a=0;a<n;a++)s[GR[a]^GR[n-1-a]]=1;for(a=0;a<=n-2;a++)s[GR[a]^GR[n-2-a]]=1;var m=0;while(s[m])m++;GR[n]=m;}})();
  function pos(p){var x=0,run=0;for(var i=0;i<=p.length;i++){if(i<p.length&&p[i])run++;else{x^=GR[run];run=0;}}return x;}
  function moves(p){var r=[],i;for(i=0;i<p.length;i++){if(p[i]){r.push([i,i]);if(i+1<p.length&&p[i+1])r.push([i,i+1]);}}return r;}
  function apply(p,m){var q=p.slice();for(var i=m[0];i<=m[1];i++)q[i]=false;return q;}
  function best(p){var ms=moves(p);for(var i=0;i<ms.length;i++)if(pos(apply(p,ms[i]))===0)return ms[i];return null;}
  variant('b_cellar','kayles',function(box,g){
    head(box,'🎳 באולינג העכבר','לחצו על פין (או על שני פינים שכנים) ואז על "הפילו". העכבר מפיל אחריכם. מי שמפיל את הפין האחרון מנצח!');
    var N=7,p,sel,busy,over;
    var lane=el('div','display:flex;gap:3px;direction:ltr;margin:10px 0;padding:10px 4px;border-radius:12px;background:linear-gradient(#6a4a22,#4a3016);align-items:flex-end;justify-content:center',null,box),
      info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 0;line-height:1.4',null,box),
      bar=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box),
      go=el('button',BTN+'padding:0 18px;font-size:16px','🎳 הפילו',bar),rs=el('button',BTN+'padding:0 14px;font-size:15px','🔄 מההתחלה',bar);
    var pins=[];
    for(var i=0;i<N;i++)(function(i){var b=el('button','flex:1 1 0;min-width:0;max-width:52px;height:64px;padding:0;border-radius:14px 14px 8px 8px;border:2px solid #aaa;background:#f4f1e8;color:#a33;font-size:20px;cursor:pointer;touch-action:manipulation;transition:transform .35s,opacity .35s;transform-origin:50% 100%',null,lane);b.textContent='🎳';b.onclick=function(){tap(i);};pins.push(b);})(i);
    function draw(){for(var i=0;i<N;i++){var b=pins[i],up=p[i],s=sel.indexOf(i)>=0;
      b.style.opacity=up?'1':'.18';b.style.transform=up?'none':'rotate('+(i%2?'':'-')+'80deg) translateY(8px)';b.style.pointerEvents=up&&!busy&&!over?'auto':'none';
      b.style.borderColor=s?'#ffd470':'#aaa';b.style.background=s?'#ffe9a8':'#f4f1e8';b.style.boxShadow=s?'0 0 10px #ffd470':'none';}
      go.style.opacity=sel.length&&!busy&&!over?'1':'.45';}
    function say(t){info.textContent=t;}
    function start(){p=[];for(var i=0;i<N;i++)p.push(true);sel=[];busy=false;over=false;say('התור שלכם. כמה פינים תפילו?');draw();}
    function tap(i){if(g.dead||busy||over||!p[i])return;
      if(sel.indexOf(i)>=0){sel=sel.filter(function(x){return x!==i;});}
      else if(sel.length===1&&Math.abs(sel[0]-i)===1)sel=[Math.min(sel[0],i),Math.max(sel[0],i)];
      else sel=[i];
      blip(400+i*40,0,.04);draw();}
    function mouse(sync){var ms=moves(p),m=Math.random()<.65?best(p):null;if(!m)m=ms[Math.floor(Math.random()*ms.length)];
      p=apply(p,m);return m;}
    go.onclick=function(){if(g.dead||busy||over||!sel.length)return;play(sel[0],sel[sel.length-1]);};
    function play(a,b){p=apply(p,[a,b]);sel=[];C.sfx('pick');blip(180,90,.12);
      if(!p.some(Boolean)){over=true;draw();say('סטרייק! הפלתם את האחרון, ניצחתם!');blip(600,900,.15);g.later(function(){g.win('הפלתם את הפין האחרון לפני העכבר.');},600);return;}
      busy=true;draw();say('העכבר מכוון...');
      g.later(function(){var m=mouse();blip(250,120,.12);
        if(!p.some(Boolean)){over=true;draw();say('העכבר הפיל את האחרון. מתחילים מחדש...');blip(200,150,.15);g.later(start,1400);return;}
        busy=false;say('העכבר הפיל '+(m[1]>m[0]?'שני פינים':'פין')+'. התור שלכם.');draw();},750);}
    rs.onclick=function(){if(g.dead||over)return;start();};
    start();
    g.solve=function(){p=[];for(var i=0;i<N;i++)p.push(true);var k=0;
      while(p.some(Boolean)&&k++<20){var m=best(p)||moves(p)[0];p=apply(p,m);if(!p.some(Boolean))break;var ms=moves(p);p=apply(p,ms[0]);}
      over=true;draw();say('סטרייק! הפלתם את האחרון, ניצחתם!');g.later(function(){g.win('הפלתם את הפין האחרון לפני העכבר.');},400);};
  });

  /* ===== חפץ: פיל צעצוע בחדר הילדים. הזנב והאוזניים מתנדנדים, בלחיצה החדק עולה והוא מתריע ===== */
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r91=1;root.visible=false;C.scene.add(root);
  var on2=false,anims=[],cX=0,cZ=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-22;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn=0,EX=5.4,EZ=-20.2;
  try{
    var q=new T.Group();q.position.set(EX,Y0,EZ);q.rotation.y=.35;q.scale.setScalar(1.5);root.add(q);
    var gry=sm(0x8a98a8,.6),gry2=sm(0x6e7c8c,.6),pink=sm(0xe8a0a8,.7),red=sm(0xc83a3a,.6);
    ad(q,gB,sm(0x8a5a2a,.9),.5,.025,.34,0,.0125,0);
    ad(q,gS,gry,.17,.12,.12,0,.22,0);
    [[-.1,-.07],[.1,-.07],[-.1,.07],[.1,.07]].forEach(function(l){ad(q,gC,gry2,.035,.08,.035,l[0],.065,l[1]);});
    ad(q,gB,red,.15,.015,.14,0,.34,0);ad(q,gB,sm(0xf4d04a,.6),.15,.016,.03,0,.342,0);
    var hd=new T.Group();hd.position.set(0,.27,.16);q.add(hd);
    ad(hd,gS,gry,.09,.085,.085,0,0,0);ad(hd,gS,sm(0x111111,.4),.012,.012,.012,-.04,.02,.075);ad(hd,gS,sm(0x111111,.4),.012,.012,.012,.04,.02,.075);
    ad(hd,gK,sm(0xf4efe0,.5),.012,.06,.012,-.03,-.04,.07).rotation.x=2.2;ad(hd,gK,sm(0xf4efe0,.5),.012,.06,.012,.03,-.04,.07).rotation.x=2.2;
    var earL=new T.Group(),earR=new T.Group();earL.position.set(-.07,.01,0);earR.position.set(.07,.01,0);hd.add(earL);hd.add(earR);
    ad(earL,gS,gry2,.005,.075,.065,-.025,0,-.01);ad(earL,gS,pink,.003,.055,.045,-.027,0,-.01);
    ad(earR,gS,gry2,.005,.075,.065,.025,0,-.01);ad(earR,gS,pink,.003,.055,.045,.027,0,-.01);
    var tr=[],par=hd,k;
    for(k=0;k<4;k++){var s=new T.Group();s.position.set(0,k?-.065:-.03,k?0:.085);par.add(s);ad(s,gC,gry,.022-k*.003,.035,.022-k*.003,0,-.035,0);tr.push(s);par=s;}
    var tail=new T.Group();tail.position.set(0,.24,-.12);q.add(tail);ad(tail,gC,gry2,.006,.04,.006,0,-.04,0);
    var up=0,tl=0,pt=0;
    anims.push(function(t){if(((cX-EX)*(cX-EX)+(cZ-EZ)*(cZ-EZ))>36)return;var dt=Math.min(.1,t-pt);pt=t;up=Math.max(0,up-dt*.45);
      var u=Math.min(1,up*2.2),f=up>0?Math.sin(t*16)*.1*Math.min(1,up*3):0;
      for(var i=0;i<4;i++)tr[i].rotation.x=-(.12+.65*u)+Math.sin(t*1.2+i*.7)*.12*(1-u)+f;
      earL.rotation.y=.15+Math.sin(t*1.7)*.12+(up>0?Math.sin(t*14)*.25:0);earR.rotation.y=-.15-Math.sin(t*1.7+1)*.12-(up>0?Math.sin(t*14)*.25:0);
      tail.rotation.z=Math.sin(t*2.4)*.35;hd.rotation.y=Math.sin(t*.5)*.12;});
    C.items['x91_elephant']=function(){tn++;C.toast(['פיל צעצוע 🐘 אוזניים גדולות, חדק ארוך, וזיכרון מצוין. הוא זוכר איפה הסופגניות.','הפיל הרים חדק ותרועה! כל הצעצועים בחדר הסתכלו עליו.','בחנוכה הוא מעדיף לביבות. בלי נקניק, תודה.'][(tn-1)%3]);C.sfx('pick');up=1;blip(300,520,.2,'sawtooth');setTimeout(function(){blip(260,480,.25,'sawtooth');},260);};
    var h;C.atY(Y0,function(){h=C.mkHit("x91_elephant",EX,.35,EZ,.5);});h.material.visible=false;
    F('obj_elephant','f2_nurs');
  }catch(e){console.error('r91_x1 elephant',e);}
  }catch(e){console.error('r91_x1',e);}
});
