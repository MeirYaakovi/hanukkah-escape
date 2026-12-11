addWing('r65_basement',function(C){
  /* ריצה 65: מרתף. משחק חדר חדש "חתולים ועכברים" (b_boiler; מתחלף 50/50 עם הקיים, CASTLE.r65force=true כופה) וארבעה חפצים: טלפון חוגה, ארנב בכובע, מקרר ישן, טלה על גלגלים, ועוד צליל דפיקות רחוקות בכספת. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r65_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r65_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r65:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r65=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);if(fn)fn();else C.sfx('pick');};ihit(key,x,y,z,r);}
  function tn2(f,d,ty,v,dl){try{if(typeof tone==='function')tone(f,d,ty||'sine',v||.05,dl||0);}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r65force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r65games=C.r65games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,200);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחק: החלפת חתולים ועכברים בחדר הדוד ===== */
  try{variant('b_boiler','catmouse',function(box,g){
    head(box,'🐱 חתולים ועכברים','שלושה חתולים משמאל ושלושה עכברים מימין צריכים להתחלף. כל חיה זזה רק קדימה: צעד אחד למקום ריק, או קפיצה מעל חיה אחת. אי אפשר לחזור אחורה.');
    var START=['L','L','L','_','R','R','R'],GOAL='RRR_LLL',st,mv=0,k;
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var cells=[];
    function moves(s){var out=[],i;for(i=0;i<7;i++){if(s[i]==='L'){if(i+1<7&&s[i+1]==='_')out.push([i,i+1]);else if(i+2<7&&s[i+2]==='_'&&s[i+1]!=='_')out.push([i,i+2]);}
      if(s[i]==='R'){if(i-1>=0&&s[i-1]==='_')out.push([i,i-1]);else if(i-2>=0&&s[i-2]==='_'&&s[i-1]!=='_')out.push([i,i-2]);}}return out;}
    function paint(){for(var i=0;i<7;i++){var c=st[i],b=cells[i];b.textContent=c==='L'?'🐱':c==='R'?'🐭':'';b.style.background=c==='L'?'#4a3a6a':c==='R'?'#6a5320':'rgba(255,255,255,.06)';
      b.setAttribute('aria-label',c==='L'?'חתול':c==='R'?'עכבר':'משבצת ריקה');}}
    function reset(){st=START.slice();mv=0;paint();info.textContent='מהלכים: 0';}
    function go(i){var m=moves(st),j;for(j=0;j<m.length;j++)if(m[j][0]===i){var t=st[i];st[i]='_';st[m[j][1]]=t;mv++;C.sfx('pick');tn2(t==='L'?330:440,.07,'triangle',.04);paint();
      info.textContent='מהלכים: '+mv;
      if(st.join('')===GOAL){info.textContent='כולם התחלפו!';g.later(function(){g.win('החתולים והעכברים התחלפו בשלום והדוד פתוח.');},400);return true;}
      if(!moves(st).length){info.textContent='נתקעו. מתחילים מחדש.';C.sfx('bad');g.later(reset,1100);}return true;}
      C.sfx('bad');return false;}
    for(k=0;k<7;k++)(function(i){var b=el('button',BTN+'width:42px;height:56px;font-size:24px;min-width:0',null,row);cells.push(b);b.onclick=function(){if(g.dead)return;go(i);};})(k);
    var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(!g.dead)reset();};
    reset();
    g.solve=function(){reset();var seen={},q=[[st.join(''),[]]],h,path=null;seen[q[0][0]]=1;
      for(h=0;h<q.length&&!path;h++){var s=q[h][0].split(''),ms=moves(s),j;for(j=0;j<ms.length;j++){var n=s.slice();n[ms[j][1]]=n[ms[j][0]];n[ms[j][0]]='_';var ks=n.join('');if(seen[ks])continue;seen[ks]=1;var p2=q[h][1].concat([ms[j][0]]);if(ks===GOAL){path=p2;break;}q.push([ks,p2]);}}
      (path||[]).forEach(function(i){go(i);});g.win('החתולים והעכברים התחלפו בשלום והדוד פתוח.');};
  });}catch(e){ERR('catmouse',e);}

  /* ===== חפצים ===== */
  /* b_cellar: טלפון חוגה על שולחנון */
  try{var a1=gp(-8.8,0,22.5,0),hs1,rg=0,dk=sm(0x111111,.4),ph=sm(0x1a1a1a,.3,.2);
    ad(a1,gB,sm(0x5a3a1a,.85),.5,.04,.4,0,.62,0);
    [[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(function(p){ad(a1,gC,sm(0x4a2e14,.85),.018,.31,.018,p[0],.31,p[1]);});
    ad(a1,gB,ph,.26,.07,.22,0,.68,0);ad(a1,gC,sm(0xd8d0b0,.6),.065,.01,.065,0,.72,.02);
    ad(a1,gC,ph,.015,.03,.015,0,.735,.02);
    var cr=new T.Group();cr.position.set(0,.75,-.03);a1.add(cr);hs1=cr;
    ad(cr,gB,ph,.22,.035,.045,0,0,0);ad(cr,gS,ph,.05,.04,.05,-.11,-.01,0);ad(cr,gS,ph,.05,.04,.05,.11,-.01,0);
    var cord=ad(a1,gC,dk,.004,.2,.004,.14,.64,.02);cord.rotation.z=PI/2;
    a1.userData.r65=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;if(rg>t){hs1.position.y=.75+Math.abs(Math.sin(t*40))*.012;hs1.rotation.z=Math.sin(t*38)*.05;a1.position.x=-8.8+Math.sin(t*50)*.004;}else{hs1.position.y=.75;hs1.rotation.z=0;a1.position.x=-8.8;}});
    item('b65_phone',-8.8,.75,22.5,.6,['טלפון חוגה שחור 📞. הוא מצלצל, אבל אף אחד לא עונה.','"הלו? הלו?" מהצד השני רק נשימות של קטקומבה.','מישהו חייג כאן לפני שבעים שנה ושכח לנתק.'],function(){rg=(C._now65||0)+2.2;C.sfx('pick');for(var i=0;i<6;i++){tn2(i%2?880:700,.12,'square',.03,i*.18);}});
    F('obj_phone','b_cellar');}catch(e){ERR('phone',e);}
  /* b_secret: ארנב בכובע קסמים */
  try{var a2=gp(13.0,0,31.6,-PI/2),ears,hopT=0,fur=sm(0xf2f0ea,.95),pink=sm(0xf0a0b0,.8);
    ad(a2,gB,sm(0x5a3a1a,.85),.5,.5,.4,0,.25,0);
    ad(a2,gC,sm(0x15151a,.7),.16,.2,.16,0,.6,0);ad(a2,gC,sm(0x15151a,.7),.26,.012,.26,0,.5,0);ad(a2,gC,sm(0xa01830,.6),.162,.03,.162,0,.55,0);
    var rb=new T.Group();rb.position.set(0,.68,0);a2.add(rb);
    ad(rb,gS,fur,.09,.08,.08,0,.0,0);ears=new T.Group();ears.position.set(0,.06,0);rb.add(ears);
    ad(ears,gS,fur,.025,.12,.015,-.04,.1,0);ad(ears,gS,fur,.025,.12,.015,.04,.1,0);ad(ears,gS,pink,.012,.09,.008,-.04,.1,.012);ad(ears,gS,pink,.012,.09,.008,.04,.1,.012);
    ad(rb,gS,sm(0x111111,.4),.01,.01,.01,-.03,.015,.075);ad(rb,gS,sm(0x111111,.4),.01,.01,.01,.03,.015,.075);ad(rb,gS,pink,.012,.01,.01,0,-.02,.08);
    a2.userData.r65=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;var up=hopT>t;rb.position.y=.62+(up?.12+Math.abs(Math.sin(t*9))*.08:.04+Math.sin(t*1.3)*.015);ears.rotation.z=Math.sin(t*(up?14:1.9))*(up?.25:.08);});
    item('b65_rabbit',13.0,.7,31.6,.6,['ארנב לבן מציץ מכובע קסמים 🐇. האוזניים זזות.','הקוסם נעלם לפני שנים, והארנב נשאר לשמור על הכובע.','אפשר לשאול אותו על הגזר? הוא עושה את עצמו לא שומע.'],function(){hopT=(C._now65||0)+2;C.sfx('pick');tn2(600,.08,'triangle',.04);tn2(900,.1,'triangle',.04,.09);});
    F('obj_rabbit','b_secret');}catch(e){ERR('rabbit',e);}
  /* b_laundry: מקרר ישן עם נורה מהבהבת ושלט */
  try{var a3=gp(-13.1,0,33.8,PI/2),bulb,wh=sm(0xe8e4d8,.5,.2),hf=0;
    ad(a3,gB,wh,.7,1.4,.65,0,.7,0);ad(a3,gB,sm(0x9a9a98,.4,.5),.7,.02,.66,0,.98,0);
    ad(a3,gB,sm(0xb8b8b4,.3,.7),.025,.3,.03,.28,1.15,.34);ad(a3,gB,sm(0xb8b8b4,.3,.7),.025,.2,.03,.28,.7,.34);
    bulb=ad(a3,gS,new T.MeshBasicMaterial({color:0xfff2b0}),.025,.025,.025,-.25,1.42,.34);
    var sg=C.canvasTex(256,96,function(c,w,h){c.fillStyle='#f4ecd0';c.fillRect(0,0,w,h);c.fillStyle='#7a1226';c.font='bold 30px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('סופגניות - לא לגעת',w/2,h/2);});
    var sp=new T.Mesh(gP,new T.MeshBasicMaterial({map:sg}));sp.scale.set(.3,.11,1);sp.position.set(-.1,1.05,.331);a3.add(sp);
    a3.userData.r65=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;var fl=hf>t?Math.sin(t*30)>0:Math.sin(t*2.1)+Math.sin(t*13.7)>-1.2;bulb.visible=fl;});
    item('b65_fridge',-13.1,.8,33.8,.7,['מקרר ישן מזמזם ❄️. מבפנים נשמע רעש של נורה שנחנקת.','על הדלת מגנט: "סופגניות — לא לגעת". מי שכתב ידע מה הוא עושה.','בפנים: צנצנת מלפפונים, ארבעה גלגלי גבינה וזיכרון מתוק.'],function(){hf=(C._now65||0)+2.5;C.sfx('pick');tn2(110,.5,'sawtooth',.03);tn2(98,.4,'sawtooth',.03,.2);});
    F('obj_fridge','b_laundry');}catch(e){ERR('fridge',e);}
  /* b_storage: טלה צעצוע על גלגלים */
  try{var a4=gp(6.4,0,22.7,PI*.15),roll=0,wool=sm(0xf4f1e8,.95),dkc=sm(0x2a2a2a,.8);
    ad(a4,gB,sm(0xb07a3a,.85),.42,.03,.2,0,.1,0);
    [[-.16,.1],[.16,.1],[-.16,-.1],[.16,-.1]].forEach(function(p){var w=ad(a4,gC,sm(0xa02020,.7),.045,.015,.045,p[0],.06,p[1]*1.15);w.rotation.x=PI/2;});
    ad(a4,gS,wool,.17,.1,.1,0,.24,0);ad(a4,gS,wool,.06,.06,.06,-.1,.3,0);ad(a4,gS,wool,.06,.06,.06,.08,.3,.02);
    ad(a4,gS,dkc,.045,.05,.04,.19,.3,0);ad(a4,gS,dkc,.02,.03,.012,.2,.35,.04);ad(a4,gS,dkc,.02,.03,.012,.2,.35,-.04);
    [[.13,.03],[.13,-.03],[-.13,.03],[-.13,-.03]].forEach(function(p){ad(a4,gC,dkc,.012,.07,.012,p[0],.15,p[1]);});
    ad(a4,gS,sm(0xe0c060,.4,.6),.015,.015,.015,.17,.22,0);
    a4.userData.r65=1;var bx0=6.4,bz0=22.7;
    anims.push(function(t){if(!inRoom('b_storage'))return;var s=roll>t;var d=s?Math.sin((roll-t)*PI/2.2)*.25:0;a4.position.x=bx0+d*Math.cos(PI*.15);a4.position.z=bz0-d*Math.sin(PI*.15);a4.rotation.z=s?Math.sin(t*20)*.03:0;});
    item('b65_lamb',6.4,.3,22.7,.6,['טלה צעצוע על גלגלים 🐑. החבל שלו נעלם, והחיוך נשאר.','בעה-בעה! הוא רק עושה קולות כשאף אחד לא שומע.','הטלה נוסע קצת קדימה ואז חוזר. אי אפשר לצאת מהמחסן.'],function(){roll=(C._now65||0)+2.2;C.sfx('pick');tn2(520,.1,'square',.03);tn2(420,.12,'square',.03,.12);});
    F('obj_lamb','b_storage');}catch(e){ERR('lamb',e);}
  /* b_vault: צליל. שלוש דפיקות רחוקות מאחורי הקיר */
  try{var nk=25;
    anims.push(function(t){if(!inRoom('b_vault')){return;}if(t<nk)return;nk=t+22+Math.random()*18;
      for(var i=0;i<3;i++)tn2(95+i*6,.09,'triangle',.07,i*.38);});
    F('snd_knock','b_vault');}catch(e){ERR('knock',e);}
  C.winAnim.push(function(t){C._now65=t;});
  }catch(e){console.error('r65_basement',e);}
});
