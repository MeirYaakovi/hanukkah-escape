/* wing_r7_garden: ריצה 7 - הגן. 3 משחקי חדר חדשים (אגם, ורדים, חממה) + 4 עצמים (פנס, מריצה, עז, ערסל). הכל גלוי רק כשהשחקן בגן; אנימציה רק בגן. */
addWing('r7_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r7:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function game(id,key,fn){
  var last=null;
  var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;feat(key);
}


function F7(key,room){C.feat=C.feat||{};C.feat['garden_r7_'+key]=room;}
function reg(id,key,fn){game(id,key,fn);F7(key,id);}

/* 1. g_pond: "אבני האגם" - נים: 15 אבנים, לוקחים 1-3, מי שלוקח את האחרונה מנצח (תמיד פתיר: משאירים כפולה של 4) */
reg('g_pond','pond-nim',function(box,g){
  var info=head(box,'🪨 אבני האגם','יש 15 אבני מדרך באגם. כל אחד לוקח בתורו 1 עד 3 אבנים. מי שלוקח את האבן האחרונה חוצה ראשון. אתם מתחילים.');
  var n=15,row=el('div','font-size:22px;letter-spacing:2px;text-align:center;direction:ltr;min-height:60px;max-width:300px;margin:6px auto;line-height:1.5',null,box),bs=[],k;
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
  function paint(){row.textContent=n>0?new Array(n+1).join('🪨'):'—';}
  function take(m){if(g.won||m>n)return;n-=m;C.sfx('pick');
    if(n===0){paint();g.tm.push(setTimeout(function(){g.win('לקחתם את האבן האחרונה וחציתם את האגם בקפיצה. הברווזים מוחאים כפיים.');},250));return;}
    var c=n%4||1+Math.floor(Math.random()*Math.min(3,n));if(c>n)c=n;n-=c;
    if(n===0){C.sfx('bad');info.textContent='האגם לקח את האבן האחרונה. מתחילים מחדש עם 15 אבנים.';n=15;}else info.textContent='האגם לקח '+c+'. נשארו '+n+'. תורכם.';
    paint();}
  for(k=1;k<=3;k++)(function(m){var b=el('button',BT+'min-width:84px;min-height:54px;font-size:18px;background:#2a5a7a','קחו '+m,bar);bs.push(b);b.onclick=function(){take(m);};})(k);
  paint();
  g.solve=function(){var guard=0;while(n>0&&guard++<20){var m=n%4||1;bs[m-1].click();}};
});

