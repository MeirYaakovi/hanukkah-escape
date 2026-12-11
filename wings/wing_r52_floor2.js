addWing('r52_floor2',function(C){
  /* ריצה 51: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r52force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r52_'+k]=room;C.feats.push('r52:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r52=1;C.scene.add(root);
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
      if(old&&!C.r52force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR52=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r52games=C.r52games||{};C.r52games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המשחקים: "שמש וירח" - ריבוע 4x4: בכל שורה ועמודה שתי שמשות ושני ירחים, ואף פעם לא שלושה זהים ברצף */
  variant('f2_games','sunmoon',function(box,g){
    head(box,'☀️ שמש וירח','מלאו את הלוח: בכל שורה ובכל עמודה בדיוק שתי שמשות ושני ירחים, ולעולם לא שלושה זהים ברצף. לחיצה מחליפה בין שמש, ירח וריק. משבצות עם רקע בהיר קבועות.');
    var N=4,cells=[],val=[],lock=[],sol=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:5px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function okLine(a){for(var i=0;i<N-2;i++)if(a[i]&&a[i]===a[i+1]&&a[i]===a[i+2])return false;return true;}
    function line(a,i,vert){var r=[];for(var k=0;k<N;k++)r.push(vert?a[k*N+i]:a[i*N+k]);return r;}
    function gen(){var a=[],res=[];(function rec(p){if(res.length>40)return;if(p===16){res.push(a.slice());return;}
        var o=[1,2];if(Math.random()<.5)o=[2,1];
        o.forEach(function(v){a[p]=v;var r=Math.floor(p/N),c=p%N,ok=true,row=line(a,r,false).filter(Boolean),col=line(a,c,true).filter(Boolean);
          if(row.filter(function(x){return x===v;}).length>2||col.filter(function(x){return x===v;}).length>2)ok=false;
          if(ok&&c>=2&&a[p-1]===v&&a[p-2]===v)ok=false;if(ok&&r>=2&&a[p-N]===v&&a[p-2*N]===v)ok=false;
          if(ok)rec(p+1);a[p]=0;});})(0);return res[ri(0,res.length-1)];}
    function paint(i){var b=cells[i];b.textContent=val[i]===1?'☀️':val[i]===2?'🌙':'';b.style.background=lock[i]?'rgba(255,233,176,.3)':'rgba(255,255,255,.1)';}
    function valid(){for(var i=0;i<N;i++){var r=line(val,i,false),c=line(val,i,true);
        if(r.indexOf(0)>=0||c.indexOf(0)>=0)return false;
        if(r.filter(function(x){return x===1;}).length!==2||c.filter(function(x){return x===1;}).length!==2)return false;
        if(!okLine(r)||!okLine(c))return false;}return true;}
    function chk(){if(g.dead)return;if(valid()){C.sfx('ok');info.textContent='הלוח מאוזן!';g.later(function(){g.win('השמש והירח התאזנו.');},400);}else info.textContent='';}
    sol=gen();var order=[];for(var q=0;q<16;q++)order.push(q);order.sort(function(){return Math.random()-.5;});
    for(var i=0;i<16;i++){val.push(0);lock.push(false);}
    order.slice(0,6).forEach(function(i){val[i]=sol[i];lock[i]=true;});
    for(var i2=0;i2<16;i2++)(function(i){var b=el('button',BTN+'width:58px;height:58px;font-size:28px','',grid);cells.push(b);
      b.onclick=function(){if(g.dead||lock[i])return;val[i]=(val[i]+1)%3;paint(i);snd(val[i]===1?600:420,0,.05,'triangle');chk();};})(i2);
    for(var i3=0;i3<16;i3++)paint(i3);
    g.solve=function(){for(var i=0;i<16;i++){val[i]=sol[i];paint(i);}chk();};
  });
  /* חדר הילדים: "ארבע ברצף" - ארבע ברצף על לוח 5x4 נגד הדובון */
  variant('f2_nurs','teddyfour',function(box,g){
    head(box,'🧸 ארבע ברצף נגד הדובון','בתורכם הפילו אסימון 🟡 לעמודה. הראשון שמחבר ארבעה ברצף, לרוחב, לאורך או באלכסון, מנצח. הדובון 🟤 משחק מיד אחריכם.');
    var CO=5,RO=4,b,over;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var pad=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;direction:ltr',null,box),bt=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:6px 0 8px;direction:ltr',null,box),cells=[];
    for(var c=0;c<CO;c++)(function(c){var x=el('button',BTN+'width:52px;height:48px;font-size:22px','⬇️',pad);bt.push(x);x.onclick=function(){mine(c);};})(c);
    for(var i=0;i<CO*RO;i++)cells.push(el('div','width:52px;height:52px;border-radius:50%;background:rgba(60,100,180,.35);display:flex;align-items:center;justify-content:center;font-size:30px',null,grid));
    function paint(){for(var i=0;i<CO*RO;i++)cells[i].textContent=b[i]===1?'🟡':b[i]===2?'🟤':'';}
    function drop(c,p){for(var r=RO-1;r>=0;r--)if(!b[r*CO+c]){b[r*CO+c]=p;return r*CO+c;}return -1;}
    function win4(p){var D=[[1,0],[0,1],[1,1],[1,-1]];for(var r=0;r<RO;r++)for(var c=0;c<CO;c++)for(var d=0;d<4;d++){var k,ok=true;for(k=0;k<4;k++){var rr=r+D[d][1]*k,cc=c+D[d][0]*k;if(rr<0||rr>=RO||cc<0||cc>=CO||b[rr*CO+cc]!==p){ok=false;break;}}if(ok)return true;}return false;}
    function can(c){return !b[c];}
    function fresh(){b=[];for(var i=0;i<CO*RO;i++)b.push(0);over=false;paint();info.textContent='תורכם.';}
    function bear(){var cs=[],c,i,w=-1;for(c=0;c<CO;c++)if(can(c))cs.push(c);if(!cs.length)return -1;
      for(i=0;i<cs.length;i++){var s=drop(cs[i],2),ok=win4(2);b[s]=0;if(ok)return cs[i];}
      if(Math.random()<.7)for(i=0;i<cs.length;i++){var s2=drop(cs[i],1),ok2=win4(1);b[s2]=0;if(ok2)return cs[i];}
      return cs[Math.floor(Math.random()*cs.length)];}
    function full(){for(var c=0;c<CO;c++)if(can(c))return false;return true;}
    function mine(c){if(g.dead||over||!can(c))return;drop(c,1);paint();C.sfx('pick');
      if(win4(1)){over=true;info.textContent='ניצחתם את הדובון!';snd(600,900,.15);g.later(function(){g.win('הדובון הובס.');},450);return;}
      if(full()){over=true;info.textContent='תיקו. מתחילים מחדש...';g.later(fresh,1000);return;}
      over=true;g.later(function(){var d=bear();if(d>=0)drop(d,2);paint();over=false;
        if(win4(2)){over=true;info.textContent='הדובון ניצח. מתחילים מחדש...';C.sfx('bad');g.later(fresh,1200);}
        else if(full()){over=true;info.textContent='תיקו. מתחילים מחדש...';g.later(fresh,1000);}
        else info.textContent='תורכם.';},420);}
    fresh();
    g.solve=function(){b=[];for(var i=0;i<CO*RO;i++)b.push(0);over=false;b[15]=1;b[10]=1;b[5]=1;b[19]=2;b[18]=2;paint();mine(0);};
  });

  /* ===== חפצים ===== */
  var brass=sm(0xc8a040,.35,.7);
  /* חדר האמבטיה: משקל אמבטיה עם מחוג */
  try{var p1=gp(-8.6,0,-23.4,.4),pn=new T.Group(),pv=0;
    ad(p1,gB,sm(0xe8eef2,.3),.4,.04,.3,0,.03,0);ad(p1,gB,sm(0x9aa8b4,.5),.34,.005,.24,0,.055,0);
    ad(p1,gC,sm(0x222a30,.4),.07,.006,.07,0,.06,-.06);
    p1.add(pn);pn.position.set(0,.065,-.06);ad(pn,gB,sm(0xcc2222,.4),.004,.002,.06,0,0,.03);
    for(var k=0;k<2;k++)ad(p1,gB,sm(0x8a98a4,.5),.06,.003,.1,-.09+k*.18,.057,.07);
    anims.push(function(t){pv=Math.max(0,pv-.006);pn.rotation.y=Math.sin(t*.7)*.5+Math.sin(t*9)*pv*.9;});
    item('f52_scale',-8.6,.2,-23.4,.6,['משקל אמבטיה ⚖️ המחוג האדום מתנדנד אנה ואנה ולא מחליט.','המחוג רועד קצת. כנראה שהמשקל שומר לעצמו את המספר.','אף אחד לא מסכים להודות כמה הוא שוקל.'],function(){pv=1;snd(300,420,.1,'triangle');});
    F('scale','f2_bath');}catch(e){}
  /* חדר המוזיקה: כוסות נגינה עם מים */
  try{var q1=gp(7.3,0,-26.95,0),wt=[],wv=0,wm=sm(0x3a7ad0,.2,0,0x0a2a50),gl=new T.MeshStandardMaterial({color:0xcfe6f2,roughness:.1,transparent:true,opacity:.4,depthWrite:false});
    ad(q1,gB,sm(0x5a3a22,.8),.8,.04,.3,0,.8,0);ad(q1,gB,sm(0x5a3a22,.8),.04,.8,.3,-.36,.4,0);ad(q1,gB,sm(0x5a3a22,.8),.04,.8,.3,.36,.4,0);
    for(var i2=0;i2<5;i2++){var lv=.025+i2*.016;ad(q1,gC,gl,.055,.09,.055,-.28+i2*.14,.87,0);
      wt.push(ad(q1,gC,wm,.05,lv,.05,-.28+i2*.14,.826+lv/2,0));}
    anims.push(function(t){wv=Math.max(0,wv-.008);for(var k=0;k<5;k++){var u=Math.max(0,Math.sin(t*4-k*.9))*wv;wt[k].scale.x=wt[k].scale.z=.05+u*.008;wt[k].position.y=.826+wt[k].scale.y/2+u*.006;}});
    item('f52_glasses',7.3,.9,-26.95,.8,['חמש כוסות מים בגבהים שונים 🥛 כל אחת שרה צליל אחר כשמעבירים אצבע.','כוס אחת מצלצלת גבוה מדי. כנראה היא מתלהבת.','זה כלי נגינה מלא מים. בטוח שזה יותר טוב מחליל.'],function(){wv=1;var f=[392,440,494,587,659];f.forEach(function(q,i){setTimeout(function(){snd(q,0,.18,'sine');},i*110);});});
    F('glasses','f2_music');}catch(e){}
  /* הסדנה: מונה מכני עם גלילי ספרות מסתובבים */
  try{var r1=gp(-7.8,0,-26.75,0),dr=[],cv=0;
    ad(r1,gB,sm(0x3a3a40,.5,.4),.5,.14,.2,0,.9,0);ad(r1,gC,sm(0x5a3a22,.8),.18,.85,.18,0,.42,0);
    var dm=sm(0xeee6c8,.6,0,0x1a1810);
    for(var i3=0;i3<4;i3++){var cy=ad(r1,gC,dm,.07,.08,.07,-.15+i3*.1,.98,.04);cy.rotation.z=PI/2;dr.push(cy);ad(r1,gB,sm(0x111111,.5),.005,.1,.002,-.1+i3*.1,.98,.1);}
    ad(r1,gS,sm(0xcc2222,.4),.025,.025,.025,.27,.96,.0);
    anims.push(function(t){cv=Math.max(0,cv-.008);var s=t*(.6+cv*3);dr[3].rotation.x=s*2;dr[2].rotation.x=Math.floor(s/PI)*(PI/5);dr[1].rotation.x=Math.floor(s/(PI*5))*(PI/5);dr[0].rotation.x=Math.floor(s/(PI*25))*(PI/5);});
    item('f52_counter',-7.8,.95,-26.75,.7,['מונה מכני 🔢 הגליל האחרון מסתובב בלי הפסקה והאחרים מתקדמים לאט.','הוא סופר משהו. אף אחד לא זוכר מה.','כשהוא יגיע לאפס אפס אפס אפס, כנראה יקרה משהו מרשים.'],function(){cv=1;snd(800,0,.04,'square');});
    F('counter','f2_work');}catch(e){}
  /* הגלריה: מעמד מטריות עם מטריה שנפתחת ונסגרת */
  try{var u1=gp(2.3,0,-22.2,0),ub=new T.Group(),uv=0;
    ad(u1,gC,sm(0x3a3a40,.5,.5),.15,.6,.15,0,.3,0);ad(u1,gC,sm(0x15151a,.5),.12,.01,.12,0,.6,0);
    u1.add(ub);ub.position.set(0,.55,0);
    ad(ub,gC,sm(0x6a4a2a,.7),.012,.8,.012,0,.4,0);ad(ub,gS,brass,.02,.02,.02,0,.02,0);
    var can2=ad(ub,gK,sm(0x8a1a2a,.8,0,0x180408),.4,.18,.4,0,.9,0);ad(ub,gS,brass,.015,.015,.015,0,1.0,0);
    anims.push(function(t){uv=Math.max(0,uv-.008);var o=.5+.5*Math.sin(t*(.6+uv*2));can2.scale.x=can2.scale.z=.1+o*.3;can2.scale.y=.3-o*.12;can2.position.y=.82+o*.06;});
    item('f52_umbrella',2.3,.8,-22.2,.7,['מטריה אדומה ☂️ נפתחת ונסגרת לאט במעמד המטריות.','אי אפשר לפתוח מטריה בתוך הבית. היא לא יודעת.','המעמד מחזיק גם מטריות שאבדו לפני דורות.'],function(){uv=1;snd(520,660,.1,'triangle');});
    F('umbrella','f2_hall');}catch(e){}
});
