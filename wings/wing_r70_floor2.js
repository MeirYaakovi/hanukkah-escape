addWing('r70_floor2',function(C){
  /* ריצה 56: קומה שנייה. שני משחקים (הפנס והגשר, שולחן האורחים) וחפצים (זכוכית מגדלת, חוות נמלים). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r70_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r70_'+k]=room;C.feats=C.feats||[];C.feats.push('r70:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gT=new T.TorusGeometry(1,.12,6,16),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r70=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r70force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR70=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r70games=C.r70games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: הפנס והגשר. ארבעה אנשים חוצים גשר צר עם פנס אחד */
  try{variant('f2_hall','bridge',function(box,g){
    head(box,'🏮 הפנס והגשר','ארבעה בני משפחה צריכים לחצות גשר צר בחושך. יש פנס אחד, והגשר מחזיק שניים לכל היותר. זוג חוצה בקצב האיטי מביניהם, ומישהו חייב להחזיר את הפנס. עברו כולם בזמן.');
    var SETS=[[1,2,5,10],[1,3,6,8],[2,3,6,9],[1,2,4,8]],tm=SETS[Math.floor(Math.random()*SETS.length)];
    var nm=['🧒 ילד','👩 אמא','👨 אבא','👵 סבתא'];
    /* דייקסטרה על 32 מצבים: מסכת שמאל + צד הפנס */
    var best={},prev={},q=[[0,15,0]];best['15_0']=0;
    function key(m,s){return m+'_'+s;}
    function relax(){var ch=true;while(ch){ch=false;Object.keys(best).forEach(function(k){var p=k.split('_'),m=+p[0],s=+p[1],c=best[k];
      var here=[];for(var i=0;i<4;i++){var onL=(m>>i)&1;if((s===0&&onL)||(s===1&&!onL))here.push(i);}
      var mv=[];here.forEach(function(a,ia){mv.push([a]);here.forEach(function(b,ib){if(ib>ia)mv.push([a,b]);});});
      mv.forEach(function(set){var nmk=m,cost=0;set.forEach(function(i){nmk^=(1<<i);cost=Math.max(cost,tm[i]);});
        var nk=key(nmk,1-s);if(best[nk]==null||c+cost<best[nk]){best[nk]=c+cost;prev[nk]={k:k,set:set};ch=true;}});});}}
    relax();var LIM=best['0_1'];
    var side=[0,0,0,0],lan=0,used=0,sel=[],bs=[];
    var info=el('div','text-align:center;font-size:16px;color:#bfe3ff;margin-bottom:6px;min-height:22px',null,box);
    var pan=el('div','display:flex;gap:8px;margin:6px 0',null,box),pa=[];
    for(var s2=0;s2<2;s2++){pa.push(el('div','flex:1;min-height:150px;border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center;background:'+(s2?'rgba(60,120,200,.18)':'rgba(200,150,60,.18)'),null,pan));}
    var go=el('button',BTN+'display:block;margin:8px auto;width:200px','🏮 חצו עם הפנס',box);
    var rs=el('button',BTN+'display:block;margin:6px auto;width:160px;font-size:15px','↺ התחלה מחדש',box);
    nm.forEach(function(n,i){var b=el('button',BTN+'width:100%;font-size:15px;height:50px',n+' · '+tm[i]+' דק׳');bs.push(b);b.onclick=function(){if(g.dead)return;if(side[i]!==lan){C.toast('האדם הזה בצד השני, הפנס לא אצלו.');return;}
      var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{if(sel.length>=2){C.toast('הגשר מחזיק שניים בלבד.');return;}sel.push(i);}snd(380+i*40,0,.05);paint();};});
    function paint(){pa[0].textContent='';pa[1].textContent='';
      el('div','font-size:13px;opacity:.8',lan===0?'🏮 הגדה הראשונה':'הגדה הראשונה',pa[0]);el('div','font-size:13px;opacity:.8',lan===1?'🏮 הגדה השנייה':'הגדה השנייה',pa[1]);
      bs.forEach(function(b,i){pa[side[i]].appendChild(b);b.style.background=sel.indexOf(i)>=0?'rgba(255,212,90,.55)':'rgba(255,255,255,.1)';});
      info.textContent='זמן שעבר: '+used+' מתוך '+LIM+' דקות';}
    function reset(){side=[0,0,0,0];lan=0;used=0;sel=[];paint();}
    function cross(){if(!sel.length){C.toast('בחרו אחד או שניים שיחצו עם הפנס.');return;}
      var c=0;sel.forEach(function(i){c=Math.max(c,tm[i]);side[i]=1-side[i];});used+=c;lan=1-lan;sel=[];snd(300,420,.08,'triangle');paint();
      if(side.every(function(x){return x===1;})){if(used<=LIM){C.sfx('ok');g.fin(function(){g.win('כולם עברו לפני שהפנס כבה. הארגז נפתח.');},300);}else{C.sfx('bad');C.toast('עברתם, אבל מאוחר מדי. נסו שוב.');reset();}return;}
      if(used>=LIM){C.sfx('bad');C.toast('הפנס כבה באמצע הגשר. מתחילים מחדש.');reset();}}
    go.onclick=function(){if(g.dead)return;cross();};rs.onclick=function(){if(g.dead)return;reset();};
    paint();
    g.solve=function(){g.fast=true;reset();var path=[],k='0_1';while(k!=='15_0'&&prev[k]){path.unshift(prev[k].set);k=prev[k].k;}
      path.forEach(function(set){sel=set.slice();cross();});};
  });}catch(e){ERR('bridge',e);}
  /* חדר המשחקים: שולחן האורחים. חמישה אורחים על חמישה כיסאות לפי רמזים */
  try{variant('f2_games','seating',function(box,g){
    head(box,'🪑 שולחן האורחים','חמישה אורחים צריכים לשבת בשורה אחת של כיסאות. הכיסאות מסודרים משמאל לימין כפי שהם מופיעים על המסך. בחרו אורח, הקישו על כיסא, ופעלו לפי כל הרמזים.');
    var N=['דוד','רחל','יוסי','מיכל','סבתא'],E=['🧔','👩','👦','👧','👵'];
    var perms=[];(function pm(a,r){if(!a.length){perms.push(r);return;}a.forEach(function(x,i){pm(a.slice(0,i).concat(a.slice(i+1)),r.concat([x]));});})([0,1,2,3,4],[]);
    function pos(p,x){return p.indexOf(x);}
    function ev(c,p){var a=pos(p,c[1]),b=c[2]==null?0:pos(p,c[2]);
      switch(c[0]){case 'adj':return Math.abs(a-b)===1;case 'nadj':return Math.abs(a-b)!==1;case 'left':return a<b;case 'edge':return a===0||a===4;case 'nedge':return a!==0&&a!==4;case 'mid':return a===2;}return false;}
    function txt(c){var a=N[c[1]],b=c[2]==null?'':N[c[2]];
      switch(c[0]){case 'adj':return a+' יושב/ת ליד '+b;case 'nadj':return a+' לא יושב/ת ליד '+b;case 'left':return a+' יושב/ת משמאל ל'+b+' (לא בהכרח צמוד)';case 'edge':return a+' יושב/ת בקצה השורה';case 'nedge':return a+' לא יושב/ת בקצה השורה';case 'mid':return a+' יושב/ת בכיסא האמצעי';}return '';}
    function cnt(cl){var n=0;perms.forEach(function(p){if(cl.every(function(c){return ev(c,p);}))n++;});return n;}
    var ans=perms[Math.floor(Math.random()*perms.length)],cl=[];
    (function gen(){var pool=[];for(var a=0;a<5;a++){['edge','nedge','mid'].forEach(function(k){pool.push([k,a,null]);});for(var b=0;b<5;b++)if(a!==b)['adj','nadj','left'].forEach(function(k){pool.push([k,a,b]);});}
      pool=pool.filter(function(c){return ev(c,ans);});pool.sort(function(){return Math.random()-.5;});
      for(var i=0;i<pool.length&&cnt(cl)>1;i++)cl.push(pool[i]);
      for(var j=cl.length-1;j>=0;j--){var t=cl.slice();t.splice(j,1);if(cnt(t)===1)cl=t;}})();
    var seat=[-1,-1,-1,-1,-1],selg=-1;
    var rh=el('div','font-size:15px;line-height:1.7;color:#ffe9b0;margin-bottom:8px;text-align:right',null,box);
    cl.forEach(function(c){el('div','',' • '+txt(c),rh);});
    var tray=el('div','display:flex;gap:6px;justify-content:center;margin:6px 0;flex-wrap:wrap',null,box),tb=[];
    var row=el('div','display:flex;gap:5px;justify-content:center;margin:10px 0;direction:ltr',null,box),sb=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    for(var i=0;i<5;i++)(function(i){var b=el('button',BTN+'width:58px;height:64px;font-size:13px',null,tray);tb.push(b);b.onclick=function(){if(g.dead)return;if(seat.indexOf(i)>=0){C.toast('האורח כבר יושב. הקישו על הכיסא כדי להרים אותו.');return;}selg=selg===i?-1:i;snd(360,0,.05);paint();};})(i);
    for(var s=0;s<5;s++)(function(s){var b=el('button',BTN+'width:58px;height:72px;font-size:13px',null,row);sb.push(b);b.onclick=function(){if(g.dead)return;
      if(seat[s]>=0&&selg<0){seat[s]=-1;paint();return;}
      if(selg>=0){seat[s]=selg;selg=-1;snd(440,0,.06);paint();chk();}};})(s);
    function paint(){tb.forEach(function(b,i){var u=seat.indexOf(i)>=0;b.textContent=E[i]+' '+N[i];b.style.opacity=u?.35:1;b.style.background=selg===i?'rgba(255,212,90,.55)':'rgba(255,255,255,.1)';});
      sb.forEach(function(b,s){b.textContent=seat[s]>=0?E[seat[s]]+' '+N[seat[s]]:'🪑 '+(s+1);});
      info.textContent='יושבים: '+seat.filter(function(x){return x>=0;}).length+' מתוך 5';}
    function chk(){if(seat.indexOf(-1)>=0)return;
      if(cl.every(function(c){return ev(c,seat);})){C.sfx('ok');g.fin(function(){g.win('כולם ישבו במקום. הארגז נפתח.');},300);}
      else{C.sfx('bad');C.toast('יש רמז שלא מתקיים. שנו את הסידור.');}}
    paint();
    g.solve=function(){g.fast=true;seat=ans.slice();paint();chk();};
  });}catch(e){ERR('seating',e);}

  /* ===== חפצים ===== */
  /* הספרייה: זכוכית מגדלת על סטנד, מתנדנדת מעל מפה */
  try{var o2=gp(6.3,0,-25.5,0),mg=new T.Group(),mv=0,gw;
    var br=sm(0xb8863a,.35,.7),wd2=sm(0x5a3a1a,.7),pp=sm(0xe8dcc0,.9);
    ad(o2,gC,wd2,.3,.03,.3,0,.48,0);[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(function(p){ad(o2,gC,wd2,.025,.48,.025,p[0],.24,p[1]);});
    ad(o2,gB,pp,.4,.004,.3,0,.5,0);ad(o2,gB,sm(0x2a62b8,.8),.3,.003,.002,0,.503,.05);ad(o2,gB,sm(0xc2281c,.8),.002,.003,.2,.05,.503,0);
    ad(o2,gC,br,.04,.02,.04,.2,.51,-.1);ad(o2,gC,br,.012,.4,.012,.2,.7,-.1);
    o2.add(mg);mg.position.set(.2,.9,-.1);
    ad(mg,gT,br,.08,.08,.08,-.02,-.1,.05);var lens=new T.Mesh(new T.CircleGeometry(.075,14),new T.MeshStandardMaterial({color:0xbfe3ff,transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide}));lens.userData.r70=1;lens.position.set(-.02,-.1,.05);mg.add(lens);
    ad(mg,gC,br,.012,.12,.012,.06,.0,.05).rotation.z=-.7;
    gw=ad(o2,gS,sm(0xffffff,.3,0,0xffffff),.014,.014,.014,0,.51,.05);
    anims.push(function(t){mv=Math.max(0,mv-.01);mg.rotation.z=Math.sin(t*(.8+mv*2))*(.06+.12*mv);mg.rotation.y=Math.sin(t*.5)*.4;gw.position.x=-.12+Math.sin(t*(.8+mv*2))*.1;gw.scale.setScalar(.012+Math.abs(Math.sin(t*3))*.01);});
    item('f70_magnifier',6.3,.8,-25.5,.5,['זכוכית מגדלת 🔍 על סטנד, מעל מפה ישנה. היא מתנדנדת קלות.','הזכוכית נעה מהר. נקודת אור קטנה רצה על המפה.','מפה בלי כתובות. רק קווים כחולים ואדומים.'],function(){mv=3;snd(1200,1500,.05,'sine');});
    F('magnifier','f2_lib');}catch(e){ERR('magnifier',e);}
  /* חדר הילדים: חוות נמלים בין שני לוחות זכוכית */
  try{var o4=gp(10.5,0,-20.5,0),ants=[];
    var wd4=sm(0x5a3a1a,.7),sn=sm(0xa87a44,.95),tn2=sm(0x6a4824,.95),an=sm(0x1a1a1a,.5);
    ad(o4,gB,wd4,.7,.05,.2,0,.4,0);[[-.3,-.08],[.3,-.08],[-.3,.08],[.3,.08]].forEach(function(p){ad(o4,gC,wd4,.025,.4,.025,p[0],.2,p[1]);});
    ad(o4,gB,wd4,.7,.04,.14,0,.44,0);ad(o4,gB,sn,.64,.4,.04,0,.66,0);
    var fg=new T.Mesh(gB,new T.MeshStandardMaterial({color:0xcfe6f0,transparent:true,opacity:.18,roughness:.1}));fg.userData.r70=1;fg.scale.set(.66,.44,.012);fg.position.set(0,.66,.035);o4.add(fg);
    ad(o4,gB,wd4,.7,.02,.14,0,.88,0);
    var path=[[-.26,.78],[-.1,.78],[-.1,.62],[.1,.62],[.1,.5],[.26,.5],[.26,.7],[.1,.78],[-.1,.78]];
    for(var i=0;i<path.length-1;i++){var a=path[i],b=path[i+1];ad(o4,gB,tn2,Math.abs(b[0]-a[0])+.03,Math.abs(b[1]-a[1])+.03,.01,(a[0]+b[0])/2,(a[1]+b[1])/2-.0,.026);}
    [[-.2,.36],[.2,.4]].forEach(function(p){ad(o4,gS,sm(0x7a7a7a,.9),.02,.015,.01,p[0],p[1]+.2,.026);});
    for(var k=0;k<6;k++){ants.push(ad(o4,gS,an,.012,.012,.012,0,0,.036));}
    var segL=[],tot=0;for(var j=0;j<path.length-1;j++){var l=Math.abs(path[j+1][0]-path[j][0])+Math.abs(path[j+1][1]-path[j][1]);segL.push(l);tot+=l;}
    var av=0;
    anims.push(function(t){av=Math.max(0,av-.01);for(var k=0;k<6;k++){var d=((t*(.05+av*.12)+k/6)%1)*tot,s=0;while(s<segL.length-1&&d>segL[s]){d-=segL[s];s++;}var u=d/segL[s],a=path[s],b=path[s+1];ants[k].position.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,.036);}});
    item('f70_anthill',10.5,.7,-20.5,.5,['חוות נמלים 🐜 בין שני לוחות זכוכית. הנמלים חופרות מנהרות ונושאות פירורים.','הן הזדרזו כשהקשתם על הזכוכית. כולן הולכות בשורה.','נמלה אחת לא מפסיקה לחזור לאותה פינה. אולי שכחה משהו.'],function(){av=3;snd(1500,1800,.03,'square');});
    F('anthill','f2_nurs');}catch(e){ERR('anthill',e);}
});
