/* wing_r47_ground (ריצה 46): 2 משחקי חדר (pool_r "כבו את הנרות" לייטס-אאוט, exit_r "סודוקו נרות" 4x4; 50/50 עם הקיים, CASTLE.r47force כופה) + 5 חפצים h47_. בלי אורות חדשים, גאומטריות משותפות. */
addWing('r47_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r47:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r47_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.keep=true;o.userData.r47=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r47_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}



/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r47force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR47=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r47games=C.r47games||{})[id]=f;reg(key,id);
}
/* מרפסת בריכה אדומה: כבו את הנרות (Lights Out 3x3) */
try{variant('pool_r','pool_r_lightsout',function(box,g){
  head(box,'🕯️ הדליקו את כל הנרות','לחיצה על נר הופכת אותו ואת שכניו (למעלה, למטה, ימין ושמאל). הדליקו את כל תשעת הנרות.');
  var on=[1,1,1,1,1,1,1,1,1],sol=[],mv=0,bs=[],i;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box);
  function flip(n){var r=Math.floor(n/3),c=n%3;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(function(p){if(p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3){var k=p[0]*3+p[1];on[k]^=1;}});}
  function all(){for(var k=0;k<9;k++)if(!on[k])return false;return true;}
  function paint(){bs.forEach(function(x,n){x.textContent=on[n]?'🕯️':'·';x.style.background=on[n]?'rgba(255,200,80,.35)':'rgba(255,255,255,.08)';});}
  function press(n){if(g.won)return;flip(n);mv++;tone(260+n*40,300,.06,'triangle',.04);paint();
    if(all()){st.textContent='🎉 כל הנרות דולקים ב-'+mv+' לחיצות!';sfx('ok');g.later(function(){g.win('הדלקתם את כל הנרות.');},450);}else st.textContent='לחיצות: '+mv;}
  for(i=0;i<9;i++)(function(n){var x=el('button',BTN+'width:64px;height:64px;font-size:26px',null,grid);bs.push(x);x.setAttribute('aria-label','נר '+(n+1));x.onclick=function(){press(n);};})(i);
  do{sol=[];on=[1,1,1,1,1,1,1,1,1];for(i=0;i<9;i++){sol.push(Math.random()<.5?1:0);if(sol[i])flip(i);}}while(all());
  mv=0;paint();st.textContent='לחיצות: 0';
  g.solve=function(){for(var n=0;n<9;n++)if(sol[n])press(n);};
});}catch(e){ERR('game pool_r',e);}
/* יציאת האדומים: סודוקו נרות 4x4 */
try{variant('exit_r','exit_r_sudoku',function(box,g){
  head(box,'🔢 סודוקו הנרות','מלאו את הלוח במספרים 1-4: בלי חזרות בשורה, בעמודה ובריבוע 2x2. לחצו על משבצת ריקה כדי להחליף מספר.');
  var base=[],i,j,perm=[1,2,3,4].sort(function(){return Math.random()-.5;});
  for(i=0;i<4;i++)for(j=0;j<4;j++)base.push(perm[(i*2+Math.floor(i/2)+j)%4]);
  var rows=[[0,1],[1,0]][rnd(2)].concat([[2,3],[3,2]][rnd(2)]),sol=[];
  for(i=0;i<4;i++)for(j=0;j<4;j++)sol.push(base[rows[i]*4+j]);
  var fixed=[],cur=[],bs=[];for(i=0;i<16;i++){var fx=Math.random()<.45;fixed.push(fx);cur.push(fx?sol[i]:0);}
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:5px;justify-content:center;direction:ltr',null,box);
  function valid(){for(var a=0;a<4;a++){var r={},c={},b={},k;for(k=0;k<4;k++){var v1=cur[a*4+k],v2=cur[k*4+a],bi=(Math.floor(a/2)*2+Math.floor(k/2))*4+(a%2)*2+k%2,v3=cur[bi];if(!v1||!v2||!v3||r[v1]||c[v2]||b[v3])return false;r[v1]=c[v2]=b[v3]=1;}}return true;}
  function clash(n){var r=Math.floor(n/4),c=n%4,v=cur[n],k;if(!v)return false;for(k=0;k<16;k++){if(k===n||cur[k]!==v)continue;var r2=Math.floor(k/4),c2=k%4;if(r2===r||c2===c||(Math.floor(r2/2)===Math.floor(r/2)&&Math.floor(c2/2)===Math.floor(c/2)))return true;}return false;}
  function paint(){bs.forEach(function(x,n){x.textContent=cur[n]||'';x.style.background=fixed[n]?'rgba(255,200,80,.3)':clash(n)?'rgba(230,80,80,.4)':'rgba(255,255,255,.1)';});}
  function press(n){if(g.won||fixed[n])return;cur[n]=(cur[n]+1)%5;tone(300+cur[n]*60,300,.06,'triangle',.04);paint();
    if(valid()){st.textContent='🕯️ נכון!';sfx('ok');g.later(function(){g.win('פתרתם את סודוקו הנרות.');},450);}else st.textContent='';}
  for(i=0;i<16;i++)(function(n){var x=el('button',BTN+'width:58px;height:58px;font-size:24px'+(fixed[n]?';cursor:default':''),null,grid);bs.push(x);x.setAttribute('aria-label','משבצת '+(n+1));x.onclick=function(){press(n);};})(i);
  paint();
  g.solve=function(){for(var n=0;n<16;n++){var guard=0;while(!fixed[n]&&cur[n]!==sol[n]&&guard++<6)press(n);}};
});}catch(e){ERR('game exit_r',e);}

