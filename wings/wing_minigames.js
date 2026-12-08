/* wing_minigames: משחקי חדר מותאמים. כל משחק: C.roomGames[roomId]=function(box,done){...}
   חוזה בדיקה: C.roomGames[id].solveForTest(box) משלים את המשחק דרך אותו מסלול ניצחון; C.roomGames[id].roomId=id */
addWing('wing_minigames',function(C){
  var last={};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function rnd(n){return Math.floor(Math.random()*n);}
  function alive(box,g){return box.isConnected&&!g.dead&&box.getClientRects().length>0;}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,fn){
    var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;}
  var AC=null;
  function beep(freq){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),gn=AC.createGain();o.frequency.value=freq;o.type='triangle';gn.gain.value=.12;o.connect(gn);gn.connect(AC.destination);o.start();gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.3);o.stop(AC.currentTime+.32);}catch(e){}}
  function flash(b,ms){b.style.transform='scale(.94)';b.style.boxShadow='0 0 18px #ffe9b0';setTimeout(function(){b.style.transform='';b.style.boxShadow='';},ms||260);}

  /* 1. חדר הדוודים: כוונון לחצים מצומדים */
  def('b_boiler',function(box,g){
    head(box,'🔥 כיול הדוודים','כל שסתום משנה גם את השכן שלו בכיוון ההפוך. הביאו כל מד אל הסימן הצהוב (▬).');
    var n=4,MAX=8,v=[],i,hist=[];
    for(i=0;i<n;i++)v.push(2+rnd(4));
    var t=v.slice();function partner(i){return i<n-1?i+1:i-1;}
    function press(arr,i,d){var p=partner(i);if(arr[i]+d<0||arr[i]+d>MAX||arr[p]-d<0||arr[p]-d>MAX)return false;arr[i]+=d;arr[p]-=d;return true;}
    var k=0;while(k<7){var ii=rnd(n),dd=rnd(2)?1:-1;if(press(t,ii,dd)){k++;hist.push([ii,dd]);}}
    var same=true;for(i=0;i<n;i++)if(t[i]!==v[i])same=false;if(same){press(t,0,1)||press(t,0,-1);}
    var bars=[],row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
    function draw(){for(var i=0;i<n;i++){bars[i].fill.style.height=(v[i]/MAX*100)+'%';bars[i].fill.style.background=v[i]===t[i]?'#4ade80':'#f97316';bars[i].num.textContent=v[i];}}
    function check(){draw();for(var i=0;i<n;i++)if(v[i]!==t[i])return;setTimeout(function(){g.win('הלחצים כוילו: כל שסתום משפיע על שכנו, ולכן צריך לתכנן את הסדר.');},250);}
    for(i=0;i<n;i++)(function(i){
      var col=el('div','flex:1;display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
      var up=el('button',BTN,'▲',col);up.style.width='100%';
      var gauge=el('div','position:relative;width:46px;height:130px;background:#1b1420;border:2px solid #888;border-radius:8px;overflow:hidden',null,col);
      var fill=el('div','position:absolute;bottom:0;left:0;right:0;transition:height .15s',null,gauge);
      el('div','position:absolute;left:0;right:0;height:5px;background:#ffd400;bottom:calc('+(t[i]/MAX*100)+'% - 2px);z-index:2',null,gauge);
      var num=el('div','font-size:16px;font-weight:bold',null,col);
      var dn=el('button',BTN,'▼',col);dn.style.width='100%';
      up.onclick=function(){if(g.won)return;if(!press(v,i,1)){C.sfx&&C.sfx('bad');}check();};
      dn.onclick=function(){if(g.won)return;if(!press(v,i,-1)){C.sfx&&C.sfx('bad');}check();};
      bars.push({fill:fill,num:num,up:up,dn:dn});})(i);
    draw();
    g.solve=function(){for(var j=0;j<hist.length;j++){var h=hist[j];(h[1]>0?bars[h[0]].up:bars[h[0]].dn).click();}};
  });

  /* 2. חדר המוזיקה: סימון - חזרו על רצף התווים */
  def('f2_music',function(box,g){
    head(box,'🎹 מנגינת החג','האזינו לרצף התווים וחזרו עליו בדיוק.');
    var notes=[['🔴',262],['🟡',330],['🟢',392],['🔵',523]],seq=[],L=5,idx=0,mode='wait',timers=[],btns=[];
    for(var i=0;i<L;i++)seq.push(rnd(4));
    var st=el('div','text-align:center;min-height:24px;margin:6px 0;font-size:15px',null,box);
    var grid=el('div','display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;max-width:280px;margin:0 auto',null,box);
    var cols=['#c0392b','#d4a017','#27ae60','#2471c9'];
    notes.forEach(function(nt,i){var b=el('button',BTN+'height:72px;font-size:34px;background:'+cols[i],nt[0],grid);btns.push(b);
      b.onclick=function(){if(mode!=='input'||g.won)return;beep(nt[1]);flash(b);
        if(seq[idx]===i){idx++;if(idx>=L){mode='done';st.textContent='✓ יפה!';setTimeout(function(){g.win('זכרתם את כל התווים לפי הסדר.');},400);}}
        else{mode='wait';st.textContent='טעות, מקשיבים שוב...';C.sfx&&C.sfx('bad');timers.push(setTimeout(play,900));}};});
    function play(){if(!alive(box,g))return;mode='wait';idx=0;st.textContent='👂 מקשיבים...';var k=0;
      (function step(){if(!alive(box,g))return;if(k>=L){mode='input';st.textContent='🎵 עכשיו אתם!';return;}var s=seq[k++];beep(notes[s][1]);flash(btns[s],380);timers.push(setTimeout(step,650));})();}
    timers.push(setTimeout(play,700));
    g.solve=function(){mode='input';idx=0;seq.forEach(function(s){btns[s].click();});};
  });

  /* 3. חדר הכביסה: התאמת גרביים */
  def('b_laundry',function(box,g){
    head(box,'🧦 גרביים בודדות','מצאו את הזוגות: אותו צבע ואותו סימן. שימו לב, יש גרביים שרק דומות!');
    var colors=['#e5484d','#3b82f6','#22c55e','#eab308','#a855f7','#f97316'],syms=['●','▲','★','♦','■','✚'];
    var cs=shuf(colors),ss=shuf(syms),items=[],pairs=5,i;
    for(i=0;i<pairs;i++){items.push({c:cs[i],s:ss[i],id:i});items.push({c:cs[i],s:ss[i],id:i});}
    items.push({c:cs[0],s:ss[5],id:'x1'});items.push({c:cs[1],s:ss[5],id:'x2'});
    items=shuf(items);var sel=null,got=0;
    var grid=el('div','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px',null,box);
    items.forEach(function(it){var b=el('button',BTN+'height:68px;background:'+it.c+';font-size:26px;position:relative;color:#fff;text-shadow:0 0 3px #000',null,grid);
      el('span','font-size:20px',"🧦",b);el('span','display:block;font-size:20px;line-height:1',it.s,b);it.b=b;
      b.onclick=function(){if(g.won||it.done)return;
        if(!sel){sel=it;b.style.outline='3px solid #fff';return;}
        if(sel===it){b.style.outline='';sel=null;return;}
        if(sel.id===it.id&&typeof it.id==='number'){sel.done=it.done=true;sel.b.style.visibility='hidden';b.style.visibility='hidden';sel=null;got++;C.sfx&&C.sfx('pick');
          if(got>=pairs)setTimeout(function(){g.win('כל הגרביים נמצאו בזוגות: צבע וסימן חייבים להתאים.');},250);}
        else{var a=sel;sel=null;a.b.style.outline='';C.sfx&&C.sfx('bad');[a.b,b].forEach(function(x){x.style.background='#555';setTimeout(function(){x.style.background='';x.style.background=(x===b?it:a).c;},350);});}};});
    g.solve=function(){var by={};items.forEach(function(it){if(typeof it.id==='number')(by[it.id]=by[it.id]||[]).push(it);});Object.keys(by).forEach(function(k){by[k][0].b.click();by[k][1].b.click();});};
  });

  /* 4. המצפה: חיבור כוכבים לפי בהירות */
  def('attic_obs',function(box,g){
    head(box,'🔭 קבוצת הכוכבים','לחצו על הכוכבים מהעמום ביותר ועד הבוהק ביותר.');
    var N=7,W=320,H=300,stars=[],sizes=shuf([16,22,28,34,40,46,52]),i,k=0;
    var area=el('div','position:relative;width:100%;max-width:'+W+'px;height:'+H+'px;margin:0 auto;background:radial-gradient(#1a1740,#07061a);border-radius:12px;border:2px solid #556;overflow:hidden;direction:ltr',null,box);
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.cssText='position:absolute;inset:0;pointer-events:none';area.appendChild(svg);
    var cells=[];for(var cx=0;cx<3;cx++)for(var cy=0;cy<3;cy++)cells.push([cx,cy]);cells=shuf(cells).slice(0,N);
    for(i=0;i<N;i++){var sz=sizes[i],px=cells[i][0]*(W/3)+W/6+(rnd(30)-15),py=cells[i][1]*(H/3)+H/6+(rnd(30)-15);stars.push({sz:sz,x:px,y:py});}
    var order=stars.slice().sort(function(a,b){return a.sz-b.sz;}),prev=null;
    stars.forEach(function(s){var b=el('button','position:absolute;border-radius:50%;border:0;padding:0;min-width:44px;min-height:44px;background:transparent;box-shadow:none;touch-action:manipulation',null,area);
      b.style.left=(s.x-22)+'px';b.style.top=(s.y-22)+'px';b.style.width='44px';b.style.height='44px';
      var d=el('div','position:absolute;border-radius:50%;background:#fff8d0;box-shadow:0 0 '+(s.sz/2)+'px #fff;pointer-events:none',null,b);d.style.width=d.style.height=s.sz*0.7+'px';d.style.left=d.style.top=(22-s.sz*0.35)+'px';s.b=b;s.d=d;
      b.onclick=function(){if(g.won||s.on)return;
        if(order[k]===s){s.on=true;s.d.style.background='#ffd400';k++;
          if(prev){var l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',prev.x);l.setAttribute('y1',prev.y);l.setAttribute('x2',s.x);l.setAttribute('y2',s.y);l.setAttribute('stroke','#ffd400');l.setAttribute('stroke-width','2');svg.appendChild(l);}
          prev=s;C.sfx&&C.sfx('pick');if(k>=N)setTimeout(function(){g.win('חיברתם את הכוכבים לפי הבהירות מהחלש לחזק.');},250);}
        else{C.sfx&&C.sfx('bad');k=0;prev=null;while(svg.firstChild)svg.removeChild(svg.firstChild);stars.forEach(function(x){x.on=false;x.d.style.background='#fff8d0';});}};});
    g.solve=function(){order.forEach(function(s){s.b.click();});};
  });

  /* 5. הגניזה: הרכבת מגילה קרועה */
  def('attic_genizah',function(box,g){
    head(box,'📜 מגילה קרועה','הקישו על הקרעים לפי הסדר כדי להרכיב משפט נכון.');
    var S=[['נר אחד קטן','מגרש','הרבה','חושך'],['מעט שמן','הספיק','לשמונה','ימים שלמים'],['המכבים','ניצחו','בעזרת','נס גדול'],['בחנוכה','מדליקים','נרות','בכל לילה']];
    var sent=S[rnd(S.length)],pieces=shuf(sent.map(function(t,i){return {t:t,i:i};})),k=0,i;
    var line=el('div','min-height:56px;padding:8px;border:2px dashed #c9a24a;border-radius:10px;background:rgba(201,162,74,.12);display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:10px;line-height:1.3',null,box);
    var pool=el('div','display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px',null,box);
    pieces.forEach(function(p){var b=el('button',BTN+'background:#e8d8a8;color:#3a2a10;font-size:18px;border-radius:6px 14px 6px 14px;clip-path:polygon(0 8%,10% 0,22% 6%,40% 0,60% 5%,80% 0,100% 6%,100% 94%,85% 100%,60% 95%,40% 100%,18% 94%,0 100%)',p.t,pool);p.b=b;
      b.onclick=function(){if(g.won||p.used)return;
        if(p.i===k){p.used=true;b.style.visibility='hidden';el('span','background:#e8d8a8;color:#3a2a10;padding:8px 10px;border-radius:6px;font-size:18px;font-weight:bold',p.t,line);k++;C.sfx&&C.sfx('pick');
          if(k>=sent.length)setTimeout(function(){g.win('הקרעים חוברו למשפט שלם.');},300);}
        else{C.sfx&&C.sfx('bad');line.style.borderColor='#e5484d';setTimeout(function(){line.style.borderColor='#c9a24a';},400);}};});
    g.solve=function(){pieces.slice().sort(function(a,b){return a.i-b.i;}).forEach(function(p){p.b.click();});};
  });

  /* 6. גינת הירק: קטיף בשל בלבד */
  def('g_veg',function(box,g){
    head(box,'🥕 קטיף בשל','קטפו רק ירקות בשלים (גדולים וצבעוניים). ירק ירוק וקטן עדיין צריך שמש! שלוש טעויות והשדה מתחלף.');
    var kinds=['🥕','🍅','🌽','🍆','🥦','🫑'],lives,left,cells=[],hearts=el('div','text-align:center;font-size:20px;margin-bottom:6px',null,box),grid=el('div','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px',null,box);
    function build(){grid.textContent='';cells=[];lives=3;var ripeN=5+rnd(2);left=ripeN;
      var flags=shuf([].concat(new Array(ripeN).fill(true),new Array(12-ripeN).fill(false)));
      flags.forEach(function(r){var b=el('button',BTN+'height:64px;position:relative',null,grid),s=el('span',r?'font-size:38px':'font-size:20px;filter:hue-rotate(70deg) saturate(.5);opacity:.7',kinds[rnd(kinds.length)],b);
        if(!r)el('span','position:absolute;top:2px;right:4px;font-size:14px','🌱',b);var c={b:b,r:r};cells.push(c);
        b.onclick=function(){if(g.won||c.done)return;
          if(r){c.done=true;b.style.visibility='hidden';left--;C.sfx&&C.sfx('pick');if(left<=0)setTimeout(function(){g.win('קטפתם רק ירקות בשלים ונתתם לשאר לגדול.');},250);}
          else{lives--;C.sfx&&C.sfx('bad');b.style.background='#7f1d1d';drawH();if(lives<=0){hearts.textContent='השדה מתחלף...';setTimeout(function(){if(alive(box,g))build();},700);}}};});
      drawH();}
    function drawH(){hearts.textContent=new Array(Math.max(lives,0)+1).join('❤️')||'💔';}
    build();
    g.solve=function(){cells.forEach(function(c){if(c.r)c.b.click();});};
  });

  /* 7. חדר המשחקים: זיכרון סמלי חנוכה */
  def('f2_games',function(box,g){
    head(box,'🎲 זיכרון חנוכה','הפכו שני קלפים. מצאו את כל זוגות סמלי החג.');
    var sy=['🕎','🍩','🎲','🪙','🕯️','🛡️'],cards=shuf(sy.concat(sy)),open=[],found=0,lock=false,list=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px',null,box);
    function cover(c,on){c.b.textContent=on?c.s:'❔';c.b.style.background=on?'#fff3c4':'rgba(255,255,255,.1)';}
    cards.forEach(function(s){var c={s:s,b:el('button',BTN+'height:64px;font-size:30px',null,grid)};list.push(c);cover(c,false);
      c.b.onclick=function(){if(g.won||lock||c.done||open.indexOf(c)>=0)return;cover(c,true);open.push(c);
        if(open.length===2){var a=open[0],b=open[1];
          if(a.s===b.s){a.done=b.done=true;a.b.style.background=b.b.style.background='#86efac';open=[];found++;C.sfx&&C.sfx('pick');if(found>=6)setTimeout(function(){g.win('מצאתם את כל זוגות סמלי החנוכה.');},300);}
          else{lock=true;setTimeout(function(){cover(a,false);cover(b,false);open=[];lock=false;},750);}}};});
    g.solve=function(){lock=false;open.slice().forEach(function(c){cover(c,false);});open=[];var by={};list.forEach(function(c){(by[c.s]=by[c.s]||[]).push(c);});Object.keys(by).forEach(function(k){by[k][0].b.click();by[k][1].b.click();});};
  });

  /* 8. האגם: תפיסת ברווזים (לא צפרדעים) */
  def('g_pond',function(box,g){
    head(box,'🦆 ברווזים באגם','הקישו על הברווזים 🦆 לפני שיעלמו. צפרדע 🐸 מורידה נקודה. תפסו 7.');
    var NEED=7,score=0,sc=el('div','text-align:center;font-size:18px;margin-bottom:6px',null,box),
      grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;background:radial-gradient(#2a7fb8,#14486e);padding:10px;border-radius:14px',null,box),cells=[];
    function upd(){sc.textContent='🦆 '+score+' / '+NEED;}upd();
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'height:70px;font-size:40px;background:rgba(255,255,255,.15)',null,grid),c={b:b,k:null,t:0};cells.push(c);
      b.onclick=function(){if(g.won||!c.k)return;clear(c,true);};})(i);
    function clear(c,hit){var k=c.k;clearTimeout(c.t);c.k=null;c.b.textContent='';
      if(!hit)return;
      if(k==='d'){score++;C.sfx&&C.sfx('pick');upd();if(score>=NEED)setTimeout(function(){g.win('תפסתם מספיק ברווזים בלי להיבהל מהצפרדעים.');},200);}
      else{score=Math.max(0,score-1);C.sfx&&C.sfx('bad');upd();}}
    function spawn(){if(!alive(box,g))return;var free=cells.filter(function(c){return !c.k;});
      if(free.length){var c=free[rnd(free.length)];c.k=Math.random()<.25?'f':'d';c.b.textContent=c.k==='d'?'🦆':'🐸';c.t=setTimeout(function(){if(c.k)clear(c,false);},1500);}
      setTimeout(spawn,550);}
    setTimeout(spawn,500);
    g.solve=function(){score=0;cells.forEach(function(c){clearTimeout(c.t);c.k=null;});for(var k=0;k<NEED;k++){var c=cells[k];c.k='d';c.b.click();}};
  });
});
