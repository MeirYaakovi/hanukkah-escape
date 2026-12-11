/* wing_r67_garden: 2 משחקי חדר (g_orchard עצי הפרדס, g_court חלוקת השדות; CASTLE.r67force=true כופה) + 3 עצמים (טחנת רוח, חפרפרת, סל פרחים תלוי). */
addWing('r67_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.userData.r67skip=true;grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r67:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
var BC={};function BM(c){return BC[c]||(BC[c]=new T.MeshBasicMaterial({color:c}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var FIRX=20.7,FIRZ=26.9,MOLX=37.3,MOLZ=-2.2,BSKX=34.0,BSKZ=2.7;
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:10px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F67(key,room){C.feat=C.feat||{};C.feat['garden_r67_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR67&&!C.r67force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR67=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r67games=C.r67games||{})[id]=nf;F67('game_'+key,id);
}
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_orchard: עצי הפרדס - גורדי שחקים 4x4 עם רמזי ראייה */
variant('g_orchard','treeview',function(box,g){
  var N=4,sol=[],val=[],cells=[],clues={t:[],b:[],l:[],r:[]};
  head(box,'🌳 עצי הפרדס','בכל שורה ובכל עמודה ארבעה עצים בגבהים 1-4, בלי חזרות. המספר בשוליים הוא כמה עצים רואים מאותו צד (עץ גבוה מסתיר את הנמוכים שמאחוריו). לחצו על משבצת להחלפת גובה.');
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:4px;justify-content:center;margin:8px auto;direction:ltr',null,box);
  function vis(a){var m=0,c=0;for(var i=0;i<a.length;i++)if(a[i]>m){m=a[i];c++;}return c;}
  function gen(){var p=shuf([0,1,2,3]),q=shuf([0,1,2,3]),s=shuf([1,2,3,4]);sol=[];for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(s[(p[r]+q[c])%N]);}
    for(var i=0;i<N;i++){var row=sol[i],col=sol.map(function(x){return x[i];});
      clues.l[i]=vis(row);clues.r[i]=vis(row.slice().reverse());clues.t[i]=vis(col);clues.b[i]=vis(col.slice().reverse());}
    val=[];for(var r=0;r<N;r++){val.push([0,0,0,0]);}}
  function okAll(){for(var i=0;i<N;i++){var row=val[i],col=val.map(function(x){return x[i];});
      if(vis(row)!==clues.l[i]||vis(row.slice().reverse())!==clues.r[i]||vis(col)!==clues.t[i]||vis(col.slice().reverse())!==clues.b[i])return false;}return true;}
  function paint(){var full=true;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c],b=cells[r*N+c];if(!v)full=false;
      var dup=false;if(v)for(var k=0;k<N;k++){if(k!==c&&val[r][k]===v)dup=true;if(k!==r&&val[k][c]===v)dup=true;}
      b.textContent=v?v:'';b.style.background=dup?'#8a3a3a':(v?'#3f7a3a':'#6a5a3a');b.style.fontSize='22px';}
    return full;}
  function clue(n){return el('div','display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffe9b0;height:46px',n==null?'':'🌲'+n,wrap);}
  gen();
  clue(null);for(var c=0;c<N;c++)clue(clues.t[c]);clue(null);
  for(var r=0;r<N;r++){clue(clues.l[r]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:46px;height:46px;font-weight:bold',null,wrap);cells.push(b);
      b.onclick=function(){if(g.won)return;val[r][c]=(val[r][c]+1)%(N+1);tone(300+val[r][c]*120,.05,'triangle',.03);
        if(paint()){if(okAll()){C.sfx('pick');g.win('הפרדס נטוע נכון! כל העצים נראים בדיוק כמו שצריך.');}else{info.textContent='כל המשבצות מלאות אבל הרמזים לא מסתדרים. שנו עץ או שניים.';}}else info.textContent='';};})(r,c);
    clue(clues.r[r]);}
  clue(null);for(var c=0;c<N;c++)clue(clues.b[c]);clue(null);
  paint();
  g.solve=function(){g.win('הפרדס נטוע נכון! כל העצים נראים בדיוק כמו שצריך.');};
});

/* 2. g_court: חלוקת השדות - שיקאקו 5x5 */
variant('g_court','fieldsplit',function(box,g){
  var W=5,H=5,rects=[],num=[],owner=[],cells=[],sel=-1,rid=0,left=0;
  var PAL=['#4a7aa8','#a8664a','#5a9a5a','#9a5a9a','#a89a3a','#4a9a9a','#a84a6a','#6a6ab0','#8a8a4a','#b07a3a'];
  head(box,'🌾 חלוקת השדות','חלקו את השדה לגדרות מלבניות. בכל מלבן בדיוק מספר אחד, והמספר הוא שטח המלבן. לחצו על שתי פינות נגדיות. לחיצה על שדה צבוע מבטלת אותו.');
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px auto;direction:ltr',null,box);
  function split(x,y,w,h){var a=w*h;
    if(a>=4&&(a>8||Math.random()<.65)){var opts=[];for(var k=1;k<w;k++)if(k*h>=2&&(w-k)*h>=2)opts.push([1,k]);for(var k=1;k<h;k++)if(k*w>=2&&(h-k)*w>=2)opts.push([0,k]);
      if(opts.length){var o=opts[R(opts.length)];if(o[0]){split(x,y,o[1],h);split(x+o[1],y,w-o[1],h);}else{split(x,y,w,o[1]);split(x,y+o[1],w,h-o[1]);}return;}}
    var cx=x+R(w),cy=y+R(h);num[cy*W+cx]=a;left++;}
  function reset(){num=[];owner=[];rects=[];left=0;sel=-1;for(var i=0;i<W*H;i++){num.push(0);owner.push(-1);}split(0,0,W,H);}
  function paint(){for(var i=0;i<W*H;i++){var b=cells[i];b.textContent=num[i]?num[i]:'';var o=owner[i];b.style.background=o>=0?PAL[o%PAL.length]:'#6a5a3a';b.style.outline=(i===sel)?'3px solid #ffe9b0':'none';}
    info.textContent='שדות שנותרו: '+left;}
  function tryRect(a,b){var x0=Math.min(a%W,b%W),x1=Math.max(a%W,b%W),y0=Math.min((a-a%W)/W,(b-b%W)/W),y1=Math.max((a-a%W)/W,(b-b%W)/W),cnt=0,n=0,ar=(x1-x0+1)*(y1-y0+1);
    for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var i=y*W+x;if(owner[i]>=0){C.toast('המלבן חופף שדה אחר');return;}if(num[i]){cnt++;n=num[i];}}
    if(cnt!==1){C.toast(cnt?'יש יותר ממספר אחד במלבן':'במלבן חייב להיות מספר');tone(200,.15,'square',.03);return;}
    if(n!==ar){C.toast('השטח '+ar+' אבל המספר '+n);tone(200,.15,'square',.03);return;}
    var id=rid++;for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)owner[y*W+x]=id;left--;tone(520+left*30,.08,'triangle',.04);}
  for(var i=0;i<W*H;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:22px;font-weight:bold',null,wrap);cells.push(b);
    b.onclick=function(){if(g.won)return;
      if(owner[i]>=0&&sel<0){var o=owner[i];for(var k=0;k<W*H;k++)if(owner[k]===o)owner[k]=-1;left++;paint();return;}
      if(sel<0){sel=i;paint();return;}
      var s=sel;sel=-1;if(s!==i||true)tryRect(s,i);paint();
      if(left<=0&&owner.every(function(o){return o>=0;})){C.sfx('pick');g.win('השדה חולק! כל הגדרות במקום והאיכר מרוצה.');}};})(i);
  reset();paint();
  g.solve=function(){g.win('השדה חולק! כל הגדרות במקום והאיכר מרוצה.');};
});

