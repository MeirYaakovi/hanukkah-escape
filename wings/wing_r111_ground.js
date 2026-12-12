/* wing_r111_ground: קומת הקרקע, ריצה 111. שני משחקי חדר (50/50 מול הקיים, CASTLE.r111force כופה, CASTLE.r111games[id]): "ארבעה שומרים" (tower, גורדי שחקים 4x4) ו"סופגניות פגומות" (exit_b, גלאי מוקשים 6x6) + 5 אביזרים תלויים מהתקרה: מאוורר תקרה (exit_b), כוורת תלויה עם דבורים (exit_r), פעמוני רוח (exit_b), שלט ניאון (garage), מובייל ציפורי נייר (archive). בלי אורות. */

addWing('r111_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r111_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UCONE=new T.ConeGeometry(1,1,8),UT=new T.TorusGeometry(1,.3,6,14);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function cn(g,r,h,m,x,y,z){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);g.add(o);return o;}
function tr(g,r,m,x,y,z){var o=new T.Mesh(UT,m);o.scale.set(r,r,r);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r111gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r111_'+key]=room;C.feats.push('r111:ground-'+key);}
function cam(){try{return C.camera||camera;}catch(e){return null;}}
function near(x,z,r){try{var p=cam().position;return Math.abs(p.x-x)<r&&Math.abs(p.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r111force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR111=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r111games=C.r111games||{};C.r111games[id]=f;reg('game_'+key,id);
}

var GS=[];
var FXP=[7.2,1.9],HXP=[-8.4,1.4],WXP=[8.8,2.3],NXP=[10.8,7.7,PI/2],PXP=[-8.9,9.6];
/* ===== משחק 1: ארבעה שומרים (tower). גורדי שחקים 4x4: בכל שורה ועמודה גבהים 1-4, והמספרים בשוליים אומרים כמה נראים ===== */
try{variant('tower','guards',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🛡️ ארבעה שומרים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','בכל שורה ובכל עמודה עומדים שומרים בגבהים 1 עד 4, בלי חזרה. המספר בשוליים אומר כמה שומרים רואים מאותו צד: גבוה מסתיר את הנמוכים שמאחוריו. לחיצה על משבצת מחליפה גובה.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var N=4,sols=GS.length?GS:GS,sol,clue,val=[],cells=[];
  if(!GS.length)(function rec(a,rows){if(rows.length===N){var ok=true;for(var c=0;c<N&&ok;c++){var s={};for(var r=0;r<N;r++)s[rows[r][c]]=1;if(Object.keys(s).length<N)ok=false;}if(ok)GS.push(rows.map(function(r){return r.slice();}));return;}
    (function perms(p,rest){if(!rest.length){rec(a,rows.concat([p.slice()]));return;}for(var i=0;i<rest.length;i++){var r2=rest.slice();var v=r2.splice(i,1)[0];perms(p.concat([v]),r2);}})([],[1,2,3,4]);})(null,[]);
  function vis(line){var m=0,c=0;for(var i=0;i<line.length;i++)if(line[i]>m){m=line[i];c++;}return c;}
  function clues(s){var o={};for(var i=0;i<N;i++){var row=s[i],col=s.map(function(r){return r[i];});o['L'+i]=vis(row);o['R'+i]=vis(row.slice().reverse());o['T'+i]=vis(col);o['B'+i]=vis(col.slice().reverse());}return o;}
  function match(s,cc){var k=clues(s);for(var q in cc)if(cc[q]&&k[q]!==cc[q])return false;return true;}
  function count(cc){var n=0;for(var i=0;i<sols.length&&n<2;i++)if(match(sols[i],cc))n++;return n;}
  function gen(){sol=sols[rnd(sols.length)];clue=clues(sol);shuf(Object.keys(clue)).forEach(function(q){var v=clue[q];clue[q]=0;if(count(clue)!==1)clue[q]=v;});}
  function paint(){var full=true,bad=false;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r*N+c],b=cells[r*N+c];b.textContent=v||'';if(!v)full=false;var dup=false;if(v)for(var k=0;k<N;k++){if(k!==c&&val[r*N+k]===v)dup=true;if(k!==r&&val[k*N+c]===v)dup=true;}if(dup)bad=true;b.style.background=dup?'rgba(220,70,60,.5)':v?'rgba(255,210,90,.3)':'rgba(255,255,255,.12)';}
    if(bad)st.textContent='יש שני שומרים באותו גובה בשורה או בעמודה.';else st.textContent='';return full&&!bad;}
  function check(){var f=paint();if(!f)return;var rows=[];for(var r=0;r<N;r++)rows.push(val.slice(r*N,r*N+N));if(match(rows,clue)){st.textContent='🎉 כל השומרים במקומם';sfx('ok');g.later(function(){g.win('סידרתם את ארבעת השומרים.');},500);}else st.textContent='הכול מלא, אבל מישהו רואה מספר שונה מהרשום.';}
  function nums(v){var d=el('div','width:46px;height:46px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#ffe9b0;font-weight:bold',v?String(v):'',null);return d;}
  var grid=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  gen();
  for(var r=-1;r<=N;r++)for(var c=-1;c<=N;c++){
    var corner=(r<0||r>N-1)&&(c<0||c>N-1);
    if(corner){grid.appendChild(nums(0));continue;}
    if(r<0){grid.appendChild(nums(clue['T'+c]));continue;}
    if(r>N-1){grid.appendChild(nums(clue['B'+c]));continue;}
    if(c<0){grid.appendChild(nums(clue['L'+r]));continue;}
    if(c>N-1){grid.appendChild(nums(clue['R'+r]));continue;}
    (function(r,c){var b=el('button',BTN+'width:46px;height:46px;font-size:22px;font-weight:bold',null,grid);b.setAttribute('aria-label','שורה '+(r+1)+' עמודה '+(c+1));cells.push(b);val.push(0);
      b.onclick=function(){if(g.won||g.dead)return;var i=r*N+c;val[i]=(val[i]+1)%(N+1);tone(380+val[i]*60,420+val[i]*60,.06,'triangle',.04);check();};})(r,c);
  }
  var rb=el('button',BTN+'display:block;margin:6px auto;padding:0 18px','↺ ניקוי',box);rb.onclick=function(){if(g.won)return;for(var i=0;i<val.length;i++)val[i]=0;paint();};
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r*N+c]=sol[r][c];check();};
});}catch(e){ERR('guards',e);}