/* 2. g_rose: "מבוך הוורדים" - מובילים דבורה במבוך 5x5 אל הוורד */
reg('g_rose','rose-maze',function(box,g){
  var info=head(box,'🐝 מבוך הוורדים','הדביקו את הדבורה אל הוורד האדום דרך שבילי הגדר החיה. לחצו על החצים כדי לטוס.');
  var N=5,wall=[],vis=[],i,r,c;
  for(i=0;i<N*N;i++){wall.push({n:1,s:1,e:1,w:1});vis.push(0);}
  var st=[0];vis[0]=1;
  while(st.length){var cur=st[st.length-1],cr=Math.floor(cur/N),cc=cur%N,nb=[];
    if(cr>0&&!vis[cur-N])nb.push([cur-N,'n','s']);if(cr<N-1&&!vis[cur+N])nb.push([cur+N,'s','n']);if(cc>0&&!vis[cur-1])nb.push([cur-1,'w','e']);if(cc<N-1&&!vis[cur+1])nb.push([cur+1,'e','w']);
    if(!nb.length){st.pop();continue;}var q=nb[Math.floor(Math.random()*nb.length)];wall[cur][q[1]]=0;wall[q[0]][q[2]]=0;vis[q[0]]=1;st.push(q[0]);}
  var pos=0,cells=[];
  var grid=el('div','display:grid;grid-template-columns:repeat(5,46px);justify-content:center;direction:ltr;width:max-content;margin:6px auto;background:#17301a',null,box);
  var B='3px solid #2f7a35',O='3px solid transparent';
  for(i=0;i<N*N;i++){var d=el('div','height:46px;box-sizing:border-box;font-size:26px;line-height:40px;text-align:center;border-top:'+(wall[i].n?B:O)+';border-bottom:'+(wall[i].s?B:O)+';border-left:'+(wall[i].w?B:O)+';border-right:'+(wall[i].e?B:O),'',grid);cells.push(d);}
  function paint(){cells.forEach(function(d,k){d.textContent=k===pos?'🐝':(k===N*N-1?'🌹':'');});}
  function mv(dir){if(g.won)return;var w=wall[pos],t=pos;
    if(dir==='n'&&!w.n)t=pos-N;else if(dir==='s'&&!w.s)t=pos+N;else if(dir==='w'&&!w.w)t=pos-1;else if(dir==='e'&&!w.e)t=pos+1;
    if(t===pos){C.sfx('bad');return;}pos=t;C.sfx('pick');paint();
    if(pos===N*N-1)g.tm.push(setTimeout(function(){g.win('הדבורה הגיעה אל הוורד והחזירה טיפת צוף. הגן הריח מתוק יותר.');},250));}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,58px);gap:6px;justify-content:center;direction:ltr;margin-top:8px',null,box);
  var A={1:['⬆️','n'],3:['⬅️','w'],4:['⬇️','s'],5:['➡️','e']},btn={};
  for(i=0;i<6;i++){if(A[i]){(function(a){var b=el('button',BT+'height:50px;font-size:22px;background:rgba(255,255,255,.12)',a[0],pad);btn[a[1]]=b;b.onclick=function(){mv(a[1]);};})(A[i]);}else el('div','',null,pad);}
  /* סדר: שורה1 [_,⬆️,_]; שורה2 [⬅️,⬇️,➡️] */
  paint();
  g.solve=function(){var prev={},q=[0],seen={0:1},dirs=[['n',-N],['s',N],['w',-1],['e',1]];
    while(q.length){var u=q.shift();if(u===N*N-1)break;dirs.forEach(function(d){var v=u+d[1];if(!wall[u][d[0]]&&!seen[v]&&v>=0&&v<N*N){seen[v]=1;prev[v]=[u,d[0]];q.push(v);}});}
    var path=[],x=N*N-1;while(x!==0){path.unshift(prev[x][1]);x=prev[x][0];}path.forEach(function(d){btn[d].click();});};
});

/* 3. g_green: "קוד הזרעים" - מנחשים סדר של שלושה זרעים שונים מתוך חמישה; מקבלים רמז על מיקום וסוג */
reg('g_green','green-seedcode',function(box,g){
  var info=head(box,'🌱 קוד הזרעים','בשקית יש שלושה סוגי זרעים שונים בסדר סודי. לחצו על הזרעים כדי להחליף, ואז "בדקו". 🟢 = זרע במקום הנכון, 🟡 = זרע נכון במקום אחר.');
  var S=['🌻','🌽','🍅','🥕','🫘'],sec=shuf([0,1,2,3,4]).slice(0,3),cur=[0,1,2],bt=[],hist=el('div','font-size:14px;direction:ltr;text-align:center;line-height:1.7;min-height:20px;margin-top:6px',null,box),row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:6px 0',null,box),i;
  function paint(){bt.forEach(function(b,k){b.textContent=S[cur[k]];});}
  for(i=0;i<3;i++)(function(k){var b=el('button',BT+'width:72px;height:72px;font-size:34px;background:rgba(255,255,255,.12)','',row);bt.push(b);b.onclick=function(){if(g.won)return;cur[k]=(cur[k]+1)%5;C.sfx('pick');paint();};})(i);
  var chk=el('button',BT+'display:block;margin:6px auto;min-height:50px;min-width:140px;font-size:20px;background:#2f6a3a','בדקו',box);
  chk.onclick=function(){if(g.won)return;var ex=0,an=0,k;for(k=0;k<3;k++){if(cur[k]===sec[k])ex++;else if(sec.indexOf(cur[k])>=0)an++;}
    var line=cur.map(function(v){return S[v];}).join(' ')+'  →  '+new Array(ex+1).join('🟢')+new Array(an+1).join('🟡')+(ex+an===0?'⚪':'');el('div','',line,hist);
    if(ex===3){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('הזרעים נטמנו בסדר הנכון והחממה התמלאה בניצנים.');},300));}else C.sfx('bad');};
  paint();
  g.solve=function(){cur=sec.slice();paint();chk.click();};
});