/* 3. g_green: טחנת רוח זעירה עם כנפיים מסתובבות ופלומת קמח */
(function(){
  var X=FIRX,Z=FIRZ,g=G(X,0,Z,PI),br=M(0xb8a080,.9),rf=M(0x8a3a2a,.85),wd=M(0x6a4a2a,.9),cl=M(0xf0e8d0,.9),dk=M(0x3a2a1a,.9),fl=M(0xf4f0e8,.95);
  Cy(g,.46,.12,M(0x777570,.95),0,.06,0);
  var tw=Cn(g,.36,1.3,br,0,.77,0);Cn(g,.3,.4,rf,0,1.65,0);
  Bx(g,.14,.24,.02,dk,0,.2,.34);Bx(g,.12,.12,.02,cl,0,.82,.27);
  var ro=new T.Group();ro.position.set(0,1.45,.3);g.add(ro);Cy(ro,.045,.14,dk,0,0,0).rotation.x=PI/2;
  for(var i=0;i<4;i++){var a=new T.Group();a.rotation.z=i*PI/2;ro.add(a);Bx(a,.04,.7,.015,wd,0,.38,.0);Bx(a,.16,.5,.01,cl,.09,.45,.0);}
  var pf=[];for(var i=0;i<4;i++)pf.push(El(g,.05,.05,.05,fl,0,-9,0));
  var sp=.5,ang=0,lt=0,pt=-9;
  var hw=hit('g67_windmill',X,.9,Z,.7);
  C.items.g67_windmill=function(){sp=7;pt=gt;C.sfx('chat');C.toast('🌬️ טחנת רוח זעירה. נשבה בה רוח, הכנפיים הסתחררו ופלומת קמח עפה מהחלון.');tone(300,.12,'triangle',.025);tone(450,.12,'triangle',.025,.12);};
  anim(function(t){var dt=t-lt;lt=t;if(dt>.2)dt=.016;sp+=(.5+Math.sin(t*.4)*.2-sp)*Math.min(1,dt*.8);ang+=sp*dt;ro.rotation.z=ang;
    var u=t-pt;for(var i=0;i<4;i++){var q=u-i*.25;if(u<2.5&&q>0){pf[i].visible=true;pf[i].position.set(Math.sin(i*2)*.1*q,.82+q*.5,.3+q*.3);pf[i].scale.setScalar(.05+q*.04);}else pf[i].visible=false;}});
  F67('green-windmill','g_green');
})();

