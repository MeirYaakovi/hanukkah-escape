addWing('r74_floor2',function(C){try{
  /* ריצה 74: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r74force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r74_'+k]=room;C.feats.push('r74:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10),gP=new T.ConeGeometry(1,1,4),gT=new T.TorusGeometry(1,.14,6,16),gD=new T.CircleGeometry(1,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r74=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0 10px;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:16px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r74force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR74=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r74games=C.r74games||{};C.r74games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],lastT=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;if(t-lastT<.033)return;var dt=Math.min(.1,t-lastT);lastT=t;for(var i=0;i<anims.length;i++)anims[i](t,dt);});

  /* ===== משחקים ===== */
  /* האמבטיה: שעוני חול. מודדים זמן מדויק בשני שעוני חול */
  variant('f2_bath','hourglass2',function(box,g){
    function bfs(A,B,N){var s0=[0,0,0],seen={'0,0,0':1},q=[[s0,[]]];
      while(q.length){var c=q.shift(),s=c[0],p=c[1];if(s[2]===N)return p;
        var nx=[['A',[A-s[0],s[1],s[2]]],['B',[s[0],B-s[1],s[2]]]];var m=Math.min(s[0]||99,s[1]||99);if(s[0]||s[1])nx.push(['W',[Math.max(0,s[0]-m),Math.max(0,s[1]-m),s[2]+m]]);
        for(var i=0;i<nx.length;i++){var t=nx[i][1],k=t.join(',');if(t[2]>N||seen[k])continue;seen[k]=1;q.push([t,p.concat(nx[i][0])]);}}
      return null;}
    var CF=[[4,7,9],[3,5,7],[5,8,11],[3,8,10]].filter(function(c){return bfs(c[0],c[1],c[2]);});if(!CF.length)CF=[[4,7,9]];
    var cf=CF[ri(0,CF.length-1)],A=cf[0],B=cf[1],N=cf[2],a=0,b=0,t=0;
    head(box,'⏳ שעוני החול','לפניכם שני שעוני חול. אפשר להפוך כל אחד מהם בכל רגע, ולהמתין עד שאחד מהם מתרוקן. צריך למדוד בדיוק '+N+' דקות. עברתם את הזמן? מתחילים מחדש.');
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:26px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function glass(lbl,cap){var w=el('div','text-align:center;font-size:14px',null,row);el('div','',lbl+' ('+cap+' דקות)',w);
      var bx=el('div','width:56px;height:96px;margin:4px auto;border:2px solid rgba(255,255,255,.4);border-radius:8px;position:relative;overflow:hidden;background:rgba(255,255,255,.06)',null,w);
      var top=el('div','position:absolute;left:0;right:0;top:0;background:#e8c070;transition:height .25s',null,bx);var bot=el('div','position:absolute;left:0;right:0;bottom:0;background:#e8c070;transition:height .25s',null,bx);
      el('div','position:absolute;left:0;right:0;top:48px;height:2px;background:rgba(255,255,255,.5)',null,bx);var tx=el('div','font-size:13px;opacity:.85',null,w);return {top:top,bot:bot,tx:tx,cap:cap};}
    var gA=glass('שעון א',A),gB2=glass('שעון ב',B);
    function paint(){[[gA,a],[gB2,b]].forEach(function(p){var q=p[0],v=p[1];q.top.style.height=(v/q.cap*46)+'px';q.bot.style.height=((q.cap-v)/q.cap*46)+'px';q.tx.textContent='למעלה '+v+' · למטה '+(q.cap-v);});info.textContent='עברו '+t+' דקות';}
    function flip(w){if(g.dead)return;if(w==='A')a=A-a;else b=B-b;snd(w==='A'?330:420,0,.05,'triangle');paint();}
    function wait(){if(g.dead)return;if(!a&&!b){C.sfx('bad');return;}var m=Math.min(a||99,b||99);a=Math.max(0,a-m);b=Math.max(0,b-m);t+=m;snd(220,0,.08,'sine');paint();
      if(t===N){C.sfx('ok');info.textContent='בדיוק '+N+' דקות!';g.later(function(){g.win('הזמן נמדד במדויק.');},500);}
      else if(t>N){info.textContent='עברו '+t+' דקות, יותר מדי. מתחילים מחדש.';g.later(reset,900);}}
    function reset(){a=b=t=0;paint();}
    var br=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0',null,box);
    el('button',BTN,'↻ הפוך א',br).onclick=function(){flip('A');};el('button',BTN,'↻ הפוך ב',br).onclick=function(){flip('B');};
    el('button',BTN,'⏱ המתן עד שנגמר',br).onclick=wait;el('button',BTN,'↺ מחדש',br).onclick=function(){if(!g.dead)reset();};
    paint();
    g.solve=function(){reset();var p=bfs(A,B,N)||[];p.forEach(function(c){if(c==='W')wait();else flip(c);});};
  });
  /* חדר הילדים: ערימת הלביבות. הופכים מרית ומסדרים לפי גודל */
  variant('f2_nurs','latkestack',function(box,g){
    head(box,'🥞 ערימת הלביבות','הלביבות התערבבו. סדרו אותן כך שהקטנה למעלה והגדולה למטה. לחיצה על לביבה מכניסה אליה את המרית והופכת אותה ואת כל מה שמעליה.');
    var n=5,st=[],mv=0,rows=[];
    for(var i=1;i<=n;i++)st.push(i);
    function flip(k){var h=st.slice(0,k+1).reverse();for(var j=0;j<=k;j++)st[j]=h[j];}
    for(var s=0;s<6||ok();s++)flip(ri(1,n-1));
    function ok(){return st.every(function(v,i){return v===i+1;});}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var col=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;margin:10px 0;direction:ltr',null,box);
    var cl=['#d8a64a','#c98f38','#b97a2c','#a86a22','#8f5a1c'];
    for(var r=0;r<n;r++)(function(r){var d=el('div','height:34px;border-radius:17px;cursor:pointer;touch-action:manipulation;border:2px solid rgba(60,30,0,.5);box-shadow:inset 0 3px 0 rgba(255,255,255,.25);transition:width .2s,background .2s',null,col);rows.push(d);d.onclick=function(){go(r);};})(r);
    function paint(){for(var r=0;r<n;r++){rows[r].style.width=(60+st[r]*38)+'px';rows[r].style.background=cl[st[r]-1];}info.textContent='היפוכים: '+mv;}
    function go(k){if(g.dead)return;if(k===0){C.sfx('bad');return;}flip(k);mv++;snd(300+k*60,0,.06,'triangle');paint();
      if(ok()){C.sfx('ok');info.textContent='הערימה מסודרת!';g.later(function(){g.win('הלביבות מסודרות.');},500);}}
    paint();
    g.solve=function(){for(var s=n;s>=2&&!ok();s--){var p=st.indexOf(s);if(p===s-1)continue;if(p>0)go(p);go(s-1);}};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),brass=sm(0xc8a040,.35,.7),clay=sm(0x9a5a3a,.8);
  /* האמבטיה: צמח טורף זבובים. לחיצה והמלכודת נסגרת */
  try{var FX=-10.5,FZ=-23.7,fo=gp(FX,0,FZ,0.4),fh1,fh2,fsn=0,fbug;
    ad(fo,gC,clay,.13,.2,.13,0,.1,0);ad(fo,gC,sm(0x7a4a2a,.8),.145,.03,.145,0,.215,0);ad(fo,gC,sm(0x3a2a1a,1),.115,.01,.115,0,.218,0);
    ad(fo,gC,sm(0x3f8a3a,.8),.012,.34,.012,0,.4,0);
    var leaf=sm(0x4aa040,.7);for(var q=0;q<3;q++){var lf=ad(fo,gS,leaf,.02,.12,.05,Math.cos(q*2.1)*.1,.27,Math.sin(q*2.1)*.1);lf.rotation.z=Math.cos(q*2.1)*.7;lf.rotation.x=-Math.sin(q*2.1)*.7;}
    var trap=new T.Group();fo.add(trap);trap.position.set(0,.58,0);
    fh1=new T.Group();fh2=new T.Group();trap.add(fh1);trap.add(fh2);
    var tm=sm(0x5ab04a,.6),tr=sm(0xc02838,.6,0,0x300408);
    ad(fh1,gS,tm,.07,.075,.012,0,.04,0);ad(fh1,gS,tr,.058,.06,.006,0,.04,.008);ad(fh2,gS,tm,.07,.075,.012,0,.04,0);ad(fh2,gS,tr,.058,.06,.006,0,.04,-.008);
    for(var tq=0;tq<4;tq++){ad(fh1,gK,sm(0xe8e8c0,.6),.005,.02,.005,-.045+tq*.03,.105,.002).rotation.z=PI;ad(fh2,gK,sm(0xe8e8c0,.6),.005,.02,.005,-.045+tq*.03,.105,-.002).rotation.z=PI;}
    fbug=ad(fo,gS,sm(0x222222,.5),.012,.012,.012,.15,.62,0);
    anims.push(function(t,dt){fsn=Math.max(0,fsn-dt);var open=fsn>0?(fsn>1.2?0:.05):.55+Math.sin(t*.6)*.1;var a=open*(fsn>0?.4:1);
      fh1.rotation.x=-a*1.2;fh2.rotation.x=a*1.2;trap.rotation.y=Math.sin(t*.25)*.4;
      fbug.visible=fsn<=0;fbug.position.set(Math.cos(t*2.2)*.16,.66+Math.sin(t*3.1)*.04,Math.sin(t*2.2)*.16);});
    item('f74_flytrap',FX,.45,FZ,.4,['צמח טורף זבובים 🪰 עם שיניים ירוקות. הוא מחכה בסבלנות.','הוא נסגר בנקישה. הזבוב ברח, הצמח שומר על כבוד.','"תודה על הקפיצה," הוא אומר. הוא לא התכוון לזה.'],function(){fsn=2.2;snd(520,140,.07,'square');});
    F('flytrap','f2_bath');}catch(e){}
  /* חדר הילדים: פיל משיכה על גלגלים. לחיצה מרימה חדק ומתריסה */
  try{var EX=10.6,EZ=-19.4,eo=gp(EX,0,EZ,PI+.3),eg=new T.Group(),trunk,earL,earR,whl=[],et=0;
    eo.scale.setScalar(1.4);var gr=sm(0x8a98a8,.7),pk=sm(0xe8a0a8,.8);
    ad(eo,gB,sm(0xc04830,.6),.3,.03,.18,0,.075,0);
    for(var wi=0;wi<4;wi++){var wc=ad(eo,gC,sm(0xe8c04a,.5),.04,.012,.04,wi<2?-.1:.1,.045,wi%2?-.1:.1);wc.rotation.x=PI/2;whl.push(wc);}
    eo.add(eg);eg.position.set(0,.09,0);
    ad(eg,gS,gr,.13,.1,.09,0,.12,0);ad(eg,gS,gr,.07,.07,.065,.14,.2,0);
    ad(eg,gC,gr,.03,.06,.03,-.07,.04,.04);ad(eg,gC,gr,.03,.06,.03,-.07,.04,-.04);ad(eg,gC,gr,.03,.06,.03,.07,.04,.04);ad(eg,gC,gr,.03,.06,.03,.07,.04,-.04);
    trunk=new T.Group();eg.add(trunk);trunk.position.set(.2,.19,0);ad(trunk,gC,gr,.016,.07,.016,.0,-.04,0).rotation.z=.2;
    earL=new T.Group();earR=new T.Group();eg.add(earL);eg.add(earR);earL.position.set(.13,.21,.05);earR.position.set(.13,.21,-.05);
    ad(earL,gS,pk,.04,.05,.01,0,0,.015);ad(earR,gS,pk,.04,.05,.01,0,0,-.015);
    ad(eg,gS,sm(0x111111,.5),.008,.008,.008,.2,.23,.035);ad(eg,gS,sm(0x111111,.5),.008,.008,.008,.2,.23,-.035);
    anims.push(function(t,dt){et=Math.max(0,et-dt);var k=et>0?1:0;trunk.rotation.z=k?1.1+Math.sin(t*14)*.15:Math.sin(t*1.2)*.1;
      earL.rotation.y=earR.rotation.y=0;earL.rotation.x=.35+Math.sin(t*(k?16:1.8))*(k?.35:.12);earR.rotation.x=-.35-Math.sin(t*(k?16:1.8))*(k?.35:.12);
      eg.position.y=.09+(k?Math.abs(Math.sin(t*10))*.012:0);if(k)for(var i=0;i<4;i++)whl[i].rotation.y+=dt*8;});
    item('f74_elephant',EX,.25,EZ,.4,['פיל משיכה על גלגלים 🐘 מחכה שמישהו יגרור אותו לסיבוב בחדר.','הוא הרים חדק והשמיע קול חצוצרה. התינוקות בחדר הסמוך התעוררו.','הוא לא שוכח. אבל הגלגלים שלו כבר יצאו מהמסלול.'],function(){et=1.8;snd(330,520,.14,'sawtooth');});
    F('elephant','f2_nurs');}catch(e){}
  /* חדר השינה: מנורת רצפה בצורת סהר. הזוהר נושם, ובלחיצה היא נדלקת חזק והסהר מתנדנד */
  try{var MX=-11.3,MZ=-18.4,mo=gp(MX,0,MZ,PI/2),mg=new T.Group(),mmat=sm(0xfff0b0,.4,0,0x806820),mb=0,gA=new T.TorusGeometry(1,.2,6,14,4.2);
    ad(mo,gC,sm(0x4a3220,.6),.14,.03,.14,0,.015,0);ad(mo,gC,brass,.015,1.25,.015,0,.65,0);ad(mo,gS,brass,.03,.03,.03,0,1.3,0);
    mo.add(mg);mg.position.set(0,1.5,0);var cr=ad(mg,gA,mmat,.17,.17,.17,0,0,0);cr.rotation.z=PI*.62;cr.scale.z=.45;
    ad(mg,gS,sm(0xffffff,.3,0,0xffffff),.012,.012,.012,.0,.05,.0);
    anims.push(function(t,dt){mb=Math.max(0,mb-dt);var e=.35+.12*Math.sin(t*.9)+(mb>0?.55*Math.min(1,mb):0);mmat.emissive.setRGB(e*.9,e*.72,e*.28);mg.rotation.y=Math.sin(t*.4)*.25+(mb>0?Math.sin(t*9)*.15*Math.min(1,mb):0);});
    item('f74_moonlamp',MX,1.3,MZ,.4,['מנורת רצפה בצורת סהר 🌙 מאירה בעדינות את פינת החדר.','הסהר התנדנד וקרן אור קטנה רקדה על הקיר.','היא לא ישנה בלילות. זו העבודה שלה.'],function(){mb=2.5;snd(700,1050,.12,'sine');});
    F('moonlamp','f2_master');}catch(e){}
  /* בית עוגיות ג'ינג'ר על כן עץ: ארובה מעשנת, חלונות מהבהבים */
  try{var GX=10.1,GZ=-23.6,go2=gp(GX,0,GZ,-PI/2),gb=0,gwin=[],sm1=[];
    ad(go2,gC,wood,.2,.04,.2,0,.02,0);ad(go2,gC,sm(0x6a4428,.7),.04,.42,.04,0,.23,0);ad(go2,gC,sm(0x7a5230,.7),.26,.04,.26,0,.46,0);
    var hb=sm(0xb8743a,.85);ad(go2,gB,hb,.2,.1,.15,0,.54,0);var ro=ad(go2,gP,sm(0xf4ecec,.8),.17,.07,.17,0,.64,0);ro.rotation.y=PI/4;ro.scale.set(.2,.08,.15);
    ad(go2,gB,sm(0x6a3a1a,.8),.035,.065,.004,.0,.525,.152);
    ad(go2,gB,sm(0xf4ecec,.8),.025,.045,.025,.07,.7,-.03);
    for(var wi2=0;wi2<2;wi2++)gwin.push(ad(go2,gB,sm(0xffd860,.4,0,0x806010),.026,.026,.004,-.06+wi2*.12,.555,.152));
    var gd=[0xd83a4a,0x4ab04a,0x4a7ad8,0xe8c040];for(var gi=0;gi<5;gi++)ad(go2,gS,sm(gd[gi%4],.4,0,0x201008),.014,.014,.014,-.075+gi*.037,.612,.075);
    for(var sx=0;sx<3;sx++){var puf=ad(go2,gS,sm(0xe0e0e0,.9),.018,.018,.018,.07,.76,-.03);sm1.push(puf);}
    anims.push(function(t,dt){gb=Math.max(0,gb-dt);for(var i=0;i<3;i++){var p=((t*.35+i/3)%1);sm1[i].position.set(.07+p*.04,.74+p*.22,-.03+Math.sin(p*6+i)*.012);var s=.012+p*.03;sm1[i].scale.setScalar(s*(1-p*.4));}
      for(var j=0;j<2;j++){var on=gb>0?(Math.sin(t*16+j*3)>0):true;gwin[j].material.emissive.setHex(on?0x806010:0x100800);}});
    item('f74_ginger',GX,.6,GZ,.4,['בית עוגיות ג\'ינג\'ר 🏠 עם גגון סוכר וגומי מסטיק במקום רעפים. ריחו מדהים.','החלונות הבהבו. מישהו בבית עוגיות חוגג חג.','אל תנסו לנגוס בו. הוא מיועד לקישוט. (וגם הוא כבר נגוס פעמיים.)'],function(){gb=2.5;snd(880,1175,.09,'triangle');});
    F('ginger','f2_lib');}catch(e){}
}catch(e){console.error(e);}});
