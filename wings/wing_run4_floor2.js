/* wing_run4_floor2: ריצה 4, קומה שנייה: 3 משחקי חדר חדשים (חדר השינה, חדר הילדים, המרפסת)
   ועוד 6 אביזרים (בית בובות, מראת עמידה, כיסא נדנדה, תוף, מנורת רצפה, גלגל מזל). */
addWing('run4_floor2',function(C){
  var T=C.THREE,S=C.scene;
  if(!C.feat)C.feat={};
  C.feats=C.feats||[];
  C.roomGames=C.roomGames||{};
  function FEAT(key,room){C.feat['f2_r4_'+key]=room;C.feats.push('run4:floor2-'+key.replace(/_/g,'-'));}
  function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
  function rew(pts,flag,msg){var iv=inv();if(iv[flag])return false;iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg);return true;}

  /* ========================= משחקי חדר ========================= */
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function rnd(n){return Math.floor(Math.random()*n);}
  var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;padding:0 6px';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  var last={};
  function def(id,fn){
    var f=function(box,done){var g={dead:false,won:false};if(last[id])last[id].dead=true;last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;}

  /* א. חדר השינה: חידת הכריות, השלימו את הסדרה (3 סבבים) */
  def('f2_master',function(box,g){
    head(box,'🛏️ חידת הכריות','על המיטה מונחות כריות ממוספרות בסדר מסוים. איזו כרית חסרה בסוף הסדרה? ענו נכון שלוש פעמים.');
    var st=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin-bottom:10px;flex-wrap:wrap',null,box);
    var opts=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;flex-wrap:wrap',null,box);
    var round=0,ans=0,obtn=[];
    function seq(){var t=rnd(4),a,d,r,p,q,s,k,i,terms=[];
      if(t===0){a=2+rnd(8);d=2+rnd(5);for(i=0;i<5;i++)terms.push(a+d*i);}
      else if(t===1){a=1+rnd(4);r=2+rnd(2);for(i=0;i<5;i++)terms.push(a*Math.pow(r,i));}
      else if(t===2){s=1+rnd(6);p=2+rnd(4);q=1+rnd(4);if(p===q)q=p+1;terms.push(s);for(i=0;i<4;i++)terms.push(terms[i]+(i%2?q:p));}
      else{k=rnd(5);var n0=1+rnd(3);for(i=0;i<5;i++)terms.push((n0+i)*(n0+i)+k);}
      return terms;}
    function nextRound(){
      var tm=seq();ans=tm[4];row.textContent='';
      for(var i=0;i<4;i++)el('div','min-width:46px;height:46px;line-height:46px;text-align:center;font-size:20px;font-weight:bold;border-radius:14px;background:#f4e6c8;color:#5a2a30;border:2px solid #b89a4a',String(tm[i]),row);
      el('div','min-width:46px;height:46px;line-height:46px;text-align:center;font-size:22px;font-weight:bold;border-radius:14px;background:#7a2a3a;color:#ffe9b0;border:2px dashed #ffe9b0','?',row);
      var set=[ans],dd=[1,2,3,-1,-2,4,-3,5];dd=shuf(dd);
      for(i=0;set.length<4&&i<dd.length;i++){var v=ans+dd[i];if(v>0&&set.indexOf(v)<0)set.push(v);}
      var o=shuf(set);opts.textContent='';obtn=[];
      o.forEach(function(v){var b=el('button',BTN+';min-width:62px;font-size:22px;background:#f4e6c8;color:#5a2a30',String(v),opts);b.dataset.v=v;obtn.push(b);
        b.onclick=function(){if(g.won)return;pick(v);};});
      st.textContent='סבב '+(round+1)+' מתוך 3';}
    function pick(v){
      if(v===ans){round++;try{C.sfx('pick');}catch(e){}
        if(round>=3){st.textContent='כל הכריות במקומן!';setTimeout(function(){g.win('השלמתם שלוש סדרות: מי שמחפש את הכלל שמאחורי המספרים תמיד מוצא את הכרית החסרה.');},250);return;}
        nextRound();}
      else{try{C.sfx('bad');}catch(e){}st.textContent='לא מתאים. נסו שוב (הסבב מתחלף).';round=Math.max(0,round);nextRound();}}
    g.solve=function(){var guard=10;while(!g.won&&!g.dead&&guard-->0)pick(ans);};
    nextRound();
  });

  /* ב. חדר הילדים: מגדל הקוביות (מגדל האנוי, 3 קוביות) */
  def('f2_nurs',function(box,g){
    head(box,'🧱 מגדל הקוביות','העבירו את כל המגדל לעמוד השמאלי. מזיזים קובייה אחת בכל פעם, ואסור להניח גדולה על קטנה. הקישו על עמוד כדי לבחור ועל עמוד אחר כדי להניח.');
    var st=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px;color:#bfe3ff',null,box);
    var area=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;align-items:flex-end',null,box);
    var cols=['#e0504a','#e8b030','#4aa8e8'],pegs,sel,moves;
    function reset(){pegs=[[3,2,1],[],[]];sel=null;moves=0;}
    function draw(){area.textContent='';
      for(var i=0;i<3;i++)(function(i){
        var p=el('button','position:relative;width:96px;height:150px;border:2px solid '+(sel===i?'#ffe9b0':'rgba(255,255,255,.2)')+';border-radius:12px;background:'+(sel===i?'rgba(255,233,176,.18)':'rgba(255,255,255,.06)')+';display:flex;flex-direction:column-reverse;align-items:center;padding:0 0 6px;cursor:pointer;touch-action:manipulation',null,area);
        el('div','position:absolute;bottom:6px;width:8px;height:128px;background:#8a6a3a;border-radius:4px',null,p);
        pegs[i].forEach(function(s){el('div','position:relative;z-index:1;height:30px;margin-top:2px;border-radius:8px;border:2px solid rgba(0,0,0,.35);width:'+(26+s*20)+'px;background:'+cols[s-1],null,p);});
        p.onclick=function(){click(i);};})(i);}
    function mv(a,b){var d=pegs[a].pop();pegs[b].push(d);moves++;}
    function ok(a,b){if(!pegs[a].length)return false;var t=pegs[a][pegs[a].length-1],u=pegs[b][pegs[b].length-1];return !u||u>t;}
    function check(){draw();if(pegs[0].length===3){st.textContent='';setTimeout(function(){g.win('המגדל עבר עמוד ב־'+moves+' מהלכים: קובייה קטנה תמיד עולה על גדולה.');},250);}else st.textContent='מהלכים: '+moves;}
    function click(i){if(g.won||g.dead)return;
      if(sel===null){if(pegs[i].length){sel=i;try{C.sfx('pick');}catch(e){}}draw();return;}
      if(sel===i){sel=null;draw();return;}
      if(ok(sel,i)){mv(sel,i);sel=null;try{C.sfx('pick');}catch(e){}check();}
      else{try{C.sfx('bad');}catch(e){}st.textContent='אי אפשר להניח גדולה על קטנה';sel=null;draw();}}
    el('button',BTN+';display:block;margin:10px auto 0;font-size:14px','🔄 התחלה מחדש',box).onclick=function(){if(g.won)return;reset();draw();st.textContent='';};
    /* פתרון: מגדל האנוי, המגדל מתחיל בעמוד הימני (3) ועובר לשמאלי. */
    g.solve=function(){reset();pegs=[[],[],[3,2,1]];
      (function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv(a,c);h(n-1,b,a,c);})(3,2,1,0);check();};
    reset();pegs=[[],[],[3,2,1]];draw();
  });

  /* ג. המרפסת: כוכבים וירחים מחליפים מקום */
  def('f2_balc',function(box,g){
    head(box,'🌙 כוכבים וירחים','הכוכבים ⭐ זזים רק ימינה והירחים 🌙 רק שמאלה. אפשר לזוז למשבצת ריקה סמוכה, או לקפוץ מעל חבר מהצד השני. החליפו את הצדדים.');
    var st=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr',null,box);
    var s,GOAL='mmm.sss',moves;
    function reset(){s='sss.mmm'.split('');moves=0;}
    function nexts(a,i){var c=a[i],d=c==='s'?1:c==='m'?-1:0;if(!d)return -1;
      if(a[i+d]==='.')return i+d;
      if(a[i+d]&&a[i+d]!=='.'&&a[i+d]!==c&&a[i+2*d]==='.')return i+2*d;return -1;}
    function draw(){row.textContent='';
      for(var i=0;i<7;i++)(function(i){var c=s[i];
        var b=el('button',BTN+';flex:1 1 0;min-width:0;max-width:46px;height:56px;font-size:24px;padding:0;background:'+(c==='.'?'rgba(0,0,0,.35)':'rgba(255,255,255,.12)'),c==='s'?'⭐':c==='m'?'🌙':'',row);
        b.onclick=function(){go(i);};})(i);}
    function go(i){if(g.won||g.dead)return;var j=nexts(s,i);if(j<0){try{C.sfx('bad');}catch(e){}return;}
      s[j]=s[i];s[i]='.';moves++;try{C.sfx('pick');}catch(e){}draw();
      if(s.join('')===GOAL){st.textContent='';setTimeout(function(){g.win('הכוכבים והירחים החליפו צדדים ב־'+moves+' מהלכים: צריך לחשוב כמה צעדים קדימה.');},250);}
      else st.textContent='מהלכים: '+moves;}
    el('button',BTN+';display:block;margin:10px auto 0;font-size:14px','🔄 התחלה מחדש',box).onclick=function(){if(g.won)return;reset();draw();st.textContent='';};
    g.solve=function(){var start=s.join(''),q=[start],par={},seen={},k,cur,a,i,j,mvs=[];seen[start]=1;
      while(q.length){cur=q.shift();if(cur===GOAL)break;a=cur.split('');
        for(i=0;i<7;i++){j=nexts(a,i);if(j<0)continue;var b=a.slice();b[j]=b[i];b[i]='.';k=b.join('');if(!seen[k]){seen[k]=1;par[k]=[cur,i];q.push(k);}}}
      if(!seen[GOAL]){reset();draw();return g.solve();}
      cur=GOAL;while(cur!==start){mvs.unshift(par[cur][1]);cur=par[cur][0];}
      mvs.forEach(function(i){go(i);});};
    reset();draw();
  });

  FEAT('master_pillows','f2_master');FEAT('nurs_tower','f2_nurs');FEAT('balc_swap','f2_balc');

  /* ========================= אביזרים ========================= */
  var matC={},geoC={},GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,12,8);
  function mt(c,r,m){var k=c+'_'+r+'_'+(m||0);return matC[k]||(matC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.8:r,metalness:m||0}));}
  function gcy(rt,rb,h,s){var k=rt+'_'+rb+'_'+h+'_'+s;return geoC[k]||(geoC[k]=new T.CylinderGeometry(rt,rb,h,s||10));}
  function B(g,w,h,d,m,x,y,z,rx,ry,rz){var o=new T.Mesh(GB,m);o.scale.set(w,h,d);o.position.set(x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
  function Cy(g,rt,rb,h,m,x,y,z,s,rx,rz){var o=new T.Mesh(gcy(rt,rb,h,s),m);o.position.set(x,y,z);if(rx||rz)o.rotation.set(rx||0,0,rz||0);g.add(o);return o;}
  function Sp(g,a,b,c,m,x,y,z){var o=new T.Mesh(GS,m);o.scale.set(a,b,c);o.position.set(x,y,z);g.add(o);return o;}
  function P(x,z,ry,fn){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;fn(g);S.add(g);return g;}
  var wood=mt(0x6a4524,.7),wood2=mt(0x8a5a2e,.7),gold=mt(0xc9a24a,.4,.5),cream=mt(0xf0e4c8,.9),red=mt(0xb02a3a,.7),blue=mt(0x2a62a8,.7),yel=mt(0xe0b030,.6),grn=mt(0x3a8a44,.7);
  var rock=0,rocker=null,spin=null,wheelM=null,drumAC=null;
  var glowTex=C.canvasTex(64,64,function(c){var q=c.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,245,200,1)');q.addColorStop(.35,'rgba(255,200,100,.5)');q.addColorStop(1,'rgba(255,160,50,0)');c.fillStyle=q;c.fillRect(0,0,64,64);});
  var lampOn=true,lampShade=null,lampGlow=null;
  var shadeOn=new T.MeshStandardMaterial({color:0xf6e2a0,emissive:0xffc860,emissiveIntensity:.9,roughness:.8,side:T.DoubleSide}),
      shadeOff=new T.MeshStandardMaterial({color:0xcdbd90,emissive:0x000000,roughness:.8,side:T.DoubleSide});

  C.atY(3.6,function(){
    /* ב. חדר הילדים: בית בובות בפינה */
    try{
      P(4.6,-16.7,Math.PI,function(g){
        var wl=mt(0xe8d4a8,.9),rf=mt(0xa8402e,.8),fl=mt(0xc9a06a,.8);
        B(g,.74,.04,.4,wood,0,.02,0);B(g,.7,.03,.36,fl,0,.45,0);B(g,.7,.03,.36,fl,0,.87,0);
        B(g,.7,.9,.03,wl,0,.45,-.17);B(g,.03,.9,.36,wl,-.34,.45,0);B(g,.03,.9,.36,wl,.34,.45,0);
        B(g,.03,.4,.3,wl,0,.65,0);
        [-.18,.18].forEach(function(s){B(g,.46,.04,.52,rf,s,1.0,0,0,0,-s*3.2);});
        B(g,.1,.22,.1,mt(0x8a3a2a,.9),.22,1.18,-.08);
        /* ריהוט זעיר */
        B(g,.2,.08,.12,red,-.18,.5,-.1);B(g,.2,.1,.02,wood,-.18,.55,-.17);
        B(g,.12,.1,.12,blue,.2,.51,-.05);B(g,.14,.02,.14,wood2,.2,.57,-.05);
        B(g,.22,.06,.14,grn,-.1,.92,-.05);B(g,.08,.1,.08,yel,.2,.93,.05);
        Sp(g,.04,.05,.04,mt(0xf0c8a0,.8),-.18,.58,-.1);
        /* דלת וחלון בחזית */
        B(g,.12,.22,.02,wood2,0,.12,.18);
      });
      var di=0,dm=['🏠 בית בובות עם שתי קומות, גג אדום וארובה. בקומה העליונה ספה ירוקה ושולחן קטן.','בחדר השינה הקטן יש מיטה אדומה ובובה אחת שנרדמה. שקט שם.','על הדלת תלוי שלט זעיר: "לא להפריע, מדליקים נרות".','מישהו השאיר בסלון הזעיר סופגנייה בגודל של כפתור 🍩'];
      C.mkHit('f2r4dollhouse',4.6,.5,-16.7,.55);
      C.items.f2r4dollhouse=function(){C.sfx('pick');C.toast(dm[di++%dm.length]);};
      FEAT('nurs_dollhouse','f2_nurs');
    }catch(e){try{console.error('r4 dollhouse',e);}catch(_){}}

    /* א. חדר השינה: מראת עמידה על רגליים */
    try{
      P(-5.0,-21.3,0,function(g){
        var frame=mt(0x5a3820,.6),glass=new T.MeshStandardMaterial({color:0xb8d0dc,emissive:0x3a5260,roughness:.2,metalness:.3});
        B(g,.7,1.5,.05,frame,0,.98,0,-.08);B(g,.54,1.32,.02,glass,0,.98,.03,-.08);
        B(g,.06,.34,.06,frame,-.3,.17,.03);B(g,.06,.34,.06,frame,.3,.17,.03);
        B(g,.7,.04,.2,frame,0,.04,.02);
        Sp(g,.05,.05,.05,gold,-.34,1.75,0);Sp(g,.05,.05,.05,gold,.34,1.75,0);
        B(g,.5,.05,.03,red,0,1.66,.05,-.08);B(g,.07,1.1,.005,mt(0xeaf4fa,.1),-.14,.98,.045,-.08,0,.12);
      });
      var cn=0,cm=['🪞 מראת עמידה גדולה. את מי שמסתכל בה היא תמיד מחזירה מסודר יותר ממה שהוא באמת.','בראי רואים את החדר כולו, ובפינה שלו עומד מישהו שנראה בדיוק כמוכם. חשוד.','על הזכוכית נשאר כתם קטן בצורת סביבון. כנראה ילד התכוון לצייר משהו.'];
      C.mkHit('f2r4cheval',-5.0,1.0,-21.2,.6);
      C.items.f2r4cheval=function(){C.sfx('pick');C.toast(cm[cn++%cm.length]);};
      FEAT('master_cheval','f2_master');
    }catch(e){try{console.error('r4 cheval',e);}catch(_){}}

    /* ג. המרפסת: כיסא נדנדה עם שמיכה */
    try{
      P(-10.4,-30.95,Math.PI/2,function(g){
        var inner=new T.Group();g.add(inner);rocker=inner;
        var ch=mt(0x7a5030,.7);
        B(inner,.5,.05,.46,ch,0,.42,0);
        B(inner,.5,.6,.04,ch,0,.72,-.22,-.15);
        B(inner,.05,.05,.46,ch,-.26,.6,0);B(inner,.05,.05,.46,ch,.26,.6,0);
        B(inner,.05,.3,.05,ch,-.26,.45,-.1);B(inner,.05,.3,.05,ch,.26,.45,-.1);B(inner,.05,.3,.05,ch,-.26,.45,.2);B(inner,.05,.3,.05,ch,.26,.45,.2);
        B(inner,.05,.06,.8,ch,-.26,.1,0);B(inner,.05,.06,.8,ch,.26,.1,0);
        B(inner,.05,.06,.14,ch,-.26,.15,.4,.5);B(inner,.05,.06,.14,ch,.26,.15,.4,.5);B(inner,.05,.06,.14,ch,-.26,.15,-.4,-.5);B(inner,.05,.06,.14,ch,.26,.15,-.4,-.5);
        B(inner,.44,.04,.5,red,0,.47,.05);B(inner,.44,.5,.04,mt(0xd4a24a,.9),0,.72,-.19,-.15);
      });
      var rn=0,rm=['🪑 כיסא נדנדה מעץ עם שמיכת צמר אדומה. חורק חרישית, ככה שאפשר לדעת מי ישב בו.','מי שיושב כאן בלילה רואה את הכוכבים והחנוכייה של השכנים. חג שמח, שכנים!','על המשענת מונח ספר פתוח, הפוך. מי שקרא אותו עזב באמצע משפט.'];
      C.mkHit('f2r4rocker',-10.4,.6,-30.95,.6);
      C.items.f2r4rocker=function(){rock=3;C.sfx('pick');C.toast(rm[rn++%rm.length]);};
      C.winAnim.push(function(t){if(rock>0&&rocker){rock=Math.max(0,rock-.016);rocker.rotation.x=Math.sin(t*3.2)*.12*Math.min(1,rock);if(!rock)rocker.rotation.x=0;}});
      FEAT('balc_rocker','f2_balc');
    }catch(e){try{console.error('r4 rocker',e);}catch(_){}}

    /* ד. חדר המוזיקה: תוף עם מקלות, צליל בלחיצה */
    try{
      P(5.5,-29.1,0,function(g){
        var shell=mt(0xb8302a,.5),skin=mt(0xf2ead6,.7);
        Cy(g,.3,.3,.3,shell,0,.55,0,18);Cy(g,.305,.305,.02,skin,0,.71,0,18);Cy(g,.31,.31,.03,gold,0,.4,0,18);Cy(g,.31,.31,.03,gold,0,.68,0,18);
        [-1,1].forEach(function(s){B(g,.04,.5,.04,wood,s*.2,.28,.1*s,.2*s,0,.15*s);});
        B(g,.04,.5,.04,wood,0,.28,-.2,-.25);
        Cy(g,.012,.012,.3,wood2,-.08,.76,.05,6,0,1.35);Cy(g,.012,.012,.3,wood2,.1,.76,-.03,6,0,1.55);
        Sp(g,.02,.02,.02,cream,-.22,.78,.05);Sp(g,.02,.02,.02,cream,-.04,.78,-.03);
      });
      var dn=0,dm2=['🥁 בום!','🥁 בום־בום־טק!','🥁 הפעם מישהו בקומה למטה בטח קפץ.','🥁 התוף של הנכד: חזק, קצבי, ובלי שום קשר לתווים.'];
      C.mkHit('f2r4drum',5.5,.65,-29.1,.45);
      C.items.f2r4drum=function(){
        try{drumAC=drumAC||new (window.AudioContext||window.webkitAudioContext)();var a=drumAC,o=a.createOscillator(),gn=a.createGain();o.type='sine';o.frequency.setValueAtTime(190,a.currentTime);o.frequency.exponentialRampToValueAtTime(55,a.currentTime+.18);gn.gain.setValueAtTime(.5,a.currentTime);gn.gain.exponentialRampToValueAtTime(.001,a.currentTime+.3);o.connect(gn);gn.connect(a.destination);o.start();o.stop(a.currentTime+.32);}catch(e){}
        C.sfx('pick');C.toast(dm2[dn++%dm2.length]);};
      FEAT('music_drum','f2_music');
    }catch(e){try{console.error('r4 drum',e);}catch(_){}}

    /* ה. הספרייה: מנורת רצפה עם אהיל מוארך, נדלקת ונכבית */
    try{
      P(11.2,-25.6,0,function(g){
        Cy(g,.17,.19,.04,mt(0x2a2a2a,.5,.3),0,.02,0,14);Cy(g,.016,.016,1.45,gold,0,.76,0,6);Sp(g,.04,.04,.04,gold,0,1.5,0);
        lampShade=Cy(g,.14,.24,.32,shadeOn,0,1.64,0,14);
        lampGlow=new T.Sprite(new T.SpriteMaterial({map:glowTex,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.7,fog:true}));
        lampGlow.position.set(0,1.62,0);lampGlow.scale.set(1.3,1.3,1);g.add(lampGlow);
      });
      var ln=0,lm=['💡 מנורת רצפה נדלקה, והספרים סביב קיבלו גוון זהוב.','🌑 המנורה כבויה. עכשיו רק האור מהחלון.'];
      C.mkHit('f2r4lamp',11.2,1.2,-25.6,.45);
      C.items.f2r4lamp=function(){lampOn=!lampOn;lampShade.material=lampOn?shadeOn:shadeOff;lampGlow.visible=lampOn;C.sfx(lampOn?'ok':'pick');C.toast(lampOn?lm[0]:lm[1]);ln++;};
      FEAT('lib_floorlamp','f2_lib');
    }catch(e){try{console.error('r4 lamp',e);}catch(_){}}

    /* ו. חדר המשחקים: גלגל מזל על הקיר (+10 נקודות בפעם הראשונה שנוחתים על הכוכב) */
    try{
      var PR=['נר','כוכב','סביבון','מתנה','ממתק','מטבע','לב','שמן'],PC=['#c8402e','#e8b030','#2a62a8','#3a8a44','#a85a2e','#c9a24a','#c83a6a','#6a4aa8'];
      var wt=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#2a1a10';c.fillRect(0,0,w,h);c.translate(128,128);
        for(var i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);c.beginPath();c.moveTo(0,0);c.arc(0,0,120,-Math.PI/2-Math.PI/8,-Math.PI/2+Math.PI/8);c.closePath();c.fillStyle=PC[i];c.fill();
          c.fillStyle='#fff';c.font='bold 22px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(i===1?'★':PR[i],0,-84);c.restore();}
        c.beginPath();c.arc(0,0,14,0,7);c.fillStyle='#ffe9b0';c.fill();});
      P(5.0,-30.7,Math.PI,function(g){
        Cy(g,.52,.52,.05,wood,0,1.7,.0,20,Math.PI/2);
        var wm=new T.Mesh(new T.CircleGeometry(.46,24),new T.MeshStandardMaterial({map:wt,roughness:.6}));wm.position.set(0,1.7,.035);g.add(wm);wheelM=wm;
        var pt=new T.Mesh(new T.ConeGeometry(.06,.14,3),mt(0xf0f0f0,.4,.3));pt.position.set(0,2.24,.06);pt.rotation.z=Math.PI;g.add(pt);
        Sp(g,.05,.05,.05,gold,0,1.7,.06);
      });
      var spinning=false,sa=0,sb=0,st0=0,dur=0,wr=0;
      C.mkHit('f2r4wheel',5.0,1.7,-30.8,.55);
      C.items.f2r4wheel=function(){
        if(spinning)return;spinning=true;C.sfx('pick');st0=0;sa=wr;sb=wr+Math.PI*2*(3+Math.random()*2)+Math.floor(Math.random()*8)*Math.PI/4;dur=2.6;
        var t0=null;spin=function(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);wr=sa+(sb-sa)*e;wheelM.rotation.z=wr;
          if(k>=1){spin=null;spinning=false;wr=wr%(Math.PI*2);wheelM.rotation.z=wr;
            var idx=((Math.round(wr/(Math.PI/4))%8)+8)%8,p=PR[idx];
            if(idx===1){if(!rew(10,'f2r4_wheel','⭐ נחתתם על הכוכב! +10 נקודות. הגלגל חורק מאושר.'))C.toast('⭐ שוב הכוכב! הנקודות כבר ניתנו, אבל החגיגה תמיד פתוחה.');}
            else C.toast('🎡 הגלגל נעצר על "'+p+'". נסו שוב, הכוכב מחכה.');}};
      };
      C.winAnim.push(function(t){if(spin)spin(t);});
      FEAT('games_wheel','f2_games');
    }catch(e){try{console.error('r4 wheel',e);}catch(_){}}
  });
});
