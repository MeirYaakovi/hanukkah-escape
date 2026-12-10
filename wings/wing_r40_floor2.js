addWing('r40_floor2',function(C){
  /* ריצה 36: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r40force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r40_'+k]=room;C.feats.push('r40:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.r40=true;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r40force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r40games=C.r40games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנת התפירה: "חרוזי החוט" - זוכרים רצף חרוזים וחוזרים עליו */
  variant('f2_work','beadthread',function(box,g){
    head(box,'📿 חרוזי החוט','החרוזים מוצגים לכמה שניות ואז נעלמים. השחילו אותם באותו סדר בעזרת הכפתורים. שלושה סבבים, כל סבב ארוך יותר.');
    var COL=['🔴','🟡','🟢','🔵','🟣'],round=0,seq=[],pos=0,input=false;
    var line=el('div','text-align:center;font-size:30px;min-height:44px;letter-spacing:4px;margin:8px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var pal=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box),pb=[];
    function show(){input=false;pos=0;seq=[];for(var i=0;i<4+round;i++)seq.push(ri(0,4));line.textContent=seq.map(function(c){return COL[c];}).join(' ');info.textContent='סבב '+(round+1)+' מתוך 3. זכרו את הסדר!';
      g.later(hide,1800+round*500);}
    function hide(){input=true;pos=0;line.textContent='◌ '.repeat(seq.length);info.textContent='עכשיו שחילו: '+seq.length+' חרוזים';}
    for(var c=0;c<5;c++)(function(c){var b=el('button',BTN+'width:52px;height:52px;font-size:26px',COL[c],pal);pb.push(b);
      b.onclick=function(){if(g.dead||!input)return;
        if(seq[pos]===c){pos++;C.sfx('pick');snd(400+c*110,0,.08);line.textContent=seq.slice(0,pos).map(function(k){return COL[k];}).join(' ')+' '+'◌ '.repeat(seq.length-pos);
          if(pos>=seq.length){input=false;round++;if(round>=3){info.textContent='החוט מוכן!';C.sfx('ok');g.later(function(){g.win('החרוזים הושחלו.');},300);}else{info.textContent='יפה! הסבב הבא.';g.later(show,700);}}}
        else{input=false;C.sfx('bad');info.textContent='טעות. הרצף יוצג מחדש.';g.later(show,900);}};})(c);
    show();
    g.solve=function(){if(g.dead||g.won)return;if(input){var s2=seq.slice();for(var i=0;i<s2.length;i++)pb[s2[i]].click();}g.later(g.solve,400);};
  });
  /* חדר המשחקים: "זוג לסכום" - בוחרים שני מספרים שסכומם היעד */
  variant('f2_games','pairsum',function(box,g){
    head(box,'➕ זוג לסכום','בחרו שני מספרים מהקלפים שסכומם בדיוק מספר היעד. שלושה סבבים. טעות מערבבת את הקלפים מחדש.');
    var round=0,vals=[],tgt=0,sel=[],bs=[];
    var tg=el('div','text-align:center;font-size:24px;font-weight:bold;color:#ffd77a;margin:6px 0','',box);
    var grid=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:8px 0;max-width:280px;margin-left:auto;margin-right:auto',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function deal(){sel=[];var a=[];while(a.length<8){var v=ri(1,15);if(a.indexOf(v)<0)a.push(v);}vals=a;var i=ri(0,7),j=(i+ri(1,7))%8;tgt=vals[i]+vals[j];
      // ודאו שיש זוג יחיד
      var cnt=0;for(var x=0;x<8;x++)for(var y=x+1;y<8;y++)if(vals[x]+vals[y]===tgt)cnt++;if(cnt!==1)return deal();
      tg.textContent='יעד: '+tgt+'  (סבב '+(round+1)+' מתוך 3)';grid.textContent='';bs=[];
      vals.forEach(function(v,k){var b=el('button',BTN+'width:56px;height:56px;font-size:22px',String(v),grid);bs.push(b);
        b.onclick=function(){if(g.dead||sel.indexOf(k)>=0)return;sel.push(k);b.style.background='rgba(255,215,122,.45)';C.sfx('pick');snd(400+v*30,0,.06);
          if(sel.length===2){var ok=vals[sel[0]]+vals[sel[1]]===tgt;
            if(ok){round++;C.sfx('ok');if(round>=3){info.textContent='מעולה!';g.later(function(){g.win('הסכומים נמצאו.');},300);}else{info.textContent='נכון! הסבב הבא.';g.later(deal,600);}}
            else{C.sfx('bad');info.textContent=vals[sel[0]]+' + '+vals[sel[1]]+' = '+(vals[sel[0]]+vals[sel[1]])+'. לא נכון, מערבבים.';g.later(deal,900);}}};});}
    deal();
    g.solve=function(){var n=0;while(!g.dead&&!g.won&&n++<5){var r0=round;sel=[];for(var x=0;x<8;x++)for(var y=x+1;y<8;y++)if(vals[x]+vals[y]===tgt&&round===r0&&!g.won){bs[x].click();bs[y].click();}if(round>=3)break;}};
  });

  /* ===== חפצים ===== */
  /* חדר הילדים: כדור צעצוע מקפץ */
  try{var b1=gp(10.2,0,-17.2,0),bl=new T.Group(),bz=0;
    ad(b1,gC,sm(0x6a4a8a,.8),.34,.02,.34,0,.01,0);
    b1.add(bl);ad(bl,gS,sm(0xe83a3a,.4),.14,.14,.14,0,0,0);ad(bl,gB,sm(0xfff0d0,.5),.15,.025,.15,0,0,0).rotation.y=.7;ad(bl,gB,sm(0x3a6ae8,.5),.025,.15,.15,0,0,0);
    anims.push(function(t){bz=Math.max(0,bz-.012);var u=Math.abs(Math.sin(t*3.2));bl.position.y=.16+u*(.22+bz*.5);bl.rotation.z=t*2;bl.scale.y=1-(u<.1?(.1-u)*1.2:0);});
    item('f40_ball',10.2,.3,-17.2,.5,['כדור צעצוע אדום ⚽ קופץ על השטיח.','בום-בום-בום. הוא לא מתעייף לעולם.','הכדור קופץ גבוה יותר אחרי שמקישים עליו.'],function(){bz=1;snd(300,500,.08,'triangle');});
    F('ball','f2_nurs');}catch(e){}
  /* ספרייה: מנורת שולחן ירוקה על שולחן צד */
  try{var l1=gp(10.9,0,-21.9,0),lg,lon=true,lp=0;
    ad(l1,gB,sm(0x5a3a1c,.7),.5,.55,.4,0,.275,0);
    ad(l1,gC,sm(0xb89a3a,.4,.7),.1,.02,.1,0,.57,0);ad(l1,gC,sm(0xb89a3a,.4,.7),.015,.18,.015,0,.75,0);
    ad(l1,gS,sm(0x1e6a3a,.5),.14,.07,.09,0,.95,0);
    lg=ad(l1,gS,new T.MeshBasicMaterial({color:0xffe8a0,transparent:true,opacity:.35,depthWrite:false}),.15,.06,.1,0,.9,0);
    anims.push(function(t){lp=Math.max(0,lp-.02);lg.material.opacity=lon?.3+Math.sin(t*3)*.05+lp*.2:0;});
    item('f40_bankerlamp',10.9,.8,-21.9,.5,['מנורת שולחן ירוקה 💡 כמו במשרדים של פעם.','הלחיצה כיבתה את המנורה.','האור חזר. אפשר לקרוא עוד פרק.'],function(){lon=!lon;lp=1;snd(lon?700:400,0,.06,'square');});
    F('bankerlamp','f2_lib');}catch(e){}
  /* מרפסת: קן ציפורים עם גוזלים */
  try{var n1=gp(-10.4,0,-33.2,0),ch=[],nf=0;
    ad(n1,gC,sm(0x5a4a3a,.9),.08,.7,.08,0,.35,0);
    ad(n1,gC,sm(0x7a5a2a,.95),.22,.06,.22,0,.72,0);ad(n1,gC,sm(0x6a4a20,.95),.2,.03,.2,0,.76,0);
    for(var q=0;q<3;q++){var h=new T.Group();h.position.set(Math.cos(q*2.1)*.07,.8,Math.sin(q*2.1)*.07);ad(h,gS,sm(0xe8c070,.9),.045,.05,.045,0,0,0);var bk=ad(h,gB,sm(0xff9a20,.6),.03,.015,.03,0,.045,.03);n1.add(h);ch.push({h:h,bk:bk});}
    anims.push(function(t){nf=Math.max(0,nf-.012);for(var i=0;i<3;i++){var o=Math.max(0,Math.sin(t*2.2+i*2))*(.7+nf);ch[i].bk.scale.set(.03,.015+o*.03,.03);ch[i].h.position.y=.8+o*.015;}});
    item('f40_nest',-10.4,.8,-33.2,.6,['קן ציפורים 🪺 עם שלושה גוזלים רעבים.','ציוץ! הגוזלים פותחים מקור וממתינים לאמא.','אל תאכילו אותם סופגניות. הם רוצים תולעים.'],function(){nf=1;snd(1500,1800,.06,'sine');snd(1300,1600,.06,'sine');});
    F('nest','f2_balc');}catch(e){}
  /* חדר המשחקים: כדור דיסקו תלוי */
  try{var d1=gp(7.6,0,-32.2,0),db=new T.Group(),dv=0,dsp=[];
    ad(d1,gC,sm(0x555560,.5,.6),.006,.3,.006,0,2.95,0);
    d1.add(db);db.position.set(0,2.65,0);
    var dm=new T.MeshStandardMaterial({color:0xcfd8e8,roughness:.15,metalness:.9,emissive:0x303848});
    ad(db,new T.IcosahedronGeometry(1,1),dm,.2,.2,.2,0,0,0);
    for(var k2=0;k2<4;k2++){dsp.push(ad(db,gS,new T.MeshBasicMaterial({color:[0xff6080,0x60c0ff,0xffe060,0x80ff90][k2],transparent:true,opacity:.0,depthWrite:false}),.03,.03,.03,0,0,0));}
    anims.push(function(t){dv=Math.max(0,dv-.01);db.rotation.y=t*(.8+dv*4);for(var i=0;i<4;i++){var a=t*2+i*1.57,r=.28+Math.sin(t*3+i)*.04;dsp[i].position.set(Math.cos(a)*r,Math.sin(a*1.3)*.1,Math.sin(a)*r);dsp[i].material.opacity=.4+Math.sin(t*5+i*2)*.3;}});
    item('f40_discoball',7.6,2.65,-32.2,.7,['כדור דיסקו 🪩 מנצנץ מהתקרה.','הוא מפזר נקודות אור בכל החדר. מי רוצה לרקוד?','הכדור מסתובב מהר יותר ויותר!'],function(){dv=1;snd(800,1200,.08,'triangle');});
    F('discoball','f2_games');}catch(e){}
});
