addWing('r57_basement',function(C){
  /* ריצה 56: מרתף. שני משחקים חדשים (50/50; CASTLE.r57force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r57_'+k]=room;C.feats.push('r57:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r57=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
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
      if(old&&!C.r57force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r57games=C.r57games||{};C.r57games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR57=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}


  /* ===== משחקים ===== */
  /* כביסה: "הגרב האבודה" - חם וקר על רשת 5x5: כל לחיצה מראה מרחק מהגרב; 7 ניסיונות */
  variant('b_laundry','lostsock',function(box,g){
    head(box,'🧦 הגרב האבודה','גרב אחת נעלמה בין ערימות הכביסה. לחצו על ערימה כדי לבדוק: המספר שמופיע הוא כמה צעדים (ימינה, שמאלה, למעלה, למטה) הגרב רחוקה ממנה. מצאו אותה תוך 7 בדיקות.');
    var N=5,TRY=7,sock,seen,left,over;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    function fresh(){sock=ri(0,N*N-1);seen=[];left=TRY;over=false;for(var i=0;i<N*N;i++){cells[i].textContent='🧺';cells[i].style.background='rgba(255,255,255,.1)';}info.textContent='נותרו '+left+' בדיקות.';}
    for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:52px;height:52px;font-size:22px',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    function dist(a,b){return Math.abs(a%N-b%N)+Math.abs(Math.floor(a/N)-Math.floor(b/N));}
    function tap(i){if(g.dead||over||seen[i])return;seen[i]=1;left--;
      if(i===sock){over=true;cells[i].textContent='🧦';cells[i].style.background='rgba(80,200,120,.5)';info.textContent='מצאתם את הגרב!';blip(600,900,.15);g.later(function(){g.win('הגרב נמצאה.');},450);return;}
      var d=dist(i,sock);cells[i].textContent=d;cells[i].style.background='rgba('+(d<=1?'230,120,40':d<=2?'200,170,60':'60,120,200')+',.4)';C.sfx('pick');
      if(left<=0){over=true;info.textContent='נגמרו הבדיקות. הגרב הייתה מתחת לערימה המסומנת. מתחילים מחדש...';cells[sock].textContent='🧦';C.sfx('bad');g.later(fresh,1700);return;}
      info.textContent='רחוק '+d+' צעדים. נותרו '+left+' בדיקות.';}
    fresh();
    g.solve=function(){tap(sock);};
  });
  /* חדר הדוודים: "הדליפה" - שלושה טכנאים, בדיוק אחד טועה; מוצאים את הצינור הדולף */
  variant('b_boiler','leakclues',function(box,g){
    head(box,'🔧 מי טועה?','אחד מארבעת הצינורות דולף. שלושה טכנאים בדקו, אבל בדיוק אחד מהם טועה בדבריו. הסיקו איזה צינור דולף ולחצו עליו.');
    var PN=['האדום','הכחול','הירוק','הצהוב'],PC=['rgba(220,70,60,.55)','rgba(70,120,220,.55)','rgba(70,180,90,.55)','rgba(230,200,60,.55)'],WN=['אבי','בני','גדי'];
    var leak,st,wrong,over;
    var info=el('div','text-align:center;font-size:16px;min-height:30px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var say1=el('div','margin:6px 0;line-height:1.7;font-size:16px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:10px 0;flex-wrap:wrap',null,box),pb=[];
    function truth(s,c){return s.neg?c!==s.p:c===s.p;}
    function gen(){for(var n=0;n<800;n++){var s=[];for(var w=0;w<3;w++)s.push({p:ri(0,3),neg:Math.random()<.5});
      var c=[];for(var q=0;q<4;q++){var t=0;s.forEach(function(x){if(truth(x,q))t++;});if(t===2)c.push(q);}
      if(c.length===1){leak=c[0];st=s;return;}}
      leak=1;st=[{p:1,neg:false},{p:0,neg:true},{p:1,neg:true}];}
    function fresh(){gen();wrong=0;over=false;say1.textContent='';
      st.forEach(function(s,w){el('div','',WN[w]+': "'+(s.neg?'הדליפה לא בצינור ':'הדליפה בצינור ')+PN[s.p]+'."',say1);});
      pb.forEach(function(b){b.disabled=false;b.style.opacity=1;});info.textContent='איזה צינור דולף?';}
    for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'min-width:76px;height:52px;font-size:16px;background:'+PC[i],'צינור '+PN[i],row);pb.push(b);b.onclick=function(){pick(i);};})(i);
    function pick(i){if(g.dead||over)return;
      if(i===leak){over=true;info.textContent='נמצאה הדליפה!';blip(600,900,.15);g.later(function(){g.win('הצינור תוקן.');},450);return;}
      wrong++;pb[i].disabled=true;pb[i].style.opacity=.35;C.sfx('bad');
      if(wrong>=2){info.textContent='לא נכון. הטכנאים מבדקים מחדש...';over=true;g.later(function(){say1.textContent='';fresh();},1200);}else info.textContent='לא הצינור הזה. נסו שוב.';}
    fresh();
    g.solve=function(){pick(leak);};
  });

  /* ===== חפצים ===== */
  /* חדר הדוודים: קומקום נחושת שורק על כן */
  try{var q1=gp(-4.15,0,27.6,PI/2),kl=new T.Group(),kv=0,pf=[];
    ad(q1,gC,sm(0x3a3a3e,.5,.5),.3,.03,.3,0,.62,0);ad(q1,gB,sm(0x2a2a2e,.6,.4),.03,.62,.03,-.24,.31,-.24);ad(q1,gB,sm(0x2a2a2e,.6,.4),.03,.62,.03,.24,.31,-.24);ad(q1,gB,sm(0x2a2a2e,.6,.4),.03,.62,.03,-.24,.31,.24);ad(q1,gB,sm(0x2a2a2e,.6,.4),.03,.62,.03,.24,.31,.24);
    ad(q1,gS,sm(0xe08a2a,.5,0,0x401800),.07,.025,.07,0,.67,0);
    q1.add(kl);kl.position.set(0,.64,0);
    ad(kl,gS,sm(0xb86a30,.3,.7),.2,.15,.2,0,.14,0);ad(kl,gC,sm(0xb86a30,.3,.7),.1,.07,.1,0,.27,0);ad(kl,gS,sm(0x222222,.5),.03,.03,.03,0,.36,0);
    ad(kl,gK,sm(0xb86a30,.3,.7),.04,.2,.04,.2,.2,0).rotation.z=-1.1;
    ad(kl,gB,sm(0x222222,.5),.02,.02,.2,0,.37,0).rotation.x=0;ad(kl,gB,sm(0x222222,.5),.02,.2,.02,-.17,.28,0).rotation.z=.5;
    var stm=sm(0xe8eef2,1,0,0x202428);for(var i1=0;i1<3;i1++){var pm=ad(q1,gS,stm,.05,.05,.05,.26,.95,0);pf.push(pm);}
    anims.push(function(t){kv=Math.max(0,kv-.006);kl.rotation.z=Math.sin(t*30)*(.015+kv*.04);for(var k=0;k<3;k++){var u=(t*.5+k/3)%1;pf[k].position.set(.26+u*.18,.8+u*.7,Math.sin(t*2+k*2)*.05);var s=.03+u*.07;pf[k].scale.set(s,s,s);pf[k].visible=u<.9;}});
    item('b57_kettle',-4.15,.95,27.6,.7,['קומקום נחושת ☕ שורק על כן ברזל וממלא את החדר באדים.','הוא רותח כבר שנים. המים נגמרו, אבל הוא לא מוותר.','שריקה חדה. אפילו הדוד נבהל.'],function(){kv=1;blip(1500,1700,.14);});
    F('kettle','b_boiler');}catch(e){}
  /* יקב: לוח שחמט על חבית */
  try{var q2=gp(-6.1,0,25.3,PI/2),kn=new T.Group(),cv=0,ckt=C.canvasTex(128,128,function(c,w,h){for(var a=0;a<8;a++)for(var b=0;b<8;b++){c.fillStyle=(a+b)%2?'#3a2414':'#e8d4a8';c.fillRect(a*16,b*16,16,16);}});
    ad(q2,gC,sm(0x6a4020,.85),.34,.85,.34,0,.42,0);ad(q2,gC,sm(0x8a8a8a,.4,.6),.352,.03,.352,0,.2,0);ad(q2,gC,sm(0x8a8a8a,.4,.6),.352,.03,.352,0,.65,0);
    var bm=new T.MeshStandardMaterial({map:ckt,roughness:.7});ad(q2,gB,bm,.5,.025,.5,0,.87,0);
    var pw=sm(0xf0e6cc,.5),pb2=sm(0x1c1410,.5);
    [[-.15,-.1,pw],[.05,-.15,pb2],[.15,.12,pw],[-.08,.15,pb2],[.18,-.05,pb2]].forEach(function(p){ad(q2,gC,p[2],.025,.06,.025,p[0],.915,p[1]);ad(q2,gS,p[2],.03,.03,.03,p[0],.96,p[1]);});
    ad(q2,gB,pw,.05,.02,.05,0,.9,.02);
    q2.add(kn);kn.position.set(-.02,.9,0);ad(kn,gC,sm(0xf0e6cc,.5),.03,.07,.03,0,.035,0);ad(kn,gB,sm(0xf0e6cc,.5),.03,.045,.07,0,.09,.025);ad(kn,gB,sm(0xf0e6cc,.5),.025,.03,.03,0,.095,.07);
    anims.push(function(t){cv=Math.max(0,cv-.008);var h=Math.max(0,Math.sin(t*1.6+cv*4));kn.position.y=.9+h*h*(.05+cv*.12);kn.rotation.y=Math.sin(t*.8)*.4+cv*Math.sin(t*9)*.8;});
    item('b57_chess',-6.1,.95,25.3,.65,['לוח שחמט על חבית ♟️ הפרש קופץ לבד מדי פעם.','שני שחקנים עזבו באמצע משחק. אף אחד לא זוכר מי ניצח.','הפרש קופץ בצורת L, גם כשאף אחד לא מסתכל.'],function(){cv=1;blip(400,600,.07);});
    F('chess','b_cellar');}catch(e){}
  /* כספת: מצפן זהב על כן */
  try{var q3=gp(2.0,0,31.2,PI/2),nd=new T.Group(),cq=0,cs=0,cfx=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f4ecd0';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.strokeStyle='#5a3a10';c.lineWidth=4;c.stroke();c.fillStyle='#5a3a10';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('N',64,26);c.fillText('S',64,114);c.fillText('E',108,72);c.fillText('W',20,72);for(var i=0;i<16;i++){var a=i*Math.PI/8;c.fillRect(64+Math.sin(a)*52-1,64-Math.cos(a)*52-1,3,3);}});
    ad(q3,gC,sm(0x5a3a22,.8),.06,.7,.06,0,.35,0);ad(q3,gC,sm(0x5a3a22,.8),.2,.03,.2,0,.02,0);
    ad(q3,gC,sm(0xc8a030,.3,.7),.2,.04,.2,0,.72,0);ad(q3,gC,new T.MeshStandardMaterial({map:cfx,roughness:.5}),.17,.01,.17,0,.745,0);
    ad(q3,gC,sm(0xc8a030,.3,.7),.018,.03,.018,0,.76,0);
    q3.add(nd);nd.position.set(0,.77,0);ad(nd,gB,sm(0xcc2222,.4),.012,.006,.13,0,0,-.065);ad(nd,gB,sm(0xdddddd,.4),.012,.006,.13,0,0,.065);
    anims.push(function(t){cq=Math.max(0,cq-.006);var tg=Math.sin(t*.3)*.15;if(cq>0)cs+=cq*.35;nd.rotation.y=tg+cs+Math.sin(t*3)*.03;});
    item('b57_compass',2.0,.8,31.2,.65,['מצפן זהב 🧭 המחט רועדת ומחפשת צפון.','בין כל הקירות האלה, אפילו המחט מבולבלת.','המחט מצביעה תמיד לאותו כיוון: אל הכספת.'],function(){cq=1;blip(900,1200,.08);});
    F('compass','b_vault');}catch(e){}
  /* מסדרון: גל אבנים מתנדנד */
  try{var q4=gp(-2.4,0,18.9,0),ck=new T.Group(),hv=0;
    q4.add(ck);var sizes=[.2,.16,.13,.1,.07],cl=[0x7a7a80,0x8a8076,0x6a6a72,0x9a9288,0x7a7468],yy=0;
    sizes.forEach(function(s,i){ad(ck,gS,sm(cl[i],.95),s,s*.55,s*.9,(i%2?.01:-.01),yy+s*.5,0);yy+=s*.95;});
    anims.push(function(t){hv=Math.max(0,hv-.008);ck.rotation.z=Math.sin(t*(.6+hv*6))*(.01+hv*.06);ck.rotation.x=Math.cos(t*.45)*.008;});
    item('b57_cairn',-2.4,.5,18.9,.6,['גל אבנים 🪨 חמש אבנים מונחות זו על זו, ומתנדנדות קלות.','מישהו בנה את זה בסבלנות. אל תנשמו חזק.','האבן העליונה קטנה כמו אגוז, והיא עדיין מחזיקה.'],function(){hv=1;blip(180,140,.1);});
    F('cairn','basement_hall');}catch(e){}
  }catch(e){console.error('r57_basement',e);}
});