/* ===== משחק 2: סופגניות פגומות (exit_b). גלאי מוקשים 6x6: מספר = כמה סופגניות פגומות בשכנות. מסמנים את כל ה-7 ===== */
try{variant('exit_b','donuts',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🍩 סופגניות פגומות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','בין הסופגניות מסתתרות 7 פגומות. מספר על משבצת אומר כמה פגומות יש בשמונה המשבצות שסביבה (גם באלכסון). לוחצים על סופגנייה חשודה כדי לסמן אותה 🤢. מסמנים את כולן ורק אותן.',box);
  var N=6,K=7,st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var mine={},cnt=[],hid={},mark={},cells=[];
  function nb(i){var x=i%N,y=(i/N)|0,o=[];for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<N&&b<N)o.push(b*N+a);}return o;}
  function popc(v){var c=0;while(v){v&=v-1;c++;}return c;}
  function unique(){var H=[];for(var i=0;i<N*N;i++)if(hid[i])H.push(i);if(H.length>18)return false;var idx={};H.forEach(function(h,j){idx[h]=j;});
    var cons=[];for(var i2=0;i2<N*N;i2++){if(hid[i2])continue;var m=0;nb(i2).forEach(function(n){if(idx[n]!=null)m|=1<<idx[n];});if(m)cons.push([m,cnt[i2]]);}
    var n=0,L=H.length;if(L<K)return false;var v=(1<<K)-1,lim=1<<L;
    while(v<lim&&n<2){var ok=true;for(var q=0;q<cons.length;q++)if(popc(v&cons[q][0])!==cons[q][1]){ok=false;break;}if(ok)n++;var c=v&-v,r=v+c;v=(((r^v)>>2)/c)|r;}
    return n===1;}
  function gen(){for(var tr=0;tr<30;tr++){mine={};hid={};var k=0;while(k<K){var c=rnd(N*N);if(!mine[c]){mine[c]=1;k++;}}for(var i=0;i<N*N;i++)cnt[i]=nb(i).filter(function(n){return mine[n];}).length;
      for(var m in mine)hid[m]=1;var safe=[];for(var j=0;j<N*N;j++)if(!mine[j])safe.push(j);shuf(safe);var hs=0;
      for(var s=0;s<safe.length&&hs<9;s++){hid[safe[s]]=1;if(unique())hs++;else delete hid[safe[s]];}
      if(unique())return;}
    mine={};var fl=[3,9,14,20,26,31,35];fl.forEach(function(c){mine[c]=1;});hid={};for(var i3=0;i3<N*N;i3++){cnt[i3]=nb(i3).filter(function(n){return mine[n];}).length;}for(var m2 in mine)hid[m2]=1;}
  function paint(){var n=0;for(var i=0;i<N*N;i++){var b=cells[i];if(hid[i]){b.textContent=mark[i]?'🤢':'🍩';b.style.background=mark[i]?'rgba(220,120,60,.45)':'rgba(255,200,100,.22)';if(mark[i])n++;}else{b.textContent=cnt[i]?String(cnt[i]):'·';b.style.background='rgba(255,255,255,.08)';}}
    st.textContent='סומנו '+n+' מתוך '+K;return n;}
  function check(){var n=paint();if(n!==K)return;for(var m in mine)if(!mark[m])return;st.textContent='🎉 מצאתם את כל הסופגניות הפגומות';sfx('ok');g.later(function(){g.win('הוצאתם את הסופגניות הפגומות.');},500);}
  var grid=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  gen();
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:46px;height:46px;font-size:22px;font-weight:bold',null,grid);cells.push(b);b.onclick=function(){if(g.won||g.dead||!hid[i])return;mark[i]=!mark[i];tone(mark[i]?300:420,mark[i]?240:480,.07,'triangle',.04);check();};})(i);
  paint();
  g.solve=function(){for(var m in mine)mark[m]=true;check();};
});}catch(e){ERR('donuts',e);}

