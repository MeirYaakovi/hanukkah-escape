addWing('r59_floor2',function(C){
  /* ריצה 51: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r59force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r59_'+k]=room;C.feats.push('r59:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r59=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r59force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR59=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r59games=C.r59games||{};C.r59games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המשחקים: "סודוקו קטן" 4x4 עם ריבועי 2x2 */
  variant('f2_games','sudoku4',function(box,g){
    head(box,'🔢 סודוקו קטן','מלאו את הלוח במספרים 1 עד 4: בכל שורה, בכל עמודה ובכל ריבוע 2x2 מופיע כל מספר פעם אחת בדיוק. לחיצה מחליפה מספר. משבצות בהירות קבועות.');
    var N=4,cells=[],val=[],lock=[],sol=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function shuf(a){return a.sort(function(){return Math.random()-.5;});}
    function gen(){var d=shuf([1,2,3,4]),rs=shuf([0,1]).concat(shuf([2,3])),cs=shuf([0,1]).concat(shuf([2,3]));
      if(Math.random()<.5)rs=rs.slice(2).concat(rs.slice(0,2));if(Math.random()<.5)cs=cs.slice(2).concat(cs.slice(0,2));
      var a=[];for(var r=0;r<4;r++)for(var c=0;c<4;c++){var R=rs[r],C2=cs[c];a.push(d[(2*(R%2)+Math.floor(R/2)+C2)%4]);}return a;}
    function paint(i){var b=cells[i],r=Math.floor(i/4),c=i%4;b.textContent=val[i]||'';b.style.background=lock[i]?'rgba(255,233,176,.3)':'rgba(255,255,255,.1)';
      b.style.marginLeft=c===1?'6px':'0';b.style.marginTop=r===2?'6px':'0';}
    function set(a){return a.slice().sort().join('')==='1234';}
    function valid(){for(var i=0;i<4;i++){var r=[],c=[],q=[];for(var k=0;k<4;k++){r.push(val[i*4+k]);c.push(val[k*4+i]);}
        var br=Math.floor(i/2)*2,bc=(i%2)*2;for(var y=0;y<2;y++)for(var x=0;x<2;x++)q.push(val[(br+y)*4+bc+x]);
        if(!set(r)||!set(c)||!set(q))return false;}return true;}
    function chk(){if(g.dead)return;if(valid()){C.sfx('ok');info.textContent='הלוח מלא ונכון!';g.later(function(){g.win('הסודוקו נפתר.');},400);}else info.textContent='';}
    sol=gen();var order=[];for(var q=0;q<16;q++)order.push(q);shuf(order);
    for(var i=0;i<16;i++){val.push(0);lock.push(false);}
    order.slice(0,6).forEach(function(i){val[i]=sol[i];lock[i]=true;});
    for(var i2=0;i2<16;i2++)(function(i){var b=el('button',BTN+'width:58px;height:58px;font-size:26px;font-weight:bold','',grid);cells.push(b);
      b.onclick=function(){if(g.dead||lock[i])return;val[i]=(val[i]+1)%5;paint(i);snd(300+val[i]*90,0,.05,'triangle');chk();};})(i2);
    for(var i3=0;i3<16;i3++)paint(i3);
    g.solve=function(){for(var i=0;i<16;i++){val[i]=sol[i];paint(i);}chk();};
  });
  /* ספריית העיון: "מנעול הצבעים" - ניחוש קוד של ארבעה צבעים שונים */
  variant('f2_lib','colorlock',function(box,g){
    head(box,'🔐 מנעול הצבעים','בארון הנעול קוד של ארבעה צבעים שונים. בחרו ארבעה והקישו בדיקה. ● פירושו צבע נכון במקום נכון, ○ צבע נכון במקום אחר. אפשר לנסות בלי הגבלה.');
    var COL=['🔴','🟢','🔵','🟡','🟣'],sec=[],gs=[0,0,0,0],slots=[],hist;
    var pool=[0,1,2,3,4];pool.sort(function(){return Math.random()-.5;});sec=pool.slice(0,4);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:28px','',row);slots.push(b);b.textContent=COL[0];
      b.onclick=function(){if(g.dead)return;gs[i]=(gs[i]+1)%5;b.textContent=COL[gs[i]];snd(380+gs[i]*60,0,.05,'triangle');};})(i);
    var go=el('button',BTN+'display:block;margin:6px auto;padding:0 22px;font-weight:bold','בדיקה',box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    hist=el('div','max-height:150px;overflow:auto;direction:ltr;text-align:center;font-size:20px;line-height:1.5',null,box);
    function test(){if(g.dead)return;var ex=0,co=0,i,j;for(i=0;i<4;i++){if(gs[i]===sec[i])ex++;else if(sec.indexOf(gs[i])>=0)co++;}
      var s=gs.map(function(c){return COL[c];}).join('')+'  ',k='';for(i=0;i<ex;i++)k+='●';for(j=0;j<co;j++)k+='○';
      var ln=el('div','',s+(k||'-'),hist);hist.scrollTop=hist.scrollHeight;
      if(ex===4){C.sfx('ok');info.textContent='המנעול נפתח!';g.later(function(){g.win('הקוד נפרץ.');},400);}else{snd(240,0,.08,'square');info.textContent='ניסיון '+hist.childNodes.length;}}
    go.onclick=test;
    g.solve=function(){for(var i=0;i<4;i++){gs[i]=sec[i];slots[i].textContent=COL[sec[i]];}test();};
  });

  /* ===== חפצים ===== */
  var brass=sm(0xc8a040,.35,.7);
  /* חדר המוזיקה: גרמופון עם תקליט מסתובב */
  try{var g1=gp(10.6,0,-29.4,-.6),rc,ta=new T.Group(),gv=0,gph=0;
    ad(g1,gB,sm(0x5a3a22,.6),.5,.7,.45,0,.35,0);ad(g1,gB,sm(0x3a2412,.6),.46,.03,.41,0,.715,0);
    rc=ad(g1,gC,sm(0x0a0a0c,.3,.2),.19,.012,.19,0,.74,0);ad(rc,gC,sm(0xcc2222,.5),.3,1.4,.3,0,0,0);
    g1.add(ta);ta.position.set(.18,.76,-.15);ad(ta,gB,brass,.01,.01,.2,0,0,.1);
    ad(g1,gC,brass,.015,.35,.015,-.17,.9,-.15);var hn2=ad(g1,gK,brass,.25,.3,.25,-.17,1.2,-.15);hn2.rotation.z=PI;hn2.rotation.x=-.3;
    anims.push(function(t){gv=Math.max(0,gv-.006);gph+=.03*(1+gv*5);rc.rotation.y=gph;ta.rotation.y=.5+Math.sin(t*.5)*.03;});
    item('f59_gramophone',10.6,.7,-29.4,.7,['גרמופון 🎶 התקליט מסתובב והחצוצרה שרה שקט מהעבר.','הוא מנגן שיר ישן שאף אחד לא מכיר. כולם מזמזמים בכל זאת.','צריך להאכיל אותו בהחלפה של מחט. הוא מרגיש מוזנח.'],function(){gv=1;[392,330,392,523].forEach(function(q,i){setTimeout(function(){snd(q,0,.2,'triangle');},i*160);});});
    F('gramophone','f2_music');}catch(e){}
  /* המרפסת: עץ בונסאי עם עלים נושרים */
  try{var b1=gp(-10.3,0,-33.1,0),bl=[],bv=0,pe=[];
    ad(b1,gB,sm(0x5a3a22,.8),.5,.05,.3,0,.75,0);ad(b1,gB,sm(0x5a3a22,.8),.04,.75,.04,-.2,.37,0);ad(b1,gB,sm(0x5a3a22,.8),.04,.75,.04,.2,.37,0);
    ad(b1,gC,sm(0x6a4a3a,.8),.12,.08,.12,0,.82,0);ad(b1,gC,sm(0x3a2a1a,.9),.1,.01,.1,0,.865,0);
    var bk=sm(0x4a3220,.9),lf=sm(0x3f7a35,.8);
    var tr=ad(b1,gC,bk,.015,.2,.015,0,.96,0);tr.rotation.z=.3;var cn=new T.Group();b1.add(cn);cn.position.set(.04,1.05,0);
    [[0,.08,0,.1],[-.09,.03,.03,.07],[.08,.02,-.03,.07],[0,0,.07,.06]].forEach(function(q){bl.push(ad(cn,gS,lf,q[3],q[3]*.8,q[3],q[0],q[1],q[2]));});
    var pm=sm(0xf0a0c0,.7);for(var i4=0;i4<3;i4++)pe.push(ad(b1,gS,pm,.01,.004,.01,0,1,0));
    anims.push(function(t){bv=Math.max(0,bv-.005);cn.rotation.z=Math.sin(t*1.1)*(.03+bv*.12);for(var k=0;k<3;k++){var u=((t*.18+k*.33)%1);pe[k].position.set(Math.sin(t*1.3+k*2)*.1+(k-1)*.07,1.1-u*.33,Math.cos(t+k)*.08);pe[k].rotation.z=t*2+k;}});
    item('f59_bonsai',-10.3,.9,-33.1,.7,['בונסאי 🌳 עץ קטן ועתיק. כל כמה שניות נושר ממנו עלה ורוד.','העץ הזה מבוגר ממך, ובגובה של חתול.','הגנן מגזם אותו בקפידה במספריים של שעון.'],function(){bv=1;snd(700,880,.15,'sine');});
    F('bonsai','f2_balc');}catch(e){}
  /* ספריית העיון: מכונת כתיבה עם מקשים קופצים */
  try{var w1=gp(10.7,0,-22.6,-.7),wk=[],wc,wv2=0;
    ad(w1,gB,sm(0x5a3a22,.7),.7,.04,.5,0,.72,0);ad(w1,gB,sm(0x5a3a22,.8),.05,.72,.05,-.3,.36,-.2);ad(w1,gB,sm(0x5a3a22,.8),.05,.72,.05,.3,.36,-.2);ad(w1,gB,sm(0x5a3a22,.8),.05,.72,.05,-.3,.36,.2);ad(w1,gB,sm(0x5a3a22,.8),.05,.72,.05,.3,.36,.2);
    ad(w1,gB,sm(0x1a1a20,.4,.4),.36,.1,.3,0,.79,0);ad(w1,gB,sm(0x1a1a20,.4,.4),.36,.06,.1,0,.84,.12);
    wc=new T.Group();w1.add(wc);wc.position.set(0,.88,-.04);ad(wc,gC,sm(0x15151a,.5),.012,.36,.012,0,0,0).rotation.z=PI/2;
    ad(wc,gB,sm(0xf4f0e0,.8),.2,.1,.004,0,.07,-.04);
    var km=sm(0xdadada,.4);for(var i5=0;i5<4;i5++)wk.push(ad(w1,gC,km,.016,.012,.016,-.09+i5*.06,.85,.14));
    anims.push(function(t){wv2=Math.max(0,wv2-.006);var sp=.6+wv2*3,f=Math.floor(t*sp*4)%4;for(var k=0;k<4;k++){wk[k].position.y=.85+(k===f?.012:0);}wc.position.x=-.05+((t*sp*.25)%1)*.1;});
    item('f59_typewriter',10.7,.85,-22.6,.7,['מכונת כתיבה ⌨️ המקשים קופצים והנייר בולע שורה אחרי שורה.','בדף כתוב רק "ל" ושלושה כתמי דיו.','היא מתעקשת לצלצל בסוף כל שורה, גם כשאף אחד לא כותב.'],function(){wv2=1;[900,900,900,1200].forEach(function(q,i){setTimeout(function(){snd(q,0,.03,'square');},i*90);});});
    F('typewriter','f2_lib');}catch(e){}
});
