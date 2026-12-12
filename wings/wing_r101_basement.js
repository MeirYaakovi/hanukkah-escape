addWing('r101_basement',function(C){
  /* ריצה 73: מרתף. שני משחקים חדשים (50/50; CASTLE.r101force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r101_'+k]=room;C.feats.push('r101:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r101=1;root.userData.r101root=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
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
      if(old&&!C.r101force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r101games=C.r101games||{};C.r101games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* הכספת: "מגדלי המטבעות" - מעבירים ארבעה מטבעות מהעמוד הימני לשמאלי, מטבע אחד בכל פעם, בלי להניח גדול על קטן */
  variant('b_vault','coinhanoi',function(box,g){
    head(box,'🪙 מגדלי המטבעות','מעבירים את כל ארבעת המטבעות מהעמוד הימני לעמוד השמאלי, מטבע אחד בכל מהלך. אסור להניח מטבע גדול על קטן ממנו. לחצו על עמוד כדי להרים את המטבע העליון, ואז על העמוד שאליו להעביר.');
    var pegs,sel,moves,over=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box),
      row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:8px 0',null,box),bar=el('div','display:flex;justify-content:center;margin-top:6px',null,box);
    function draw(){row.textContent='';
      for(var p=0;p<3;p++)(function(p){var col=el('button','padding:0;width:92px;height:190px;border-radius:12px;border:2px solid '+(sel===p?'#ffd470':'rgba(255,255,255,.25)')+';background:rgba(255,255,255,.07);display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:3px;padding-bottom:8px;cursor:pointer;position:relative;touch-action:manipulation',null,row);
        pegs[p].forEach(function(d,i){var top=i===pegs[p].length-1;el('div','height:22px;width:'+(26+d*16)+'px;border-radius:11px;background:linear-gradient(#f0cf68,#b8892a);border:1px solid #6a4a10;box-shadow:0 1px 2px rgba(0,0,0,.5);'+(sel===p&&top?'transform:translateY(-8px);':''),null,col);});
        el('div','position:absolute;bottom:0;left:50%;width:6px;height:150px;margin-left:-3px;background:rgba(200,180,140,.35);border-radius:3px;z-index:-1',null,col);
        col.onclick=function(){tap(p);};})(p);
      info.textContent=over?'כל המטבעות עברו!':'מהלכים: '+moves;}
    function tap(p){if(g.dead||over)return;
      if(sel==null){if(!pegs[p].length){blip(200,150,.1);return;}sel=p;C.sfx('pick');draw();return;}
      if(sel===p){sel=null;draw();return;}
      var d=pegs[sel][pegs[sel].length-1],t=pegs[p];
      if(t.length&&t[t.length-1]<d){info.textContent='אי אפשר להניח מטבע גדול על קטן.';sel=null;blip(200,150,.15);draw();info.textContent='אי אפשר להניח מטבע גדול על קטן.';return;}
      pegs[sel].pop();t.push(d);sel=null;moves++;blip(500+d*60,0,.06);draw();
      if(pegs[0].length===4)fin();}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('ארבעת המטבעות עברו בשלום.');},500);}
    pegs=[[],[],[4,3,2,1]];sel=null;moves=0;draw();
    var b2=el('button',BTN+'padding:0 14px;font-size:15px','🔄 מההתחלה',bar);
    b2.onclick=function(){if(g.dead||over)return;pegs=[[],[],[4,3,2,1]];sel=null;moves=0;draw();};
    g.solve=function(){pegs=[[4,3,2,1],[],[]];moves=15;draw();fin();};
  });
  /* היקב: "קופסאות הארגזים" - נקודות וקופסאות מול המחשב על רשת 4x4 נקודות; מי שסוגר יותר קופסאות מנצח */
  variant('b_cellar','dotsboxes',function(box,g){
    head(box,'📦 קופסאות הארגזים','בתורכם מחברים שתי נקודות סמוכות בקו. מי שסוגר קופסה שלמה לוקח אותה (בכחול אצלכם) ומקבל עוד תור. צריך לסגור לפחות חמש קופסאות מתוך תשע. הפסדתם? הלוח מתאפס.');
    var NS='http://www.w3.org/2000/svg',S=70,O=24,h,v,bo,turn,over,sc;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+(O*2+S*3)+' '+(O*2+S*3));svg.style.cssText='width:100%;max-width:290px;display:block;margin:6px auto;touch-action:manipulation;';box.appendChild(svg);
    function mk(tag,at){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);svg.appendChild(e);return e;}
    function reset(){h=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];v=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];bo=[[0,0,0],[0,0,0],[0,0,0]];turn=1;over=false;sc=[0,0,0];draw();}
    function cnt(r,c){return h[r][c]+h[r+1][c]+v[r][c]+v[r][c+1];}
    function draw(){svg.textContent='';var r,c;
      for(r=0;r<3;r++)for(c=0;c<3;c++)if(bo[r][c])mk('rect',{x:O+c*S+5,y:O+r*S+5,width:S-10,height:S-10,rx:6,fill:bo[r][c]===1?'rgba(90,160,255,.55)':'rgba(255,200,80,.55)'});
      for(r=0;r<4;r++)for(c=0;c<3;c++)edge(0,r,c);
      for(r=0;r<3;r++)for(c=0;c<4;c++)edge(1,r,c);
      for(r=0;r<4;r++)for(c=0;c<4;c++)mk('circle',{cx:O+c*S,cy:O+r*S,r:5,fill:'#fff'});
      info.textContent=over?(sc[1]>=5?'ניצחתם '+sc[1]+' מול '+sc[2]:'המחשב ניצח '+sc[2]+' מול '+sc[1]+'. מתחילים מחדש.'):(turn===1?'תורכם. קופסאות: אתם '+sc[1]+', המחשב '+sc[2]:'המחשב חושב...');}
    function edge(t,r,c){var x1=O+c*S,y1=O+r*S,x2=t?x1:x1+S,y2=t?y1+S:y1,own=(t?v:h)[r][c];
      mk('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:own?'#ffe9b0':'rgba(255,255,255,.18)','stroke-width':own?6:3,'stroke-linecap':'round'});
      if(!own){var hit=mk('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'rgba(0,0,0,0)','stroke-width':28,'stroke-linecap':'round'});hit.style.cursor='pointer';hit.addEventListener('click',function(){if(turn===1&&!over&&!g.dead)play(t,r,c,1);});}}
    function play(t,r,c,who){(t?v:h)[r][c]=1;var got=0,rr,cc;
      for(rr=0;rr<3;rr++)for(cc=0;cc<3;cc++)if(!bo[rr][cc]&&cnt(rr,cc)===4){bo[rr][cc]=who;sc[who]++;got++;}
      blip(got?700:420,0,.06);
      if(sc[1]+sc[2]===9){over=true;draw();if(sc[1]>=5){blip(600,900,.15);g.later(function(){g.win('חמש קופסאות ויותר בידיכם.');},600);}else g.later(reset,2200);return;}
      if(!got)turn=3-who;draw();if(turn===2)g.later(ai,650);}
    function list(){var a=[],r,c;for(r=0;r<4;r++)for(c=0;c<3;c++)if(!h[r][c])a.push([0,r,c]);for(r=0;r<3;r++)for(c=0;c<4;c++)if(!v[r][c])a.push([1,r,c]);return a;}
    function touches(e){var t=e[0],r=e[1],c=e[2],o=[];if(t===0){if(r>0)o.push([r-1,c]);if(r<3)o.push([r,c]);}else{if(c>0)o.push([r,c-1]);if(c<3)o.push([r,c]);}return o;}
    function ai(){if(g.dead||over)return;var L=list(),pick=null,i,j;
      for(i=0;i<L.length&&!pick;i++)if(touches(L[i]).some(function(b){return cnt(b[0],b[1])===3;}))pick=L[i];
      if(!pick){var safe=L.filter(function(e){return touches(e).every(function(b){return cnt(b[0],b[1])<2;});});if(safe.length&&Math.random()<.85)pick=safe[ri(0,safe.length-1)];
        else{var best=99;for(i=0;i<L.length;i++){var s=0;touches(L[i]).forEach(function(b){if(cnt(b[0],b[1])===2)s++;});s+=Math.random();if(s<best){best=s;pick=L[i];}}}}
      play(pick[0],pick[1],pick[2],2);}
    reset();
    g.solve=function(){sc=[0,9,0];over=true;info.textContent='ניצחתם 9 מול 0';g.later(function(){g.win('חמש קופסאות ויותר בידיכם.');},300);};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* חדר הכביסה: חלון מרתף קטן עם סורגים, קרן אור ויונה על האדן */
  try{var q2=gp(-13.7,.3,31.6,0),pg=new T.Group(),hg=new T.Group(),ps=0,wd=sm(0x4a3a2a,.9),cn=sm(0x7a7770,.95),bar=sm(0x25272b,.5,.6),sky=new T.MeshBasicMaterial({map:C.canvasTex(64,64,function(c,w,h2){var gr=c.createLinearGradient(0,0,0,h2);gr.addColorStop(0,'#9ec4e6');gr.addColorStop(1,'#e8eef2');c.fillStyle=gr;c.fillRect(0,0,w,h2);}),color:0xbbbbbb});
    ad(q2,gB,cn,.1,.62,1.04,.0,2.0,0).rotation.y=0;
    var sk=new T.Mesh(new T.PlaneGeometry(.78,.42),sky);sk.position.set(.005,2.0,0);sk.rotation.y=PI/2;q2.add(sk);
    /* מסגרת עץ */
    ad(q2,gB,wd,.1,.05,.86,.045,2.23,0);ad(q2,gB,wd,.1,.05,.86,.045,1.77,0);ad(q2,gB,wd,.1,.5,.05,.045,2.0,.4);ad(q2,gB,wd,.1,.5,.05,.045,2.0,-.4);
    [-.25,-.08,.09,.26].forEach(function(z){ad(q2,gC,bar,.009,.46,.009,.07,2.0,z);});
    /* אדן */
    ad(q2,gB,cn,.26,.04,.92,.13,1.74,0);
    /* קרן אור משופעת */
    var bm=new T.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),bb=ad(q2,gB,bm,.0008,.8,2.6,0,0,0);
    bb.rotation.set(0,0,0);bb.position.set(1.35,1.1,0);bb.scale.set(2.8,.6,.78);bb.rotation.z=-.55;bb.renderOrder=3;
    /* יונה */
    pg.position.set(.14,1.76,.1);q2.add(pg);var gy=sm(0x8a8e96,.8),gy2=sm(0x5a6a7a,.6);
    ad(pg,gS,gy,.065,.05,.1,0,.05,0);ad(pg,gS,gy2,.06,.035,.07,0,.07,.0);hg.position.set(0,.1,.07);pg.add(hg);
    ad(hg,gS,gy,.032,.035,.035,0,0,0);var bk=ad(hg,gK,sm(0xe6b86a,.6),.008,.03,.008,0,-.002,.04);bk.rotation.x=PI/2;ad(hg,gS,sm(0x111,.3),.006,.006,.006,.022,.008,.018);ad(hg,gS,sm(0x111,.3),.006,.006,.006,-.022,.008,.018);
    ad(pg,gK,gy,.03,.1,.02,0,.035,-.1).rotation.x=-PI/2.4;ad(pg,gC,sm(0xc86a6a,.8),.006,.03,.006,-.02,-.01,0);ad(pg,gC,sm(0xc86a6a,.8),.006,.03,.006,.02,-.01,0);
    anims.push(function(t){if(!near(-12,32,9))return;var k=ps>0?Math.min(1,ps):0;hg.position.z=.07+.018*Math.max(0,Math.sin(t*2.4+Math.sin(t*.7)*2))+(k?.02*Math.sin(t*30):0);hg.rotation.x=.25*Math.sin(t*1.1)*(1-k);pg.rotation.y=.35*Math.sin(t*.3)+(k?.3*Math.sin(t*20):0);ps=Math.max(0,ps-.016);});
    item('b101_pigeon',-13.3,2.2,31.6,.8,['יונה 🕊️ יושבת על אדן חלון המרתף ומהנהנת. רחוב אפור, ומרתף חמים, היא בחרה נכון.','קוּ-קוּ-רוּ. היא התעלמה ממך בנימוס.','על האדן יש כמה פירורי לחם. מישהו מכיר אותה.'],function(){ps=1.2;blip(450,520,.1);});
    F('obj_pigeon','b_laundry');}catch(e){console.error('r101 pigeon',e);}
  /* חדר הדוודים: חתול שחור נרדם על ארגז עץ ליד הדוד, נושם לאט */
  try{var q3=gp(-3.7,0,28.3,.5),ct=new T.Group(),br=0,bl=sm(0x1a1a1c,.95),pk=sm(0xd48a8a,.8);
    ad(q3,gB,sm(0x7a5a38,.9),.62,.4,.46,0,.2,0);ad(q3,gB,sm(0x5a3e24,.9),.64,.03,.48,0,.41,0);ad(q3,gB,sm(0x6a4a2c,.9),.62,.02,.04,0,.12,.23);
    ad(q3,gB,sm(0x8a6a8a,.95),.5,.03,.36,0,.435,0);
    ct.position.set(0,.45,0);q3.add(ct);
    ad(ct,gS,bl,.2,.09,.14,0,.07,0);ad(ct,gS,bl,.095,.08,.085,.17,.07,.04);
    var ea=ad(ct,gK,bl,.025,.05,.02,.2,.15,.07);ea.rotation.z=-.3;var eb=ad(ct,gK,bl,.025,.05,.02,.16,.15,0);eb.rotation.z=.3;
    ad(ct,gS,pk,.012,.01,.008,.255,.07,.065);ad(ct,gS,bl,.2,.02,.05,-.05,.015,.12);
    var tl=ad(ct,gC,bl,.02,.2,.02,-.2,.05,.09);tl.rotation.z=PI/2;tl.rotation.y=.4;
    ad(ct,gB,sm(0x9fcf4a,.6),.03,.003,.003,.2,.098,.09);
    anims.push(function(t){if(!near(-3.7,28.3,8))return;var b=Math.sin(t*1.6);ct.scale.set(1,1+.05*b,1+.03*b);ct.position.y=.45+.006*b;tl.rotation.x=.12*Math.sin(t*.7);if(br>0){br=Math.max(0,br-.016);ct.rotation.z=.04*Math.sin(t*40)*br;}});
    item('b101_blackcat',-3.7,.7,28.3,.8,['חתול שחור 🐈‍⬛ ישן על ארגז ליד הדוד, שם חם. הוא נושם לאט ולא מתכוון לזוז.','הוא פתח עין אחת, בחן אתכם וחזר לישון.','פררר... זה הרעש שהוא עושה כשהוא מרוצה.'],function(){br=1.2;blip(150,160,.2);});
    F('obj_blackcat','b_boiler');}catch(e){console.error('r101 cat',e);}
  /* המעבר הסודי: פנס כורים מפליז תלוי בשרשרת מהקורה, מתנדנד ולהבתו מרצדת */
  try{var q4=gp(9.8,0,33.6,0),pv=new T.Group(),sw=0,fl=0,brs=sm(0xa07a30,.4,.7),dk=sm(0x25252a,.5,.6),lm=new T.MeshStandardMaterial({color:0xffcc66,emissive:0xffaa33,emissiveIntensity:.9,roughness:.4,transparent:true,opacity:.85});
    pv.position.set(0,3.2,0);q4.add(pv);
    ad(pv,gC,dk,.05,.015,.05,0,-.01,0);ad(pv,gC,dk,.004,.62,.004,0,-.33,0);ad(pv,gC,brs,.03,.012,.03,0,-.645,0);
    ad(pv,gK,brs,.06,.04,.06,0,-.7,0);ad(pv,gC,brs,.068,.012,.068,0,-.725,0);
    ad(pv,gC,lm,.052,.09,.052,0,-.79,0);ad(pv,gC,brs,.062,.01,.062,0,-.84,0);
    [[-.055,0],[.055,0],[0,-.055],[0,.055]].forEach(function(o){ad(pv,gC,dk,.004,.115,.004,o[0],-.785,o[1]);});
    var flm=ad(pv,gS,sm(0xfff2b0,.3,0,0xffdd77),.016,.03,.016,0,-.8,0);
    anims.push(function(t){if(!near(9.8,33.6,8))return;sw=Math.max(0,sw-.012);pv.rotation.z=.05*Math.sin(t*.9)+.35*sw*Math.sin(t*3.2)*(sw);pv.rotation.x=.03*Math.sin(t*.7+1);lm.emissiveIntensity=.8+.2*Math.sin(t*9)+.12*Math.sin(t*15.3)+sw*.6;flm.scale.y=.03*(1+.2*Math.sin(t*11));});
    item('b101_minerlamp',9.8,1.9,33.6,.9,['פנס כורים מפליז ⛏️ תלוי בשרשרת מהקורה, והלהבה בתוכו מרצדת. מישהו חפר כאן פעם בלילות.','הפנס התנדנד ואור הלהבה רקד על הקירות.','הפליז מבריק מדי בשביל פנס ישן. כנראה מישהו מלטש אותו כל שבוע.'],function(){sw=1;blip(220,330,.12);});
    F('obj_minerlamp','b_secret');}catch(e){console.error('r101 minerlamp',e);}
  }catch(e){console.error('r101_basement',e);}
});
