addWing('r35_basement',function(C){
  /* ריצה 33: מרתף. שני משחקים חדשים (50/50; CASTLE.r35force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r35_'+k]=room;C.feats.push('r35:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5),gT=new T.TorusGeometry(1,.14,5,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r35=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r35force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "סביבוני ההחלפה" - שלושה כחולים ושלושה אדומים מחליפים צדדים, צעד או קפיצה */
  variant('b_storage','dreidelswap',function(box,g){
    head(box,'🕎 סביבוני ההחלפה','הכחולים זזים ימינה והאדומים שמאלה. כל סביבון זז צעד לתא ריק, או קופץ מעל סביבון אחד. החליפו את הצדדים.');
    var s=[1,1,1,0,2,2,2],sel=-1,goal='2220111';
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr',null,box),cs=[];
    function moves(a){var r=[];for(var i=0;i<7;i++){if(!a[i])continue;var d=a[i]===1?1:-1;if(a[i+d]===0)r.push([i,i+d]);else if(a[i+d]&&a[i+2*d]===0&&i+2*d>=0&&i+2*d<7)r.push([i,i+2*d]);}return r;}
    function ref(){for(var i=0;i<7;i++){var c=cs[i];c.textContent=s[i]===1?'🔷':s[i]===2?'🟥':'';c.style.borderColor=i===sel?'#ffd36a':'rgba(255,255,255,.25)';}}
    function mv(a,b){var t=a.slice();t[b[1]]=t[b[0]];t[b[0]]=0;return t;}
    function go(i,j){if(g.dead)return;var m=moves(s).filter(function(x){return x[0]===i&&x[1]===j;})[0];if(!m)return;s=mv(s,m);sel=-1;ref();C.sfx('pick');blip(350+j*50,0,.08);
      if(s.join('')===goal){info.textContent='הצדדים הוחלפו!';g.later(function(){g.win('הסביבונים הוחלפו.');},400);return;}
      if(!moves(s).length){info.textContent='נתקעתם. מתחילים מחדש.';C.sfx('bad');g.later(function(){s=[1,1,1,0,2,2,2];ref();info.textContent='';},900);}}
    for(var i=0;i<7;i++)(function(i){var c=el('button',BTN+'min-width:0;flex:1 1 0;max-width:46px;height:56px;font-size:22px',null,row);cs.push(c);c.onclick=function(){if(g.dead)return;if(s[i]){sel=i;ref();}else if(sel>=0)go(sel,i);};})(i);
    ref();
    g.solve=function(){var seen={},q=[[s,[]]],k=s.join('');seen[k]=1;var path=null;
      while(q.length){var c=q.shift();if(c[0].join('')===goal){path=c[1];break;}moves(c[0]).forEach(function(m){var t=mv(c[0],m),kk=t.join('');if(!seen[kk]){seen[kk]=1;q.push([t,c[1].concat([m])]);}});}
      if(path)path.forEach(function(m){if(!g.dead)go(m[0],m[1]);});};
  });
  /* כספת: "קפיצת המטבעות" - מטבע קופץ מעל שכן לתא ריק ומסיר אותו, נשאר מטבע אחד */
  variant('b_vault','coinhop',function(box,g){
    head(box,'🪙 קפיצת המטבעות','לחצו על מטבע ואז על תא ריק במרחק שני תאים, מעל מטבע שכן. המטבע שקפצו מעליו נעלם. השאירו מטבע אחד בלבד.');
    var N=8,start=null,s=[],sel=-1;
    function mvs(a){var r=[];for(var i=0;i<N;i++){if(!a[i])continue;[-1,1].forEach(function(d){var j=i+2*d;if(j>=0&&j<N&&a[i+d]&&!a[j])r.push([i,j]);});}return r;}
    function ap(a,m){var t=a.slice();t[m[0]]=0;t[(m[0]+m[1])/2]=0;t[m[1]]=1;return t;}
    function cnt(a){return a.reduce(function(x,y){return x+y;},0);}
    function path(a){if(cnt(a)===1)return[];var ms=mvs(a);for(var i=0;i<ms.length;i++){var p=path(ap(a,ms[i]));if(p)return[ms[i]].concat(p);}return null;}
    function pick(){var c=[],t=0;do{c=[];var k=0;for(var i=0;i<N;i++){var v=Math.random()<.65?1:0;c.push(v);k+=v;}t++;}while((k<5||k>6||!path(c))&&t<500);if(!path(c))c=[1,1,0,1,1,0,1,1];return c;}
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:3px;justify-content:center;direction:ltr',null,box),cs=[];
    var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 14px;font-size:14px','🔄 מחדש',box);
    function ref(){for(var i=0;i<N;i++){cs[i].textContent=s[i]?'🪙':'';cs[i].style.borderColor=i===sel?'#ffd36a':'rgba(255,255,255,.25)';}info.textContent='מטבעות: '+cnt(s);}
    function rst(){s=start.slice();sel=-1;ref();}
    function hop(m){s=ap(s,m);sel=-1;ref();C.sfx('pick');blip(500+m[1]*40,0,.08);
      if(cnt(s)===1){info.textContent='נשאר מטבע אחד!';g.later(function(){g.win('המטבעות נאספו.');},400);}
      else if(!mvs(s).length){info.textContent='נתקעתם. מתחילים מחדש.';C.sfx('bad');g.later(rst,900);}}
    for(var i=0;i<N;i++)(function(i){var c=el('button',BTN+'min-width:0;flex:1 1 0;max-width:44px;height:52px;font-size:20px',null,row);cs.push(c);c.onclick=function(){if(g.dead)return;if(s[i]){sel=i;ref();return;}if(sel<0)return;var m=mvs(s).filter(function(x){return x[0]===sel&&x[1]===i;})[0];if(m)hop(m);};})(i);
    rs.onclick=function(){if(!g.dead)rst();};
    start=pick();rst();
    g.solve=function(){var p=path(s);if(!p){rst();p=path(s);}(p||[]).forEach(function(m){if(!g.dead)hop(m);});};
  });

  /* ===== חפצים ===== */
  /* מסדרון: עורב על מוט */
  try{var q1=gp(-4.0,0,18.45,0),rw=new T.Group(),rh=new T.Group(),wl=new T.Group(),wr=new T.Group(),bk=sm(0x14141c,.5,.2);
    ad(q1,gB,sm(0x4a3a2a,.9),.05,.05,.2,-.2,1.28,.1);ad(q1,gB,sm(0x4a3a2a,.9),.05,.05,.2,.2,1.28,.1);ad(q1,gC,sm(0x6a4a2a,.9),.02,.3,.02,0,1.28,.2).rotation.z=PI/2;
    q1.add(rw);rw.position.set(0,1.46,.2);ad(rw,gS,bk,.08,.1,.14,0,0,0);ad(rw,gB,bk,.05,.015,.12,0,-.04,-.16).rotation.x=.4;
    rw.add(rh);rh.position.set(0,.09,.09);ad(rh,gS,bk,.055,.055,.055,0,0,0);ad(rh,gK,sm(0x3a3a40,.5),.02,.07,.02,0,-.01,.07).rotation.x=PI/2;ad(rh,gS,sm(0xffd060,.3,0,0x806010),.01,.01,.008,.03,.015,.05);
    rw.add(wl);rw.add(wr);wl.position.set(-.07,.02,0);wr.position.set(.07,.02,0);ad(wl,gB,bk,.012,.07,.14,-.02,0,0);ad(wr,gB,bk,.012,.07,.14,.02,0,0);
    var rf=0;anims.push(function(t){if(!inRoom('basement_hall'))return;rf=Math.max(0,rf-.015);rh.rotation.y=Math.sin(t*.8)*.5*(1-rf)+(rf?Math.sin(t*20)*.2:0);rh.rotation.x=(t%5)<.3?.4:0;var f=rf>0?Math.sin(t*25)*.7*rf:0;wl.rotation.z=-f;wr.rotation.z=f;rw.position.y=1.46+(rf>.5?.03:0);});
    item('b35_raven',-4.0,1.45,18.6,.6,['עורב שחור 🐦‍⬛ על מוט. הוא מביט בכם כאילו אתם חייבים לו כסף.','"קרא!" אומר העורב. כלומר: תקראו את השילוט, לא אותי.','העורב משפשף מקור ומתעלם מכם בכבוד.'],function(){rf=1;blip(180,140,.2);blip(160,120,.2);});
    F('raven','basement_hall');}catch(e){}
  /* יקב: פנס שמן על חבית קטנה */
  try{var q2=gp(-13.2,0,25.4,PI/2),fl,gl;
    ad(q2,gC,sm(0x5a3a1a,.9),.2,.3,.2,0,.15,0);ad(q2,gC,sm(0x3a2a14,.8),.21,.02,.21,0,.1,0);ad(q2,gC,sm(0x3a2a14,.8),.21,.02,.21,0,.25,0);
    ad(q2,gB,sm(0x2a2a30,.5,.5),.12,.02,.12,0,.31,0);gl=ad(q2,gB,new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.35}),.1,.14,.1,0,.39,0);
    fl=ad(q2,gS,new T.MeshBasicMaterial({color:0xffa030}),.025,.05,.025,0,.38,0);ad(q2,gB,sm(0x2a2a30,.5,.5),.13,.015,.13,0,.47,0);ad(q2,gT,sm(0x2a2a30,.5,.5),.04,.04,.04,0,.5,0).rotation.x=PI/2;
    var lb=0;anims.push(function(t){if(!inRoom('b_cellar'))return;lb=Math.max(0,lb-.012);var k=1+lb*1.2;fl.scale.set(.025*k*(1+Math.sin(t*13)*.1),.05*k*(1+Math.sin(t*9+1)*.15),.025*k);gl.material.opacity=.3+.15*Math.sin(t*7)+lb*.3;});
    item('b35_lantern',-13.0,.4,25.4,.6,['פנס שמן 🏮 על חבית. אור חם בקטקומבות זה כמו חיבוק, רק פחות רטוב.','הלהבה רוקדת. מתישהו היא תבחר שותף.','יש כאן שמן לשמונה ימים. מישהו כבר מכיר את הסיפור.'],function(){lb=1;blip(900,1200,.12);});
    F('lantern','b_cellar');}catch(e){}
  /* חדר הדוודים: גלגל שסתום על הקיר */
  try{var q3=gp(-4.6,0,28.3,PI/2),wh=new T.Group(),sp=[],pf=[];
    ad(q3,gC,sm(0x6a6a70,.4,.6),.05,2.2,.05,0,1.1,0);ad(q3,gC,sm(0x6a6a70,.4,.6),.05,1.2,.05,.3,1.4,0).rotation.z=PI/2;
    q3.add(wh);wh.position.set(0,1.45,.12);ad(wh,gT,sm(0xb02820,.5,.3),.14,.14,.14,0,0,0);for(var i=0;i<3;i++)ad(wh,gB,sm(0xb02820,.5,.3),.26,.02,.02,0,0,0).rotation.z=i*PI/3;ad(wh,gC,sm(0x303034,.5,.6),.03,.06,.03,0,0,-.03).rotation.x=PI/2;
    var pm=new T.MeshBasicMaterial({color:0xe8e8f0,transparent:true,opacity:.0});for(var i=0;i<3;i++)pf.push(ad(q3,gS,pm,.05,.05,.05,.3,1.5,0));
    var vt=0,vc=0;anims.push(function(t){if(!inRoom('b_boiler'))return;if(vt>0){vt-=.016;wh.rotation.z+=.12;}vc=Math.max(0,vc-.014);for(var i=0;i<3;i++){var u=((t*.8+i/3)%1);pf[i].position.set(.3+u*.1,1.5+u*.5,0);var s=.05+u*.08;pf[i].scale.set(s,s,s);}pm.opacity=vc>0?.5*vc:0;});
    item('b35_valve',-4.45,1.45,28.3,.6,['גלגל שסתום אדום 🛞. מסתובב בחרישות, אבל זה לא נותן לכם להתנהג כאילו אתם מהנדסים.','הגלגל מסתובב ובצינור נשמעת נשיפה. אין לכם מושג מה סגרתם.','אל תסובבו יותר מדי. הדוד מרגיש כשמתעסקים בו.'],function(){vt=1;vc=1;blip(250,180,.18);});
    F('valve','b_boiler');}catch(e){}
  /* מעבר סודי: ספר קסמים על כן קריאה */
  try{var q4=gp(13.2,0,32.8,-PI/2),pg=new T.Group(),rn;
    ad(q4,gC,sm(0x4a3a2a,.9),.08,.8,.08,0,.4,0);ad(q4,gB,sm(0x4a3a2a,.9),.28,.03,.2,0,.0+.04,0);
    var top=new T.Group();top.position.set(0,.85,0);top.rotation.x=-.4;q4.add(top);ad(top,gB,sm(0x5a3a1a,.9),.4,.02,.3,0,0,0);
    ad(top,gB,sm(0x6a1818,.8),.3,.03,.22,0,.025,0);ad(top,gB,sm(0xe8dcc0,.9),.27,.03,.2,.0,.045,0);
    top.add(pg);pg.position.set(-.135,.065,0);ad(pg,gB,sm(0xe8dcc0,.9),.27,.01,.2,.135,0,0);
    rn=ad(top,gS,new T.MeshBasicMaterial({color:0x60e0ff,transparent:true,opacity:.7}),.025,.004,.025,.07,.065,0);
    var bt=0;anims.push(function(t){if(!inRoom('b_secret'))return;bt=Math.max(0,bt-.012);pg.rotation.z=bt>0?-PI*.9*Math.sin(Math.min(1,bt*1.6)*PI/2)*0+(-Math.sin(bt*PI)*2.4):0;rn.material.opacity=.4+.35*Math.sin(t*3)+bt*.2;rn.scale.x=rn.scale.z=.025*(1+.2*Math.sin(t*3));});
    item('b35_book',13.0,.95,32.8,.6,['ספר קסמים 📖 על כן קריאה. הדף מתהפך לבד, והוא לא ביקש רשות.','הרונה הכחולה מהבהבת. אל תקראו בקול, זה לא בטוח.','בכתב הקדום כתוב: "לקרוא את ההוראות". ככה זה תמיד.'],function(){bt=1;blip(600,900,.15);});
    F('book','b_secret');}catch(e){}
  }catch(e){console.error('r35_basement',e);}
});