var _bx=null;
function boxes(){if(_bx)return _bx;_bx=[];try{scene.updateMatrixWorld(true);scene.traverse(function(o){if(!o.isMesh||!o.geometry||o.userData.r47)return;var b=new T.Box3().setFromObject(o),sx=b.max.x-b.min.x,sy=b.max.y-b.min.y,sz=b.max.z-b.min.z;if(sy<.05||sx>3.5||sz>3.5||sy>3||b.min.y>1.6||b.max.y<.05||b.max.y>8)return;_bx.push(b);});}catch(e){ERR('boxes',e);}return _bx;}
var PFS=[];
function place(c,r,y0,y1){var B=boxes(),i,j;for(i=0;i<c.length;i++){var ok=true;for(j=0;j<B.length&&ok;j++){var b=B[j];if(b.max.y<y0||b.min.y>y1)continue;if(c[i][0]+r>b.min.x&&c[i][0]-r<b.max.x&&c[i][1]+r>b.min.z&&c[i][1]-r<b.max.z)ok=false;}if(ok){PFS.push(0);return c[i];}}PFS.push(1);return c[0];}
function grid(x0,x1,z0,z1,st){var c=[],x,z;for(x=x0;x<=x1+.01;x+=st)for(z=z0;z<=z1+.01;z+=st)c.push([x,z,0]);return c;}
function ring(x0,x1,z0,z1,m){var c=[],k;for(k=0;k<=8;k++){var u=k/8;c.push([x0+m+(x1-x0-2*m)*u,z0+m,0]);c.push([x0+m+(x1-x0-2*m)*(1-u),z1-m,PI]);c.push([x0+m,z0+m+(z1-z0-2*m)*(1-u),PI/2]);c.push([x1-m,z0+m+(z1-z0-2*m)*u,-PI/2]);}return c;}
var anim={};
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: כלוב ציפור עם ציפור מקפצת */
try{var KP=place(ring(-4,4,-4,4,.8).concat(ring(-4,4,-4,4,1.3),grid(-3.4,3.4,-3.4,3.4,.5)).filter(function(c){return Math.abs(c[0])>1.5&&Math.abs(c[1])>1.5;}),.3,.05,1.6),kg=grp(KP[0],0,KP[1],KP[2]),bird;
  cy(kg,.03,.8,M(0x4a3018,.8),0,.4,0);cy(kg,.14,.03,M(0x4a3018,.8),0,.02,0);
  cy(kg,.18,.03,M(0xc9a23a,.4,.6),0,1.0,0);cy(kg,.18,.02,M(0xc9a23a,.4,.6),0,1.34,0);
  for(var q=0;q<8;q++){var an=q*PI/4;cy(kg,.006,.34,M(0xc9a23a,.4,.6),Math.cos(an)*.17,1.17,Math.sin(an)*.17);}
  bird=new T.Group();bird.position.set(0,1.06,0);kg.add(bird);sp(bird,.045,.04,.06,M(0xffd23a,.6),0,.04,0);sp(bird,.03,.03,.03,M(0xffd23a,.6),0,.09,.05);bx(bird,.015,.015,.03,M(0xff8a2a,.5),0,.09,.085);
  anim.bd=function(t){if(!inRoom('hall'))return;bird.position.y=1.06+Math.abs(Math.sin(t*3))*.06;bird.rotation.y=Math.sin(t*1.3)*.8;};
  hit('h47_birdcage',KP[0],1.1,KP[1],.7,function(){sfx('pick');tone(1400,2000,.1,'sine',.05);say(['🐤 ציפור צהובה בכלוב מצייצת "חג שמח".','🐤 הציפור מצייצת מנגינה שדומה בחשד ל"מעוז צור".']);});
  reg('hall_birdcage','hall');}catch(e){ERR('birdcage',e);}
