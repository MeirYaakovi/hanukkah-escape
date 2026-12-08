/* wing_minigames2: משחקי חדר נוספים (b_cellar,b_vault,f2_lib,g_green,g_stable) */
addWing('wing_minigames2',function(C){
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
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;
    (C.feats=C.feats||[]).push('mg2:'+id);}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}

  /* 1. מרתף היין: הדלקת נרות - כל לחיצה הופכת גם את השכנים */
  def('b_cellar',function(box,g){
    head(box,'🕯️ נרות המרתף','הדליקו את כל תשעת הנרות. כל נר שנוגעים בו משנה גם את שכניו (למעלה, למטה, ימין, שמאל).');
    var N=3,s=[],i,hist=[],cells=[];
    for(i=0;i<9;i++)s.push(1);
    function flip(a,k){var r=Math.floor(k/N),c=k%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<N&&cc>=0&&cc<N)a[rr*N+cc]^=1;});}
    var picks=shuf([0,1,2,3,4,5,6,7,8]).slice(0,4+rnd(3));
    picks.forEach(function(k){flip(s,k);hist.push(k);});
    var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:260px;margin:0 auto;background:#2a1a10;padding:10px;border-radius:14px',null,box);
    function draw(){var all=true;for(var k=0;k<9;k++){cells[k].textContent=s[k]?'🕯️':'▪';cells[k].style.background=s[k]?'#ffb347':'rgba(255,255,255,.08)';cells[k].style.fontSize=s[k]?'32px':'22px';if(!s[k])all=false;}
      if(all&&!g.won)setTimeout(function(){g.win('כל הנרות דולקים: שרשרת התגובות נפתרה.');},250);}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'height:72px',null,grid);cells.push(b);b.onclick=function(){if(g.won)return;flip(s,k);sfx('pick');draw();};})(i);
    if(s.every(function(v){return v;})){flip(s,4);hist.push(4);}
    draw();
    g.solve=function(){hist.forEach(function(k){cells[k].click();});};
  });

  /* 4. החממה: מדידת מים בשני כדים (3 ו-5 ליטר) */
  def('g_green',function(box,g){
    head(box,'🪴 השקיית הפרח','הפרח צריך בדיוק 4 ליטר. יש לכם שני כדים, 3 ו-5 ליטר, בלי סימנים. מלאו, רוקנו ושפכו אחד לשני, ואז השקו.');
    var cap=[3,5],lv=[0,0],btns=[],need=4;
    var vis=el('div','display:flex;gap:24px;justify-content:center;align-items:flex-end;margin:6px 0 10px;direction:ltr',null,box),jar=[];
    cap.forEach(function(c,i){var w=el('div','text-align:center',null,vis);var j=el('div','position:relative;width:70px;height:'+(c*28)+'px;border:3px solid #9ad;border-top:none;border-radius:0 0 12px 12px;overflow:hidden;background:rgba(255,255,255,.05)',null,w);
      var f=el('div','position:absolute;bottom:0;left:0;right:0;background:#38bdf8;transition:height .2s',null,j);var t=el('div','font-weight:bold;margin-top:4px',null,w);jar.push({f:f,t:t});});
    function draw(){for(var i=0;i<2;i++){jar[i].f.style.height=(lv[i]/cap[i]*100)+'%';jar[i].t.textContent='כד '+cap[i]+' ל׳';}}
    var row=el('div','display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px',null,box);
    function B(txt,fn){var b=el('button',BTN+'height:52px;font-size:16px',txt,row);b.onclick=function(){if(g.won)return;fn();draw();sfx('pick');};btns.push(b);return b;}
    function fill(i){lv[i]=cap[i];}function empty(i){lv[i]=0;}
    function pour(a,b){var m=Math.min(lv[a],cap[b]-lv[b]);lv[a]-=m;lv[b]+=m;}
    B('💧 מלא כד 3',function(){fill(0);});B('💧 מלא כד 5',function(){fill(1);});
    B('🗑️ רוקן כד 3',function(){empty(0);});B('🗑️ רוקן כד 5',function(){empty(1);});
    B('↔️ שפוך 3 אל 5',function(){pour(0,1);});B('↔️ שפוך 5 אל 3',function(){pour(1,0);});
    var water=el('button',BTN+'width:100%;margin-top:8px;height:56px;font-size:18px;background:#15803d',null,box);water.textContent='🌸 השקה בכד 5 ליטר';
    var msg=el('div','text-align:center;margin-top:6px;min-height:20px;font-size:14px',null,box);
    water.onclick=function(){if(g.won)return;if(lv[1]===need){msg.textContent='הפרח פרח!';setTimeout(function(){g.win('מדדתם 4 ליטר מדויקים בעזרת כדים של 3 ו-5.');},250);}else{msg.textContent='הפרח קיבל '+lv[1]+' ליטר, וזה לא מה שהוא צריך.';sfx('bad');}};
    draw();
    g.solve=function(){[1,5,2,5,1,5].forEach(function(k){btns[k].click();});water.click();};
  });

  /* 5. האורווה: ניחוש סדר הסוסים (דדוקציה לפי "כמה במקום") */
  def('g_stable',function(box,g){
    head(box,'🐴 סוסי האורווה','לכל תא סוס אחד אחר. שימו סוס בכל תא ובדקו: תקבלו רק כמה סוסים עומדים במקומם הנכון. הסיקו את הסדר.');
    var H=['🐎','🦄','🐴','🫏'],names=['חום','לבן','שחור','אפור'],secret=shuf([0,1,2,3]),cur=[0,1,2,3],tries=0;
    var slots=[],row=el('div','display:flex;gap:8px;direction:rtl;justify-content:center;margin-bottom:8px',null,box);
    function draw(){for(var i=0;i<4;i++){slots[i].textContent=H[cur[i]];slots[i].nextSibling&&0;}}
    for(var i=0;i<4;i++)(function(i){var w=el('div','flex:1;text-align:center',null,row);el('div','font-size:12px;opacity:.7',(i+1)+'',w);
      var b=el('button',BTN+'width:100%;height:64px;font-size:34px',null,w);slots.push(b);
      b.onclick=function(){if(g.won)return;var o=cur.indexOf((cur[i]+1)%4);var nv=(cur[i]+1)%4;cur[o]=cur[i];cur[i]=nv;sfx('pick');draw();};})(i);
    var chk=el('button',BTN+'display:block;width:100%;height:52px;background:#b45309;font-size:18px',null,box);chk.textContent='🔍 בדקו את הסדר';
    var log=el('div','margin-top:8px;font-size:15px;text-align:center;line-height:1.7',null,box);
    chk.onclick=function(){if(g.won)return;tries++;var c=0;for(var i=0;i<4;i++)if(cur[i]===secret[i])c++;
      el('div',null,tries+'. '+cur.map(function(v){return H[v];}).join(' ')+'  ←  '+c+' במקום',log);
      if(c===4)setTimeout(function(){g.win('סידרתם את הסוסים בתאים הנכונים אחרי הסקה מהרמזים.');},300);else sfx('bad');};
    draw();
    g.solve=function(){cur=secret.slice();draw();chk.click();};
  });
});
