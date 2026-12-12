/* wing_r109_ground: קומת הקרקע, ריצה 107. שני משחקי חדר (50/50 מול הקיים, CASTLE.r109force כופה, CASTLE.r109games[id]): "מסלול החניות" (garage, היד'טו 4x4) ו"היפוך האריחים" (pool_r, היפוך שורות ועמודות) + 4 אביזרים: מפצח אגוזים (hall), גרגוילה (tower), קסת ונוצה (archive), חתול על כרית (exit_b). בלי אורות. */

addWing('r109_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r109_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r109gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r109_'+key]=room;C.feats.push('r109:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r109force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR109=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r109games=C.r109games||{};C.r109games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: צינורות הזרקור (studio). מסובבים צינורות כך שהמים יזרמו מהברז בצד שמאל אל הניקוז בצד ימין ===== */
try{variant('studio','pipes',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🚰 צינורות הזרקור',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','לחיצה על אריח מסובבת אותו רבע סיבוב. חברו צינור רציף מהברז הכחול שבצד שמאל אל הניקוז שבצד ימין. הצינורות המלאים במים נצבעים בכחול.',box);
  var N=4,typ=[],rot=[],sr={},rs=0,rt=0,cells=[],st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var DX=[0,1,0,-1],DY=[-1,0,1,0],BIT=[1,2,4,8];/* N E S W */
  function maskOf(t,r){if(t===0)return r%2?5:10;return [3,6,12,9][r%4];}
  function gen(){var p;for(var tr=0;tr<300;tr++){rs=rnd(N);var used={},q=[rs*N],cnt=0;used[rs*N]=1;
    (function dfs(){if(cnt>3000)return false;cnt++;var c=q[q.length-1],cx=c%N,cy=(c/N)|0;if(cx===N-1&&q.length>=6)return true;var ds=[0,1,2,3].sort(function(){return Math.random()-.5;});
      for(var i=0;i<4;i++){var d=ds[i],nx=cx+DX[d],ny=cy+DY[d];if(nx<0||ny<0||nx>=N||ny>=N||used[ny*N+nx])continue;used[ny*N+nx]=1;q.push(ny*N+nx);if(dfs())return true;q.pop();used[ny*N+nx]=0;}return false;})();
    if(q.length>=6&&q[q.length-1]%N===N-1){p=q;break;}}
    if(!p)p=[0,1,2,3];rt=(p[p.length-1]/N)|0;
    for(var i=0;i<16;i++){typ[i]=rnd(2);rot[i]=rnd(4);}
    for(i=0;i<p.length;i++){var c=p[i],need=0;
      var prev=i?p[i-1]:null,next=i<p.length-1?p[i+1]:null;
      need|=prev==null?8:dirBit(c,prev);need|=next==null?2:dirBit(c,next);
      var t=(need===5||need===10)?0:1;typ[c]=t;for(var r=0;r<4;r++)if(maskOf(t,r)===need){sr[c]=r;}
      rot[c]=(sr[c]+1+rnd(3))%4;}
  }
  function dirBit(a,b){for(var d=0;d<4;d++)if(a%N+DX[d]===b%N&&((a/N)|0)+DY[d]===((b/N)|0))return BIT[d];return 0;}
  function flow(){var wet={},stk=[],c0=rs*N;if(maskOf(typ[c0],rot[c0])&8){wet[c0]=1;stk.push(c0);}
    while(stk.length){var c=stk.pop(),m=maskOf(typ[c],rot[c]);for(var d=0;d<4;d++){if(!(m&BIT[d]))continue;var nx=c%N+DX[d],ny=((c/N)|0)+DY[d];if(nx<0||ny<0||nx>=N||ny>=N)continue;var n=ny*N+nx;if(wet[n])continue;if(maskOf(typ[n],rot[n])&BIT[(d+2)%4]){wet[n]=1;stk.push(n);}}}
    return wet;}
  function won(w){var c=rt*N+N-1;return !!w[c]&&!!(maskOf(typ[c],rot[c])&2);}
  gen();var tries=0;while(won(flow())&&tries++<20)gen();
  var wrap=el('div','display:flex;align-items:flex-start;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var colL=el('div','display:grid;grid-template-rows:repeat(4,64px);gap:4px;margin-inline-end:4px',null,wrap);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:4px',null,wrap);
  var colR=el('div','display:grid;grid-template-rows:repeat(4,64px);gap:4px;margin-inline-start:4px',null,wrap);
  for(var k=0;k<N;k++){el('div','width:22px;height:64px;display:flex;align-items:center;justify-content:center;font-size:18px',k===rs?'💧':'',colL);el('div','width:22px;height:64px;display:flex;align-items:center;justify-content:center;font-size:18px',k===rt?'🪣':'',colR);}
  function paint(){var w=flow();for(var i=0;i<16;i++){var b=cells[i],m=maskOf(typ[i],rot[i]),col=w[i]?'#5ab4ff':'#c9b27a',h='';
    b.style.background=w[i]?'rgba(60,140,255,.18)':'rgba(255,255,255,.08)';
    h+='<span style="position:absolute;left:25px;top:25px;width:14px;height:14px;border-radius:7px;background:'+col+'"></span>';
    if(m&1)h+='<span style="position:absolute;left:25px;top:0;width:14px;height:32px;background:'+col+'"></span>';
    if(m&4)h+='<span style="position:absolute;left:25px;top:32px;width:14px;height:32px;background:'+col+'"></span>';
    if(m&8)h+='<span style="position:absolute;left:0;top:25px;width:32px;height:14px;background:'+col+'"></span>';
    if(m&2)h+='<span style="position:absolute;left:32px;top:25px;width:32px;height:14px;background:'+col+'"></span>';
    b.innerHTML=h;}
    var n=Object.keys(w).length;st.textContent=won(w)?'🎉 המים זורמים':'צינורות מלאים במים: '+n;return won(w);}
  function check(){if(paint()){sfx('ok');g.later(function(){g.win('המים זורמים לניקוז.');},500);}}
  function tap(i){if(g.won||g.dead)return;rot[i]=(rot[i]+1)%4;tone(300+rnd(60),340,.06,'triangle',.05);check();}
  for(var i=0;i<16;i++)(function(i){var b=el('button',BTN+'position:relative;width:64px;height:64px;overflow:hidden',null,grid);b.setAttribute('aria-label','צינור '+(i+1));b.onclick=function(){tap(i);};cells.push(b);})(i);
  paint();
  g.solve=function(){for(var c in sr)rot[+c]=sr[c];check();};
});}catch(e){ERR('pipes',e);}