/* 4. g_court: פנס רחוב מהבהב; לחיצה מכבה/מדליקה */
(function(){
  var X=23.2,Z=12.9,g=G(X,0,Z,0),dk=M(0x1e2428,.6);
  Cy(g,.07,2.4,dk,0,1.2,0);Cy(g,.14,.12,dk,0,.06,0);Bx(g,.28,.04,.28,dk,0,2.5,0);
  var glass=new T.MeshStandardMaterial({color:0xffd890,emissive:0xffb040,emissiveIntensity:1,roughness:.4});
  Bx(g,.2,.3,.2,glass,0,2.33,0);var cap=mesh(g,new T.ConeGeometry(.2,.14,4),dk,0,2.6,0);cap.rotation.y=PI/4;
  var on=true,k0=0;
  function set(v){glass.emissiveIntensity=v;}
  C.items.g7_lamp=function(){on=!on;k0=gt+1.5;C.sfx(on?'ok':'pick');C.toast(on?'💡 הפנס נדלק ומטיל אור חם על אבני החצר.':'🌑 הפנס כבה. בחושך רואים יותר טוב את הכוכבים.');tone(on?880:440,.12,'square',.03);};
  hit('g7_lamp',X,1.9,Z,.5);
  anim(function(t){if(!on){set(.05);return;}var q=k0>gt;set(q?.6+Math.abs(Math.sin(t*25))*.6:.9+Math.sin(t*2.3)*.1+(Math.sin(t*37)>.97?-.5:0));});
  C.feat.garden_r7_lamp='g_court';feat('court-lamp');
})();

/* 5. g_veg: מריצה עם דלעות; לחיצה מגלגלת דלעת */
(function(){
  var X=33.4,Z=-8.3,g=G(X,0,Z,.5),wd=M(0x9a6a30,.9),mt=M(0x3a3f44,.5),og=M(0xe07a18,.7),gn=M(0x3a6a20,.8);
  Bx(g,.7,.05,.5,wd,0,.35,0);Bx(g,.7,.22,.04,wd,0,.46,.23);Bx(g,.7,.22,.04,wd,0,.46,-.23);Bx(g,.04,.22,.46,wd,.33,.46,0);
  var wh=mesh(g,new T.CylinderGeometry(.16,.16,.06,10),mt,-.42,.16,0);wh.rotation.x=PI/2;
  Bx(g,.5,.04,.05,wd,-.55,.4,.16);Bx(g,.5,.04,.05,wd,-.55,.4,-.16);
  [[-.15,.5,.05],[.12,.5,-.08]].forEach(function(p){El(g,.13,.1,.13,og,p[0],p[1],p[2]);Bx(g,.02,.05,.02,gn,p[0],p[1]+.1,p[2]);});
  var pk=new T.Group();g.add(pk);pk.position.set(0,.52,.12);El(pk,.12,.1,.12,og,0,0,0);Bx(pk,.02,.05,.02,gn,0,.1,0);
  var k0=0;
  C.items.g7_wheelbarrow=function(){k0=gt+2.2;C.sfx('pick');C.toast('🎃 דלעת מתגלגלת מהמריצה ומתיישבת בחזרה. הגנן אמר שזה "בדיקת איכות".');tone(300,.1,'triangle',.04);tone(250,.1,'triangle',.04,.15);};
  hit('g7_wheelbarrow',X,.5,Z,.5);
  anim(function(t){var q=(k0-t)/2.2;if(q<=0){pk.position.set(0,.52,.12);pk.rotation.set(0,0,0);return;}var u=1-q,d=u<.5?u*2:2-u*2;pk.position.set(0,.52-d*.25,.12+d*.5);pk.rotation.x=d*5;});
  C.feat.garden_r7_wheelbarrow='g_veg';feat('veg-wheelbarrow');
})();

