/* wing_run4_attic: ריצה 4, שדרוגים בעליית הגג. קובץ עצמאי; מעט רשתות, גיאומטריה וחומרים משותפים, בלי אורות חדשים. */
addWing('run4_attic',function(C){
var T=C.THREE,scene=C.scene,FY=7.2,RY=FY+3;
C.feat=C.feat||[];C.feats=C.feats||[];
function reg(k,room){C.feat['attic_r4_'+k]=room;C.feats.push('run4:attic-'+k);}
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function once(flag,pts,msg){var I=inv();if(I[flag])return false;I[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg+' +'+pts+' נק׳');return true;}
var G=new T.Group();scene.add(G);
var HITS=[],EXTRA=[];
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,10,7),GC=new T.CylinderGeometry(1,1,1,10),GP=new T.PlaneGeometry(1,1);
var MC={};function mt(hex,r){var k=hex+'_'+(r==null?.8:r);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r}));}
function mesh(g,hex,x,y,z,sx,sy,sz,par,r){var m=new T.Mesh(g,mt(hex,r));m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||G).add(m);return m;}
function B(hex,x,y,z,w,h,d,par){return mesh(GB,hex,x,y,z,w,h,d,par);}
function S(hex,x,y,z,rx,ry,rz,par){return mesh(GS,hex,x,y,z,rx,ry,rz,par);}
function Cy(hex,x,y,z,r,h,par){return mesh(GC,hex,x,y,z,r,h,r,par);}
function hit(item,x,y,z,r,yb){var h;C.atY(yb==null?FY:yb,function(){h=C.mkHit(item,x,y,z,r);});HITS.push(h);return h;}
function lbl(txt,w,h,x,y,z,ry,o){o=o||{};
  var t=C.canvasTex(512,Math.round(512*h/w),function(c,cw,ch){c.fillStyle=o.bg||'#2a1a0e';c.fillRect(0,0,cw,ch);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(6,6,cw-12,ch-12);
    c.fillStyle=o.tc||'#ffe9b0';c.textAlign='center';c.textBaseline='middle';var fs=o.fs||52;txt.split('\n').forEach(function(l){c.font='bold '+fs+'px Arial, sans-serif';while(c.measureText(l).width>cw-50&&fs>16){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}});
    c.font='bold '+fs+'px Arial, sans-serif';var ls=txt.split('\n');ls.forEach(function(l,i){c.fillText(l,cw/2,ch/2+(i-(ls.length-1)/2)*fs*1.15);});});
  var m=new T.Mesh(GP,new T.MeshStandardMaterial({map:t,roughness:.7,emissive:0x221108,emissiveMap:t,emissiveIntensity:.5}));m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.y=ry||0;G.add(m);return m;}
var AC=null;
function tone(f,d,ty){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=ty||'triangle';o.frequency.value=f;g.gain.value=.1;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.25));o.stop(AC.currentTime+(d||.25)+.02);}catch(e){}}
var ANIM=[];
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function gameHead(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);return el('div','font-size:14px;opacity:.9;margin:0 0 8px;text-align:center;line-height:1.4',ins,box);}
function defGame(id,fn){
  var f=function(box,done){var g={dead:false,won:false,tm:[]};f.last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(f.last&&f.last.solve)f.last.solve(box);};C.roomGames[id]=f;}