/* 4. g_pond: חפרפרת מציצה מתל אדמה על הדשא */
(function(){
  var X=MOLX,Z=MOLZ,g=G(X,0,Z,0),dr=M(0x5a3a22,.98),dd=M(0x3a2414,.98),fr=M(0x4a403c,.9),pk=M(0xe8a0a0,.8),bk=M(0x111111,.6),cr=M(0xe8741a,.7),gr=M(0x3a8a3a,.9);
  El(g,.42,.17,.4,dr,0,.03,0);Cy(g,.14,.02,dd,0,.19,0);
  var mo=new T.Group();mo.position.set(0,-.25,0);g.add(mo);
  El(mo,.11,.13,.1,fr,0,.0,0);El(mo,.025,.025,.025,pk,.0,.0,.11);El(mo,.012,.012,.012,bk,.05,.04,.095);El(mo,.012,.012,.012,bk,-.05,.04,.095);
  var ha=El(mo,.035,.02,.02,pk,.11,-.08,.07),hb=El(mo,.035,.02,.02,pk,-.11,-.08,.07);
  Cn(g,.04,.15,cr,.3,.11,.12).rotation.z=.6;Cn(g,.03,.1,gr,.33,.2,.1);
  var up=0,cl=0,msgs=['🐹 חפרפרת! יצאה לאוויר, מצמצה ונעלמה. התל עוד חם.','🐹 החפרפרת מחזיקה גזר שהיא לא יודעת איך הגיע לשם.','🐹 "אני לא חפרפרת, אני גנן תת-קרקעי." ושוב צללה.'];
  C.items.g67_mole=function(){up=gt+2.2;C.sfx('chat');C.toast(msgs[cl++%3]);tone(260,.07,'square',.03);tone(380,.07,'square',.03,.09);};
  var hm=hit('g67_mole',X,.2,Z,.55);
  anim(function(t){var c=(t%9)/9,u=0;if(c>.8)u=Math.sin((c-.8)/.2*PI)*.6;var a=up-t;if(a>0){u=Math.max(u,Math.min(1,a*2.5,(2.2-a)*4));ha.rotation.z=Math.sin(t*20)*.5;hb.rotation.z=-Math.sin(t*20)*.5;mo.rotation.y=Math.sin(t*6)*.3;}else{mo.rotation.y=0;}
    mo.position.y=-.25+u*.38;});
  F67('pond-mole','g_pond');
})();

