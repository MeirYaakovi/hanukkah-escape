addWing('r62_floor2',function(C){
  /* ריצה 62: קומה שנייה. שני משחקים (גלריית האבות, חדר השינה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r62_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r62_'+k]=room;C.feats=C.feats||[];C.feats.push('r62:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r62=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function rnd(n){return Math.floor(Math.random()*n);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r62force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR62=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r62games=C.r62games||{})[id]=nf;F('game_'+slug,id);}
  /* מונפש רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[],lastT=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){on2=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;};
  C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t,dt);});

  /* ===== משחקים ===== */
  /* גלריית האבות: מסדר הדיוקנאות, היגיון עם רמזים שנוצרים אקראית */
  try{variant('f2_hall','portraits',function(box,g){
    head(box,'🖼️ מסדר הדיוקנאות','תלו את ארבעת הדיוקנאות בארבעה הווים, משמאל לימין, לפי הרמזים. לחצו על וו כדי להחליף את התמונה שעליו.');
    var NM=['הסבא','הסבתא','הדוד','הנכדה'],LN=['לסבא','לסבתא','לדוד','לנכדה'],FE=[0,1,0,1],EM=['👴','👵','🧔','👧'];
    var perms=[];(function pm(a,r){if(!a.length){perms.push(r);return;}for(var i=0;i<a.length;i++)pm(a.slice(0,i).concat(a.slice(i+1)),r.concat(a[i]));})([0,1,2,3],[]);
    var sol=perms[rnd(24)],pos=[];sol.forEach(function(p,s){pos[p]=s;});
    var pool=[],a,b,k;
    for(a=0;a<4;a++){pool.push({t:NM[a]+' '+(FE[a]?'אינה':'אינו')+' בקצה השורה.',f:function(q,a){return function(P){return P[a]>0&&P[a]<3;};}(0,a)});
      for(b=0;b<4;b++){if(a===b)continue;
        pool.push({t:NM[a]+' '+(FE[a]?'תלויה':'תלוי')+' משמאל '+LN[b]+'.',f:function(a,b){return function(P){return P[a]<P[b];};}(a,b)});
        if(a<b){pool.push({t:NM[a]+' ו'+NM[b]+' תלויים זה ליד זה.',f:function(a,b){return function(P){return Math.abs(P[a]-P[b])===1;};}(a,b)});
          pool.push({t:NM[a]+' ו'+NM[b]+' אינם תלויים זה ליד זה.',f:function(a,b){return function(P){return Math.abs(P[a]-P[b])!==1;};}(a,b)});}}}
    pool=pool.filter(function(c){return c.f&&c.f(pos);});
    function cnt(cl){var n=0;perms.forEach(function(pr){var P=[];pr.forEach(function(p,s){P[p]=s;});if(cl.every(function(c){return c.f(P);}))n++;});return n;}
    var cl=[],guard=0;pool.sort(function(){return Math.random()-.5;});
    for(k=0;k<pool.length&&cnt(cl)>1;k++)cl.push(pool[k]);
    /* ניקוי רמזים מיותרים */
    for(k=cl.length-1;k>=0;k--){var t2=cl.slice(0,k).concat(cl.slice(k+1));if(cnt(t2)===1)cl=t2;}
    var ul=el('div','background:rgba(0,0,0,.25);border-radius:10px;padding:8px 10px;margin:4px 0 8px;font-size:15px;line-height:1.5;text-align:right',null,box);
    cl.forEach(function(c,i){el('div',null,(i+1)+'. '+c.t,ul);});
    var cur=[-1,-1,-1,-1],row=el('div','display:grid;grid-template-columns:repeat(4,68px);gap:8px;justify-content:center;margin:6px 0;direction:ltr',null,box),bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    function paint(chk){var ok=true,used={};for(var s=0;s<4;s++){var b=bs[s],v=cur[s];b.textContent=v<0?'🪝':EM[v];b.style.background=v<0?'rgba(255,255,255,.1)':'rgba(240,190,60,.3)';if(v!==sol[s])ok=false;if(v>=0)used[v]=(used[v]||0)+1;}
      var dup=Object.keys(used).some(function(k){return used[k]>1;});
      info.textContent=dup?'אותו דיוקן תלוי פעמיים.':cur.indexOf(-1)>=0?'חסרים דיוקנאות על הקיר.':ok?'':'הסדר עוד לא מתאים לרמזים.';
      if(chk&&ok){C.sfx('ok');g.fin(function(){g.win('הדיוקנאות תלויים בסדר הנכון. הארגז נפתח.');},500);}}
    for(var s0=0;s0<4;s0++)(function(s){var b=el('button',BTN+'width:68px;height:68px;font-size:34px',null,row);bs.push(b);
      b.onclick=function(){if(g.dead)return;cur[s]=cur[s]>=3?-1:cur[s]+1;snd(300+(cur[s]+1)*60,0,.05);paint(true);};})(s0);
    var lg=el('div','text-align:center;font-size:13px;opacity:.8;margin-top:4px',EM.map(function(e,i){return e+' '+NM[i];}).join(' · '),box);
    paint(false);
    g.solve=function(){g.fast=true;cur=sol.slice();paint(true);};
  });}catch(e){ERR('portraits',e);}
  /* חדר השינה הראשי: סריקת המצעים, שדה פרעושים 5x5 */
  try{variant('f2_master','fleas',function(box,g){
    head(box,'🛏️ סריקת המצעים','בכרים הסתתרו 4 פרעושים. לחצו על כר כדי לבדוק אותו: המספר אומר כמה פרעושים בשמונת הכרים שסביבו. חשפו את כל הכרים הנקיים. הלחיצה הראשונה תמיד בטוחה.');
    var N=5,M=4,bomb=null,seen=[],i;
    var grid=el('div','display:grid;grid-template-columns:repeat(5,56px);gap:5px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var COL=['','#7ec8ff','#8fe39a','#ffd36a','#ff9a6a','#ff7a7a','#e08aff','#fff','#fff'];
    function nb(c){var r=Math.floor(c/N),q=c%N,o=[];for(var dr=-1;dr<=1;dr++)for(var dq=-1;dq<=1;dq++){if(!dr&&!dq)continue;var rr=r+dr,qq=q+dq;if(rr>=0&&rr<N&&qq>=0&&qq<N)o.push(rr*N+qq);}return o;}
    function num(c){return nb(c).filter(function(x){return bomb[x];}).length;}
    function place(first){bomb=[];for(i=0;i<N*N;i++)bomb.push(0);var n=0;while(n<M){var c=rnd(N*N);if(c!==first&&!bomb[c]){bomb[c]=1;n++;}}}
    function reset(){bomb=null;seen=[];for(i=0;i<N*N;i++)seen.push(0);}
    function reveal(c){if(seen[c]||bomb[c])return;seen[c]=1;if(num(c)===0)nb(c).forEach(reveal);}
    function paint(chk,boom){var left=0;for(var c=0;c<N*N;c++){var b=bs[c],s=seen[c];b.textContent=boom&&bomb&&bomb[c]?'🪳':s?(num(c)||''):'🛏️';
        b.style.background=s?'rgba(255,255,255,.04)':'rgba(255,255,255,.14)';b.style.color=s?COL[num(c)]:'#fff';b.style.fontWeight='bold';b.style.fontSize=s?'22px':'24px';if(bomb&&!bomb[c]&&!s)left++;}
      info.textContent=bomb?(boom?'פרעוש! מתחילים מחדש.':'כרים נקיים שנשארו: '+left):'לחצו על כר להתחלה.';
      if(chk&&bomb&&left===0){C.sfx('ok');g.fin(function(){g.win('כל הכרים נקיים מפרעושים. הארגז נפתח.');},500);}}
    function tap(c){if(g.dead||seen[c])return;if(!bomb)place(c);
      if(bomb[c]){C.sfx('bad');snd(180,120,.2,'sawtooth');paint(false,true);g.later(function(){reset();paint(false);},900);return;}
      reveal(c);snd(340+num(c)*40,0,.05);paint(true);}
    for(i=0;i<N*N;i++)(function(c){var b=el('button',BTN+'width:56px;height:56px;min-height:56px',null,grid);bs.push(b);b.onclick=function(){tap(c);};})(i);
    reset();paint(false);
    g.solve=function(){g.fast=true;if(!bomb)place(0);for(var c=0;c<N*N;c++)if(!bomb[c])seen[c]=1;paint(true);};
  });}catch(e){ERR('fleas',e);}

  /* ===== חפצים ===== */
  /* חדר הילדים: ג'ירפת צעצוע מהנהנת */
  try{var o2=gp(9.85,0,-18.2,0),nk=new T.Group(),hd2=new T.Group(),gy=sm(0xe8b83a,.7),gs=sm(0x8a5a2a,.8);
    ad(o2,gB,gy,.34,.2,.14,0,.34,0);[[.13,.06],[.13,-.06],[-.13,.06],[-.13,-.06]].forEach(function(p){ad(o2,gB,gy,.05,.26,.05,p[0],.13,p[1]);ad(o2,gB,sm(0x4a3220,.8),.055,.03,.055,p[0],.015,p[1]);});
    ad(o2,gS,gs,.04,.04,.01,-.05,.38,.075);ad(o2,gS,gs,.035,.035,.01,.06,.33,.075);ad(o2,gS,gs,.035,.035,.01,.0,.28,-.075);
    ad(o2,gB,gy,.02,.05,.02,-.18,.36,0).rotation.z=.6;
    o2.add(nk);nk.position.set(.14,.42,0);ad(nk,gB,gy,.07,.6,.07,.03,.3,0).rotation.z=-.18;ad(nk,gS,gs,.03,.03,.01,.04,.25,.04);ad(nk,gS,gs,.03,.03,.01,.07,.42,.04);
    nk.add(hd2);hd2.position.set(.1,.6,0);ad(hd2,gB,gy,.13,.07,.07,.03,.0,0);ad(hd2,gS,sm(0x222222,.4),.012,.012,.012,.08,.02,.035);ad(hd2,gS,sm(0x222222,.4),.012,.012,.012,.08,.02,-.035);ad(hd2,gB,gs,.02,.05,.02,-.01,.06,.025);ad(hd2,gB,gs,.02,.05,.02,-.01,.06,-.025);
    var gn=0;
    anims.push(function(t,dt){gn=Math.max(0,gn-dt);nk.rotation.z=Math.sin(t*.9)*.05-(gn>0?(.15+Math.sin(t*8)*.12)*Math.min(1,gn):0);hd2.rotation.z=Math.sin(t*1.3)*.08;});
    item('f62_giraffe',9.85,.7,-18.2,.55,['ג\'ירפת צעצוע 🦒 עם צוואר ארוך מאוד. היא רואה את כל החדר.','היא מהנהנת. כנראה שהיא מסכימה איתכם.','"למעלה האוויר נקי," היא מספרת.'],function(){gn=1.6;snd(400,520,.1,'triangle');});
    F('giraffe','f2_nurs');}catch(e){ERR('giraffe',e);}
  /* מרפסת: פלמינגו גינה שמתכופף */
  try{var o3=gp(-9.65,0,-32.1,0),fh=new T.Group(),fn=new T.Group(),pk=sm(0xf06a8a,.6),pk2=sm(0xff9aae,.6);
    ad(o3,gC,sm(0x555555,.5,.5),.012,.5,.012,.06,.25,.04);ad(o3,gC,sm(0x555555,.5,.5),.012,.3,.012,-.04,.15,-.04);ad(o3,gC,sm(0x6a6a60,.9),.16,.03,.16,0,.015,0);
    ad(o3,gS,pk,.16,.1,.09,0,.56,0);ad(o3,gB,pk2,.12,.02,.06,-.15,.6,0).rotation.z=.25;
    o3.add(fn);fn.position.set(.13,.6,0);ad(fn,gC,pk,.018,.3,.018,.0,.15,0);
    fn.add(fh);fh.position.set(0,.3,0);ad(fh,gS,pk,.045,.04,.04,.02,.0,0);ad(fh,gK,sm(0x1a1a1a,.5),.02,.07,.02,.09,-.02,0).rotation.z=-1.8;ad(fh,gS,sm(0xffffff,.4),.008,.008,.008,.04,.01,.03);
    var fd=0;
    anims.push(function(t,dt){fd=Math.max(0,fd-dt);var d=(Math.sin(t*.4)>.92?1:0)+(fd>0?1:0);fn.rotation.z=-.15*Math.sin(t*.7)-Math.min(1,d)*.9;fh.rotation.z=Math.min(1,d)*-.9+Math.sin(t*.9)*.1;});
    item('f62_flamingo',-9.65,.5,-32.1,.5,['פלמינגו גינה 🦩 עומד על רגל אחת. כבר שעות.','הוא שוחה בדמיון. המים הם רק רעיון.','ורוד זה צבע, וזה גם עמדה.'],function(){fd=1.8;snd(700,520,.12,'sine');});
    F('flamingo','f2_balc');}catch(e){ERR('flamingo',e);}
  /* סדנה: מנורת שולחן מתכווננת */
  try{var o4=gp(-7.0,0,-26.35,0),la=new T.Group(),lb=new T.Group(),lm=sm(0x2f8a5a,.5,.3),lbulb=sm(0xfff2b0,.3,0,0x886620);
    ad(o4,gC,sm(0x7a5a2a,.7),.2,.5,.2,0,.25,0);ad(o4,gC,sm(0x2a2a2a,.4,.6),.1,.03,.1,0,.515,0);
    o4.add(la);la.position.set(0,.53,0);ad(la,gC,sm(0x2a2a2a,.4,.6),.012,.3,.012,0,.15,0);
    la.add(lb);lb.position.set(0,.3,0);ad(lb,gB,sm(0x2a2a2a,.4,.6),.28,.012,.012,.12,0,0);
    ad(lb,gK,lm,.09,.12,.09,.26,-.03,0).rotation.z=PI;ad(lb,gS,lbulb,.03,.03,.03,.26,-.06,0);
    var lt=0,lang=-.5;
    anims.push(function(t,dt){lt=Math.max(0,lt-dt);var tg=lt>0?-1.0+Math.sin(t*3)*.15:-.5+Math.sin(t*.5)*.08;lb.rotation.z+=(tg-lb.rotation.z)*Math.min(1,dt*4);la.rotation.z=Math.sin(t*.4)*.02;});
    item('f62_desklamp',-7.0,.8,-26.35,.5,['מנורת שולחן 💡 עם זרוע מתכווננת. היא מאירה על התפרים.','הזרוע זזה. עכשיו האור על המחט.','"עוד קצת אור," היא מבקשת. אין בה נורה חדשה, רק חשק.'],function(){lt=1.6;snd(280,360,.08,'square');});
    F('desklamp','f2_work');}catch(e){ERR('desklamp',e);}
});