/* ===== אביזרים: הכול תלוי מהתקרה (הרצפה בחדרים האלה צפופה) ===== */
var CH=M(0x777777,.4,.8);
function chain(g,x,z,y0,y1){cy(g,.006,y1-y0,CH,x,(y0+y1)/2,z);}

/* 1. יציאת הכחולים: מאוורר תקרה עם שרשרת משיכה; לחיצה מחליפה מהירות (כבוי/איטי/מהיר) */
try{var FX=FXP[0],FZ=FXP[1],fg=grp(FX,0,FZ,0),fb=new T.Group(),fsp=1,fang=0,lastT=0,fchain;
  var fm=M(0x5a3a22,.6),fd=M(0xc8a040,.4,.6);
  cy(fg,.012,.25,fd,0,3.07,0);cy(fg,.09,.1,fd,0,2.9,0);fb.position.set(0,2.84,0);fg.add(fb);cy(fb,.06,.04,fd,0,0,0);
  for(var fi=0;fi<4;fi++){var arm=new T.Group();arm.rotation.y=fi*PI/2;fb.add(arm);bx(arm,.5,.012,.12,fm,.33,0,0).rotation.z=.06;}
  sp(fg,.07,.05,.07,M(0xfff2c0,.3),0,2.78,0);
  fchain=new T.Group();fchain.position.set(.12,2.84,0);fg.add(fchain);cy(fchain,.004,.4,CH,0,-.2,0);sp(fchain,.02,.02,.02,fd,0,-.42,0);
  A.push(function(t){var dt=Math.min(.1,t-lastT);lastT=t;if(!near(FX,FZ,8))return;fang+=fsp*dt*(fsp>1?12:5);fb.rotation.y=fang;fchain.rotation.z=Math.sin(t*1.4)*.04+(fsp?Math.sin(t*5)*.02:0);});
  hit('h111_fan',FX+.12,2.55,FZ,.5,function(){fsp=fsp===0?1:fsp===1?2:0;sfx('pick');tone(500,300,.12,'square',.03);C.toast(['🌀 מאוורר התקרה: '+['כבוי, החדר שוב חם.','מסתובב לאט, כמו שיעור היסטוריה.','בהילוך מהיר, ושלושה ניירות כבר עפו מהשולחן.'][fsp]]);});
  reg('exitb_ceilfan','exit_b');}catch(e){ERR('fan',e);}