/* ===== משחק 2: ריבוע הסביבונים (archive). ריבוע קסם 3x3: מספרים 1 עד 9, שורות, עמודות ושני האלכסונים באותו סכום ===== */
try{variant('archive','magicsq',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌀 ריבוע הסביבונים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','ממלאים את המספרים 1 עד 9, כל אחד פעם אחת, כך שכל שורה, כל עמודה ושני האלכסונים מסתכמים ב-15. בוחרים משבצת ואז מספר. משבצות זהובות קבועות.',box);
  var base=[2,7,6,9,5,1,4,3,8],sq=base.slice(),i;
  var rn=rnd(4);while(rn--){var t=[];for(var r=0;r<3;r++)for(var c=0;c<3;c++)t[c*3+(2-r)]=sq[r*3+c];sq=t;}
  if(rnd(2)){t=[];for(r=0;r<3;r++)for(c=0;c<3;c++)t[r*3+(2-c)]=sq[r*3+c];sq=t;}
  var fixed={},idx=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;});idx.slice(0,3).forEach(function(k){fixed[k]=1;});
  var v=[],sel=-1,cells=[],pads=[];for(i=0;i<9;i++)v[i]=fixed[i]?sq[i]:0;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function sumOk(l){var s=0;for(var k=0;k<3;k++){if(!v[l[k]])return null;s+=v[l[k]];}return s===15;}
  function solved(){var seen={};for(var k=0;k<9;k++){if(!v[k]||seen[v[k]])return false;seen[v[k]]=1;}return LN.every(function(l){return sumOk(l)===true;});}
  function paint(){var used={};v.forEach(function(x){if(x)used[x]=1;});
    for(var k=0;k<9;k++){var b=cells[k];b.textContent=v[k]?String(v[k]):'';b.style.background=fixed[k]?'rgba(255,210,90,.35)':k===sel?'rgba(90,170,255,.45)':'rgba(255,255,255,.1)';
      b.style.borderColor=k===sel?'#8cf':'rgba(255,255,255,.3)';}
    pads.forEach(function(p,j){if(j<9)p.style.opacity=used[j+1]?.4:1;});
    var bad=0;LN.forEach(function(l){if(sumOk(l)===false)bad++;});
    st.textContent=solved()?'🎉 כל הסכומים 15':(bad?'יש '+bad+' קווים עם סכום שגוי':'מלאו את כל המשבצות');}
  function check(){paint();if(solved()){sfx('ok');g.later(function(){g.win('הריבוע הקסום שלם.');},500);}}
  function put(n){if(g.won||g.dead||sel<0||fixed[sel])return;v[sel]=n;tone(400+n*30,440+n*30,.07,'triangle',.05);check();}
  for(i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:24px',null,grid);b.setAttribute('aria-label','משבצת '+(i+1));b.onclick=function(){if(g.won||g.dead)return;if(!fixed[i]){sel=i;tone(300,320,.05,'sine',.04);}paint();};cells.push(b);})(i);
  var pad=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  for(i=1;i<=9;i++)(function(n){var b=el('button',BTN+'width:48px;height:48px;font-size:20px',String(n),pad);b.setAttribute('aria-label','מספר '+n);b.onclick=function(){put(n);};pads.push(b);})(i);
  var cl=el('button',BTN+'width:48px;height:48px;font-size:18px','⌫',pad);cl.setAttribute('aria-label','מחיקה');cl.onclick=function(){if(g.won||g.dead||sel<0||fixed[sel])return;v[sel]=0;check();};pads.push(cl);
  paint();
  g.solve=function(){for(var k=0;k<9;k++)v[k]=sq[k];check();};
});}catch(e){ERR('magicsq',e);}

