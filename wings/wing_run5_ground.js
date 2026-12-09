/* wing_run5_ground: קומת הקרקע, ריצה 5. ארבעה משחקי חדר (exit_r, exit_b, pool_r, pool_b) ושלושה פריטי ריהוט.
   כל משחק: C.roomGames[id](box,done) עם solveForTest. תמיד פתיר, בלי תשובות כתובות. */
addWing('run5_ground',function(C){
  var T=C.THREE,scene=C.scene;
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(key,room){C.feat['ground_r5_'+key]=room;C.feats.push('run5:ground-'+key);}
  function ERR(n,e){console.error('run5_ground '+n+': '+(e&&e.stack?e.stack:e));}
  var last={};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function rnd(n){return Math.floor(Math.random()*n);}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,key,fn){
    var f=function(box,done){var g={dead:false,won:false,timers:[]};
      if(last[id]){last[id].dead=true;(last[id].timers||[]).forEach(clearTimeout);}last[id]=g;
      g.later=function(fn2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)fn2();},ms);g.timers.push(t);return t;};
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
    if(!C.roomGames[id]){C.roomGames[id]=f;reg(key,id);}
  }

  /* 1. יציאת האדומים: אריזת מזוודה למשקל מדויק */
  def('exit_r','exit_packing',function(box,g){
    var ITEMS=[['🧥','מעיל'],['👟','נעליים'],['📘','ספר'],['🕎','חנוכייה'],['🧦','גרביים'],['🍩','סופגניות'],['🔦','פנס'],['🧣','צעיף']];
    var W=shuf([2,3,4,5,6,7,8,9,11]).slice(0,6),names=shuf(ITEMS).slice(0,6),pick=shuf([0,1,2,3,4,5]).slice(0,3),target=0,sel={},btns=[];
    pick.forEach(function(i){target+=W[i];});
    head(box,'🧳 אריזת מזוודה','המזוודה נסגרת רק כשהיא שוקלת בדיוק '+target+' ק״ג. בחרו חפצים לפי המשקל שלהם, ואז סגרו את הרוכסן.');
    var st=el('div','text-align:center;font-size:20px;margin-bottom:8px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:rtl',null,box);
    function sum(){var s=0;for(var k in sel)if(sel[k])s+=W[k];return s;}
    function upd(){var s=sum();st.textContent='⚖️ '+s+' / '+target+' ק״ג';st.style.color=s>target?'#ff8a80':'#ffe9b0';}
    names.forEach(function(n,i){var b=el('button',BTN+'padding:6px;line-height:1.3;font-size:16px',null,grid);b.innerHTML='<div style="font-size:28px">'+n[0]+'</div>'+n[1]+'<br>'+W[i]+' ק״ג';btns.push(b);
      b.onclick=function(){if(g.won)return;sel[i]=!sel[i];b.style.background=sel[i]?'#ffb347':'rgba(255,255,255,.1)';b.style.color=sel[i]?'#222':'#fff';sfx('pick');upd();};});
    var go=el('button',BTN+'display:block;margin:12px auto 0;padding:0 22px','🔒 סגירת רוכסן',box);
    go.onclick=function(){if(g.won)return;if(sum()===target){sfx('ok');g.later(function(){g.win('המזוודה נסגרה במשקל מדויק של '+target+' ק״ג.');},200);}
      else{sfx('bad');st.textContent='❌ הרוכסן נתקע ('+sum()+' ק״ג). נסו שילוב אחר';}};
    upd();
    g.solve=function(){btns.forEach(function(b,i){if(sel[i])b.click();});pick.forEach(function(i){btns[i].click();});go.click();};
  });

  /* 2. יציאת הכחולים: פנסי הדרך (3x3, לחיצה הופכת את התא ושכניו) */
  def('exit_b','exit_lanterns',function(box,g){
    head(box,'💡 פנסי הדרך','הדליקו את כל תשעת הפנסים. כל לחיצה הופכת את הפנס ואת ארבעת שכניו הישירים.');
    var N=3,S=[],cells=[],presses=[];
    function nb(i){var r=Math.floor(i/N),c=i%N,a=[i];if(r>0)a.push(i-N);if(r<N-1)a.push(i+N);if(c>0)a.push(i-1);if(c<N-1)a.push(i+1);return a;}
    function press(i){nb(i).forEach(function(k){S[k]=!S[k];});}
    var tries=0;do{S=[];for(var q=0;q<9;q++)S.push(true);presses=shuf([0,1,2,3,4,5,6,7,8]).slice(0,3+rnd(3));presses.forEach(press);tries++;}while(S.every(function(x){return x;})&&tries<20);
    var st=el('div','text-align:center;font-size:16px;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box);
    function draw(){var on=0;cells.forEach(function(b,i){b.textContent=S[i]?'💡':'🌑';b.style.background=S[i]?'#5a4a1a':'#1a1a22';if(S[i])on++;});st.textContent='פנסים דולקים: '+on+' / 9';return on;}
    for(var i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:72px;height:72px;font-size:32px',null,grid);cells.push(b);
      b.onclick=function(){if(g.won)return;press(k);sfx('pick');if(draw()===9){sfx('ok');g.later(function(){g.win('כל פנסי הדרך דולקים: הדרך החוצה מוארת.');},300);}};})(i);
    draw();
    g.solve=function(){presses.forEach(function(k){cells[k].click();});};
  });

  /* 3. מרפסת בריכה אדומה: שחזור רצף מצופים (סיימון) */
  def('pool_r','pool_buoys',function(box,g){
    head(box,'🛟 מצופי הבריכה','המצופים נדלקים בסדר מסוים. חזרו על הרצף בדיוק. אם טעיתם, הרצף יושמע שוב.');
    var COL=['#e5484d','#3b82f6','#f5c542','#3ecf8e'],NM=['אדום','כחול','צהוב','ירוק'],L=5,seq=[],pos=0,mode='show',btns=[];
    for(var i=0;i<L;i++)seq.push(rnd(4));
    var st=el('div','text-align:center;font-size:17px;margin-bottom:8px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,96px);gap:12px;justify-content:center',null,box);
    function flash(k,ms){var b=btns[k];b.style.opacity='1';b.style.transform='scale(1.12)';b.style.boxShadow='0 0 22px '+COL[k];g.later(function(){b.style.opacity='.55';b.style.transform='none';b.style.boxShadow='none';},ms||380);}
    function play(){mode='show';pos=0;st.textContent='👀 צפו ברצף...';seq.forEach(function(k,i){g.later(function(){flash(k,380);sfx('pick');},500+i*700);});g.later(function(){mode='in';pos=0;st.textContent='🎯 עכשיו אתם: 0 / '+L;},500+L*700);}
    for(var k=0;k<4;k++)(function(c){var b=el('button',BTN+'width:96px;height:96px;border-radius:50%;font-size:30px;background:'+COL[c]+';opacity:.55;transition:transform .12s',null,grid);b.textContent='🛟';b.setAttribute('aria-label',NM[c]);btns.push(b);
      b.onclick=function(){if(g.won||mode!=='in')return;flash(c,200);
        if(seq[pos]===c){pos++;sfx('pick');st.textContent='🎯 עכשיו אתם: '+pos+' / '+L;if(pos>=L){mode='done';sfx('ok');g.later(function(){g.win('חזרתם על רצף המצופים בלי טעות.');},300);}}
        else{sfx('bad');mode='show';st.textContent='❌ טעות, צפו שוב';g.later(play,700);}};})(k);
    g.later(play,300);
    g.solve=function(){g.timers.forEach(clearTimeout);mode='in';pos=0;seq.forEach(function(k){btns[k].click();});};
  });

  /* 4. מרפסת בריכה כחולה: שני כדי מים, למדוד כמות מדויקת */
  def('pool_b','pool_jugs',function(box,g){
    var cap=[3,5],target=4,path=null;
    function bfs(a,b,t){var q=[[0,0,[]]],seen={'0,0':1};
      while(q.length){var s=q.shift(),x=s[0],y=s[1];if(x===t||y===t)return s[2];
        var nx=[['fa',a,y],['fb',x,b],['ea',0,y],['eb',x,0],['ab',x-Math.min(x,b-y),y+Math.min(x,b-y)],['ba',x+Math.min(y,a-x),y-Math.min(y,a-x)]];
        for(var i=0;i<nx.length;i++){var k=nx[i][1]+','+nx[i][2];if(!seen[k]){seen[k]=1;q.push([nx[i][1],nx[i][2],s[2].concat(nx[i][0])]);}}}
      return null;}
    for(var tries=0;tries<60;tries++){var a=3+rnd(5),b=a+1+rnd(5),t=1+rnd(b-1);if(t===a||t===b)continue;var p=bfs(a,b,t);if(p&&p.length>=4&&p.length<=14){cap=[a,b];target=t;path=p;break;}}
    if(!path){cap=[3,5];target=4;path=bfs(3,5,4);}
    head(box,'🪣 כדי המים','יש כד של '+cap[0]+' ליטר וכד של '+cap[1]+' ליטר, בלי סימון מדידה. מלאו, רוקנו ושפכו מכד לכד עד שבאחד הכדים יש בדיוק '+target+' ליטר.');
    var v=[0,0],st=el('div','text-align:center;font-size:20px;margin-bottom:8px;direction:ltr',null,box),bars=[];
    var row=el('div','display:flex;gap:24px;justify-content:center;align-items:flex-end;margin-bottom:10px;direction:ltr',null,box);
    for(var j=0;j<2;j++){var w=el('div','width:70px;height:'+(cap[j]*22+8)+'px;border:3px solid #9fd8ff;border-top:none;border-radius:0 0 12px 12px;position:relative;overflow:hidden;background:rgba(0,0,0,.25)',null,row);
      var f=el('div','position:absolute;bottom:0;left:0;right:0;background:#3aa0e8;transition:height .25s',null,w);el('div','position:absolute;top:2px;left:0;right:0;text-align:center;font-size:13px;opacity:.8',cap[j]+' ל׳',w);bars.push(f);}
    function draw(){bars.forEach(function(f,j){f.style.height=(v[j]/cap[j]*100)+'%';});st.textContent=v[0]+' ל׳  |  '+v[1]+' ל׳';}
    function op(c){var x=v[0],y=v[1],a=cap[0],b=cap[1];
      if(c==='fa')x=a;else if(c==='fb')y=b;else if(c==='ea')x=0;else if(c==='eb')y=0;
      else if(c==='ab'){var m=Math.min(x,b-y);x-=m;y+=m;}else if(c==='ba'){var m2=Math.min(y,a-x);y-=m2;x+=m2;}
      v=[x,y];draw();sfx('pick');if(x===target||y===target){sfx('ok');g.later(function(){g.win('מדדתם בדיוק '+target+' ליטר.');},300);}}
    var OPS=[['fa','🚰 מלא קטן'],['fb','🚰 מלא גדול'],['ea','🗑️ רוקן קטן'],['eb','🗑️ רוקן גדול'],['ab','↔️ קטן לגדול'],['ba','↔️ גדול לקטן']];
    var grid=el('div','display:grid;grid-template-columns:repeat(2,1fr);gap:8px',null,box);
    OPS.forEach(function(o){var b=el('button',BTN+'font-size:16px;padding:4px 8px',o[1],grid);b.onclick=function(){if(!g.won)op(o[0]);};});
    draw();
    g.solve=function(){v=[0,0];path.forEach(function(c){if(!g.won)op(c);});};
  });

  /* ---------- פריטי ריהוט ---------- */
  var MC={};
  function M(hex,r){var k=hex+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.85:r}));}
  var UB=new T.BoxGeometry(1,1,1);
  function bx(g,w,h,d,hex,x,y,z,ry){var o=new T.Mesh(UB,M(hex));o.scale.set(w,h,d);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
  function tone(f,d,ty,v,at){try{var A=window.__ac4=window.__ac4||new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),gn=A.createGain(),t0=A.currentTime+(at||0);o.type=ty||'sine';o.frequency.value=f;gn.gain.setValueAtTime(v||.05,t0);gn.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(gn);gn.connect(A.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
  function msgs(name,arr,snd){var n=0;C.items[name]=function(){n++;C.toast(arr[(n-1)%arr.length]);sfx('pick');if(snd)snd();};}

  /* 5. סלון: מובייל סביבונים תלוי מהתקרה, מסתובבים לאט; לחיצה מסובבת מהר */
  try{(function(){
    var g=new T.Group();g.position.set(-2.3,3.15,1.7);scene.add(g);
    var cols=[0xe5484d,0x3b82f6,0xf5c542],ds=[],cone=new T.ConeGeometry(.09,.12,4);
    bx(g,.7,.015,.015,0x3a2a1a,0,0,0);
    for(var i=0;i<3;i++){var d=new T.Group();d.position.set((i-1)*.3,-.55-(i%2)*.18,0);g.add(d);
      bx(d,.008,.5+(i%2)*.18,.008,0xcccccc,0,.3+(i%2)*.09,0);
      bx(d,.14,.14,.14,cols[i],0,0,0);var c=new T.Mesh(cone,M(cols[i],.7));c.position.y=-.13;c.rotation.x=Math.PI;c.rotation.y=Math.PI/4;d.add(c);
      bx(d,.02,.06,.02,0x5a3a1e,0,.1,0);ds.push(d);}
    var spin=0,fr=0;
    C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<3;i++)ds[i].rotation.y=t*(.5+i*.2)+spin*Math.sin(t*9);g.rotation.z=Math.sin(t*.8)*.04;if(spin>0)spin=Math.max(0,spin-.02);});
    var MS=['🎐 מובייל סביבונים תלוי מהתקרה. נ, ג, ה, וגם סביבון אחד שנשאר בלי אות.','🎐 הסביבונים מסתובבים לאט. מי שמסתכל יותר מדי מקבל סחרחורת.','🎐 תלוי גבוה, בטוח מפני החתול.'];
    msgs('r5_dreidelmobile',MS,function(){spin=3;tone(520,.06,'triangle',.04,0);tone(660,.06,'triangle',.04,.08);});
    C.mkHit('r5_dreidelmobile',-2.3,2.55,1.7,.8);reg('dreidelmobile','hall');
  })();}catch(e){ERR('dreidelmobile',e);}

  /* 6. מרפסות הבריכה: גלגל הצלה על הקיר עם שלט "מציל", מתנדנד בלחיצה */
  try{[['pool_r',-3.93,-Math.PI/2,0xd8302c],['pool_b',3.93,Math.PI/2,0x1f4fa8]].forEach(function(q,k){
    var r=C.ridx(q[0]),g=new T.Group();g.position.set(q[1],1.75,r.cz-1.0);g.rotation.y=q[2];scene.add(g);
    var ring=new T.Group();g.add(ring);
    for(var i=0;i<8;i++){var a=i*Math.PI/4,seg=new T.Mesh(UB,M(i%2?0xffffff:q[3],.6));seg.scale.set(.2,.09,.07);seg.position.set(Math.cos(a)*.27,Math.sin(a)*.27,.06);seg.rotation.z=a+Math.PI/2;ring.add(seg);}
    bx(g,.06,.06,.05,0x8a6a3a,0,.4,.03);
    var sg=C.canvasTex(128,48,function(x,w,h){x.fillStyle='#fff3d0';x.fillRect(0,0,w,h);x.strokeStyle=k?'#1f4fa8':'#d8302c';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);x.fillStyle='#222';x.font='bold 30px Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('מציל',w/2,h/2);});
    var pl=new T.Mesh(new T.PlaneGeometry(.4,.15),new T.MeshBasicMaterial({map:sg,side:T.DoubleSide}));pl.position.set(0,-.5,.04);g.add(pl);
    var sw=0;C.winAnim.push(function(t){if(sw>0){ring.rotation.z=Math.sin(t*7)*.25*sw;sw=Math.max(0,sw-.012);if(!sw)ring.rotation.z=0;}});
    var nm='r5_ring_'+q[0].slice(-1);
    msgs(nm,['🛟 גלגל הצלה על הקיר. הוא מעולם לא הושלך, כי אף אחד כאן לא מוכן להירטב.','🛟 על השלט: "מציל בשירות". המציל בהפסקה כבר שלוש שעות.','🛟 קשור בחבל חזק. את הציפה עצמה אף אחד לא בדק.'],function(){sw=1;tone(330,.1,'sine',.04,0);tone(260,.12,'sine',.04,.1);});
    C.mkHit(nm,q[1]+(k?-.15:.15),1.75,r.cz-1.0,.45);reg('ring_'+q[0].slice(-1),q[0]);
  });}catch(e){ERR('ring',e);}

  /* 7. חדרי יציאה: מובייל מטוסי נייר תלוי מהתקרה, מסתובב לאט; לחיצה מצלצלת ומאיצה */
  try{[['exit_r',-7.6,0xd8302c],['exit_b',7.6,0x1d6fd6]].forEach(function(q){
    var g=new T.Group();g.position.set(q[1]+1.3,3.15,.9);scene.add(g);
    var sh=new T.Shape();sh.moveTo(.2,0);sh.lineTo(-.14,.1);sh.lineTo(-.08,0);sh.lineTo(-.14,-.1);sh.lineTo(.2,0);
    var pg=new T.ShapeGeometry(sh),arm=new T.Group();g.add(arm);
    bx(g,.012,.4,.012,0xcccccc,0,-.2,0);
    var ps=[];
    for(var i=0;i<3;i++){var a=i*Math.PI*2/3,pm=new T.Group();pm.position.set(Math.cos(a)*.38,-.5-i*.1,Math.sin(a)*.38);pm.rotation.y=-a-Math.PI/2;
      var w=new T.Mesh(pg,new T.MeshBasicMaterial({color:i?0xffffff:q[2],side:T.DoubleSide}));w.rotation.x=-Math.PI/2;w.rotation.z=.15;pm.add(w);
      bx(arm,.006,.28+i*.1,.006,0xcccccc,Math.cos(a)*.38,-.36-i*.05,Math.sin(a)*.38);arm.add(pm);ps.push(pm);}
    var spin=0,fr=0;
    C.winAnim.push(function(t){fr++;if(fr&1)return;arm.rotation.y=t*.45+spin*Math.sin(t*3);g.rotation.z=Math.sin(t*.7)*.03;if(spin>0)spin=Math.max(0,spin-.02);});
    var nm='r5_planes_'+q[0].slice(-1);
    msgs(nm,['✈️ מטוסי נייר תלויים מהתקרה. כולם מכוונים אל הדלת, בדיוק כמו כולנו.','✈️ המטוס הצבעוני מקופל מדף שנשאר מחוברת החידות.','✈️ הם מסתובבים בלי להתקדם, כמו בעיה שלא נפתרה בחדר הזה.'],function(){spin=3;tone(700,.05,'triangle',.04,0);tone(900,.05,'triangle',.04,.07);tone(1100,.08,'triangle',.04,.14);});
    C.mkHit(nm,q[1]+1.3,2.5,.9,.7);reg('planes_'+q[0].slice(-1),q[0]);
  });}catch(e){ERR('planes',e);}
});