/* 2. יציאת האדומים: כוורת תלויה עם דבורים מסתובבות; לחיצה מזרזת אותן */
try{var HX=HXP[0],HZ=HXP[1],hg=grp(HX,0,HZ,0),hbees=[],hT0=-99;
  var hy=M(0xe8b84a,.7),hy2=M(0xb98428,.7);
  chain(hg,0,0,2.75,3.2);sp(hg,.2,.24,.2,hy,0,2.52,0);tr(hg,.19,hy2,0,2.52,0).rotation.x=PI/2;tr(hg,.17,hy2,0,2.4,0).rotation.x=PI/2;tr(hg,.14,hy2,0,2.66,0).rotation.x=PI/2;sp(hg,.05,.04,.03,M(0x222222,.9),0,2.34,.17);
  var bm=M(0xf5c518,.5),bk=M(0x222222,.6),bw=M(0xddeeff,.2);
  for(var bi=0;bi<5;bi++){var bb=new T.Group();sp(bb,.025,.02,.035,bm,0,0,0);sp(bb,.026,.015,.012,bk,0,0,.01);sp(bb,.03,.003,.015,bw,.02,.02,0);sp(bb,.03,.003,.015,bw,-.02,.02,0);hg.add(bb);hbees.push(bb);}
  A.push(function(t){if(!near(HX,HZ,8))return;var boost=t-hT0<4?3:1;for(var i=0;i<5;i++){var a=t*boost*(1+i*.12)+i*1.3,r=.4+.1*Math.sin(t*2+i);var b=hbees[i];b.position.set(Math.cos(a)*r,2.5+.3*Math.sin(t*1.7*boost+i*2),Math.sin(a)*r);b.rotation.y=-a+PI;b.children[2].rotation.z=Math.sin(t*60)*.5;b.children[3].rotation.z=-Math.sin(t*60)*.5;}hg.rotation.z=Math.sin(t*.8)*.02;});
  hit('h111_hive',HX,2.5,HZ,.6,function(){hT0=NOW;sfx('pick');tone(180,220,.8,'sawtooth',.015);C.toast(['🐝 בזזזז. הדבורים התעצבנו והסתערו סביב הכוורת התלויה.','🐝 כוורת קטנה תלויה מהתקרה. הדבורים אומרות שחנוכה בלי דבש זה כמו סופגנייה בלי ריבה.'][rnd(2)]);});
  reg('exitr_hive','exit_r');}catch(e){ERR('hive',e);}

/* 3. יציאת הכחולים: פעמוני רוח תלויים; לחיצה מצלצלת */
try{var WX=WXP[0],WZ=WXP[1],wg=grp(WX,0,WZ,0),wsw=new T.Group(),wT0=-99,wtubes=[];
  var wm=M(0xc0c8d0,.25,.9);
  chain(wg,0,0,2.7,3.2);cy(wg,.2,.025,M(0x6a4422,.7),0,2.7,0);wsw.position.set(0,2.7,0);wg.add(wsw);
  [[.0,.9],[.12,.7],[-.12,.8],[.0,.6],[.0,.75]].forEach(function(q,i){var a=i*1.257,r=i<4?.13:0;var tb=new T.Group();tb.position.set(Math.cos(a)*r,0,Math.sin(a)*r);wsw.add(tb);var len=[.55,.42,.5,.36,.46][i];cy(tb,.014,len,wm,0,-.03-len/2,0);cy(tb,.002,.12,CH,0,-.0,0);wtubes.push(tb);});
  cy(wsw,.008,.5,CH,0,-.33,0);cy(wsw,.1,.012,M(0x4a2f18,.6),0,-.62,0);
  A.push(function(t){if(!near(WX,WZ,8))return;var e=t-wT0,k=e>=0&&e<4?Math.exp(-e*.9):0;for(var i=0;i<wtubes.length;i++){var tb=wtubes[i];tb.rotation.z=Math.sin(t*1.3+i)*.04+k*Math.sin(e*11+i*1.7)*.25;tb.rotation.x=Math.cos(t*1.1+i*2)*.04+k*Math.cos(e*9+i)*.2;}wsw.rotation.y=Math.sin(t*.4)*.3+k*Math.sin(e*5)*.4;});
  hit('h111_chime',WX,2.3,WZ,.6,function(){wT0=NOW;sfx('pick');[1319,1568,1760,1175,1480].forEach(function(f,i){setTimeout(function(){tone(f,f*.99,1.2,'sine',.03);},i*140);});C.toast(['🎐 פעמוני רוח. אין רוח בטירה, אז הם מצלצלים מהתרגשות.','🎐 צלילים כסופים נשפכים מהתקרה. מישהו כאן ביקש שקט ולא קיבל.'][rnd(2)]);});
  reg('exitb_chime','exit_b');}catch(e){ERR('chime',e);}

