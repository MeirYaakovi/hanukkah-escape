addWing('r112_basement',function(C){
  /* ריצה 112: מרתף. שני משחקים חדשים (50/50; CASTLE.r112force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r112_'+k]=room;C.feats.push('r112:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,10,8),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.3,6,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r112=1;root.userData.r112root=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0],NOW=0;function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;NOW=t;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};return ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r112force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r112games=C.r112games||{};C.r112games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* היקב: "שביל המספרים" (הידאטו) - ממלאים את הרשת במספרים רצופים 1..16, כל מספר נוגע (גם באלכסון) במספר הקודם */
  variant('b_cellar','numtrail',function(box,g){
    head(box,'🔢 שביל המספרים','לחצו על משבצת המספר 1 ואז על משבצות סמוכות (גם באלכסון) כדי להמשיך ברצף 2, 3, 4... עד 16. מספרים שכבר כתובים חייבים להופיע בדיוק בתור שלהם. לחצו שוב על המשבצת האחרונה כדי לבטל אותה.');
    var N=4,M=N*N,sol,clue,at,path=[],over=false;
    var wrap=el('div','display:grid;grid-template-columns:repeat('+N+',62px);gap:5px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var rs=el('button',BTN+'display:block;margin:4px auto;padding:0 18px','אפסו מהתחלה',box);
    function nb(a,b){var ar=Math.floor(a/N),ac=a%N,br=Math.floor(b/N),bc=b%N;return a!==b&&Math.abs(ar-br)<=1&&Math.abs(ac-bc)<=1;}
    function gen(){var tries=0;while(true){var vis=[],p=[],cnt=0;for(var i=0;i<M;i++)vis.push(false);
      var s=ri(0,M-1);
      (function dfs(c){if(cnt++>6000)return false;vis[c]=true;p.push(c);if(p.length===M)return true;
        var o=[];for(var k=0;k<M;k++)if(!vis[k]&&nb(c,k))o.push(k);shuf(o);
        for(var q=0;q<o.length;q++)if(dfs(o[q]))return true;vis[c]=false;p.pop();return false;})(s);
      if(p.length===M){sol=p;break;}if(++tries>50){sol=[0,1,2,3,7,6,5,4,8,9,10,11,15,14,13,12];break;}}
      var ns=[1,M].concat(shuf([2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,4));
      clue={};at={};ns.forEach(function(n){clue[sol[n-1]]=n;at[n]=sol[n-1];});}
    function draw(){wrap.textContent='';var last=path.length?path[path.length-1]:-1;
      for(var c=0;c<M;c++)(function(c){var pi=path.indexOf(c),cl=clue[c];
        var txt=pi>=0?String(pi+1):(cl?String(cl):'');
        var bg=pi>=0?(c===last?'#e8a42b':'#9a7a3a'):(cl?'rgba(120,170,255,.28)':'rgba(255,255,255,.08)');
        var b=el('button',BTN+'width:62px;height:62px;font-size:22px;font-weight:bold;background:'+bg+';color:'+(pi>=0?'#2a1a00':'#cfe2ff')+';border:2px solid '+(cl?'#8ab4ff':'rgba(255,255,255,.2)'),txt,wrap);
        b.onclick=function(){tap(c);};})(c);
      info.textContent=over?'השביל הושלם!':(path.length?'הבא: '+(path.length+1):'התחילו מהמספר 1');}
    function tap(c){if(g.dead||over)return;
      if(path.length&&path[path.length-1]===c){path.pop();C.sfx('pick');blip(240,0,.05);draw();return;}
      var n=path.length+1,ok;
      if(path.length===0)ok=(at[1]===c);
      else ok=path.indexOf(c)<0&&nb(path[path.length-1],c)&&(at[n]!=null?at[n]===c:!clue[c]);
      if(!ok){C.sfx('bad');blip(150,0,.1);return;}
      path.push(c);C.sfx('pick');blip(300+n*25,0,.05);draw();if(path.length===M)fin();}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('השביל הושלם.');},500);}
    rs.onclick=function(){if(g.dead||over)return;path=[];draw();};
    gen();draw();
    g.solve=function(){path=sol.slice();draw();fin();};
  });
  /* המחסן: "דומינו הארגזים" (דומינוסה) - מחלקים את הרשת לאבנים כך שכל זוג ערכים מופיע בדיוק פעם אחת */
  variant('b_storage','crate_dominosa',function(box,g){
    head(box,'🁢 דומינו הארגזים','בכל ארגז מספר נקודות (0 עד 3). חברו כל שני ארגזים סמוכים לאבן דומינו, כך שכל זוג מספרים (למשל 1-3) יופיע בדיוק פעם אחת, וכל הארגזים יחוברו. לחצו על ארגז ואז על שכנו. לחיצה על אבן מפרקת אותה.');
    var R=4,C2=5,M=R*C2,val,pr,solp,sel=-1,over=false;
    var wrap=el('div','display:grid;grid-template-columns:repeat('+C2+',54px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var PAL=['#c0504d','#4f81bd','#9bbb59','#8064a2','#f79646','#4bacc6','#d4a017','#7a8f3a','#b05a9a','#5a7ab0'];
    function nb4(a,b){var ar=Math.floor(a/C2),ac=a%C2,br=Math.floor(b/C2),bc=b%C2;return Math.abs(ar-br)+Math.abs(ac-bc)===1;}
    function gen(){var used=[],i;for(i=0;i<M;i++)used.push(-1);var dom=[];
      (function fill(){var c=used.indexOf(-1);if(c<0)return true;var r=Math.floor(c/C2),cc=c%C2,o=[];
        if(cc+1<C2&&used[c+1]<0)o.push(c+1);if(r+1<R)o.push(c+C2);shuf(o);
        for(var k=0;k<o.length;k++){used[c]=used[o[k]]=dom.length;dom.push([c,o[k]]);if(fill())return true;dom.pop();used[c]=used[o[k]]=-1;}return false;})();
      var types=[];for(var a=0;a<4;a++)for(var b=a;b<4;b++)types.push([a,b]);shuf(types);
      val=[];pr=[];solp=[];for(i=0;i<M;i++){val.push(0);pr.push(-1);solp.push(-1);}
      dom.forEach(function(d,k){var t=types[k],fl=Math.random()<.5;val[d[0]]=fl?t[1]:t[0];val[d[1]]=fl?t[0]:t[1];solp[d[0]]=d[1];solp[d[1]]=d[0];});}
    function key(c){var a=val[c],b=val[pr[c]];return Math.min(a,b)*4+Math.max(a,b);}
    function dupes(){var cnt={},c;for(c=0;c<M;c++)if(pr[c]>=0&&c<pr[c]){var k=key(c);cnt[k]=(cnt[k]||0)+1;}return cnt;}
    function okAll(){var c;for(c=0;c<M;c++)if(pr[c]<0)return false;var d=dupes();for(var k in d)if(d[k]>1)return false;return true;}
    function pips(n){var s='';for(var i=0;i<n;i++)s+='●';return s||'○';}
    function draw(){wrap.textContent='';var dp=dupes(),idx={},ni=0;
      for(var c=0;c<M;c++)(function(c){var p=pr[c],bg='rgba(255,255,255,.1)',bd='rgba(255,255,255,.25)';
        if(p>=0){var m=Math.min(c,p);if(idx[m]==null)idx[m]=ni++;bg=PAL[idx[m]%PAL.length];if(dp[key(c)]>1)bd='#ff5a4a';else bd='rgba(255,255,255,.7)';}
        if(c===sel){bg='#ffe9b0';}
        var b=el('button',BTN+'width:54px;height:54px;font-size:'+(val[c]>2?12:15)+'px;line-height:1;font-weight:bold;background:'+bg+';color:'+(c===sel?'#2a1a00':'#fff')+';border:3px solid '+bd,pips(val[c]),wrap);
        b.setAttribute('aria-label','ארגז '+val[c]);b.onclick=function(){tap(c);};})(c);
      info.textContent=over?'כל הארגזים חוברו!':'';}
    function tap(c){if(g.dead||over)return;C.sfx('pick');
      if(pr[c]>=0){var p=pr[c];pr[c]=pr[p]=-1;sel=-1;blip(200,0,.05);draw();return;}
      if(sel<0||sel===c){sel=sel===c?-1:c;blip(380,0,.04);draw();return;}
      if(nb4(sel,c)){pr[sel]=c;pr[c]=sel;sel=-1;blip(480,0,.06);draw();if(okAll())fin();}
      else{sel=c;draw();}}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל האבנים חוברו.');},500);}
    gen();draw();
    g.solve=function(){pr=solp.slice();sel=-1;draw();if(okAll())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* חדר הסוד: עריסת ניוטון על שולחנון */
  try{var q1=gp(12.7,0,34.4,0),balls=[],t0=-99,lastS=0,sil=sm(0xc8ccd4,.25,.9);q1.scale.setScalar(1.5);
    ad(q1,gB,sm(0x5a3a22,.8),.5,.5,.7,0,.25,0);ad(q1,gB,sm(0x2e2118,.7),.34,.03,.5,0,.52,0);
    ad(q1,gC,sil,.012,.3,.012,-.14,.69,-.17);ad(q1,gC,sil,.012,.3,.012,-.14,.69,.17);ad(q1,gC,sil,.012,.3,.012,.14,.69,-.17);ad(q1,gC,sil,.012,.3,.012,.14,.69,.17);
    ad(q1,gC,sil,.012,.014,.19,-.14,.84,0).rotation.x=PI/2;ad(q1,gC,sil,.012,.014,.19,.14,.84,0).rotation.x=PI/2;
    ad(q1,gC,sil,.01,.01,.17,0,.83,0);
    for(var bi=0;bi<5;bi++){var pv=new T.Group();pv.position.set(0,.82,-.14+bi*.07);q1.add(pv);
      ad(pv,gC,sil,.003,.22,.003,0,-.11,0);ad(pv,gS,sil,.033,.033,.033,0,-.25,0);balls.push(pv);}
    function setC(s){balls[0].rotation.x=s>0?-s:0;balls[4].rotation.x=s<0?-s:0;}
    anims.push(function(t){if(!near(12.7,34.4,9))return;var dt=t-t0;if(dt>9){setC(0);return;}var s=Math.sin(dt*5.2)*Math.max(0,1-dt/9)*.7;
      if((s>0)!==(lastS>0)&&dt>.1)blip(1500,0,.02);lastS=s;setC(s);});
    item('b11_cradle',12.7,.8,34.4,.8,['עריסת ניוטון ⚪ על שולחנון בחדר הסוד. כדור אחד פוגע וכדור אחד קופץ.','טק-טק-טק! האנרגיה עוברת דרך חמשת הכדורים.','תנועה נצחית? כמעט. החיכוך תמיד מנצח.'],function(){t0=NOW;});
    F('obj_cradle','b_secret');}catch(e){console.error('r112 cradle',e);}

  /* היקב: חילזון זוחל במעגל על הרצפה */
  try{var q2=gp(-12.5,0,27.5,0),sh,sn=new T.Group(),hd=new T.Group(),l2=0,shy=0,ang=0,stk=[];
        q2.add(sn);sn.scale.setScalar(2.2);ad(sn,gS,sm(0xc9a97a,.7),.05,.015,.022,0,.015,0).position.x=-.01;
    var shell=ad(sn,gT,sm(0x8a5a30,.6),.03,.03,.03,-.035,.04,0);shell.rotation.y=PI/2;ad(sn,gS,sm(0x7a4a28,.6),.022,.022,.022,-.035,.04,0);
    hd.position.set(.055,.02,0);sn.add(hd);ad(hd,gS,sm(0xc9a97a,.7),.014,.014,.014,0,.01,0);
    for(var si=-1;si<=1;si+=2){var st=ad(hd,gC,sm(0xb89868,.7),.002,.02,.002,.006,.03,si*.007);stk.push(st);}
    function setSn(h){for(var i=0;i<2;i++){stk[i].scale.y=.004+.016*h;stk[i].position.y=.02+.01*h;}}
    anims.push(function(t){if(!near(-12.5,27.5,9))return;var dt=Math.min(.1,t-l2);l2=t;
      if(shy>0){shy-=dt;setSn(0);return;}setSn(1);ang+=dt*.18;var zz=Math.sin(ang)*.6;sn.position.set(zz,0,0);sn.rotation.y=Math.cos(ang)>0?0:PI;sh.position.x=-12.5+zz;});
    sh=item('b11_snail',-12.5,.1,27.5,.7,['חילזון 🐌 זוחל לאט על רצפת היקב ומשאיר שביל ברק.','הוא הסתתר בתוך הקונכייה! נחכה בשקט.','חילזון מגיע לכל מקום, רק לא בהיסטריה.'],function(){shy=3;blip(180,120,.1);});
    F('obj_snail','b_cellar');}catch(e){console.error('r112 snail',e);}
  /* הכספת: בלון פורח צעצוע תלוי מהתקרה */
  try{var q3=gp(1.8,0,34.0,0),bal=new T.Group(),l3=0,fl=0,fm=sm(0xff9a2a,.4,0,0xff6a00),stripes=[sm(0xd8403a,.7),sm(0xf2c230,.7),sm(0x3e8ef0,.7)];
    ad(q3,gC,sm(0x888,.5),.004,.35,.004,0,3.0,0);q3.add(bal);bal.position.y=2.45;
    for(var bi=0;bi<3;bi++){var bs=ad(bal,gS,stripes[bi],.2-bi*.0,.26,.2,0,.28,0);bs.scale.x=.2*(1-bi*.0);bs.rotation.y=bi*PI/3;}
    bal.children.forEach(function(c,i){c.scale.set(.2,.26,.2-i*.035);});
    ad(bal,gK,sm(0xd8403a,.7),.1,.12,.1,0,.0,0).rotation.x=PI;ad(bal,gB,sm(0x8a5a2a,.9),.07,.05,.07,0,-.17,0);
    for(var ci=-1;ci<=1;ci+=2){ad(bal,gC,sm(0x444,.6),.002,.1,.002,ci*.03,-.1,ci*.03);}
    var flame=ad(bal,gK,fm,.02,.06,.02,0,-.1,0);flame.visible=false;
    anims.push(function(t){if(!near(1.8,34,9))return;var dt=Math.min(.1,t-l3);l3=t;fl=Math.max(0,fl-dt);
      bal.position.y=2.45+.04*Math.sin(t*1.1)+(fl>0?.06*Math.min(1,fl):0);bal.rotation.y=t*.25;bal.rotation.z=.04*Math.sin(t*.8);flame.visible=fl>0;if(fl>0)flame.scale.y=.05+.03*Math.sin(t*40)+.03;});
    item('b11_balloon',1.8,2.5,34.0,.8,['בלון פורח 🎈 צעצוע תלוי מהתקרה בכספת. סל קטן וכוכבים על הצד.','הלהבה נדלקה! הבלון עלה קצת וצפצף בהנאה.','הוא לא מסוגל לטוס רחוק, החוט קצר מדי.'],function(){fl=2.2;blip(160,260,.18);});
    F('obj_balloon','b_vault');}catch(e){console.error('r112 balloon',e);}
  /* אולם המרתף: חלון גבוה עם לילה, עננים וכוכב נופל */
  try{var q4=gp(-12.3,0,18.12,0),sky=C.canvasTex(256,192,function(ctx,w,h){var gr=ctx.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#050b24');gr.addColorStop(1,'#1b2a52');ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
      for(var i=0;i<45;i++){ctx.fillStyle='rgba(255,255,255,'+(.3+.6*((i*37)%10)/10)+')';ctx.fillRect((i*83)%w,(i*47)%(h*.85),1.5,1.5);}
      for(var k=0;k<4;k++){var cx=k*64+20,cy=40+((k*53)%90);ctx.fillStyle='rgba(120,140,190,.28)';for(var j=0;j<4;j++){ctx.beginPath();ctx.ellipse(cx+j*14,cy+(j%2)*5,22,9,0,0,PI*2);ctx.fill();}}}),
      moonT=C.canvasTex(64,64,function(ctx,w,h){ctx.fillStyle='#f4efd0';ctx.beginPath();ctx.arc(32,32,24,0,PI*2);ctx.fill();ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.arc(42,28,21,0,PI*2);ctx.fill();}),
      l4=0,t4=-99,ss;
    sky.wrapS=T.RepeatWrapping;sky.repeat.set(.5,1);
    var gw=new T.Mesh(new T.PlaneGeometry(.9,.65),new T.MeshBasicMaterial({map:sky}));gw.position.set(0,2.25,0);q4.add(gw);
    var mn=new T.Mesh(new T.PlaneGeometry(.2,.2),new T.MeshBasicMaterial({map:moonT,transparent:true,depthWrite:false}));mn.position.set(.22,2.34,.004);q4.add(mn);
    ad(q4,gB,sm(0x3a2a1c,.8),1.0,.05,.08,0,2.6,.03);ad(q4,gB,sm(0x3a2a1c,.8),1.0,.05,.1,0,1.9,.04);ad(q4,gB,sm(0x3a2a1c,.8),.05,.75,.08,-.47,2.25,.03);ad(q4,gB,sm(0x3a2a1c,.8),.05,.75,.08,.47,2.25,.03);
    ad(q4,gB,sm(0x3a2a1c,.8),.025,.65,.03,0,2.25,.02);ad(q4,gB,sm(0x3a2a1c,.8),.9,.025,.03,0,2.25,.02);
    ss=ad(q4,gB,new T.MeshBasicMaterial({color:0xffffff}),.12,.008,.002,0,2.4,.01);ss.visible=false;
    anims.push(function(t){if(!near(-12.3,19,12))return;var dt=Math.min(.1,t-l4);l4=t;sky.offset.x=(sky.offset.x+dt*.004)%1;
      var d=t-t4;if(d>=0&&d<1){ss.visible=true;ss.position.set(.35-d*.6,2.5-d*.25,.01);ss.rotation.z=.4;ss.material.opacity=1;}else ss.visible=false;});
    item('b11_nightwin',-12.3,2.25,18.3,.8,['חלון גבוה 🌙 בקיר האולם. ירח דק וכוכבים, ועננים שמתקדמים לאט.','כוכב נופל! הספקתם לבקש משאלה? אל תספרו.','הלילה בחוץ שקט. אפשר להישאר כאן בלי למהר.'],function(){t4=NOW;blip(1200,500,.35);});
    F('obj_nightwin','basement_hall');}catch(e){console.error('r112 nightwin',e);}
  }catch(e){console.error('r112_basement',e);}
});
