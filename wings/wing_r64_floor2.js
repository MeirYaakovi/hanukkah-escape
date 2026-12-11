addWing('r64_floor2',function(C){
  /* ריצה 64: קומה שנייה. שני משחקים (משולש הצלילים במוזיקה, פירמידת הקוביות בחדר הילדים) וארבעה חפצים (טלפון חוגה, מראת חדר הלבשה עם נורות, סולם ספרייה על מסילה, ערסל במרפסת). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r64_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r64_'+k]=room;C.feats=C.feats||[];C.feats.push('r64:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r64=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r64force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR64=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r64games=C.r64games||{})[id]=nf;F('game_'+slug,id);}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  /* מיקומים (x,z,סיבוב) */
  var PH={x:2.12,z:-20.2,ry:-PI/2},VN={x:-9.9,z:-29.25,ry:0},LD={x:8,z:-25.95,ry:0,len:3.2},HM={x:-6.2,z:-32.0,ry:PI/2};
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: משולש הצלילים. שישה מצלתיים 1 עד 6, סכום כל צלע שווה ליעד */
  try{variant('f2_music','triangle',function(box,g){
    var SIDES=[[0,3,1],[1,4,2],[2,5,0]],SN=['צלע שמאל','צלע תחתונה','צלע ימין'];
    var P6=[];(function pm(a,r){if(!a.length){P6.push(r);return;}a.forEach(function(x,i){pm(a.slice(0,i).concat(a.slice(i+1)),r.concat([x]));});})([1,2,3,4,5,6],[]);
    var S=9+Math.floor(Math.random()*4);
    function sums(o){return SIDES.map(function(s){return o[s[0]]+o[s[1]]+o[s[2]];});}
    function ok(o){return sums(o).every(function(v){return v===S;});}
    var sols=P6.filter(ok),ord,sel=-1;
    do{ord=shuf([1,2,3,4,5,6]);}while(ok(ord));
    head(box,'🔺 משולש הצלילים','שישה מצלתיים ממוספרים 1 עד 6: שלושה בפינות ושלושה באמצע הצלעות. הקישו על מצלתיים ואז על אחרים כדי להחליף ביניהם, עד שסכום כל צלע שווה ליעד.');
    var info=el('div','text-align:center;font-size:16px;color:#ffe9b0;margin-bottom:6px',null,box);
    var tri=el('div','position:relative;width:260px;height:200px;margin:4px auto;direction:ltr',null,box);
    var C6=[[130,28],[30,172],[230,172],[80,100],[130,172],[180,100]],bs=[];
    for(var i=0;i<6;i++){(function(i){var b=el('button',BTN+'position:absolute;width:52px;height:52px;font-size:24px;font-weight:bold;left:'+(C6[i][0]-26)+'px;top:'+(C6[i][1]-26)+'px',null,tri);bs.push(b);b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
    var list=el('div','font-size:15px;line-height:1.7;text-align:right;margin-top:6px',null,box);
    function paint(){bs.forEach(function(b,i){b.textContent=ord[i];b.style.background=i===sel?'rgba(255,212,90,.5)':(i<3?'rgba(255,255,255,.16)':'rgba(255,255,255,.08)');});
      info.textContent='היעד לכל צלע: '+S;list.textContent='';var sm2=sums(ord);
      SIDES.forEach(function(s,k){var h=sm2[k]===S;el('div','color:'+(h?'#9be7a8':'#ffe9b0'),(h?'✓ ':'• ')+SN[k]+': '+ord[s[0]]+' + '+ord[s[1]]+' + '+ord[s[2]]+' = '+sm2[k],list);});
      return ok(ord);}
    function tap(i){if(sel<0){sel=i;snd(330,0,.06);paint();return;}
      if(sel!==i){var t=ord[sel];ord[sel]=ord[i];ord[i]=t;snd(420,0,.06,'triangle');}
      sel=-1;if(paint()){C.sfx('ok');g.fin(function(){g.win('כל הצלעות מסתכמות ליעד. הארגז נפתח.');},400);}}
    g.solve=function(){g.fast=true;ord=sols[0].slice();sel=-1;if(paint())g.win('כל הצלעות מסתכמות ליעד. הארגז נפתח.');};
    paint();
  });}catch(e){ERR('triangle',e);}
  /* חדר הילדים: פירמידת הקוביות. כל קובייה היא סכום שתי הקוביות שמתחתיה, ויעדים מסומנים */
  try{variant('f2_nurs','pyramid',function(box,g){
    var ROWS=[[0,1,2,3],[4,5,6],[7,8],[9]];
    function calc(b){var v=b.slice();v.push(b[0]+b[1],b[1]+b[2],b[2]+b[3]);v.push(v[4]+v[5],v[5]+v[6]);v.push(v[7]+v[8]);return v;}
    var ALL=[];for(var a=1;a<10;a++)for(var b=1;b<10;b++)for(var c=1;c<10;c++)for(var d=1;d<10;d++)ALL.push(calc([a,b,c,d]));
    var bot,vals,fixed;
    function cnt(set){var n=0;for(var i=0;i<ALL.length;i++){var ok=true;for(var k=0;k<set.length;k++)if(ALL[i][set[k]]!==vals[set[k]]){ok=false;break;}if(ok)n++;}return n;}
    function gen(){for(var tr=0;tr<40;tr++){bot=[1,2,3,4].map(function(){return 1+Math.floor(Math.random()*6);});vals=calc(bot);
      var o=shuf([0,1,2,3,4,5,6,7,8,9]),set=[];for(var i=0;i<o.length&&cnt(set)>1;i++)set.push(o[i]);
      if(cnt(set)!==1)continue;
      for(i=set.length-1;i>=0;i--){var t=set.slice();t.splice(i,1);if(cnt(t)===1)set=t;}
      if(set.length>=3&&set.filter(function(x){return x<4;}).length<=2){fixed=set;return;}}
      bot=[2,3,1,4];vals=calc(bot);fixed=[0,6,9];}
    gen();
    head(box,'🧱 פירמידת הקוביות','כל קובייה בפירמידה שווה לסכום שתי הקוביות שמתחתיה. בשורה התחתונה הקישו על קובייה כדי להעלות את המספר (אחרי 9 חוזרים ל-1). מלאו כך שכל קובייה עם 🎯 תגיע למספר המסומן.');
    var cur=[1,2,3,4].map(function(_,i){return fixed.indexOf(i)>=0?vals[i]:1;});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var pyr=el('div','display:flex;flex-direction:column-reverse;align-items:center;gap:6px;margin:8px auto;direction:ltr',null,box),cells=[];
    ROWS.forEach(function(r,ri){var row=el('div','display:flex;gap:6px;justify-content:center',null,pyr);r.forEach(function(ix){
      var b=el('button',BTN+'width:58px;height:48px;font-size:20px;font-weight:bold;padding:0',null,row);cells[ix]=b;
      if(ri===0&&fixed.indexOf(ix)<0)b.onclick=function(){if(g.dead)return;cur[ix]=cur[ix]%9+1;snd(300+cur[ix]*40,0,.06,'triangle');paint();};else b.style.cursor='default';});});
    function paint(){var v=calc(cur),good=0;
      for(var i=0;i<10;i++){var fx=fixed.indexOf(i)>=0,m=v[i]===vals[i],b=cells[i];
        if(i<4)b.textContent=(fx?'🔒':'')+v[i];else b.textContent=(fx?'🎯':'')+(fx?vals[i]:v[i]);
        if(fx&&i>=4){b.style.background=m?'rgba(120,220,140,.4)':'rgba(255,212,90,.3)';if(m)good++;}
        else if(fx){b.style.background='rgba(120,160,255,.3)';}
        else{b.style.background='rgba(255,255,255,.1)';b.style.opacity=i<4?'1':'.6';}}
      var tg=fixed.filter(function(x){return x>=4;});
      info.textContent='יעדים שהושגו: '+good+' מתוך '+tg.length;
      return fixed.every(function(i){return v[i]===vals[i];});}
    function chk(){if(paint()){C.sfx('ok');g.fin(function(){g.win('הפירמידה מתחברת בדיוק. הארגז נפתח.');},400);}}
    cells.forEach(function(b,i){if(i<4&&fixed.indexOf(i)<0){var o=b.onclick;b.onclick=function(){o();chk();};}});
    g.solve=function(){g.fast=true;cur=bot.slice();if(paint())g.win('הפירמידה מתחברת בדיוק. הארגז נפתח.');};
    paint();
  });}catch(e){ERR('pyramid',e);}

  /* ===== חפצים ===== */
  /* עזר: מוט בין שתי נקודות במישור x-y של הקבוצה */
  function bar(p,m,x1,y1,x2,y2,th,dp){var L=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1));var o=ad(p,gB,m,L,th,dp,(x1+x2)/2,(y1+y2)/2,0);o.rotation.z=Math.atan2(y2-y1,x2-x1);return o;}
  /* גלריית האבות: טלפון חוגה שחור על שולחן קונסולה. לחיצה: מצלצל, האוזנייה רועדת והחוגה מסתובבת */
  try{var o1=gp(PH.x,0,PH.z,PH.ry),pb=new T.Group(),hs=new T.Group(),dial,rg=0;
    var wd=sm(0x5a3a1c,.6),bk=sm(0x151515,.3,.2),br=sm(0xd4a030,.3,.7),wh=sm(0xe8e0cc,.5);
    ad(o1,gC,wd,.24,.03,.24,0,.7,0);ad(o1,gC,wd,.04,.68,.04,0,.35,0);ad(o1,gC,wd,.16,.03,.16,0,.015,0);
    o1.add(pb);pb.position.set(0,.715,0);
    ad(pb,gB,bk,.2,.08,.17,0,.04,0);ad(pb,gB,bk,.16,.05,.1,0,.1,-.01);
    dial=ad(pb,gC,wh,.06,.012,.06,0,.14,.04);dial.rotation.x=0;ad(pb,gC,br,.012,.014,.012,0,.15,.04);
    pb.add(hs);hs.position.set(0,.16,-.03);
    ad(hs,gB,bk,.2,.03,.04,0,0,0);ad(hs,gC,bk,.03,.04,.03,-.09,-.02,0);ad(hs,gC,bk,.03,.04,.03,.09,-.02,0);
    anims.push(function(t){if(rg>0){rg=Math.max(0,rg-.012);var k=Math.min(1,rg*2);pb.position.x=Math.sin(t*70)*.004*k;hs.position.y=.16+Math.abs(Math.sin(t*35))*.012*k;hs.rotation.z=Math.sin(t*50)*.05*k;dial.rotation.y=(1-rg/1.2)*PI*1.4*(rg<.7?1:0);}else if(pb.position.x!==0){pb.position.x=0;hs.position.y=.16;hs.rotation.z=0;dial.rotation.y=0;}});
    item('f64_phone',PH.x,.95,PH.z,.45,['טלפון חוגה שחור ☎️ על שולחן קטן במסדרון. הוא צלצל והאוזנייה קפצה.','אף אחד לא ענה. מי מתקשר לטירה בשעה כזאת?','החוגה חוזרת לאט למקום. אין עליו מספר, אבל הוא חיבר אתכם לרגע.'],function(){rg=1.2;var n=0;(function ring(){if(n++>3)return;snd(1320,1100,.08,'square');setTimeout(ring,260);})();});
    F('phone','f2_hall');}catch(e){ERR('phone',e);}
  /* סדנת התפירה: מראת חדר הלבשה עם נורות. לחיצה מחליפה תבנית: רודפות, מהבהבות, דולקות */
  try{var o2=gp(VN.x,0,VN.z,VN.ry),bl=[],mode=0;
    var wd2=sm(0x6a3a1a,.5),fr=sm(0xd4a030,.3,.6),on=new T.MeshBasicMaterial({color:0xfff0b0}),off=sm(0x6a6048,.6);
    var mtex=C.canvasTex(64,96,function(c,w,h){var gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#dff0f8');gr.addColorStop(.45,'#8fb4c8');gr.addColorStop(.55,'#c8e4f0');gr.addColorStop(1,'#6a8aa0');c.fillStyle=gr;c.fillRect(0,0,w,h);});
    var mm=new T.MeshBasicMaterial({map:mtex});
    ad(o2,gB,wd2,.8,.04,.4,0,.7,0);[[-.35,-.16],[.35,-.16],[-.35,.16],[.35,.16]].forEach(function(p){ad(o2,gB,wd2,.04,.68,.04,p[0],.34,p[1]);});
    ad(o2,gB,fr,.52,.7,.03,0,1.08,-.14);ad(o2,gB,mm,.46,.64,.01,0,1.08,-.122);
    var bp=[];for(var i=0;i<5;i++)bp.push([-.25+i*.125,1.45]);for(i=0;i<3;i++){bp.push([.25,1.28-i*.2]);}for(i=0;i<5;i++)bp.push([.25-i*.125,.73+.0]);
    bp=[];for(i=0;i<5;i++)bp.push([-.26+i*.13,1.45]);bp.push([.26,1.28],[.26,1.08],[.26,.88]);for(i=4;i>=0;i--)bp.push([-.26+i*.13,.71]);bp.push([-.26,.88],[-.26,1.08],[-.26,1.28]);
    bp.forEach(function(p){var b=ad(o2,gS,on,.026,.026,.026,p[0],p[1],-.12);b.userData.on=1;bl.push(b);});
    ad(o2,gC,fr,.03,.02,.03,.28,.73,.08);ad(o2,gS,sm(0xe8a8c8,.4),.04,.05,.04,.28,.77,.08);ad(o2,gB,sm(0xf4f0e8,.7),.16,.012,.1,-.2,.725,.05);
    var ms=0;
    anims.push(function(t){var n=bl.length,ph=Math.floor(t*(mode===1?3:8));for(var i=0;i<n;i++){var v=mode===0?((i+ph)%4!==0):mode===1?(ph%2===0):true;var m=v?on:off;if(bl[i].material!==m)bl[i].material=m;}});
    item('f64_vanity',VN.x,1.0,VN.z,.55,['מראת חדר הלבשה עם נורות ✨ כמו בתיאטרון ישן. הנורות רודפות זו את זו.','עכשיו הנורות מהבהבות כולן יחד, כמו לפני הצגה.','כל הנורות דולקות באור קבוע. המראה בוהקת.'],function(){mode=(mode+1)%3;snd(660,880,.07,'triangle');});
    F('vanity','f2_work');}catch(e){ERR('vanity',e);}
  /* הספרייה: סולם ספרייה על מסילה. לחיצה: הסולם מחליק לקצה השני של המסילה */
  try{var o3=gp(LD.x,0,LD.z,LD.ry),lg=new T.Group(),lx=0,lt=0,lw=0;
    var wd3=sm(0x7a4a22,.6),mt=sm(0xb08a30,.3,.7);
    ad(o3,gB,mt,LD.len+.2,.03,.03,0,2.2,-.02);
    o3.add(lg);
    bar(lg,wd3,-.22,0,-.14,2.2,.04,.04);bar(lg,wd3,.22,0,.14,2.2,.04,.04);
    for(var i=0;i<6;i++){var yy=.3+i*.35,hw=.22-yy/2.2*.08;ad(lg,gB,wd3,hw*2,.03,.04,0,yy,0);}
    [-.14,.14].forEach(function(x){var w=ad(lg,gC,mt,.035,.03,.035,x,2.2,-.02);w.rotation.x=PI/2;});
    lg.position.set(-LD.len/2+.3,0,.12);lg.rotation.x=-.1;
    anims.push(function(t){if(lt!==0){lx+=lt*.012;if(lx>=1||lx<=0){lx=Math.max(0,Math.min(1,lx));lt=0;}lw=1;}else lw=Math.max(0,lw-.02);
      var e=lx*lx*(3-2*lx);lg.position.x=-LD.len/2+.3+e*(LD.len-.6);lg.rotation.z=lt!==0?Math.sin(e*PI)*.02*lt:0;});
    item('f64_ladder',LD.x,1.3,LD.z,.6,['סולם ספרייה על מסילת פליז 📚 מחליק לאורך המדף. הוא גלש לקצה.','הסולם חזר לצד השני בגלגול שקט.','מי שמטפס עליו מקבל את הספר הכי גבוה. כרגע אף אחד לא מטפס.'],function(){lt=lx<.5?1:-1;snd(180,150,.18,'triangle');});
    F('ladder','f2_lib');}catch(e){ERR('ladder',e);}
  /* המרפסת: ערסל בין שני עמודים. לחיצה: הערסל מתנדנד חזק ומתיישב לאט */
  try{var o4=gp(HM.x,0,HM.z,HM.ry),hg=new T.Group(),sw=0;
    var wd4=sm(0x6a4a2a,.7),rp=sm(0xd8c8a0,.8),cl=sm(0xc84a3a,.8),cl2=sm(0xf0e0b0,.8),pl=sm(0x4a8a6a,.8);
    [-.9,.9].forEach(function(x){ad(o4,gC,wd4,.04,1.4,.04,x,.7,0);});
    o4.add(hg);hg.position.set(0,1.35,0);
    ad(hg,gS,cl,.9,.07,.28,0,-.7,0);
    ad(hg,gS,cl2,.75,.025,.2,0,-.64,0);
    ad(hg,gS,pl,.14,.06,.1,-.55,-.62,0);
    [-1,1].forEach(function(s){bar(hg,rp,s*.88,0,s*.7,-.67,.012,.012);});
    anims.push(function(t){sw=Math.max(0,sw-.004);var a=.03+sw*.35;hg.rotation.x=Math.sin(t*(1.2+sw*.6))*a;});
    item('f64_hammock',HM.x,.9,HM.z,.65,['ערסל אדום 🌙 בין שני עמודים במרפסת. אפשר לנוח בו ולהסתכל על הכוכבים.','נדנדתם את הערסל חזק. הוא התנדנד וחזר לאט למנוחה.','כרית ירוקה בקצה. מישהו נרדם פה אתמול וחלם על סופגניות.'],function(){sw=1;snd(260,330,.15,'sine');});
    F('hammock','f2_balc');}catch(e){ERR('hammock',e);}
  C.r64force=C.r64force||false;
});