/* 4. המוסך: שלט ניאון תלוי שמהבהב; לחיצה מדליקה/מכבה */
try{var NX=NXP[0],NZ=NXP[1],ng=grp(NX,0,NZ,NXP[2]),nT0=-99,non=1;
  var tex=C.canvasTex(256,96,function(x,w,h){x.fillStyle='#14161c';x.fillRect(0,0,w,h);x.strokeStyle='#ff4aa8';x.lineWidth=5;x.strokeRect(6,6,w-12,h-12);x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.font='bold 46px Arial,sans-serif';x.shadowColor='#ff4aa8';x.shadowBlur=14;x.fillStyle='#ffd6ee';x.fillText('המוסך פתוח',w/2,h/2+2);});
  var nmat=new T.MeshBasicMaterial({map:tex,color:0xffffff}),dmat=M(0x222228,.6);
  bx(ng,.9,.32,.05,dmat,0,2.55,0);var nf=new T.Mesh(new T.PlaneGeometry(.84,.28),nmat),nb=new T.Mesh(new T.PlaneGeometry(.84,.28),nmat);nf.position.set(0,2.55,.027);nb.position.set(0,2.55,-.027);nb.rotation.y=PI;ng.add(nf);ng.add(nb);
  chain(ng,-.38,0,2.71,3.2);chain(ng,.38,0,2.71,3.2);
  A.push(function(t){if(!near(NX,NZ,8))return;var e=t-nT0,v=non?(e>=0&&e<1.2?(Math.sin(e*40)>0?1:.25):(Math.sin(t*23)>.97?.55:1)):.12;nmat.color.setScalar(v);ng.rotation.z=Math.sin(t*.9)*.015;});
  hit('h111_neon',NX,2.5,NZ,.6,function(){non=non?0:1;nT0=NOW;sfx('pick');tone(120,90,.3,'sawtooth',.03);C.toast(non?'💡 השלט נדלק בזמזום: "המוסך פתוח". בפועל המוסך פתוח רק לחידות.':'💡 השלט כבה. עכשיו המוסך סגור, וגם הצמיגים הלכו הביתה.');});
  reg('garage_neon','garage');}catch(e){ERR('neon',e);}

/* 5. הארכיון: מובייל ציפורי נייר מסתובב; לחיצה מזרזת וכל ציפור מנפנפת */
try{var PX=PXP[0],PZ=PXP[1],pg=grp(PX,0,PZ,0),pm=new T.Group(),pT0=-99,pcr=[];
  chain(pg,0,0,2.75,3.2);pm.position.set(0,2.75,0);pg.add(pm);var pw=M(0x6a4422,.7);cy(pm,.006,.7,pw,0,0,0).rotation.z=PI/2;cy(pm,.006,.5,pw,0,0,0).rotation.x=PI/2;
  var cols=[0xe8e0d0,0xd8453a,0x3a78c8,0xe8c040,0x4aa870];
  [[.32,0],[-.32,0],[0,.22],[0,-.22],[0,0]].forEach(function(q,i){var len=.25+.12*i%3*.1+.12;var cr=new T.Group();cr.position.set(q[0],-.02,q[1]);pm.add(cr);cy(cr,.002,len,CH,0,-len/2,0);var bird=new T.Group();bird.position.y=-len;cr.add(bird);var pc=M(cols[i],.8);
    bx(bird,.05,.02,.14,pc,0,0,0);var w1=bx(bird,.12,.006,.06,pc,.06,0,0),w2=bx(bird,.12,.006,.06,pc,-.06,0,0);cn(bird,.015,.05,pc,0,.02,.09).rotation.x=PI/2;bird.userData.w=[w1,w2];bird.userData.i=i;pcr.push(bird);});
  A.push(function(t){if(!near(PX,PZ,8))return;var e=t-pT0,sp2=e>=0&&e<4?4:.6;pm.rotation.y=t*sp2*.5;for(var i=0;i<pcr.length;i++){var b=pcr[i],f=Math.sin(t*(e>=0&&e<4?9:2.5)+i)*(e>=0&&e<4?.6:.2);b.userData.w[0].rotation.z=f;b.userData.w[1].rotation.z=-f;b.rotation.y=-pm.rotation.y;}});
  hit('h111_cranes',PX,2.45,PZ,.6,function(){pT0=NOW;sfx('pick');tone(700,900,.25,'triangle',.03);C.toast(['🕊️ ציפורי נייר מנפנפות בכנפיים. מישהו קיפל אותן מדפי חשבונות ישנים.','🕊️ המובייל הסתחרר. אחת מהציפורים מקופלת מעמוד הרשימות, אבל אין עליה שום רמז.'][rnd(2)]);});
  reg('archive_cranes','archive');}catch(e){ERR('cranes',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