/* 2. מבוא המגדל: שעון מטוטלת */
try{var CP=place(ring(-3.6,3.6,-14.4,-4.9,.4).concat(ring(-3.6,3.6,-14.4,-4.9,.8),grid(-3.2,3.2,-13.8,-6.6,.4)).filter(function(c){return Math.abs(c[0])>1.8&&c[1]<-6.5;}),.5,.05,1.8),cg=grp(CP[0],0,CP[1],CP[2]),pend;
  bx(cg,.4,1.5,.22,M(0x5a3a1a,.8),0,.75,0);bx(cg,.3,.3,.02,M(0xf4efe0,.9),0,1.28,.12);bx(cg,.28,.7,.02,M(0x2a1a0a,.9),0,.55,.12);
  bx(cg,.015,.1,.01,M(0x111111,.5),0,1.3,.135);bx(cg,.08,.012,.01,M(0x111111,.5),.03,1.28,.135);
  pend=new T.Group();pend.position.set(0,.88,.14);cg.add(pend);bx(pend,.008,.5,.008,M(0xc9a23a,.4,.6),0,-.25,0);cy(pend,.06,.015,M(0xc9a23a,.4,.6),0,-.5,0).rotation.x=PI/2;
  anim.pd=function(t){if(!inRoom('tower'))return;pend.rotation.z=Math.sin(t*3.1)*.35;};
  hit('h47_pendulumclock',CP[0],.8,CP[1],.7,function(){sfx('pick');tone(180,140,.25,'triangle',.06);say(['🕰️ שעון מטוטלת. הוא מראה תמיד את אותה שעה: זמן לנרות.','🕰️ טיק טק. המטוטלת מתנדנדת בלי להתעייף.']);});
  reg('tower_pendulumclock','tower');}catch(e){ERR('pendulumclock',e);}
/* 3. מרפסת בריכה אדומה: ברווזון גומי צף */
try{var UP=place(grid(-10.6,-5,-13.4,-5.6,.8).concat([[-8.6,-8.4],[-6.0,-5.6],[-10.4,-5.6],[-5.4,-12.8],[-10.4,-12.8],[-7.6,-13.4],[-9.4,-10.6],[-5.6,-9.4]]),.5,.05,.6),ug=grp(UP[0],0,UP[1],-.5),duck;
  duck=new T.Group();ug.add(duck);sp(duck,.14,.1,.18,M(0xffd23a,.5),0,.06,0);sp(duck,.08,.08,.08,M(0xffd23a,.5),0,.2,.1);bx(duck,.06,.025,.06,M(0xff8a2a,.5),0,.19,.18);sp(duck,.015,.015,.015,M(0x111111,.4),.04,.22,.15);sp(duck,.015,.015,.015,M(0x111111,.4),-.04,.22,.15);
  anim.dk=function(t){if(!inRoom('pool_r'))return;duck.position.y=.04+Math.sin(t*1.6)*.025;duck.rotation.z=Math.sin(t*1.6)*.1;duck.rotation.y=Math.sin(t*.5)*.6;};
  hit('h47_duck',UP[0],.2,UP[1],.8,function(){sfx('pick');tone(500,800,.08,'square',.04);say(['🦆 ברווזון גומי צף. הוא צווח "קוואק" כשלוחצים.','🦆 הברווזון מבקש שלא יתיזו עליו מים.']);});
  reg('pool_r_duck','pool_r');}catch(e){ERR('duck',e);}
