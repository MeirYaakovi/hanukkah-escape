addWing('r36_basement',function(C){
  /* ריצה 33: מרתף. שני משחקים חדשים (50/50; CASTLE.r36force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r36_'+k]=room;C.feats.push('r36:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r36=1;scene.add(g);return g;}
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
      if(old&&!C.r36force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR36=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR24?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "ארגזים עם שלטים שגויים" - כל השלטים שגויים. פותחים ארגז אחד, מסיקים מה בשאר */
  variant('b_storage','mislabel',function(box,g){
    head(box,'📦 שלטים שגויים','בשלושה ארגזים יש סופגניות, לביבות ומעורב. כל שלט על ארגז שגוי. פותחים ארגז אחד בלבד, ואז מסמנים מה בכל ארגז.');
    var NM=['🍩 סופגניות','🥔 לביבות','🍩🥔 מעורב'],EM=['🍩','🥔','🍩🥔'];
    var lab,opened,gs,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box),cols=[];
    for(var i=0;i<3;i++){(function(i){var c=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;width:98px',null,row);
      var tag=el('div','font-size:13px;color:#ffd36a;text-align:center;min-height:34px;line-height:1.2;border:1px dashed rgba(255,255,255,.3);border-radius:6px;padding:3px;width:100%;box-sizing:border-box',null,c);
      var ob=el('button',BTN+'width:88px;height:56px;font-size:24px','📦',c);
      var gb=el('button',BTN+'width:88px;height:48px;font-size:14px;padding:0 4px','בחרו תוכן',c);
      ob.onclick=function(){if(g.dead||opened>=0)return;opened=i;C.sfx('pick');ob.textContent=EM[i];info.textContent='נפתח ארגז. עכשיו סמנו את כל השלושה.';blip(500,700,.1);};
      gb.onclick=function(){if(g.dead)return;C.sfx('pick');gs[i]=(gs[i]+1)%4;ref();};
      cols.push({tag:tag,ob:ob,gb:gb});})(i);}
    var chk=el('button',BTN+'display:block;margin:6px auto;width:150px;height:48px','בדקו',box);
    function fresh(){lab=Math.random()<.5?[1,2,0]:[2,0,1];opened=-1;gs=[3,3,3];info.textContent='פתחו ארגז אחד, רק אחד.';for(var i=0;i<3;i++)cols[i].ob.textContent='📦';ref();}
    function ref(){for(var i=0;i<3;i++){cols[i].tag.textContent='שלט: '+NM[lab[i]];cols[i].gb.textContent=gs[i]===3?'בחרו תוכן':NM[gs[i]];}}
    chk.onclick=function(){if(g.dead)return;if(opened<0){info.textContent='קודם פותחים ארגז אחד.';C.sfx('bad');return;}
      var ok=gs[0]===0&&gs[1]===1&&gs[2]===2;if(ok){info.textContent='כל הארגזים סומנו נכון!';g.later(function(){g.win('השלטים תוקנו.');},400);}else{info.textContent='לא מדויק. הארגזים הוחלפו, נסו שוב.';C.sfx('bad');blip(180,140,.15);g.later(fresh,900);}};
    fresh();
    g.solve=function(){var m=lab.indexOf(2);cols[m].ob.click();var c=m,perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
      var p=perm.filter(function(q){return q[m]===c&&q.every(function(v,i){return v!==lab[i];});})[0];
      for(var i=0;i<3;i++){while(gs[i]!==p[i])cols[i].gb.click();}chk.click();};
  });
  /* כספת: "חם וקר" - מנחשים מספר 1-60 בשישה ניסיונות, הרמז אומר גבוה או נמוך */
  variant('b_vault','hilo',function(box,g){
    head(box,'🔢 קוד הכספת','הכספת בחרה מספר בין 1 ל-60. יש לכם שישה ניסיונות. אחרי כל ניחוש היא תגיד אם המספר שלה גבוה או נמוך.');
    var tgt=1+Math.floor(Math.random()*60),left=6,lo=1,hi=60;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var hist=el('div','text-align:center;font-size:15px;min-height:40px;color:#d0c8b8;direction:rtl;line-height:1.5',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;align-items:center;margin-top:8px',null,box);
    var inp=el('input','width:90px;height:48px;font-size:22px;text-align:center;border-radius:10px;border:2px solid rgba(255,255,255,.3);background:rgba(0,0,0,.4);color:#fff',null,row);
    inp.type='number';inp.min=1;inp.max=60;inp.setAttribute('inputmode','numeric');
    var go=el('button',BTN+'width:110px;height:48px;font-size:16px','נחשו',row);
    function upd(){info.textContent='נשארו '+left+' ניסיונות. הטווח האפשרי: '+lo+' עד '+hi+'.';}
    function reset(){tgt=1+Math.floor(Math.random()*60);left=6;lo=1;hi=60;hist.textContent='';upd();}
    go.onclick=function(){if(g.dead)return;var v=parseInt(inp.value,10);if(!(v>=1&&v<=60)){info.textContent='הקלידו מספר בין 1 ל-60.';return;}
      C.sfx('pick');if(v===tgt){info.textContent='הכספת נפתחה!';blip(600,900,.15);g.later(function(){g.win('הקוד נחשף.');},400);return;}
      left--;if(v<tgt){lo=Math.max(lo,v+1);hist.textContent+=v+' ⬆️  ';info.textContent='הקוד גבוה מ-'+v;}else{hi=Math.min(hi,v-1);hist.textContent+=v+' ⬇️  ';info.textContent='הקוד נמוך מ-'+v;}
      blip(250+v*5,0,.08);
      if(left<=0){info.textContent='נגמרו הניסיונות. הכספת בחרה מספר חדש.';C.sfx('bad');g.later(reset,1100);}};
    upd();
    g.solve=function(){var a=1,b=60,n=0;while(!g.dead&&n++<8){var m=Math.floor((a+b)/2);inp.value=m;go.click();if(m<tgt)a=m+1;else b=m-1;}};
  });

  /* ===== חפצים ===== */
  /* כספת: שורת נמלים נושאות פירור */
  try{var q1=gp(1.4,0,34.2,0),an=[];
    ad(q1,gC,sm(0xe0b050,.7),.11,.02,.11,.55,.015,0);
    for(var i=0;i<6;i++)an.push(ad(q1,gS,sm(0x120a08,.8),.035,.025,.055,0,.03,0));
    anims.push(function(t){if(!inRoom('b_vault'))return;for(var i=0;i<6;i++){var u=((t*.12+i*.16)%1);an[i].position.x=-.5+u*1.0;an[i].position.z=Math.sin(u*9+i)*.05;an[i].rotation.y=Math.cos(u*9+i)*.4;}});
    item('b36_ants',1.7,.05,34.2,.7,['שורת נמלים 🐜 נושאות פירור סופגניה. הן מארגנות פה תהלוכה קטנה.','נמלה אחת עצרה לנוח. הראשונה כבר מזמן בקן.','הנמלים הגיעו לכספת לפניכם. אולי הן יודעות את הקוד.'],function(){blip(900,1100,.06);});
    F('ants','b_vault');}catch(e){}
  /* מסדרון: נר שעווה נמס עם טיפה נופלת */
  try{var q2=gp(7.6,0,21.15,PI),dr,fl;
    ad(q2,gB,sm(0x4a3a2a,.8),.12,.03,.1,0,1.45,.05);ad(q2,gC,sm(0xf0e6c8,.9),.035,.1,.035,0,1.51,.05);
    fl=ad(q2,gS,new T.MeshBasicMaterial({color:0xffb030}),.02,.04,.02,0,1.6,.05);
    dr=ad(q2,gS,sm(0xf0e6c8,.6),.012,.016,.012,.03,1.55,.05);
    anims.push(function(t){if(!inRoom('basement_hall'))return;fl.scale.y=.04*(1+.25*Math.sin(t*14));fl.scale.x=.02*(1+.2*Math.sin(t*11+1));var u=(t*.5)%1;dr.position.y=1.55-u*u*.9;dr.visible=u>.15&&u<.7;});
    item('b36_wax',7.6,1.5,21.0,.7,['נר שעווה נמס 🕯️. טיפה אחת לשנייה, כמו שעון חול שמן.','השעווה מטפטפת על הרצפה. מישהו עוד ימעד.','נר שנשרף מוכיח שאפשר לתת אור וגם להימס קצת.'],function(){blip(800,1000,.1);});
    F('wax','basement_hall');}catch(e){}
  /* יקב: קרפד קופץ */
  try{var q3=gp(-6.5,0,25.6,PI*.7),td=new T.Group();q3.add(td);
    ad(td,gS,sm(0x4a8a3a,.9),.14,.08,.17,0,.06,0);ad(td,gS,sm(0x4a8a3a,.9),.09,.07,.09,0,.12,.15);
    var te=[ad(td,gS,sm(0xe0d060,.4),.025,.025,.025,-.05,.19,.2),ad(td,gS,sm(0xe0d060,.4),.025,.025,.025,.05,.19,.2)];
    var tj=0;anims.push(function(t){if(!inRoom('b_cellar'))return;tj=Math.max(0,tj-.01);var u=(t*(.7+tj))%2;td.position.y=u<.4?Math.sin(u/.4*PI)*(.12+tj*.1):0;td.rotation.x=u<.4?-.25*Math.sin(u/.4*PI):0;});
    item('b36_toad',-6.5,.15,25.6,.7,['קרפד 🐸 ביקב. הוא שמע שיש כאן יין, אבל הוא בעיקר שותה טל.','הקרפד קפץ. אין לו סיבה, זה פשוט כיף.','"קורק", אמר הקרפד, ומיד התבייש בנשיקה שמעולם לא הגיעה.'],function(){tj=1;blip(180,260,.1);});
    F('toad','b_cellar');}catch(e){}
  /* דוודים: פעמון אזעקה אדום */
  try{var q4=gp(2.8,0,29.65,PI),bl=new T.Group(),cl;q4.add(bl);bl.position.set(0,1.9,.12);
    ad(q4,gB,sm(0x3a3a40,.6,.4),.2,.2,.03,0,1.9,.03);
    ad(bl,gS,sm(0xc02020,.4,.5),.09,.07,.09,0,0,0);ad(bl,gC,sm(0x8a1818,.5,.4),.1,.02,.1,0,-.06,0);
    cl=ad(bl,gS,sm(0xd0d0d0,.3,.8),.02,.02,.02,0,-.08,0);
    var br=0;anims.push(function(t){if(!inRoom('b_boiler'))return;br=Math.max(0,br-.02);bl.rotation.z=Math.sin(t*40)*br*.25;cl.position.x=Math.sin(t*40)*br*.04;});
    item('b36_alarm',2.8,1.9,29.55,.7,['פעמון אזעקה אדום 🚨. הוא מצלצל רק כשבאמת יש אש. או כשנוגעים בו.','רינג! הדוודים התעוררו ונבהלו, ואז חזרו לישון.','שלט קטן מתחת: "אל תלחצו". כמובן שלחצתם.'],function(){br=1;blip(1200,1000,.2);});
    F('alarm','b_boiler');}catch(e){}
  }catch(e){console.error('r36_basement',e);}
});
