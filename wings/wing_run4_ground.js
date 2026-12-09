/* wing_run4_ground: קומת הקרקע, ריצה 4. שלושה משחקי חדר (garage, tower, archive) ושני פריטי ריהוט.
   כל משחק: C.roomGames[id](box,done) עם solveForTest. אין תשובות כתובות על קירות. */
addWing('run4_ground',function(C){
  var T=C.THREE,scene=C.scene;
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(key,room){C.feat['ground_r4_'+key]=room;C.feats.push('run4:ground-'+key);}
  function ERR(n,e){console.error('run4_ground '+n+': '+(e&&e.stack?e.stack:e));}
  var last={};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function rnd(n){return Math.floor(Math.random()*n);}
  function alive(box,g){return box.isConnected&&!g.dead;}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,key,fn){
    var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
    if(!C.roomGames[id]){C.roomGames[id]=f;reg(key,id);}
  }

  /* 1. מוסך: הידוק אומי גלגל בדפוס כוכב */
  def('garage','garage_lugnuts',function(box,g){
    head(box,'🛞 הידוק גלגל','חמש אומים על הגלגל. מהדקים בדפוס כוכב: אחרי כל אום מדלגים על האום הסמוך ועוברים לזה שאחריו. תתחילו מכל אום. טעות מרפה את כולם.');
    var N=5,order=[],s=rnd(N),i,done=0,nuts=[];
    for(i=0;i<N;i++)order.push((s+i*2)%N);
    var st=el('div','text-align:center;font-size:18px;margin-bottom:6px',null,box);
    var wrap=el('div','position:relative;width:220px;height:220px;margin:0 auto;border-radius:50%;background:radial-gradient(#555 0 28%,#222 29% 100%);border:6px solid #888;box-shadow:inset 0 0 20px #000',null,box);
    st.style.direction='ltr';function upd(){st.textContent='🔩 '+done+' / '+N;}
    for(i=0;i<N;i++)(function(k){
      var a=-Math.PI/2+k*2*Math.PI/N,b=el('button',BTN+'position:absolute;width:52px;height:52px;border-radius:50%;left:'+(110+Math.cos(a)*78-26)+'px;top:'+(110+Math.sin(a)*78-26)+'px;background:#9aa;font-size:22px','⚙️',wrap);nuts.push(b);
      b.onclick=function(){if(g.won)return;
        if(order[done]===k){done++;b.style.background='#ffb347';b.textContent='✔';b.disabled=true;sfx('pick');upd();if(done>=N)setTimeout(function(){g.win('הגלגל הוחזק בדפוס כוכב: כל האומים הודקו באופן אחיד.');},250);}
        else{done=0;nuts.forEach(function(x){x.style.background='#9aa';x.textContent='⚙️';x.disabled=false;});sfx('bad');upd();st.textContent='🔧 האומים התרופפו, מתחילים שוב';}};
    })(i);
    upd();
    g.solve=function(){order.forEach(function(k){nuts[k].click();});};
  });

  /* 2. מבוא המגדל: מגדל נרות (האנוי, 3 טבעות) */
  def('tower','tower_hanoi',function(box,g){
    head(box,'🕯️ מגדל הנרות','העבירו את שלושת הנרות מהעמוד השמאלי לעמוד הימני. מזיזים נר אחד בכל פעם, ולעולם לא נר גדול על קטן.');
    var P=[[3,2,1],[],[]],sel=-1,moves=0,cols=[];
    var st=el('div','text-align:center;font-size:17px;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:8px;direction:ltr;justify-content:center',null,box);
    var COL=['#ffb347','#e8d44d','#7fd3ff'];
    function draw(){cols.forEach(function(c,pi){c.textContent='';c.style.outline=(sel===pi)?'3px solid #fff':'none';
      P[pi].slice().reverse().forEach(function(d){var w=28+d*22;el('div','height:22px;border-radius:6px;background:'+COL[d-1]+';width:'+w+'px;margin:2px auto;text-align:center;line-height:22px;font-size:14px','🕯️',c);});
      // הערימה מצוירת מהקרקע
      c.style.justifyContent='flex-end';});
      st.textContent='מהלכים: '+moves+(moves>=1?'':'');}
    function mv(a,b){if(a===b||!P[a].length)return false;var d=P[a][P[a].length-1];if(P[b].length&&P[b][P[b].length-1]<d)return false;P[a].pop();P[b].push(d);moves++;return true;}
    function win(){return P[2].length===3;}
    for(var i=0;i<3;i++)(function(pi){
      var c=el('button','display:flex;flex-direction:column;justify-content:flex-end;width:30%;min-height:140px;background:#2a1a10;border:2px solid #7a5a3a;border-radius:10px;padding:4px;cursor:pointer;touch-action:manipulation;color:#fff',null,row);cols.push(c);
      c.onclick=function(){if(g.won)return;if(sel<0){if(P[pi].length){sel=pi;sfx('pick');}}else{var ok=mv(sel,pi);if(!ok&&sel!==pi)sfx('bad');else if(ok)sfx('pick');sel=-1;if(win()){draw();setTimeout(function(){g.win('כל הנרות עברו לעמוד האחר ב-'+moves+' מהלכים.');},250);return;}}draw();};
    })(i);
    el('div','text-align:center;font-size:12px;opacity:.7;margin-top:4px','(בחרו עמוד, ואז עמוד יעד)',box);
    function hv(n,a,b,c){if(n<1)return;hv(n-1,a,c,b);mv(a,b);hv(n-1,c,b,a);}
    draw();
    g.solve=function(){P=[[3,2,1],[],[]];hv(3,0,2,1);draw();if(win())g.win('כל הנרות עברו לעמוד האחר.');};
  });

  /* 3. ארכיון: סדר האותיות (מכונת הדפוס) */
  def('archive','archive_letters',function(box,g){
    head(box,'🔤 מכונת הדפוס','האותיות של שלוש מילות חג התפזרו על המגש. הקישו אותן בסדר הנכון.');
    var W=shuf(['סביבון','חנוכיה','סופגניה','מכבים','גבורה','נרות','שמן']).slice(0,3);
    var r=0,typed=[],tiles=[];
    var st=el('div','text-align:center;font-size:16px;margin-bottom:6px',null,box);
    var out=el('div','direction:rtl;text-align:center;font-size:30px;min-height:46px;letter-spacing:4px;color:#ffe9b0;background:#241a14;border-radius:10px;padding:4px;margin-bottom:8px',null,box);
    var tray=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:rtl',null,box);
    var bk=el('button',BTN+'display:block;margin:10px auto 0;padding:0 18px','⌫ מחק',box);
    function round(){var w=W[r],L,tries=0;do{L=shuf(w.split(''));tries++;}while(L.join('')===w&&tries<20);
      typed=[];tiles=[];tray.textContent='';st.textContent='מילה '+(r+1)+' מתוך 3 · '+w.length+' אותיות';render();
      L.forEach(function(ch,i){var b=el('button',BTN+'width:52px;height:56px;font-size:26px;background:#3a2a1a',ch,tray);b._ch=ch;b._used=false;tiles.push(b);
        b.onclick=function(){if(g.won||b._used)return;b._used=true;b.style.opacity='.3';typed.push(b);render();sfx('pick');check();};});}
    function render(){out.textContent=typed.map(function(b){return b._ch;}).join('')||'…';}
    function check(){var w=W[r];if(typed.length<w.length)return;var s=typed.map(function(b){return b._ch;}).join('');
      if(s===w){r++;sfx('ok');if(r>=3){setTimeout(function(){g.win('שלוש מילים הודפסו נכון.');},250);}else setTimeout(round,400);}
      else{sfx('bad');st.textContent='❌ לא נכון, מנסים שוב';typed.forEach(function(b){b._used=false;b.style.opacity='1';});typed=[];render();}}
    bk.onclick=function(){var b=typed.pop();if(b){b._used=false;b.style.opacity='1';render();}};
    round();
    g.solve=function(){var guard=0;(function step(){if(g.won||g.dead||guard++>6)return;var ti=r;
      W[r].split('').forEach(function(ch){for(var i=0;i<tiles.length;i++){if(!tiles[i]._used&&tiles[i]._ch===ch){tiles[i].click();break;}}});
      setTimeout(step,500);})();};
  });

  /* ---------- פריטי ריהוט ---------- */
  var MC={};
  function M(hex,r){var k=hex+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.85:r}));}
  var UB=new T.BoxGeometry(1,1,1),UC=new T.CylinderGeometry(1,1,1,12);
  function bx(g,w,h,d,hex,x,y,z,ry){var o=new T.Mesh(UB,M(hex));o.scale.set(w,h,d);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
  function cy(g,rt,rb,h,hex,x,y,z,rz){var o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,10),M(hex));o.position.set(x,y,z);if(rz)o.rotation.z=rz;g.add(o);return o;}
  function tone(f,d,ty,v,at){try{var A=window.__ac4=window.__ac4||new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),gn=A.createGain(),t0=A.currentTime+(at||0);o.type=ty||'sine';o.frequency.value=f;gn.gain.setValueAtTime(v||.05,t0);gn.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(gn);gn.connect(A.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}

  /* 4. סלון: סל עצי הסקה ליד האח, עם נקישות גחלים */
  try{(function(){
    var g=new T.Group();g.position.set(3.0,0,-1.0);scene.add(g);
    cy(g,.3,.26,.34,0x6b4a2a,0,.17,0);
    cy(g,.27,.27,.04,0x2a1a10,0,.33,0);
    [[-.1,.0],[.08,.06],[0,-.1],[.12,-.06]].forEach(function(p,i){cy(g,.055,.055,.5,i%2?0x5a3a1e:0x7a5230,p[0],.5+i*.02,p[1],i%2?.25:-.2);});
    var n=0,MS=['🪵 עצי הסקה יבשים. מישהו סידר אותם לפי עובי, כנראה שיש כאן אבא.','🔥 הגחלים באח עוד חמימות. הסל מלא, המחסן ריק.','🪵 על בול אחד חרוט: "לא להצית את התשובות".'];
    C.items.r4_woodbasket=function(){n++;C.toast(MS[(n-1)%MS.length]);sfx('pick');tone(180,.05,'square',.04,0);tone(260,.04,'square',.03,.07);tone(150,.06,'square',.03,.16);};
    C.mkHit('r4_woodbasket',3.0,.45,-1.0,.5);reg('woodbasket','hall');
  })();}catch(e){ERR('woodbasket',e);}

  /* 5. חדרי יציאה: מזוודה ארוזה על שטיחון, עם שלט ותג; בצבע הקבוצה */
  try{[['exit_r',-1,0xb0392b],['exit_b',1,0x2b5db0]].forEach(function(c){
    var sx=c[1],g=new T.Group();g.position.set(sx*8.9,0,-2.45);g.rotation.y=sx*.5;scene.add(g);
    bx(g,.62,.4,.22,c[2],0,.3,0);bx(g,.64,.05,.24,0x3a2a1a,0,.3,0);
    bx(g,.22,.05,.05,0x8a8a8a,0,.54,0);
    [-.24,.24].forEach(function(x){bx(g,.05,.1,.05,0x222222,x,.05,0);});
    var tag=C.canvasTex(128,64,function(x,w,h){x.fillStyle='#fff3d0';x.fillRect(0,0,w,h);x.fillStyle='#222';x.font='bold 22px Arial, sans-serif';x.textAlign='center';x.fillText('יוצאים לדרך',w/2,28);x.fillText('🕎',w/2,54);});
    var tg=new T.Mesh(new T.PlaneGeometry(.2,.1),new T.MeshBasicMaterial({map:tag,side:T.DoubleSide}));tg.position.set(.28,.38,.13);g.add(tg);
    var n=0,MS=['🧳 מזוודה ארוזה: גרביים, סופגנייה ושני סביבונים. מי יוצא לחופשה באמצע חנוכה?','🧳 בתוכה פתק: "לא לשכוח את המפתח". איזה מפתח? זה מה שהוא שכח.','🧳 היא קלה מדי. כנראה ארוזה רק מאוויר ותקווה.'];
    var nm='r4_suitcase_'+c[0];
    C.items[nm]=function(){n++;C.toast(MS[(n-1)%MS.length]);sfx('pick');tone(300,.05,'square',.04,0);tone(200,.08,'square',.04,.08);};
    C.mkHit(nm,sx*8.9,.35,-2.45,.5);reg('suitcase_'+c[0].slice(-1),c[0]);
  });}catch(e){ERR('suitcase',e);}
});