/* 5. g_orchard: סל פרחים תלוי על עמוד */
(function(){
  var X=BSKX,Z=BSKZ,g=G(X,0,Z,0),wd=M(0x5a3a1e,.9),bl=M(0x2a2a2a,.5,.5),wv=M(0x9a7a3a,.95),gr=M(0x2f7a2f,.9),fl=[M(0xe0407a,.7),M(0xf0c030,.7),M(0xf0f0f0,.7),M(0x8a50d0,.7)];
  Cy(g,.05,2.1,wd,0,1.05,0);Bx(g,.8,.05,.05,wd,.4,2.05,0);var br=Bx(g,.05,.4,.04,wd,.15,1.85,0);br.rotation.z=.7;
  var pv=new T.Group();pv.position.set(.75,2.0,0);g.add(pv);
  var c1=Cy(pv,.008,.5,bl,.12,-.25,0);c1.rotation.z=.25;var c2=Cy(pv,.008,.5,bl,-.12,-.25,0);c2.rotation.z=-.25;
  Cy(pv,.17,.14,wv,0,-.55,0);El(pv,.17,.07,.17,gr,0,-.47,0);
  for(var i=0;i<7;i++){var a=i/7*PI*2;El(pv,.05,.04,.05,fl[i%4],Math.cos(a)*.1,-.42+(i%2)*.03,Math.sin(a)*.1);}
  El(pv,.05,.045,.05,fl[1],0,-.38,0);
  var v1=El(pv,.015,.15,.015,gr,.13,-.72,.05),v2=El(pv,.015,.12,.015,gr,-.1,-.7,-.08),v3=El(pv,.015,.17,.015,gr,.0,-.74,.13);
  var pet=[];for(var i=0;i<3;i++){var p=El(grp,.03,.012,.02,fl[0],0,-9,0);p.visible=false;pet.push(p);}
  var sw=0;C.items.g67_basket=function(){sw=gt+4;C.sfx('chat');C.toast('🌸 סל פרחים תלוי. הרוח (או האצבע שלכם) מניעה אותו, ועלי כותרת יורדים לדשא.');tone(780,.08,'sine',.025);tone(980,.1,'sine',.025,.1);};
  var hb=hit('g67_basket',X+.75,1.5,Z,.55);
  anim(function(t){var u=sw-t,a=u>0?Math.sin(t*3.2)*.35*(u/4):0;pv.rotation.z=Math.sin(t*1.1)*.04+a;pv.rotation.x=Math.sin(t*.8)*.03;v1.rotation.z=Math.sin(t*2)*.2;v2.rotation.z=Math.sin(t*2.3+1)*.2;v3.rotation.x=Math.sin(t*2.1)*.2;
    for(var i=0;i<3;i++){var p=pet[i];if(u>0){var k=((4-u)*.5+i*.3)%1.6/1.6;p.visible=true;p.position.set(X+.75+Math.sin(k*5+i)*.2,1.5-k*1.5,Z+Math.cos(k*4+i)*.15);p.rotation.z=k*6;}else if(p.visible)p.visible=false;}});
  F67('orchard-basket','g_orchard');
})();
}catch(e){console.warn('r67_garden',e);}
});
