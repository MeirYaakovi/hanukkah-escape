addWing('r53_floor2',function(C){
  /* ריצה 53: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r53force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r53_'+k]=room;C.feats.push('r53:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      if(old&&!C.r53force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR53=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r53games=C.r53games||{};C.r53games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר האמבטיה: "מירוץ ברווזונים" - היגיון: מסדרים ארבעה ברווזים לפי רמזים עד שהסדר יחיד */
  variant('f2_bath','ducks',function(box,g){
    head(box,'🦆 מירוץ ברווזונים','ארבעה ברווזונים שטו לקו הסיום. לפי הרמזים, סדרו אותם מהמקום הראשון עד הרביעי. לחצו על משבצת כדי להחליף ברווז.');
    var NM=['הצהוב','האדום','הכחול','הירוק'],EM=['🟡','🔴','🔵','🟢'];
    function nm(i){return EM[i]+' '+NM[i];}
    var perms=[];(function rec(a,u){if(a.length===4){perms.push(a.slice());return;}for(var i=0;i<4;i++)if(!u[i]){u[i]=1;a.push(i);rec(a,u);a.pop();u[i]=0;}})([],[]);
    /* perm[d]=המקום (0..3) של ברווז d */
    var sol=perms[ri(0,23)],cl=[],a,b,k;
    var cand=[],weak=[];
    for(a=0;a<4;a++){
      (function(a){
        cand.push({t:nm(a)+' לא הגיע ראשון',f:function(p){return p[a]!==0;}});
        cand.push({t:nm(a)+' לא הגיע אחרון',f:function(p){return p[a]!==3;}});
        cand.push({t:nm(a)+' הגיע באחד המקומות הקיצוניים',f:function(p){return p[a]===0||p[a]===3;}});
        cand.push({t:nm(a)+' לא הגיע באחד המקומות הקיצוניים',f:function(p){return p[a]===1||p[a]===2;}});
        for(var kk=0;kk<4;kk++)(function(kk){weak.push({t:nm(a)+' הגיע במקום '+(kk+1),f:function(p){return p[a]===kk;}});})(kk);
      })(a);
      for(b=0;b<4;b++){if(a===b)continue;
        (function(a,b){
          cand.push({t:nm(a)+' הגיע לפני '+nm(b),f:function(p){return p[a]<p[b];}});
          cand.push({t:nm(b)+' הגיע מיד אחרי '+nm(a),f:function(p){return p[b]===p[a]+1;}});
          if(a<b){cand.push({t:'בין '+nm(a)+' ל'+nm(b)+' הגיע בדיוק ברווז אחד',f:function(p){return Math.abs(p[a]-p[b])===2;}});
            cand.push({t:nm(a)+' ו'+nm(b)+' לא הגיעו אחד אחרי השני ישר',f:function(p){return Math.abs(p[a]-p[b])!==1;}});}
        })(a,b);}
    }
    cand=shuf(cand).filter(function(c){return c.f(sol);});weak=weak.filter(function(c){return c.f(sol);});
    var left=perms.slice();
    cand.concat(shuf(weak)).forEach(function(c){if(left.length<=1)return;var nl=left.filter(c.f);if(nl.length<left.length){left=nl;cl.push(c.t);}});
    var cur=[-1,-1,-1,-1];
    var wrap=el('div','margin:6px auto;text-align:right;font-size:15px;line-height:1.55;max-width:320px',null,box);
    cl.forEach(function(t,i){el('div','padding:3px 8px;margin:3px 0;background:rgba(255,255,255,.08);border-radius:8px',(i+1)+'. '+t,wrap);});
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:10px 0 4px;direction:rtl',null,box),sl=[];
    for(var i=0;i<4;i++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:3px',null,row);
      el('div','font-size:13px;color:#ffe9b0','מקום '+(i+1),col);
      var bt=el('button',BTN+'width:62px;height:62px;font-size:30px','·',col);sl.push(bt);
      bt.onclick=function(){if(g.dead)return;cur[i]=cur[i]>=3?-1:cur[i]+1;bt.textContent=cur[i]<0?'·':EM[cur[i]];snd(500+cur[i]*90,0,.05,'triangle');chk();};})(i);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function chk(){var p=[];for(var i=0;i<4;i++){if(cur[i]<0)return;p[cur[i]]=i;}
      for(var d=0;d<4;d++)if(p[d]===undefined)return;
      for(d=0;d<4;d++)if(p[d]!==sol[d])return;
      C.sfx('ok');info.textContent='הסדר נכון! הנה זוכה המירוץ.';g.later(function(){g.win('סידרתם את הברווזים לפי הרמזים.');},350);}
    g.solve=function(){for(var d=0;d<4;d++)cur[sol[d]]=d;for(var i=0;i<4;i++)sl[i].textContent=EM[cur[i]];chk();};
  });
  /* חדר המוזיקה: "תופפו בקצב" - מקשיבים לארבע נקישות ומתופפים בקצב זהה, שלוש פעמים */
  variant('f2_music','tempo',function(box,g){
    head(box,'🥁 תופפו בקצב','שמעו ארבע נקישות מרווחות באופן קבוע. כשהתוף נדלק, הקישו ארבע פעמים באותו קצב. שלוש הצלחות ברצף.');
    var NEED=3,won=0,T0=600,state='idle',taps=[];
    var dots=el('div','text-align:center;font-size:22px;letter-spacing:4px;min-height:28px',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    var bw=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0;direction:rtl',null,box);
    var drum=el('button',BTN+'width:120px;height:88px;font-size:42px','🥁',bw),again=el('button',BTN+'width:110px;height:88px;font-size:16px','🔊 שמעו שוב',bw);
    function paint(){var d='';for(var i=0;i<NEED;i++)d+=i<won?'🕯️':'▫️';dots.textContent=d;}
    function lit(on){drum.style.background=on?'rgba(255,233,176,.55)':'rgba(255,255,255,.1)';}
    function play(){g.tm.forEach(clearTimeout);g.tm.length=0;state='listen';taps=[];info.textContent='מקשיבים...';
      for(var i=0;i<4;i++){(function(i){g.later(function(){snd(220,0,.09,'square');lit(true);g.later(function(){lit(false);},120);},400+i*T0);})(i);}
      g.later(function(){state='tap';taps=[];info.textContent='עכשיו אתם!';snd(660,0,.08,'sine');},400+3*T0+T0*.9);}
    function tap(t){if(g.dead||state!=='tap')return;taps.push(t);snd(220,0,.09,'square');
      if(taps.length<4)return;
      var ok=true;for(var i=1;i<4;i++){var iv=taps[i]-taps[i-1];if(Math.abs(iv-T0)>T0*.3)ok=false;}
      if(ok){won++;paint();C.sfx('ok');state='idle';
        if(won>=NEED){info.textContent='קצב מושלם.';g.later(function(){g.win('תיפפתם בקצב מדויק.');},400);return;}
        T0=ri(430,820);info.textContent='יפה! עוד פעם, בקצב אחר.';g.later(play,900);}
      else{won=0;paint();C.sfx('bad');state='idle';info.textContent='הקצב התפזר. נתחיל מההתחלה.';T0=ri(430,820);g.later(play,1100);}}
    drum.onclick=function(){tap(performance.now());};
    again.onclick=function(){if(!g.dead&&state!=='listen')play();};
    T0=ri(450,800);paint();g.later(play,500);
    g.solve=function(){var n=0;while(!g.dead&&won<NEED&&n++<10){g.tm.forEach(clearTimeout);g.tm.length=0;state='tap';taps=[];for(var i=0;i<4;i++)tap(i*T0);}};
  });

  /* ===== חפצים ===== */
  var CH=3.2,strM=sm(0x3a2a18,.6),brass=sm(0xc8a040,.35,.7);
  var gGob=new T.CylinderGeometry(1,.42,1,14),gTor=new T.TorusGeometry(1,.07,6,16);
  /* חדר המוזיקה: דרבוקה על כן עץ */
  try{var d1=gp(5.3,0,-27.1,0),dp=0;
    ad(d1,gC,sm(0x5a3a1e,.7),.2,.04,.2,0,.02,0);
    for(var k=0;k<3;k++){var an=k*PI*2/3;ad(d1,gC,sm(0x5a3a1e,.7),.02,.46,.02,Math.sin(an)*.13,.25,Math.cos(an)*.13);}
    ad(d1,gTor,sm(0x5a3a1e,.7),.14,.14,.14,0,.45,0).rotation.x=PI/2;
    var db=new T.Group();db.position.set(0,.5,0);d1.add(db);
    ad(db,gGob,sm(0xb87a2a,.35,.55),.17,.46,.17,0,.2,0);
    ad(db,gTor,brass,.18,.18,.04,0,.44,0).rotation.x=PI/2;
    var dsk=ad(db,gC,sm(0xf0e4c8,.6),.165,.012,.165,0,.446,0);
    for(var k=0;k<3;k++)ad(db,gTor,brass,.12-k*.02,.12-k*.02,.02,0,.05+k*.03,0).rotation.x=PI/2;
    d1.rotation.z=.12;
    anims.push(function(t){dp=Math.max(0,dp-.012);var s=1+Math.sin(t*38)*dp*.05;dsk.scale.set(.165*s,.012+dp*.012,.165*s);});
    item("f53_darbuka",5.3,.9,-27.1,.7,['דרבוקה נחושת על כן עץ 🥁. העור מתוח כמו תוף.','דום-טק-טק. הקצב מרקד בחדר.','כל מי שעובר פה מרגיש צורך לתופף.'],function(){dp=1;snd(147,0,.2,'sine');setTimeout(function(){snd(330,0,.06,'square');},140);setTimeout(function(){snd(330,0,.06,'square');},280);});
    F('darbuka','f2_music');}catch(e){console.error('r53 darbuka',e&&e.stack);}
  /* חדר האמבטיה: ארון תרופות עם מראה ודלת נפתחת */
  try{var m1=gp(-9.2,0,-25.5,0),mo=0,mt=0,mdoor=new T.Group();
    ad(m1,gB,sm(0xf4f4ee,.5),.56,.74,.12,0,1.65,0);
    ad(m1,gB,sm(0xdad6c8,.8),.46,.64,.02,0,1.65,.055);
    for(var k=0;k<3;k++)ad(m1,gB,sm(0xe8e8e0,.6),.46,.012,.1,0,1.4+k*.2,.015);
    var cols=[0x4a8ac8,0xd86a4a,0x6ab868,0xd8c04a,0xb868b8];
    for(var k=0;k<5;k++){ad(m1,gC,sm(cols[k],.4),.022,.05,.022,-.17+k*.085,1.45,.02);if(k%2)ad(m1,gC,sm(cols[(k+2)%5],.4),.02,.045,.02,-.15+k*.08,1.66,.02);}
    mdoor.position.set(-.27,1.65,.07);m1.add(mdoor);
    ad(mdoor,gB,sm(0xf4f4ee,.5),.54,.72,.025,.27,0,0);
    ad(mdoor,gB,sm(0xbcd0dc,.12,.6,0x1a2630),.48,.64,.006,.27,0,.016);
    ad(mdoor,gS,brass,.018,.018,.018,.5,0,.03);
    anims.push(function(t){mo+=(mt-mo)*.08;mdoor.rotation.y=-mo*1.9;});
    item('f53_medcab',-9.2,1.65,-25.4,.6,['ארון תרופות קטן עם מראה 🪞. דלתו נפתחת בחריקה.','בפנים: בקבוקונים, מברשת וטבעת סבון.','הדלת נסגרה שוב, והמראה מנצנצת.'],function(){mt=mt?0:1;snd(mt?330:240,0,.1,'triangle');});
    F('medcab','f2_bath');}catch(e){console.error('r53 medcab',e&&e.stack);}
  /* חדר הילדים: שלושה בלונים קשורים לעוגן */
  try{var b1=gp(11.2,0,-20.3,0),bg=[],bv=0;
    ad(b1,gC,sm(0x6a5a48,.7),.05,.04,.05,0,.04,0);
    var bc=[0xe05060,0xf0c040,0x4a90e0],bh=[1.9,2.3,2.05],bx=[-.08,.1,.0];
    for(var k=0;k<3;k++){var pv=new T.Group();pv.position.set(0,.07,0);b1.add(pv);
      ad(pv,gC,sm(0xe8e4d8,.8),.003,bh[k]/2,.003,0,bh[k]/2,0);
      ad(pv,gS,sm(bc[k],.25,0,0x181010),.15,.19,.15,0,bh[k]+.14,0);
      ad(pv,gC,sm(bc[k],.4),.015,.02,.015,0,bh[k]-.05,0);
      pv.rotation.z=bx[k]*.5;bg.push(pv);}
    anims.push(function(t){bv=Math.max(0,bv-.01);for(var i=0;i<3;i++){bg[i].rotation.z=bx[i]*.5+Math.sin(t*(.9+i*.3)+i)*(.04+bv*.18);bg[i].rotation.x=Math.cos(t*(.7+i*.2)+i*2)*(.03+bv*.1);}});
    item("f53_balloons",11.2,1.9,-20.3,.8,['שלושה בלונים 🎈 קשורים לעוגן קטן. הם מתנדנדים באוויר.','הבלון האדום מנסה לברוח לתקרה.','אל תתנו להם לעוף. הם עוד לא סיימו לשחק.'],function(){bv=1;snd(900,1300,.05,'triangle');});
    F('balloons','f2_nurs');}catch(e){console.error('r53 balloons',e&&e.stack);}
  /* המרפסת: אלומת אור ירח עם גרגרי אבק נוצצים */
  try{var o1=gp(-7.6,0,-32.0,0),NP=14,pp=new Float32Array(NP*3),ph=[];
    var beam=new T.Mesh(new T.CylinderGeometry(.5,.12,3.2,12,1,true),new T.MeshBasicMaterial({color:0xaac8ff,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));
    beam.position.set(0,1.6,0);o1.add(beam);beam.rotation.z=.12;
    for(var k=0;k<NP;k++)ph.push({a:Math.random()*6.3,r:Math.random()*.4,s:.15+Math.random()*.25,y:Math.random()});
    var pgeo=new T.BufferGeometry();pgeo.setAttribute('position',new T.BufferAttribute(pp,3));
    var pts=new T.Points(pgeo,new T.PointsMaterial({color:0xdfeaff,size:.07,map:C.canvasTex(32,32,function(c){var r=c.createRadialGradient(16,16,0,16,16,15);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,32,32);}),transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,fog:false}));pts.frustumCulled=false;o1.add(pts);
    anims.push(function(t){for(var i=0;i<NP;i++){var o=ph[i],u=(o.y+t*o.s*.15)%1,r=o.r*(1-u*.7)+.05;pp[i*3]=Math.cos(o.a+t*o.s)*r+(1-u)*.2*.9;pp[i*3+1]=3.1*(1-u);pp[i*3+2]=Math.sin(o.a+t*o.s)*r;}pgeo.attributes.position.needsUpdate=true;});
    F('moonbeam','f2_balc');}catch(e){console.error('r53 moonbeam',e&&e.stack);}
});
