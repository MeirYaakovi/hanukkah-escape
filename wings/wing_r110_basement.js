addWing('r110_basement',function(C){
  /* ריצה 110: מרתף. שני משחקים חדשים (50/50; CASTLE.r110force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r110_'+k]=room;C.feats.push('r110:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r110=1;root.userData.r110root=1;scene.add(root);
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
      if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r110games=C.r110games||{};C.r110games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}


  /* ===== משחקים ===== */
  /* היקב: "מזיגת היין" - שני כדים, כמות יעד */
  variant('b_cellar','winejugs',function(box,g){
    head(box,'🍷 מזיגת היין','לפניכם שני כדים בלי סימון מידה. אפשר למלא כד עד שפתו, לרוקן אותו, או לשפוך מכד אחד לשני עד שהמקבל מתמלא או שהנשפך נגמר. הגיעו בדיוק לכמות היעד באחד הכדים.');
    var SETS=[[3,5,4],[5,7,6],[4,7,5],[3,7,5],[5,8,6],[4,9,6],[5,9,7],[3,8,7]];
    var cap,tgt,a,b,moves,over=false;
    var info=el('div','text-align:center;font-size:16px;color:#ffd470;margin:4px 0;font-weight:bold',null,box);
    var vis=el('div','display:flex;gap:28px;justify-content:center;align-items:flex-end;height:130px;margin:6px 0;direction:ltr',null,box);
    var st=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff;margin:4px 0',null,box);
    var pad=el('div','display:grid;grid-template-columns:repeat(2,130px);gap:6px;justify-content:center;direction:rtl;margin:6px 0',null,box);
    var jug=[];
    function gen(){var s=SETS[ri(0,SETS.length-1)];cap=[s[0],s[1]];if(Math.random()<.5)cap.reverse();tgt=s[2];a=0;b=0;moves=0;}
    function lv(){return [a,b];}
    function draw(){vis.textContent='';var L=lv();
      for(var i=0;i<2;i++){var h=cap[i]*13;var w=el('div','width:64px;height:'+h+'px;border:3px solid #b8c4e0;border-top:none;border-radius:0 0 12px 12px;position:relative;background:rgba(255,255,255,.05)',null,vis);
        el('div','position:absolute;left:0;right:0;bottom:0;height:'+(L[i]/cap[i]*100)+'%;background:#a8203a;border-radius:0 0 9px 9px;transition:height .25s',null,w);
        el('div','position:absolute;left:0;right:0;top:-22px;text-align:center;font-size:14px;color:#fff',L[i]+'/'+cap[i],w);}
      st.textContent=over?'בדיוק הכמות הנכונה!':'מהלכים: '+moves;info.textContent='יעד: '+tgt+' יחידות בכד אחד';}
    function act(k){if(g.dead||over)return;var c=cap;
      if(k===0)a=c[0];else if(k===1)b=c[1];else if(k===2)a=0;else if(k===3)b=0;
      else if(k===4){var t=Math.min(a,c[1]-b);a-=t;b+=t;}else{var t2=Math.min(b,c[0]-a);b-=t2;a+=t2;}
      moves++;C.sfx('pick');blip(260+(a+b)*30,0,.05);draw();
      if(a===tgt||b===tgt){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הכמות מדויקת.');},500);}}
    var LB=['מלאו שמאלי','מלאו ימני','רוקנו שמאלי','רוקנו ימני','שפכו שמאלי לימני','שפכו ימני לשמאלי'];
    LB.forEach(function(t,k){var bt=el('button',BTN+'font-size:14px;padding:4px',t,pad);bt.onclick=function(){act(k);};});
    var rs=el('button',BTN+'font-size:14px;padding:4px 14px;display:block;margin:4px auto','↺ התחילו מחדש',box);rs.onclick=function(){if(g.dead||over)return;a=0;b=0;moves=0;draw();};
    gen();draw();
    g.solve=function(){var key=function(x,y){return x+','+y;},q=[[0,0,[]]],seen={'0,0':1},path=null;
      while(q.length&&!path){var n=q.shift(),x=n[0],y=n[1];if(x===tgt||y===tgt){path=n[2];break;}
        var nx=[[cap[0],y,0],[x,cap[1],1],[0,y,2],[x,0,3],[x-Math.min(x,cap[1]-y),y+Math.min(x,cap[1]-y),4],[x+Math.min(y,cap[0]-x),y-Math.min(y,cap[0]-x),5]];
        nx.forEach(function(m){var k=key(m[0],m[1]);if(!seen[k]){seen[k]=1;q.push([m[0],m[1],n[2].concat([m[2]])]);}});}
      a=0;b=0;(path||[]).forEach(function(k){act(k);});};
  });
  /* חדר הכביסה: "סוגרים את הקו" - ניים על גרביים מול המחשב */
  variant('b_laundry','sockline',function(box,g){
    head(box,'🧦 סוגרים את הקו','על חבל הכביסה תלויות גרביים. בכל תור מורידים אחת, שתיים או שלוש גרביים, לסירוגין מול המשרתת. מי שמוריד את הגרב האחרונה מנצח. אתם פותחים.');
    var n,over=false,msg='';
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 0;line-height:1.4;white-space:pre-line',null,box);
    var rope=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:300px;margin:8px auto;border-top:3px solid #8a7a5a;padding-top:4px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
    var btns=[1,2,3].map(function(k){var bt=el('button',BTN+'min-width:84px;font-size:16px','הורידו '+k,row);bt.onclick=function(){take(k);};return bt;});
    function gen(){do{n=ri(14,23);}while(n%4===0);msg='';}
    function draw(){rope.textContent='';for(var i=0;i<n;i++)el('div','font-size:22px;width:28px;text-align:center',i%2?'🧦':'🧦',rope);
      btns.forEach(function(b,i){b.disabled=over||i+1>n;b.style.opacity=b.disabled?.4:1;});
      info.textContent=over?'הקו ריק, ניצחתם!':('נותרו '+n+' גרביים'+(msg?'\n'+msg:''));}
    var tk=0;
    function comp(){var m=n%4,kk=m===0?ri(1,Math.min(3,n)):m;n-=kk;msg='המשרתת הורידה '+kk+'.';blip(220,0,.05);
      if(n===0){msg='המשרתת הורידה את האחרונה. מתחילים מחדש.';draw();g.later(function(){gen();draw();},1200);return;}draw();}
    function take(k){if(g.dead||over||k>n)return;n-=k;C.sfx('pick');blip(300+k*60,0,.05);
      if(n===0){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הקו ריק.');},500);return;}
      draw();var my=++tk;g.later(function(){if(!over&&my===tk)comp();},500);}
    gen();draw();
    g.solve=function(){var guard=0;while(!over&&guard++<40){take(n%4||1);if(over)break;tk++;comp();}};
  });

  /* ===== חפצים ===== */
  /* היקב: אקווריום עם מדוזה זוהרת */
  try{var P1=[-9.6,28.9,0],q1=gp(P1[0],0,P1[1],P1[2]),l1=0,pul=0,jb=sm(0xff7ad8,.3,0,0x661a55),tn1=[],glw=new T.MeshStandardMaterial({color:0x99ddff,roughness:.1,transparent:true,opacity:.18,depthWrite:false});
    ad(q1,gB,sm(0x3a2a1a,.8),.7,.08,.5,0,.04,0);ad(q1,gB,glw,.64,.6,.44,0,.4,0);
    var jg=new T.Group();jg.position.set(0,.45,0);q1.add(jg);
    var bell=ad(jg,gS,jb,.14,.09,.14,0,0,0);
    for(var ji=0;ji<4;ji++){var tg=new T.Group();tg.position.set(Math.cos(ji*1.57)*.07,-.04,Math.sin(ji*1.57)*.07);jg.add(tg);ad(tg,gC,jb,.008,.14,.008,0,-.14,0);tn1.push(tg);}
    for(var bi=0;bi<3;bi++)ad(q1,gS,glw,.02,.02,.02,-.2+bi*.2,.2,.1);
    anims.push(function(t){if(!near(P1[0],P1[1],9))return;var dt=Math.min(.1,t-l1);l1=t;pul=Math.max(0,pul-dt*.5);
      var f=2+pul*3,ph=Math.sin(t*f);bell.scale.set(.14*(1+.15*ph),.09*(1-.25*ph),.14*(1+.15*ph));
      jg.position.y=.38+.12*Math.sin(t*.7)+.05*ph*.5+pul*.04;jg.position.x=.12*Math.sin(t*.4);
      for(var i=0;i<4;i++){tn1[i].rotation.x=.25*Math.sin(t*f+i)*(1+pul);tn1[i].rotation.z=.2*Math.cos(t*f+i*2);}
      jb.emissive.setRGB(.4+.2*ph+pul*.3,.1,.33);});
    item('b110_jelly',P1[0],.45,P1[1],.7,['מדוזה ורודה 🪼 באקווריום זכוכית. היא מפעפעת כמו מנורה עם מצב רוח.','פעימה חזקה! הפעמון נדלק והמחושים רוקדים.','אין לה מוח, ובכל זאת היא מסתדרת טוב יותר מהרבה אחרים.'],function(){pul=2;blip(300,500,.12);});
    F('obj_jelly','b_cellar');}catch(e){console.error('r110 jelly',e);}
  /* חדר הכביסה: קערת כביסה עם סנפיר כריש מסתובב */
  try{var P2=[-9.4,33.6,0],q2=gp(P2[0],0,P2[1],P2[2]),l2=0,fa=0,rage=0,fin=new T.Group(),wat=sm(0x4aa8d8,.2,0,0x0a3a55);
    ad(q2,gC,sm(0x9a9a9e,.5,.5),.32,.2,.32,0,.1,0);ad(q2,gC,wat,.27,.01,.27,0,.2,0);ad(q2,gT,sm(0x7a7a7e,.5,.5),.32,.32,.32,0,.2,0).rotation.x=PI/2;
    fin.position.set(0,.22,0);q2.add(fin);var sf=sm(0x59626e,.5);
    ad(fin,gK,sf,.04,.11,.015,.17,.05,0);var rp=ad(fin,gT,sm(0xffffff,.4),.04,.04,.04,.17,.0,0);rp.rotation.x=PI/2;
    ad(q2,gB,sm(0xdd3333,.6),.2,.015,.03,0,.45,-.1);
    anims.push(function(t){if(!near(P2[0],P2[1],9))return;var dt=Math.min(.1,t-l2);l2=t;rage=Math.max(0,rage-dt*.4);fa+=dt*(1+rage*3);fin.rotation.y=fa;
      var s=.04*(1+.3*Math.sin(t*5)*rage);rp.scale.set(s*(1+rage),s*(1+rage),s);});
    item('b110_shark',P2[0],.3,P2[1],.7,['קערת כביסה 🦈 ובתוכה סנפיר אפור שמסתובב לאט. אף אחד לא יורד לשטוף כלים.','הסנפיר האיץ! מים קופצים סביבו.','לפי השלט, זה מכבס דגים בלבד.'],function(){rage=1;blip(140,100,.15);});
    F('obj_shark','b_laundry');}catch(e){console.error('r110 shark',e);}
  /* המחסן: כבשה צמרית שמנערת ראש */
  try{var P3=[11.8,28.4,-PI/2],q3=gp(P3[0],0,P3[1],P3[2]),l3=0,bl=0,hd=new T.Group(),wl=sm(0xf2eee4,.95);
    ad(q3,gS,wl,.3,.24,.2,0,.38,0);for(var wi=0;wi<4;wi++)ad(q3,gS,wl,.1,.1,.1,(wi%2?.12:-.12),.5+(wi>1?.04:0),(wi<2?.1:-.1));
    for(var li=0;li<4;li++)ad(q3,gC,sm(0x2a2a2a,.8),.015,.13,.015,(li%2?.1:-.1),.13,(li<2?.07:-.07));
    hd.position.set(.3,.5,0);q3.add(hd);ad(hd,gS,sm(0x2a2a2a,.8),.09,.1,.075,0,0,0);ad(hd,gS,sm(0x2a2a2a,.8),.03,.02,.05,.02,.04,.085).rotation.y=.4;
    ad(hd,gS,sm(0x2a2a2a,.8),.03,.02,.05,.02,.04,-.085);
    anims.push(function(t){if(!near(P3[0],P3[1],9))return;var dt=Math.min(.1,t-l3);l3=t;bl=Math.max(0,bl-dt);
      hd.rotation.z=bl>0?.0:-.25+.15*Math.sin(t*.8);hd.rotation.y=bl>0?.5*Math.sin(t*16):0;});
    item('b110_sheep',P3[0],.4,P3[1],.7,['כבשה צמרית 🐑 עם פנים שחורות, מנמנמת בין שקי הסופגניות. נראית מרוצה.','היא ניערה את הראש! שמעתם בבירור: מה.','ספרו אותה אם אתם לא מצליחים להירדם.'],function(){bl=1.2;blip(330,260,.12);});
    F('obj_sheep','b_storage');}catch(e){console.error('r110 sheep',e);}
  /* הכספת: טורנדו קטן בצנצנת */
  try{var P4=[3.4,36.4,0],q4=gp(P4[0],0,P4[1],P4[2]),l4=0,sp=0,tw=[],cl=sm(0x8899aa,.9,0,0x223344),jar=new T.MeshStandardMaterial({color:0xcce8ff,roughness:.1,transparent:true,opacity:.2,depthWrite:false});
    ad(q4,gC,sm(0x4a3220,.8),.22,.03,.22,0,.015,0);ad(q4,gC,jar,.2,.45,.2,0,.26,0);ad(q4,gC,sm(0x6a4a2a,.7),.21,.03,.21,0,.5,0);
    for(var ti=0;ti<4;ti++){var c=ad(q4,gK,cl,.09-ti*.02,.11,.09-ti*.02,0,.1+ti*.1,0);c.rotation.x=PI;tw.push(c);}
    anims.push(function(t){if(!near(P4[0],P4[1],9))return;var dt=Math.min(.1,t-l4);l4=t;sp=Math.max(0,sp-dt*.6);var w=t*(4+sp*10);
      for(var i=0;i<4;i++){tw[i].rotation.y=w*(1+i*.3);tw[i].position.x=Math.sin(w*.5+i)*.03*(1+sp);tw[i].position.z=Math.cos(w*.5+i)*.03*(1+sp);}
      cl.emissive.setRGB(.13+.4*sp*Math.abs(Math.sin(t*20)),.2,.27);});
    item('b110_tornado',P4[0],.3,P4[1],.7,['צנצנת זכוכית 🌪️ ובה טורנדו קטן. מדביקים עליה תווית: לא לנער.','נערתם! הטורנדו השתולל ושרק בתוך הצנצנת.','הוא לא גרם נזק. חוץ מלחץ דם של השומרים.'],function(){sp=1;blip(200,420,.14);});
    F('obj_tornado','b_vault');}catch(e){console.error('r110 tornado',e);}
  }catch(e){console.error('r110_basement',e);}
});
