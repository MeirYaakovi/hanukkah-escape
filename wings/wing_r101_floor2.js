addWing('r101_floor2',function(C){
  /* ריצה 74: קומה שנייה. שני משחקי חדר (צביעת האריחים באמבטיה, כוכבי הלוח במרפסת) וארבעה חפצים (דקל בגלריה, מכונת טפרים בחדר המשחקים, גיגית פח באמבטיה, קערת צלילים בחדר המוזיקה). CASTLE.r101force=true כופה משחקים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  /* מיקומים (x,z מקומיים של הקומה) */
  var PLX=2.35,PLZ=-33.1, CLX=7.3,CLZ=-33.4, TBX=-5.9,TBZ=-25.0, SBX=7.2,SBZ=-29.4;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r101_'+k]=room;C.feats.push('r101:floor2-'+k);}
  var SM={};function sm(h,r,m,o,tr){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0)+'_'+(tr||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0,transparent:!!tr,opacity:tr||1,depthWrite:!tr}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8),gK=new T.ConeGeometry(1,1,10),gR=new T.RingGeometry(.9,1,24);
  var gBowl=new T.SphereGeometry(1,16,8,0,PI*2,PI*.5,PI*.5);
  var ST=[];
  function ad(p,g,m,sx,sy,sz,x,y,z,mv){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);if(!mv)ST.push(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r101=1;C.scene.add(root);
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
      if(old&&!C.r101force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR101=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r101games=C.r101games||{};C.r101games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר האמבטיה: צביעת האריחים. ממלאים את כל הקיר בצבע אחד, החל מהפינה, בתוך מספר מהלכים */
  variant('f2_bath','floodtiles',function(box,g){
    head(box,'🧱 צביעת האריחים','הצבע מתחיל מהפינה הימנית העליונה. כל לחיצה על צבע צובעת את כל האריחים המחוברים לפינה. כסו את כל הקיר בצבע אחד לפני שנגמרים המהלכים.');
    var N=6,K=4,COL=['#2f8fd0','#e8c13a','#d0503e','#4aa56a'],SYM=['●','▲','■','◆'],b,limit,used=0,plan,cells=[],btns=[],i;
    function flood(a,c){var o=a[0];if(o===c)return;var st=[0];a[0]=c;var seen={0:1};
      while(st.length){var q=st.pop(),x=q%N,y=(q/N)|0,nb=[];if(x>0)nb.push(q-1);if(x<N-1)nb.push(q+1);if(y>0)nb.push(q-N);if(y<N-1)nb.push(q+N);
        for(var j=0;j<nb.length;j++){var n=nb[j];if(!seen[n]&&a[n]===o){seen[n]=1;a[n]=c;st.push(n);}}}}
    function one(a){for(var j=1;j<a.length;j++)if(a[j]!==a[0])return false;return true;}
    function reg(a){var st=[0],seen={0:1},n=1,col=a[0];while(st.length){var q=st.pop(),x=q%N,y=(q/N)|0,nb=[];if(x>0)nb.push(q-1);if(x<N-1)nb.push(q+1);if(y>0)nb.push(q-N);if(y<N-1)nb.push(q+N);for(var j=0;j<nb.length;j++){var m=nb[j];if(!seen[m]&&a[m]===col){seen[m]=1;n++;st.push(m);}}}return n;}
    function greedy(a){var w=a.slice(),mv=[];var guard=0;while(!one(w)&&guard++<60){var best=-1,bs=-1;
        for(var c=0;c<K;c++){if(c===w[0])continue;var t=w.slice();flood(t,c);var n=reg(t);if(n>bs){bs=n;best=c;}}
        flood(w,best);mv.push(best);}return mv;}
    do{b=[];for(i=0;i<N*N;i++)b.push(ri(0,K-1));plan=greedy(b);}while(plan.length<6);
    limit=plan.length+3;
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat('+N+',40px);gap:2px;justify-content:center;margin:8px auto;direction:ltr;background:#d8d4c8;padding:3px;border-radius:6px;width:fit-content',null,box);
    for(i=0;i<N*N;i++)cells.push(el('div','width:40px;height:40px;border-radius:3px;color:rgba(255,255,255,.75);font-size:18px;line-height:40px;text-align:center',null,grid));
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function draw(){for(var j=0;j<N*N;j++){cells[j].style.background=COL[b[j]];cells[j].textContent=SYM[b[j]];}
      if(one(b)&&!g.dead){C.sfx('ok');info.textContent='כל הקיר באותו צבע!';g.later(function(){g.win('האריחים נצבעו.');},450);}
      else if(used>=limit){info.textContent='נגמרו המהלכים. מתחילים מחדש.';g.later(reset,900);}
      else info.textContent='מהלכים: '+used+' מתוך '+limit;}
    var b0=b.slice();
    function reset(){b=b0.slice();used=0;draw();}
    function press(c){if(g.dead||used>=limit||c===b[0])return;flood(b,c);used++;snd(300+c*90,0,.05,'triangle');draw();}
    for(i=0;i<K;i++)(function(c){var x=el('button',BTN+'width:56px;height:56px;background:'+COL[c]+';font-size:24px;color:#fff',SYM[c],row);x.onclick=function(){press(c);};btns.push(x);})(i);
    draw();
    g.solve=function(){b=b0.slice();used=0;var p=greedy(b);for(var j=0;j<p.length&&!one(b);j++)press(p[j]);};
  });
  /* המרפסת: כוכבי הלוח. קפיצות על משולש של 15 חורים עד שנשאר כוכב אחד */
  variant('f2_balc','starpegs',function(box,g){
    head(box,'⭐ כוכבי הלוח','משולש של חמישה טורים וחור ריק אחד. כוכב קופץ מעל כוכב סמוך אל חור ריק מאחוריו, והכוכב שקפצו מעליו נעלם. השאירו כוכב אחד בלבד.');
    var R=5,n=15,idx=[],pos={},i,r,c;
    for(r=0;r<R;r++){for(c=0;c<=r;c++){pos[r+','+c]=idx.length;idx.push([r,c]);}}
    var D=[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1]],J=[];
    idx.forEach(function(p,a){D.forEach(function(d){var m=pos[(p[0]+d[0])+','+(p[1]+d[1])],t=pos[(p[0]+2*d[0])+','+(p[1]+2*d[1])];if(m!=null&&t!=null)J.push([a,m,t]);});});
    function cnt(s){var k=0;for(var j=0;j<n;j++)if(s>>j&1)k++;return k;}
    var seenBad={};function dfs(s,path){if(cnt(s)===1)return true;if(seenBad[s])return false;
      for(var j=0;j<J.length;j++){var m=J[j];if((s>>m[0]&1)&&(s>>m[1]&1)&&!(s>>m[2]&1)){var t=s&~(1<<m[0])&~(1<<m[1])|(1<<m[2]);path.push(m);if(dfs(t,path))return true;path.pop();}}
      seenBad[s]=1;return false;}
    var starts=[0,1,3,4,5],hole=starts[ri(0,starts.length-1)],sol=[];
    var full=(1<<n)-1;if(!dfs(full&~(1<<hole),sol)){hole=0;sol=[];seenBad={};dfs(full&~1,sol);}
    var st=full&~(1<<hole),hist=[],sel=-1,btn=[];
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var tri=el('div','margin:6px auto;width:fit-content;direction:ltr',null,box);
    for(r=0;r<R;r++){var rw=el('div','display:flex;justify-content:center;gap:6px;margin-bottom:6px',null,tri);for(c=0;c<=r;c++)(function(q){var x=el('button',BTN+'width:48px;height:48px;border-radius:24px;font-size:26px;line-height:40px',null,rw);btn[q]=x;x.onclick=function(){tap(q);};})(pos[r+','+c]);}
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
    var bu=el('button',BTN+'padding:0 14px;font-size:15px','↩ בטל מהלך',row),br=el('button',BTN+'padding:0 14px;font-size:15px','↻ מההתחלה',row);
    function draw(){for(var j=0;j<n;j++){var on=st>>j&1;btn[j].textContent=on?'⭐':'';btn[j].style.background=j===sel?'rgba(255,214,90,.5)':(on?'rgba(255,255,255,.14)':'rgba(0,0,0,.35)');}
      var k=cnt(st);if(k===1&&!g.dead){C.sfx('ok');info.textContent='נשאר כוכב אחד!';g.later(function(){g.win('נשאר כוכב אחד.');},450);return;}
      var any=J.some(function(m){return (st>>m[0]&1)&&(st>>m[1]&1)&&!(st>>m[2]&1);});
      info.textContent=any?'כוכבים על הלוח: '+k:'אין עוד קפיצות. בטלו מהלך או התחילו מחדש.';}
    function tap(q){if(g.dead)return;var on=st>>q&1;
      if(on){sel=(sel===q?-1:q);snd(700,0,.04,'triangle');draw();return;}
      if(sel<0)return;var m=null;for(var j=0;j<J.length;j++)if(J[j][0]===sel&&J[j][2]===q&&(st>>J[j][1]&1)){m=J[j];break;}
      if(!m){C.sfx('bad');sel=-1;draw();return;}
      hist.push(st);st=st&~(1<<m[0])&~(1<<m[1])|(1<<m[2]);sel=-1;snd(500,900,.06,'sine');draw();}
    bu.onclick=function(){if(g.dead||!hist.length)return;st=hist.pop();sel=-1;draw();};
    br.onclick=function(){if(g.dead)return;st=full&~(1<<hole);hist=[];sel=-1;draw();};
    draw();
    g.solve=function(){st=full&~(1<<hole);hist=[];sel=-1;sol.forEach(function(m){st=st&~(1<<m[0])&~(1<<m[1])|(1<<m[2]);});draw();};
  });

  /* ===== חפצים ===== */
  var copper=sm(0xa8603a,.4,.6),dwood=sm(0x3a2412,.6),steel=sm(0x8a8e94,.35,.8);
  /* גלריית האבות: דקל קנטיה בעציץ נחושת, העלים מתנדנדים בזרם אוויר */
  try{var pl=gp(PLX,0,PLZ,0),fr=[];
    ad(pl,gC,copper,.26,.44,.26,0,.22,0);ad(pl,gC,sm(0x2e2016,.95),.235,.02,.235,0,.43,0);ad(pl,gC,sm(0xc08850,.4,.6),.275,.025,.275,0,.44,0);
    var leaf=sm(0x3f7a3a,.8),leaf2=sm(0x4f8c44,.8);
    for(var q=0;q<7;q++){var fg=new T.Group();pl.add(fg);fg.position.set(0,.44,0);fg.rotation.y=q*PI*2/7;var tilt=.5+(q%3)*.17;fg.userData.t=tilt;fg.rotation.z=tilt;
      var sg=new T.Group();fg.add(sg);ad(sg,gB,sm(0x5a7a34,.8),.012,.9+(q%2)*.25,.012,0,.45+(q%2)*.12,0,1);
      var h=1.0+(q%2)*.25;
      ad(sg,gS,q%2?leaf:leaf2,.035,.34,.012,.0,h-.35,0,1).rotation.z=.15;ad(sg,gS,q%2?leaf:leaf2,.035,.3,.012,.04,h-.55,0,1).rotation.z=-.35;ad(sg,gS,q%2?leaf2:leaf,.035,.3,.012,-.04,h-.55,0,1).rotation.z=.35;
      ad(sg,gS,leaf,.03,.2,.012,.0,h-.05,0,1);
      fr.push(fg);}
    var psw=0;
    anims.push(function(t){if(!near(PLX,PLZ,6))return;psw=Math.max(0,psw-.006);for(var k=0;k<7;k++){var f=fr[k];f.rotation.z=f.userData.t+Math.sin(t*.9+k*1.7)*.025+psw*Math.sin(t*8+k)*.05;}});
    item('f101_palm',PLX,.8,PLZ,.45,['דקל קנטיה 🌴 בעציץ נחושת ענק. העלים מתנועעים בזרם האוויר מהמסדרון.','מישהו מקפיד להשקות אותו. הקרקע לחה.','דקלים כאלה גדלים לאט. הוא כאן כבר הרבה לפני החג.'],function(){psw=1;snd(600,0,.1,'triangle');});
    F('palm','f2_hall');}catch(e){}
  /* חדר המשחקים: מכונת טפרים עם בובות. לחיצה והטפרים יורדים ולוקחים בובה */
  try{var cm=gp(CLX,0,CLZ,0),clw=new T.Group(),cr=new T.Group(),cb=[],cph=0,ct0=0,ctx=0,ctgt=0,cb0;
    var red=sm(0xa82a2a,.45),glass=sm(0xbfe0f0,.1,0,0,.14);
    ad(cm,gB,red,.7,.2,.6,0,.1,0);ad(cm,gB,sm(0x2a2a2a,.6),.62,.03,.52,0,.215,0);
    [[-.33,-.28],[.33,-.28],[-.33,.28],[.33,.28]].forEach(function(p){ad(cm,gB,red,.04,1.4,.04,p[0],.9,p[1]);});
    ad(cm,gB,red,.7,.16,.6,0,1.68,0);ad(cm,gB,sm(0xf4d04a,.5,0,0x302400),.5,.07,.01,0,1.68,.305);
    ad(cm,gB,glass,.62,1.3,.01,0,.9,.28);ad(cm,gB,glass,.01,1.3,.52,-.32,.9,0);ad(cm,gB,glass,.01,1.3,.52,.32,.9,0);
    ad(cm,gB,sm(0x1a1a1a,.7),.14,.07,.04,-.22,.18,.31);ad(cm,gB,sm(0x1a1a1a,.7),.14,.07,.04,.22,.18,.31);
    ad(cm,gC,sm(0xe8e8e8,.4,.3),.03,.012,.03,.22,.22,.33);
    var pc=[0xe84a6a,0x4aa8e8,0xf4c43a,0x6ac86a,0xb06ae8,0xf0884a,0xe8e8e8,0x4ad0c0,0xe84a6a];
    for(var q=0;q<9;q++){var bx=-.2+(q%3)*.2+((q/3|0)%2)*.05,bz=-.15+((q/3)|0)*.12;cb.push(ad(cm,gS,sm(pc[q],.95),.07,.07,.07,bx,.29,bz));ad(cm,gS,sm(pc[(q+3)%9],.95),.035,.035,.035,bx,.37,bz);}
    ad(cm,gB,steel,.6,.025,.025,0,1.55,0);
    cm.add(cr);cr.position.set(0,1.55,0);ad(cr,gB,steel,.05,.04,.05,0,-.02,0,1);
    var cord=ad(cr,gC,sm(0x303030,.6),.006,1,.006,0,-.2,0,1);    cr.add(clw);clw.position.set(0,-.35,0);var jaws=[];
    ad(clw,gC,steel,.025,.04,.025,0,0,0,1);
    for(var k=0;k<3;k++){var jg=new T.Group();clw.add(jg);jg.rotation.y=k*PI*2/3;jg.position.y=-.02;var jw=ad(jg,gB,steel,.012,.12,.012,.04,-.06,0,1);jw.userData.b=1;jaws.push(jg);}
    var ph=0;/* 0 סרק,1 תנועה,2 ירידה,3 סגירה,4 עלייה,5 חזרה,6 שחרור */
    function setJ(a){for(var k=0;k<3;k++)jaws[k].children[0].rotation.z=a;}
    var cbase=[];for(var q=0;q<9;q++)cbase.push(cb[q].position.y);
    anims.push(function(t){if(!near(CLX,CLZ,6))return;
      if(ph===0){cr.position.x=Math.sin(t*.5)*.18;clw.position.y=-.35;cord.scale.y=.35;cord.position.y=-.175;setJ(.5+Math.sin(t*2)*.04);return;}
      if(ct0<0)ct0=t;var e=t-ct0;
      if(ph===1){cr.position.x+=(ctx-cr.position.x)*.12;if(e>.8){ph=2;ct0=t;}}
      else if(ph===2){var d=Math.min(1,e/.9);clw.position.y=-.35-d*.6;if(e>.9){ph=3;ct0=t;}}
      else if(ph===3){var a=Math.max(-.1,.5-e*1.2);setJ(a);if(e>.7){ph=4;ct0=t;}}
      else if(ph===4){var d2=Math.max(0,1-e/.9);clw.position.y=-.35-d2*.6;cb0.position.y=cbase[cb.indexOf(cb0)]+(1-d2)*.55;cb0.position.x=cr.position.x;if(e>.9){ph=5;ct0=t;}}
      else if(ph===5){cr.position.x+=(.22-cr.position.x)*.1;cb0.position.x=cr.position.x;if(e>1){ph=6;ct0=t;}}
      else if(ph===6){setJ(.5);cb0.position.y=Math.max(cbase[cb.indexOf(cb0)],cb0.position.y-.025);if(e>1){cb0.position.x=cbBase(cb0);cb0.position.y=cbase[cb.indexOf(cb0)];ph=0;}}
      cord.scale.y=Math.max(.05,-clw.position.y);cord.position.y=clw.position.y/2;});
    var cbx=[];for(var q=0;q<9;q++)cbx.push(cb[q].position.x);
    function cbBase(o){return cbx[cb.indexOf(o)];}
    cr.position.x=0;
    item('f101_claw',CLX,.9,CLZ+.05,.5,['מכונת טפרים 🧸 מלאה בובות צבעוניות. הטפרים יורדים בלחיצה.','הטפרים אחזו בובה, רגע, ושחררו. כמו תמיד.','בובה אחת כמעט הגיעה לתיבה. כמעט.'],function(){if(ph!==0)return;var ix=ri(0,8);cb0=cb[ix];ctx=cbx[ix];ph=1;ct0=-1;snd(800,1000,.06,'square');});
    F('claw','f2_games');}catch(e){}
  /* חדר האמבטיה: גיגית פח לתינוק עם ספוג צף וטבעות מים */
  try{var tb=gp(TBX,0,TBZ,0),spn,rg=[],tph=1,tt0=0;
    ad(tb,gC,sm(0xb4bac2,.35,.7),.5,.3,.34,0,.15,0);
    var rim=ad(tb,gR,sm(0xd2d8de,.3,.8),.52,.36,1,0,.304,0);rim.rotation.x=-PI/2;rim.material=sm(0xd2d8de,.3,.8);
    var wtr=ad(tb,gC,sm(0x7ec4e8,.1,0,0x0a2030,.8),.47,.004,.31,0,.303,0);
    ad(tb,gC,sm(0x4a4e54,.4,.8),.54,.02,.38,0,.01,0);
    ad(tb,gB,sm(0x6a6e74,.35,.8),.04,.05,.03,.5,.24,0);ad(tb,gB,sm(0x6a6e74,.35,.8),.04,.05,.03,-.5,.24,0);
    spn=ad(tb,gB,sm(0xe8c84a,.95),.09,.045,.06,.1,.32,.05,1);
    ad(tb,gS,sm(0xf4f4f4,.9),.025,.025,.025,-.15,.315,-.05);
    for(var q=0;q<3;q++){var rr=ad(tb,gR,sm(0xffffff,.2,0,0,.5),.1,.1,.1,0,.309,0,1);rr.rotation.x=-PI/2;rr.visible=false;rg.push(rr);}
    anims.push(function(t){if(!near(TBX,TBZ,6))return;spn.position.y=.318+Math.sin(t*1.4)*.004;spn.rotation.y=Math.sin(t*.5)*.3;
      if(tph<1){tph=Math.min(1,tph+.012);for(var k=0;k<3;k++){var p=tph*1.6-k*.3;var o=rg[k];if(p>0&&p<1){o.visible=true;o.scale.set(.05+p*.4,.05+p*.28,1);o.material.opacity=.5*(1-p);}else o.visible=false;}}
      else for(var k=0;k<3;k++)rg[k].visible=false;});
    item('f101_tub',TBX,.3,TBZ,.45,['גיגית פח 🛁 לרחצת תינוקות, עם ספוג צהוב צף על המים.','טבעות מים התפשטו מהמקום שנגעתם בו.','המים פושרים. מישהו התכוון לרחוץ ולא סיים.'],function(){tph=0;snd(1200,900,.05,'sine');});
    F('tub','f2_bath');}catch(e){}
  /* חדר המוזיקה: קערת צלילים על כרית. לחיצה והיא מצלצלת עם טבעות קול */
  try{var sb=gp(SBX,0,SBZ,0),bw,sg2=[],sph=1,sv=0;
    ad(sb,gC,sm(0x5a3a22,.6),.2,.4,.2,0,.2,0);ad(sb,gC,sm(0x6a4428,.6),.24,.03,.24,0,.415,0);
    ad(sb,gC,sm(0x8a2a3a,.9),.17,.04,.17,0,.45,0);
    bw=new T.Group();sb.add(bw);bw.position.set(0,.5,0);
    var brass=sm(0xc8a040,.3,.8);brass.side=T.DoubleSide;
    ad(bw,gBowl,brass,.13,.1,.13,0,.1,0,1);ad(bw,gC,brass,.132,.006,.132,0,.1,0,1);
    ad(sb,gB,sm(0x8a5a30,.7),.012,.012,.2,.21,.435,.04).rotation.y=.4;
    for(var q=0;q<3;q++){var rr2=ad(sb,gR,sm(0xffe9b0,.3,0,0x403010,.5),.1,.1,.1,0,.62,0,1);rr2.rotation.x=-PI/2;rr2.visible=false;sg2.push(rr2);}
    anims.push(function(t){if(!near(SBX,SBZ,6))return;if(sph<1){sph=Math.min(1,sph+.007);var v=(1-sph);bw.scale.setScalar(1+Math.sin(t*60)*.008*v);
        for(var k=0;k<3;k++){var p=sph*1.5-k*.3,o=sg2[k];if(p>0&&p<1){o.visible=true;o.scale.setScalar(.13+p*.3);o.position.y=.6+p*.12;o.material.opacity=.5*(1-p);}else o.visible=false;}}
      else{for(var k=0;k<3;k++)sg2[k].visible=false;bw.scale.setScalar(1);}});
    item('f101_bowl',SBX,.62,SBZ,.35,['קערת צלילים 🔔 מפליז, על כרית אדומה על שרפרף נמוך.','הקערה מצלצלת עוד זמן רב אחרי הנגיעה.','צליל עמוק ושקט. אפילו החתול ברכוש הבית היה נרדם.'],function(){sph=0;snd(330,0,.9,'sine');setTimeout(function(){snd(495,0,.7,'sine');},120);});
    F('bowl','f2_music');}catch(e){}

  /* הקפאת מטריצות של חלקים סטטיים (מניעת חישוב בכל פריים) */
  try{root.updateMatrixWorld(true);ST.forEach(function(o){o.updateMatrix();o.matrixAutoUpdate=false;});}catch(e){}
});