/* ===== 1. אולם החנוכה: משחק "סדר ההדלקה" ===== */
defGame('attic_main',function(box,g){
  var N=2+Math.floor(Math.random()*7),info=gameHead(box,'🕎 סדר ההדלקה','ליל '+N+' של חנוכה. לחצו קודם על השמש (הנר הגבוה), ואחר כך על נרות הלילה: מהנר החדש, בצד שמאל, אל הישן. נרות כבויים נשארים בחושך.');
  var row=el('div','display:flex;gap:4px;justify-content:center;align-items:flex-end;direction:ltr;margin:14px 0',null,box),cs=[],pos=-1,i;
  function mk(idx,tall){var b=el('button','flex:0 0 auto;width:32px;height:'+(tall?84:64)+'px;border-radius:6px;border:2px solid #d8a64a;background:linear-gradient(#f4e8c8,#c9b27a);cursor:pointer;touch-action:manipulation;position:relative;padding:0;min-height:48px',null,row);
    var fl=el('div','position:absolute;top:-16px;left:6px;font-size:16px;display:none','🔥',b);b._fl=fl;if(idx>=0&&idx<8-N)b.style.opacity='.35';cs.push(b);return b;}
  var sh=mk(-1,true);
  for(i=0;i<8;i++)mk(i,false);
  function reset(){pos=-1;cs.forEach(function(b){b._fl.style.display='none';});info.textContent='טעות! הנרות כבו. מתחילים מחדש: קודם השמש.';C.sfx('bad');}
  function tap(k){if(g.won)return;var b=cs[k+1];
    if(pos===-1){if(k!==-1){reset();return;}b._fl.style.display='block';pos=8-N-1;tone(520,.2);return;}
    if(k!==pos+1){reset();return;}
    pos=k;b._fl.style.display='block';tone(520+k*60,.2);
    if(k===7){info.textContent='כל הנרות דולקים!';g.win('הנרות הודלקו בסדר הנכון.');}}
  cs.forEach(function(b,j){b.onclick=function(){tap(j-1);};});
  g.solve=function(){reset();tap(-1);for(var k=8-N;k<8;k++)tap(k);};
});
reg('main_candles','attic_main');

/* ===== 2. לול היונים: משחק "יונה או ינשוף" ===== */
defGame('attic_loft',function(box,g){
  var info=gameHead(box,'🕊️ יונה או ינשוף','היונים והינשופים מציצים מהקנים. לחצו על 6 יונים. ינשוף שנלחץ מעיר את כולם והספירה מתחילה מחדש.');
  var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:270px;margin:0 auto',null,box),cells=[],cnt=0,cur=-1,kind='',i;
  for(i=0;i<9;i++){(function(i){var b=el('button','min-height:64px;border-radius:14px;border:2px solid #8a6a3a;background:#3a2a18;font-size:30px;touch-action:manipulation;cursor:pointer',null,grid);b.onclick=function(){hitCell(i);};cells.push(b);})(i);}
  function clear(){if(cur>=0)cells[cur].textContent='';cur=-1;kind='';}
  function hitCell(k){if(g.won||k!==cur)return;
    if(kind==='d'){cnt++;tone(600+cnt*80,.15);cells[k].textContent='✨';cur=-1;info.textContent='יונים שנתפסו: '+cnt+'/6';if(cnt>=6)g.win('כל ששת היונים נאספו.');}
    else{cnt=0;C.sfx('bad');tone(160,.3,'sawtooth');cells[k].textContent='💢';cur=-1;info.textContent='ינשוף! מתחילים מחדש (0/6)';}}
  var iv=setInterval(function(){if(!box.isConnected){clearInterval(iv);return;}if(g.won)return;clear();var k=Math.floor(Math.random()*9);cur=k;kind=Math.random()<.68?'d':'o';cells[k].textContent=kind==='d'?'🕊️':'🦉';},850);
  g.tm.push(iv);
  g.solve=function(){cnt=0;for(var n=0;n<6;n++){cur=n;kind='d';hitCell(n);}};
});
reg('loft_doves','attic_loft');