/* 4. יציאת האדומים: מנורת לבה */
try{var LP=place(ring(-10.7,-4.5,-3.1,3.1,.4).concat(ring(-10.7,-4.5,-3.1,3.1,1.0)).filter(function(c){return !(Math.abs(c[1])<1.6&&Math.abs(c[0]+7.6)>2);}),.35,.05,1.3),lg=grp(LP[0],0,LP[1],LP[2]),bl=[],lm=new T.MeshBasicMaterial({color:0xff4a6a,transparent:true,opacity:.85});
  bx(lg,.4,.4,.4,M(0x5a3a1a,.8),0,.2,0);cy(lg,.06,.4,M(0x333333,.5,.4),0,.6,0);
  cy(lg,.055,.26,new T.MeshStandardMaterial({color:0x7a2a5a,transparent:true,opacity:.5,roughness:.2}),0,.9,0);
  for(var q=0;q<3;q++){var b=sp(lg,.025,.03,.025,lm,0,.8,0);b.userData.ph=q*2.1;bl.push(b);}
  anim.lv=function(t){if(!inRoom('exit_r'))return;for(var i=0;i<bl.length;i++){var b=bl[i],p=t*.5+b.userData.ph,u=(p%2)/2;b.position.y=.8+Math.sin(u*PI)*.2;b.position.x=Math.sin(p*2)*.02;b.scale.y=.03*(1+Math.sin(u*PI)*.6);}};
  hit('h47_lavalamp',LP[0],.8,LP[1],.6,function(){sfx('pick');tone(250,400,.2,'sine',.04);say(['🔮 מנורת לבה. הבועות עולות ויורדות לאט.','🔮 מי שמסתכל על הלבה שוכח לברוח.']);});
  reg('exit_r_lavalamp','exit_r');}catch(e){ERR('lavalamp',e);}
/* 5. אולפן: כדור דיסקו תלוי */
try{var DS=place(grid(-3,3,6.2,10,.6).sort(function(a,b){return Math.abs(a[0])+Math.abs(a[1]-7.6)-Math.abs(b[0])-Math.abs(b[1]-7.6);}).concat([[0,7.6],[-2.2,7.6],[2.2,7.6],[0,6.2],[-2.2,9.0],[2.2,9.0]]),.5,1.8,3),dsg=grp(DS[0],0,DS[1],0),ball;
  cy(dsg,.005,.5,M(0x888888,.5),0,2.95,0);
  ball=new T.Mesh(new T.IcosahedronGeometry(.22,1),new T.MeshStandardMaterial({color:0xcfd8e0,emissive:0x555a66,roughness:.3,metalness:.3,flatShading:true}));ball.position.set(0,2.55,0);dsg.add(ball);
  anim.db=function(t){if(!inRoom('studio'))return;ball.rotation.y=t*1.2;};
  hit('h47_discoball',DS[0],2.55,DS[1],.8,function(){sfx('pick');tone(800,1500,.15,'triangle',.04);say(['🪩 כדור דיסקו תלוי ומסתובב. אין שום נצנוץ, רק מחשבות.','🪩 מישהו רקד כאן לפני שהמסיבה התחילה.']);});
  reg('studio_discoball','studio');}catch(e){ERR('discoball',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