/* ===== אביזרים ===== */
var UTOR=new T.TorusGeometry(1,.09,6,20);
function tr(g,r,m,x,y,z){var o=new T.Mesh(UTOR,m);o.scale.set(r,r,r);o.position.set(x,y,z);g.add(o);return o;}

/* 1. הסלון: נבל על רצפה; לחיצה פורטת על המיתרים בסולם עולה והמיתרים רוטטים */
try{var HX=-2.9,HZ=-1.2,hg=grp(HX,0,HZ,PI/2),hs=[],hT0=-99,hw=M(0x8a5a22,.5),hgold=M(0xe8c040,.35,.5),hstr=M(0xf5efe0,.4);
  bx(hg,.5,.06,.22,hw,0,.03,0);bx(hg,.06,1.15,.08,hw,.22,.6,0);
  var neck=bx(hg,.62,.07,.08,hw,-.02,1.17,0);neck.rotation.z=-.18;bx(hg,.1,.5,.1,hw,-.22,.28,0);
  for(var hi=0;hi<7;hi++){var hy=.2+hi*.12,hx=-.2+hi*.06,hl=Math.max(.2,1.1-hi*.12-.05);
    var s2=bx(hg,.012,hl,.012,hstr,-.19+hi*.06,.14+hl/2+.02,0);s2.userData.b=hi;hs.push(s2);}
  sp(hg,.05,.05,.05,hgold,.22,1.2,.06);
  A.push(function(t){if(!near(HX,HZ,7))return;var e=t-hT0;for(var i=0;i<hs.length;i++){var d=e-i*.12;hs[i].position.z=(d>0&&d<1.6)?Math.sin(d*60)*.012*Math.exp(-d*3):0;}});
  hit('h109_harp',HX,.9,HZ,.55,function(){hT0=NOW;sfx('pick');[523,587,659,784,880,988,1047].forEach(function(f,i){setTimeout(function(){tone(f,f*.99,.5,'sine',.04);},i*120);});C.toast(['🎵 הנבל פרט סולם עולה. מישהו בסלון הפסיק לדבר באמצע משפט.','🎵 המיתרים רטטו ונרגעו. דוד המלך היה גאה, ובמידה פחותה גם הצוות.'][rnd(2)]);});
  reg('hall_harp','hall');}catch(e){ERR('harp',e);}