/* ===== 3. גג הטירה: חידת מופע הירח (החלקת אריחים 3x3) ===== */
defGame('attic_roof',function(box,g){
  var info=gameHead(box,'🌙 מופעי הירח','הירח התפזר. החליקו את האריחים אל הריק וסדרו את המופעים מהחודש הכמוש ועד המלא: 🌑🌒🌓🌔🌕🌖🌗🌘');
  var ORD=['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'],tiles=[0,1,2,3,4,5,6,7,-1],hist=[],last=-1,grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:240px;margin:0 auto;direction:ltr',null,box),bs=[],i;
  function nb(p){var r=Math.floor(p/3),c=p%3,o=[];if(r>0)o.push(p-3);if(r<2)o.push(p+3);if(c>0)o.push(p-1);if(c<2)o.push(p+1);return o;}
  function blank(){return tiles.indexOf(-1);}
  function sw(p){var b=blank();tiles[b]=tiles[p];tiles[p]=-1;return b;}
  for(i=0;i<9;i++)(function(i){var b=el('button','min-height:70px;border-radius:12px;border:2px solid #556;background:#14203a;font-size:34px;touch-action:manipulation;cursor:pointer',null,grid);b.onclick=function(){click(i);};bs.push(b);})(i);
  function draw(){bs.forEach(function(b,p){b.textContent=tiles[p]<0?'':ORD[tiles[p]];b.style.opacity=tiles[p]<0?'.2':'1';});}
  function solved(){for(var k=0;k<8;k++)if(tiles[k]!==k)return false;return true;}
  var steps=0;while(steps<46||solved()){var b=blank(),o=nb(b).filter(function(p){return p!==last;}),p=o[Math.floor(Math.random()*o.length)];last=b;hist.push(b);sw(p);steps++;}
  function click(p){if(g.won)return;var b=blank();if(nb(b).indexOf(p)<0)return;hist.push(b);sw(p);tone(300+p*30,.1);draw();if(solved()){info.textContent='הירח שלם!';g.win('מופעי הירח סודרו.');}}
  draw();
  g.solve=function(){while(hist.length){var q=hist.pop();sw(q);}draw();if(solved())g.win('מופעי הירח סודרו.');};
});
reg('roof_moon','attic_roof');

