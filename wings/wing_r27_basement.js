addWing('r27_basement',function(C){
  /* ריצה 16: מרתף. שני משחקי חדר חדשים (50/50 עם הקיים; CASTLE.r27force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r27_'+k]=room;C.feats.push('r27:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r27=1;scene.add(g);return g;}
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
      if(old&&!C.r27force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR23=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR23?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הקטקומבות: "מראה הקטקומבות" - משחקים את התבנית משמאל כבבואת מראָה בצד ימין */
  variant('basement_hall','mirrorgrid',function(box,g){
    head(box,'🪞 בבואת המראה','משמאל תבנית של אבנים זוהרות. סמנו בצד הימני את בבואת המראה שלה (הפוכה ימין-שמאל).');
    var N=4,pat=[],cnt=0,r,c;
    for(r=0;r<N;r++){pat.push([]);for(c=0;c<N;c++){var v=Math.random()<.4?1:0;cnt+=v;pat[r].push(v);}}
    if(cnt<4||cnt>9){pat=[[1,0,0,0],[1,1,0,1],[0,1,0,0],[0,0,1,1]];}
    var mine=[];for(r=0;r<N;r++)mine.push([0,0,0,0]);
    var info=el('div','text-align:center;font-size:15px;margin:6px 0;color:#bfe3ff;min-height:20px',null,box);
    var wrap=el('div','display:flex;gap:18px;justify-content:center;direction:ltr;align-items:center',null,box);
    var gl=el('div','display:grid;grid-template-columns:repeat(4,38px);gap:4px',null,wrap);
    el('div','width:3px;height:170px;background:#cfe8ff;opacity:.7;border-radius:2px',null,wrap);
    var gr=el('div','display:grid;grid-template-columns:repeat(4,44px);gap:4px',null,wrap),cells=[];
    for(r=0;r<N;r++)for(c=0;c<N;c++)el('div','height:38px;border-radius:6px;background:'+(pat[r][c]?'#ffd36a':'rgba(255,255,255,.1)'),null,gl);
    function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(mine[r][N-1-c]!==pat[r][c])return false;return true;}
    function paint(){var m=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++){cells[r*N+c].style.background=mine[r][c]?'#ffd36a':'rgba(255,255,255,.1)';m+=mine[r][c];}info.textContent='סימנתם '+m+' אבנים';}
    function tap(r,c){if(g.dead)return;mine[r][c]^=1;C.sfx('pick');blip(380+c*90,0,.07);paint();if(ok())g.later(function(){g.win('הבבואה שלמה, הקיר נפתח.');},350);}
    for(r=0;r<N;r++)for(c=0;c<N;c++)(function(r,c){var b=el('button',BTN+'height:44px;min-height:44px;min-width:44px;border-radius:8px',null,gr);cells.push(b);b.onclick=function(){tap(r,c);};})(r,c);
    paint();
    g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var w=pat[r][N-1-c];if(mine[r][c]!==w)cells[r*N+c].click();}};
  });
  /* כספת: "כספת האורות" - 3x3, לחיצה הופכת את התא ושכניו; מכבים הכול */
  variant('b_vault','lightsout',function(box,g){
    head(box,'💡 כספת האורות','כל לחיצה הופכת את הנר ואת שכניו (למעלה, למטה, ימין, שמאל). כבו את כל הנרות כדי לפתוח.');
    var N=3,st=[0,0,0,0,0,0,0,0,0],plan=[],i;
    function flip(k){var r=Math.floor(k/N),c=k%N;st[k]^=1;if(r>0)st[k-N]^=1;if(r<N-1)st[k+N]^=1;if(c>0)st[k-1]^=1;if(c<N-1)st[k+1]^=1;}
    for(var tries=0;tries<20;tries++){st=[0,0,0,0,0,0,0,0,0];plan=[];for(i=0;i<9;i++)if(Math.random()<.45){plan.push(i);flip(i);}
      var s=0;for(i=0;i<9;i++)s+=st[i];if(s>=3&&plan.length>=2)break;}
    if(!st.some(function(x){return x;})){plan=[0,4];st=[0,0,0,0,0,0,0,0,0];flip(0);flip(4);}
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:22px',null,box);
    var gd=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[],moves=0;
    function draw(){var on=0;st.forEach(function(v,k){on+=v;bs[k].textContent=v?'🕯️':'⚫';bs[k].style.background=v?'rgba(255,170,40,.45)':'rgba(255,255,255,.1)';});info.textContent='נרות דולקים: '+on+' · לחיצות: '+moves;return on;}
    function tap(k){if(g.dead)return;flip(k);moves++;C.sfx('pick');blip(300+k*40,0,.07);if(draw()===0)g.later(function(){g.win('כל הנרות כבו. הכספת נפתחה.');},350);}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'height:72px;width:72px;font-size:28px',null,gd);bs.push(b);b.onclick=function(){tap(k);};})(i);
    draw();
    g.solve=function(){plan.forEach(function(k){bs[k].click();});};
  });

  /* ===== חפצים ===== */
  /* דוד: מד לחץ על הקיר עם מחוג רועד */
  try{var a1=gp(1.5,0,21.85,0),nd=new T.Group(),bz=0;
    ad(a1,gC,sm(0x8a6a2a,.4,.8),.2,.05,.2,0,1.6,.03).rotation.x=PI/2;
    ad(a1,gC,sm(0xf0ead0,.6),.17,.05,.17,0,1.6,.045).rotation.x=PI/2;
    ad(a1,gB,sm(0xc02020,.6),.1,.02,.01,.08,1.6,.07);
    a1.add(nd);nd.position.set(0,1.6,.075);ad(nd,gB,sm(0x101010,.5),.01,.07,.004,0,.035,0);
    ad(a1,gC,sm(0x6a5a3a,.6,.6),.03,.12,.03,0,1.4,.0);
    anims.push(function(t){if(!inRoom('b_boiler'))return;bz=Math.max(0,bz-.01);nd.rotation.z=-.6+Math.sin(t*1.3)*.25+Math.sin(t*17)*.03*(1+bz*3)+bz*.8;});
    item('b27_gauge',1.5,1.6,22.1,.7,['מד לחץ ⏲️. המחוג רועד ליד האזור האדום. אל תדרכו על הצינור.','"לחץ תקין", מישהו כתב ליד המד. בעיפרון, וטעה בכתיב.','המחוג קפץ והתייצב. הדוד עדיין נושם.'],function(){bz=1;blip(220,330,.15);});
    F('gauge','b_boiler');}catch(e){}
  /* כספת: מטבע זהב מסתובב על כן */
  try{var a2=gp(-3.7,0,33.0,0),cn;
    ad(a2,gC,sm(0x5a4a3a,.8),.22,.5,.22,0,.25,0);ad(a2,gC,sm(0x7a6a4a,.7),.26,.04,.26,0,.52,0);
    cn=ad(a2,gC,sm(0xe8b830,.25,.9,0x201000),.14,.012,.14,0,.78,0);cn.rotation.x=PI/2;
    ad(a2,gS,sm(0xffe070,.3,.9),.04,.04,.01,0,.78,.01).parent=cn;
    anims.push(function(t){if(!inRoom('b_vault'))return;cn.rotation.y=t*2.4;cn.position.y=.78+Math.sin(t*1.5)*.03;});
    item('b27_coin',-3.7,.78,33.0,.6,['מטבע זהב מסתובב 🪙. הוא לא נופל. אל תשאלו איך.','על המטבע חרוט נר קטן. נראה שהוא ישן מאוד.','הוא מסתובב, נוצץ, ולא מתכוון לעצור בשבילכם.'],function(){blip(1500,2000,.15);});
    F('coin','b_vault');}catch(e){}
  /* יקב: ינשוף על מוט עמידה עם ראש מסתובב */
  try{var a3=gp(-9.5,0,27.8,-PI/2),oh=new T.Group();
    ad(a3,gC,sm(0x4a3a22,.9),.03,.55,.03,0,.28,0);ad(a3,gB,sm(0x4a3a22,.9),.2,.025,.2,0,.02,0);ad(a3,gB,sm(0x4a3a22,.9),.2,.02,.03,0,.57,0);
    ad(a3,gS,sm(0x8a6a44,.9),.1,.14,.09,0,.74,0);ad(a3,gS,sm(0xc8b090,.9),.06,.08,.02,0,.72,.07);
    a3.add(oh);oh.position.set(0,.9,0);ad(oh,gS,sm(0x8a6a44,.9),.085,.07,.08,0,0,0);
    var ey=new T.MeshBasicMaterial({color:0xffd040});ad(oh,gS,ey,.025,.025,.01,-.035,.01,.07);ad(oh,gS,ey,.025,.025,.01,.035,.01,.07);ad(oh,gK,sm(0xd08020,.6),.015,.03,.015,0,-.01,.09).rotation.x=PI/2;
    var oa=0;anims.push(function(t){if(!inRoom('b_cellar'))return;oa=Math.max(0,oa-.01);oh.rotation.y=Math.sin(t*.6)*.9+oa*2.5;});
    item('b27_owl',-9.5,.85,27.8,.6,['ינשוף חכם 🦉. הוא מסובב את הראש ובוחן אתכם בחשדנות.','"הו-הו". כנראה הוא שומר היין, והיין שלו.','הוא סובב את הראש כמעט עד הסוף. לא בדקתי אם מותר.'],function(){oa=1;blip(260,200,.25);});
    F('owl','b_cellar');}catch(e){}
  /* כביסה: ברווז גומי צף בגיגית ומתנדנד */
  try{var a4=gp(-7.6,0,33.2,0),dk=new T.Group();
    ad(a4,gC,sm(0x7a8a98,.5,.5),.4,.28,.4,0,.14,0);ad(a4,gC,new T.MeshStandardMaterial({color:0x5ab0e0,roughness:.1,transparent:true,opacity:.85}),.36,.01,.36,0,.27,0);
    a4.add(dk);dk.position.set(0,.3,0);var yl=sm(0xffd830,.4);
    ad(dk,gS,yl,.08,.06,.1,0,.03,0);ad(dk,gS,yl,.05,.05,.05,0,.1,.06);ad(dk,gK,sm(0xff8020,.5),.02,.04,.02,0,.1,.12).rotation.x=PI/2;
    var dp=0;anims.push(function(t){if(!inRoom('b_laundry'))return;dp=Math.max(0,dp-.01);dk.position.y=.3+Math.sin(t*2)*.01+dp*Math.abs(Math.sin(t*14))*.03;dk.rotation.z=Math.sin(t*1.4)*.08;dk.rotation.y=t*.3;});
    item('b27_duck',-7.6,.5,33.2,.6,['ברווז גומי 🦆 בגיגית. חיוך נצחי ושום אחריות.','"קווי-קווי!" אולי. הוא צפצף חזק מדי למרתף.','הוא צף ומתבונן בכם. כנראה יודע את התשובה ולא מספר.'],function(){dp=1;blip(900,700,.12);});
    F('duck','b_laundry');}catch(e){}
  /* מעבר סודי: טפטוף מים עם הד במערה (צליל, ללא רשת) */
  try{var dn=0;
    anims.push(function(t){if(!inRoom('b_secret'))return;if(t<dn)return;dn=t+3.5+((t*7)%1)*3;blip(1100,0,.06);setTimeout(function(){blip(900,0,.05);},220);setTimeout(function(){blip(760,0,.04);},480);});
    F('dripecho','b_secret');}catch(e){}
  }catch(e){console.error('r27_basement',e);}
});