/* 6. g_stable: עז לועסת ליד הגדר; לחיצה: מ-אה-אה */
(function(){
  var X=28.2,Z=32.6,g=G(X,0,Z,PI/2+.3),wh=M(0xe8e2d4,.95),gy=M(0x8a8478,.9),dk=M(0x2a2420,.8);
  El(g,.3,.2,.14,wh,0,.55,0);[[-.2,.1],[.2,.1],[-.2,-.1],[.2,-.1]].forEach(function(p){Bx(g,.05,.4,.05,gy,p[0],.2,p[1]);});
  var hd=new T.Group();hd.position.set(.28,.7,0);g.add(hd);El(hd,.1,.09,.08,wh,0,0,0);El(hd,.07,.06,.05,gy,.1,-.04,0);
  Bx(hd,.015,.1,.015,dk,.0,.12,.04).rotation.z=.4;Bx(hd,.015,.1,.015,dk,0,.12,-.04).rotation.z=.4;
  Bx(hd,.015,.1,.015,wh,-.02,-.12,0);
  Bx(g,.03,.15,.03,wh,-.3,.62,0).rotation.z=.6;
  var k0=0;
  C.items.g7_goat=function(){k0=gt+2;C.sfx('chat');C.toast('🐐 מ-אה-אה-אה! העז לועסת עיתון ישן וקוראת בו את מדור החידות.');tone(380,.35,'sawtooth',.03);tone(330,.4,'sawtooth',.03,.3);};
  hit('g7_goat',X,.6,Z,.5);
  anim(function(t){var q=k0>t;hd.rotation.z=q?.4+Math.sin(t*10)*.1:Math.sin(t*3.2)*.06-.05;hd.position.y=.7+(q?.08:0);});
  C.feat.garden_r7_goat='g_stable';feat('stable-goat');
})();

/* 7. g_orchard: ערסל בין שני גזעים; לחיצה מנדנדת */
(function(){
  var X=39.5,Z=13.1,g=G(X,0,Z,0),bk=M(0x6a4a2a,.95),cl=M(0xc84a3a,.9);
  Cy(g,.1,2,bk,-1.4,1,0);Cy(g,.1,2,bk,1.4,1,0);
  var sw=new T.Group();sw.position.set(0,1.6,0);g.add(sw);
  var bed=mesh(sw,GB,cl,0,-.7,0);bed.scale.set(2.1,.05,.6);
  var r1=Bx(sw,.015,.8,.015,bk,-1.0,-.35,0);r1.rotation.z=-.5;var r2=Bx(sw,.015,.8,.015,bk,1.0,-.35,0);r2.rotation.z=.5;
  Bx(sw,.3,.06,.2,M(0xf0e8d0,.9),-.6,-.65,0);
  var k0=0;
  C.items.g7_hammock=function(){k0=gt+4;C.sfx('chat');C.toast('🛌 הערסל מתנדנד. אפשר כמעט לשמוע אותו לוחש: "עוד חמש דקות, ואז נמשיך לברוח".');tone(300,.5,'sine',.03);tone(260,.6,'sine',.03,.5);};
  hit('g7_hammock',X,.9,Z,.7);
  anim(function(t){var k=Math.max(0,k0-t)/4;sw.rotation.z=Math.sin(t*(1.5+k))*(.02+k*.12);});
  C.feat.garden_r7_hammock='g_orchard';feat('orchard-hammock');
})();
}catch(e){console.warn('r7_garden',e);}
});