/* ===== 4. אולם הכניסה: מראה עתיקה מכוסה בסדין ===== */
(function(){
  var x=1.3,z=-39.58,y=FY;
  B(0x4a2e18,x,y+1.45,z+.03,.86,1.5,.06);B(0x6a4426,x,y+2.24,z+.04,.7,.12,.06);
  var gl=new T.Mesh(GP,new T.MeshStandardMaterial({map:C.canvasTex(128,256,function(c,w,h){var gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#7a8a96');gr.addColorStop(.5,'#c8d2d8');gr.addColorStop(1,'#5a6a76');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,230,170,.25)';c.beginPath();c.arc(w*.7,h*.3,24,0,6.3);c.fill();}),roughness:.15,metalness:.6}));
  gl.scale.set(.7,1.3,1);gl.position.set(x,y+1.45,z+.07);G.add(gl);
  var sheet=B(0xd8d2c0,x,y+1.5,z+.1,.95,1.7,.04);sheet.material=new T.MeshStandardMaterial({map:C.canvasTex(128,256,function(c,w,h){var i,g;c.fillStyle='#cfc8b4';c.fillRect(0,0,w,h);for(i=0;i<w;i++){var k=Math.sin(i/w*Math.PI*7.5+Math.sin(i*.09)*1.2);c.fillStyle=k>0?'rgba(255,250,235,'+(k*.22)+')':'rgba(70,55,35,'+(-k*.3)+')';c.fillRect(i,0,1,h);}g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(60,45,25,.35)');g.addColorStop(.18,'rgba(0,0,0,0)');g.addColorStop(.85,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(50,38,20,.4)');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(60,45,25,.28)';for(i=0;i<9;i++){c.beginPath();c.arc(i*w/8,h-2,w/16,0,Math.PI);c.fill();}}),color:0xffffff,roughness:1});
  var st=0,t0=0;
  C.items.at4_mirror=function(){
    if(st===0){st=1;t0=-1;C.sfx('pick');if(once('at4_mirror',5,'🪞 הסדין נשמט ומאחוריו מראה עתיקה. מישהו מביט בכם בחזרה, זה רק אתם עם אבק על הכובע.'))return;}
    C.toast(['🪞 המראה מחזירה לכם מבט מרוצה.','🪞 בבבואה נראה שהאור בעליית הגג דולק דווקא קצת יותר חם.','🪞 חייכו. המראה זוכרת פנים.'][Math.floor(Math.random()*3)]);};
  hit('at4_mirror',x,1.5,z+.5,.7);
  ANIM.push(function(t){if(st===1){if(t0<0)t0=t;var k=Math.min(1,(t-t0)/.9);sheet.position.y=y+1.5-k*k*1.5;sheet.scale.y=1.7*(1-k*.7);sheet.rotation.z=k*.4;if(k>=1){sheet.visible=false;st=2;}}});
  reg('mirror','attic_hall');
})();

/* ===== 5. המחסן: דובי תפור על קופסה, חורק כשלוחצים ===== */
(function(){
  var x=-6.6,z=-43.3,y=FY;
  B(0x6a4a2a,x,y+.2,z,.6,.4,.6);
  var g=new T.Group();g.position.set(x,y+.4,z);G.add(g);
  S(0xa8742e,0,.2,0,.17,.2,.14,g);var hd=new T.Group();hd.position.set(0,.5,.02);g.add(hd);S(0xb8843e,0,0,0,.13,.12,.12,hd);S(0xb8843e,-.1,.1,-.02,.045,.045,.03,hd);S(0xb8843e,.1,.1,-.02,.045,.045,.03,hd);
  S(0x3a2a1a,0,-.02,.1,.05,.035,.03,hd);S(0x111111,-.045,.03,.11,.016,.016,.012,hd);S(0x111111,.045,.03,.11,.016,.016,.012,hd);
  S(0xa8742e,-.18,.28,.02,.06,.1,.06,g);S(0xa8742e,.18,.28,.02,.06,.1,.06,g);S(0xc0392b,0,.34,.1,.08,.025,.02,g);
  var u=0;C.items.at4_teddy=function(){u=2;tone(900,.08,'square');setTimeout(function(){tone(700,.1,'square');},90);C.toast('🧸 חרררק. הדובי תפור בכחול ובאהבה, וחסרה לו רק כפתור אחד.');};
  hit('at4_teddy',x,.8,z,.45);
  ANIM.push(function(t){if(u>0){u-=.03;hd.rotation.z=Math.sin(t*22)*.35*Math.min(1,u);}else hd.rotation.z=0;});
  lbl('דובי הוזכר\nבצוואה',.5,.2,x,y+.2,z+.31,0,{fs:40});
  reg('teddy','attic_store');
})();

/* ===== 6. אולם החנוכה: חתול ישן על כרית ===== */
(function(){
  var x=1.7,z=-42.3,y=FY;
  Cy(0x7a2a3a,x,y+.07,z,.32,.14);
  var g=new T.Group();g.position.set(x,y+.2,z);G.add(g);
  var bd=S(0x8a8a90,0,.1,0,.2,.1,.13,g);S(0x8a8a90,.2,.1,.04,.09,.08,.08,g);S(0x6a6a70,.26,.17,.04,.03,.04,.02,g);S(0x6a6a70,.2,.17,.1,.03,.04,.02,g);
  B(0x6a6a70,-.25,.07,.05,.22,.03,.03,g).rotation.z=.3;
  var z1=0;C.items.at4_cat=function(){z1=1.5;C.sfx('chat');tone(110,.5,'sine');C.toast('🐈 פררררר. החתול מתהפך לצד השני בלי לפתוח עין.');};
  hit('at4_cat',x,.4,z,.5);
  ANIM.push(function(t){var b=1+Math.sin(t*1.6)*.06;bd.scale.y=.1*b;g.rotation.z=z1>0?Math.sin(t*10)*.05*z1:0;if(z1>0)z1-=.02;});
  reg('cat','attic_main');
})();

/* ===== 7. הגניזה: קסת סופר עם קולמוס ===== */
(function(){
  var x=5.2,z=-38.6,y=FY;
  B(0x5a3a1e,x,y+.55,z,.7,.05,.5);[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){B(0x4a2e18,x+p[0],y+.27,z+p[1],.05,.54,.05);});
  Cy(0x151520,x,y+.62,z,.07,.1);Cy(0xc9a24a,x,y+.68,z,.075,.02);
  var q=new T.Group();q.position.set(x,y+.7,z);G.add(q);var st=B(0xf0ead8,.05,.2,0,.015,.4,.015,q);st.rotation.z=-.5;S(0xe8e0cc,.15,.4,0,.03,.1,.008,q).rotation.z=-.5;
  B(0xe8dcc0,x-.22,y+.58,z+.05,.28,.01,.2).rotation.y=.2;
  var u=0;C.items.at4_ink=function(){u=1.6;C.sfx('pick');C.toast('🖋️ הקולמוס טובל בדיו וכותב בקול רך: "והיה". הדיו עוד לא התייבש.');};
  hit('at4_ink',x,.9,z,.5);
  ANIM.push(function(t){if(u>0){u-=.02;q.rotation.z=Math.sin(t*9)*.25*Math.min(1,u);q.position.x=x+Math.sin(t*5)*.03;}});
  reg('inkwell','attic_genizah');
})();

/* ===== 8. לול היונים: חלון עגול עם ירח וקורות ===== */
(function(){
  C.atY(FY,function(){var before=scene.children.slice();
    try{C.nightWindow(-.6,1.9,-51.58,0,.9,.9);}catch(e){console.warn('r4 win',e);}
    scene.children.forEach(function(o){if(before.indexOf(o)<0&&o!==G)EXTRA.push(o);});});
  lbl('חלון הירח',.7,.2,-.6,2.7,-51.55,0,{fs:44});
  reg('loft_window','attic_loft');
})();

/* ===== 9. גג הטירה: דגל נס על מוט ===== */
(function(){
  var x=7.0,z=-50.6,y=RY;
  Cy(0x6a5a40,x,y+1.2,z,.03,2.4);S(0xc9a24a,x,y+2.42,z,.05,.05,.05);
  var ft=C.canvasTex(256,160,function(c,w,h){c.fillStyle='#1b3f8a';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#fff';c.font='bold 64px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('נס גדול',w/2,h/2);});
  var fl=new T.Mesh(GP,new T.MeshBasicMaterial({map:ft,side:T.DoubleSide}));fl.scale.set(.9,.55,1);fl.position.set(x+.48,y+2.05,z);G.add(fl);
  C.items.at4_flag=function(){C.sfx('pick');C.toast('🏴 הדגל מתנופף ברוח הקרה. "נס גדול" - ומי שרואה אותו מלמטה מבין שיש מישהו בבית.');};
  hit('at4_flag',x+.4,2.05,z,.7,RY);
  ANIM.push(function(t){fl.scale.x=.9*(1+Math.sin(t*3.2)*.07);fl.rotation.y=Math.sin(t*2.4)*.18;});
  reg('flag','attic_roof');
})();

/* ===== 10. המצפה: מפת כוכבים על הקיר ===== */
(function(){
  var x=9.7,z=-45.58,y=FY;
  var tx=C.canvasTex(256,192,function(c,w,h){c.fillStyle='#0c1530';c.fillRect(0,0,w,h);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);
    for(var i=0;i<70;i++){c.fillStyle='rgba(255,255,230,'+(.4+Math.random()*.6)+')';c.fillRect(10+Math.random()*(w-20),10+Math.random()*(h-20),1+Math.random()*2,1+Math.random()*2);}
    c.strokeStyle='rgba(150,190,255,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(50,140);c.lineTo(85,100);c.lineTo(130,115);c.lineTo(160,70);c.lineTo(205,85);c.stroke();});
  var m=new T.Mesh(GP,new T.MeshStandardMaterial({map:tx,roughness:.8,emissive:0x112244,emissiveMap:tx,emissiveIntensity:.5}));m.scale.set(1.1,.82,1);m.position.set(x,y+1.7,z);G.add(m);
  B(0x6a4a2a,x,y+1.7,z-.02,1.2,.92,.03);
  lbl('מפת השמיים',.8,.18,x,y+2.3,z+.03,0,{fs:42});
  C.items.at4_chart=function(){C.sfx('pick');C.toast('🌌 מפת שמיים ישנה עם קווים בעיפרון. מישהו סימן כוכב וכתב לידו "ראיתי אותו פעם אחת בלבד".');};
  hit('at4_chart',x,1.7,z+.5,.7);
  reg('star_chart','attic_obs');
})();

/* ===== 11. אולם הכניסה: שלט אזהרה קורות נמוכות ===== */
(function(){lbl('זהירות!\nקורות נמוכות',.9,.35,1.4,FY+2.55,-39.58,0,{fs:48});reg('hall_sign','attic_hall');})();

var CAM=null,spy=new T.Mesh(GP,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.scale.set(.01,.01,1);spy.frustumCulled=false;spy.onBeforeRender=function(r,sc,cam){CAM=cam;};scene.add(spy);spy.position.set(0,-50,0);
var fr=0;
C.winAnim.push(function(t){var cam=CAM;if(!cam)return;
  var up=cam.position.y>4.5&&cam.position.y<15&&cam.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});EXTRA.forEach(function(o){o.visible=up;});}
  if(!up)return;for(var i=0;i<ANIM.length;i++)ANIM[i](t);});
});