/* 2. המוסך: סדן על גזע ופטיש שיורד שלוש פעמים עם ניצוץ */
try{var AX=8.7,AZ=9.7,ag=grp(AX,0,AZ,-.4),ham,aT0=-99,spk,am=M(0x3a3a42,.45,.7);
  cy(ag,.2,.4,M(0x6b4a22,.9),0,.2,0);bx(ag,.5,.08,.2,am,0,.44,0);bx(ag,.2,.1,.14,am,0,.52,0);bx(ag,.34,.08,.22,am,0,.6,0);cn109(ag,.07,.2,am,.32,.6,0,0,-PI/2);
  ham=new T.Group();ham.position.set(-.35,.72,0);ag.add(ham);bx(ham,.04,.04,.4,M(0x6b4a22,.8),0,0,-.2);bx(ham,.1,.1,.14,M(0x5a5a64,.4,.8),0,0,-.42);
  spk=sp(ag,.04,.04,.04,new T.MeshBasicMaterial({color:0xffa030}),0,.67,0);spk.visible=false;
  function cn109(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(new T.ConeGeometry(1,1,8),m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}
  A.push(function(t){if(!near(AX,AZ,7))return;var e=t-aT0,on=e>=0&&e<1.5;var ph=on?(e*2.4)%1:.3;ham.rotation.x=on?-.9+Math.min(1,ph*4)*.95:-.3;spk.visible=on&&ph>.2&&ph<.4;if(spk.visible){var u=(ph-.2)/.2;spk.position.set(u*.15-.05,.67+u*.25-u*u*.2,0);spk.scale.setScalar(.04*(1-u*.5));}});
  hit('h109_anvil',AX,.55,AZ,.55,function(){aT0=NOW;sfx('pick');[0,360,720].forEach(function(d){setTimeout(function(){tone(900,500,.25,'square',.05);},d);});C.toast(['🔨 קלאנג קלאנג קלאנג. הפטיש תיקן משהו. כנראה את הסדן.','🔨 ניצוץ אחד עף לכיוון הקיר. המוסך מחזיק מטפה כיבוי בשביל זה.'][rnd(2)]);});
  reg('garage_anvil','garage');}catch(e){ERR('anvil',e);}

/* 3. מרפסת הכחולים: הגה ספינה על עמוד; לחיצה מסובבת אותו במהירות והוא מאט בהדרגה */
try{var WX=8.5,WZ=-11.5,wg=grp(WX,0,WZ,0),wh=new T.Group(),wv=0,wmat=M(0x8a5a22,.55),wgold=M(0xe8c040,.35,.5);
  bx(wg,.16,.9,.16,wmat,0,.45,0);bx(wg,.4,.06,.4,wmat,0,.03,0);wh.position.set(0,1.1,.12);wg.add(wh);tr(wh,.34,wmat,0,0,0);cy(wh,.07,.1,wgold,0,0,0).rotation.x=PI/2;
  for(var wi=0;wi<8;wi++){var sk=bx(wh,.025,.8,.025,wmat,0,0,0);sk.rotation.z=wi*PI/8;bx(wh,.05,.05,.05,wgold,Math.sin(wi*PI/4)*.42,Math.cos(wi*PI/4)*.42,0);}
  A.push(function(t){if(!near(WX,WZ,7))return;var dt=.016;wh.rotation.z+=wv*dt;wv*=.985;if(Math.abs(wv)<.02)wv=0;});
  hit('h109_shipwheel',WX,1.1,WZ,.55,function(){wv=(Math.random()<.5?-1:1)*(7+rnd(4));sfx('pick');tone(200,300,.4,'triangle',.03);C.toast(['⚓ ההגה הסתובב ועצר. אין פה ים, אבל הבריכה מרגישה פתאום רצינית.','⚓ "הגה ימינה!" צעק מישהו. המרפסת נשארה במקום, בנימוס.'][rnd(2)]);});
  reg('poolb_shipwheel','pool_b');}catch(e){ERR('shipwheel',e);}

/* 4. יציאת האדומים: גלגל מים קטן שמסתובב לאט; לחיצה מאיצה אותו ומפזרת רסיסי מים */
try{var QX=-5.0,QZ=-2.2,qg=grp(QX,0,QZ,.2),qw=new T.Group(),qv=.6,qd=[],qwood=M(0x7a4c22,.85),qwat=new T.MeshBasicMaterial({color:0x7ac8ff,transparent:true,opacity:.8}),qT0=-99;
  bx(qg,.9,.08,.4,qwood,0,.04,0);bx(qg,.06,.7,.06,qwood,-.28,.4,.13);bx(qg,.06,.7,.06,qwood,.28,.4,.13);bx(qg,.5,.05,.12,M(0x4a6a8a,.4),0,.12,-.1);
  qw.position.set(0,.55,0);qg.add(qw);cy(qw,.04,.3,qwood,0,0,0).rotation.x=PI/2;
  for(var qi=0;qi<8;qi++){var qa=qi*PI/4,pd=bx(qw,.12,.05,.2,qwood,Math.sin(qa)*.28,Math.cos(qa)*.28,0);pd.rotation.z=-qa;var sk2=bx(qw,.02,.28,.02,qwood,Math.sin(qa)*.14,Math.cos(qa)*.14,0);sk2.rotation.z=-qa;}
  for(qi=0;qi<5;qi++){var dr=sp(qg,.02,.02,.02,qwat,0,.4,0);dr.visible=false;qd.push(dr);}
  A.push(function(t){if(!near(QX,QZ,7))return;var e=t-qT0,fast=e>=0&&e<2.5;qv+=((fast?6:.6)-qv)*.04;qw.rotation.z+=qv*.016;
    for(var i=0;i<5;i++){var d=qd[i];if(fast){var u=((e*1.5+i*.2)%1);d.visible=true;d.position.set((i-2)*.1*u,.1+u*.35-u*u*.4,.22+u*.1);}else d.visible=false;}});
  hit('h109_waterwheel',QX,.55,QZ,.55,function(){qT0=NOW;sfx('pick');tone(500,900,.5,'sine',.03);C.toast(['💧 גלגל המים התחיל לדהור וסידר לכולם טיפות על המצח. הצוות האדום ספג בגבורה.','💧 הגלגל מסתובב ומסתובב. כך נראה מנוע של ממש, בלי מנוע.'][rnd(2)]);});
  reg('exitr_waterwheel','exit_r');}catch(e){ERR('waterwheel',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
