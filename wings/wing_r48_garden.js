/* wing_r48_garden: ריצה 48 - הגן. 2 משחקי חדר (g_veg זיכרון הדחליל, g_stable גדר בלי להרים; 50/50, CASTLE.r48force=true כופה) + 4 עצמים (חפרפרת, גלגלת חציר, חנוכיית גן, בית ציפור). */
addWing('r48_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r48=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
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
function F48(key,room){C.feat=C.feat||{};C.feat['garden_r48_'+key]=room;C.feats=C.feats||[];C.feats.push('r48:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r48force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR33=true;nf.isR36=true;nf.isR48=true;(C.r48games=C.r48games||{})[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F48('game_'+key,id);
}




/* משחק 1. g_veg: "זיכרון הדחליל" - הדחליל מראה רצף של ירקות מוארים; חוזרים עליו. 5 צעדים */
variant('g_veg','scarecrow-memory',function(box,g){
  head(box,'🎃 זיכרון הדחליל','הדחליל מדליק ירקות בזה אחר זה. הסתכלו היטב, ואז לחצו על הירקות באותו הסדר. טעות מתחילה את הרצף מחדש. הרצף משתנה בכל פעם.');
  var E=['🥕','🌽','🎃','🥬'],L=5,seq=[],i,pos=0,busy=true,st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl','הסתכלו...',box);
  for(i=0;i<L;i++)seq.push(Math.floor(Math.random()*4));
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:10px auto',null,box),bs=[];
  function lit(k,on){bs[k].style.background=on?'#e8b030':'#3a2a14';bs[k].style.transform=on?'scale(1.12)':'none';}
  function play(){busy=true;pos=0;st.textContent='הסתכלו...';seq.forEach(function(v,j){g.tm.push(setTimeout(function(){lit(v,1);C.sfx('pick');},500+j*700));g.tm.push(setTimeout(function(){lit(v,0);},500+j*700+450));});g.tm.push(setTimeout(function(){busy=false;st.textContent='עכשיו אתם: '+L+' ירקות';},500+L*700));}
  function press(k,sync){if(busy||g.won)return;lit(k,1);g.tm.push(setTimeout(function(){lit(k,0);},180));
    if(k!==seq[pos]){C.sfx('bad');st.textContent='טעות! מתחילים מחדש...';busy=true;g.tm.push(setTimeout(play,900));return;}
    C.sfx('pick');pos++;st.textContent='נכון: '+pos+' מתוך '+L;
    if(pos>=L){busy=true;var m='הדחליל מוחא כפיים! הירקות מתיישרות בערוגה והשער נפתח.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  E.forEach(function(e,k){var q=el('button',BT+'width:64px;height:64px;font-size:30px;background:#3a2a14',e,row);bs.push(q);q.onclick=function(){press(k);};});
  play();
  g.solve=function(){busy=false;g.tm.forEach(function(x){clearTimeout(x);});pos=0;seq.forEach(function(v){busy=false;press(v,true);});};
});

/* משחק 2. g_stable: "גדר בלי להרים" - עוברים על כל קורות הגדר פעם אחת בדיוק במשיכה רציפה אחת */
variant('g_stable','fence-trail',function(box,g){
  head(box,'🐴 קורות הגדר','צבעו כל קורה בגדר פעם אחת בדיוק ברצף. התחילו בעמוד כלשהו ולחצו על עמוד שמחובר אליו בקורה שעוד לא נצבעה. תקועים? לחצו "מחדש".');
  var P=[[40,200],[200,200],[40,100],[200,100],[120,30]],E0=[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4],[0,3],[1,2]];
  var fl=Math.random()<.5,P2=P.map(function(p){return [fl?240-p[0]:p[0],p[1]];});
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl','בחרו עמוד להתחלה',box);
  var area=el('div','position:relative;width:240px;height:240px;margin:6px auto;direction:ltr;max-width:100%',null,box);
  var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('width','240');sv.setAttribute('height','240');sv.style.cssText='position:absolute;left:0;top:0';area.appendChild(sv);
  var ln=E0.map(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P2[e[0]][0]);l.setAttribute('y1',P2[e[0]][1]);l.setAttribute('x2',P2[e[1]][0]);l.setAttribute('y2',P2[e[1]][1]);l.setAttribute('stroke-width','8');l.setAttribute('stroke-linecap','round');sv.appendChild(l);return l;});
  var used=E0.map(function(){return false;}),cur=-1,cnt=0,bs=[],trail=[];
  function paint(){ln.forEach(function(l,i){l.setAttribute('stroke',used[i]?'#e8b030':'#6a4a2c');});
    bs.forEach(function(b,i){b.style.background=i===cur?'#3a9a4a':'#3a2a14';});}
  function edge(a,b){for(var i=0;i<E0.length;i++)if(!used[i]&&((E0[i][0]===a&&E0[i][1]===b)||(E0[i][0]===b&&E0[i][1]===a)))return i;return -1;}
  function press(k,sync){if(g.won)return;
    if(cur<0){cur=k;trail.push(k);C.sfx('pick');st.textContent='נצבעו '+cnt+' מתוך '+E0.length;paint();return;}
    var e=edge(cur,k);if(e<0){C.sfx('bad');st.textContent='אין קורה פנויה לשם. נסו עמוד אחר.';return;}
    used[e]=true;cnt++;cur=k;trail.push(k);C.sfx('pick');st.textContent='נצבעו '+cnt+' מתוך '+E0.length;paint();
    if(cnt>=E0.length){var m='כל הקורות נצבעו ברצף! הסוסים משתלחים והשער נפתח.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  P2.forEach(function(p,i){var q=el('button',BT+'position:absolute;left:'+(p[0]-24)+'px;top:'+(p[1]-24)+'px;width:48px;height:48px;font-size:20px;background:#3a2a14','🐴',area);bs.push(q);q.onclick=function(){press(i);};});
  var rs=el('button',BT+'display:block;margin:8px auto;padding:8px 22px;font-size:16px;background:#6a3a3a','מחדש',box);
  rs.onclick=function(){if(g.won)return;used=E0.map(function(){return false;});cur=-1;cnt=0;trail=[];st.textContent='בחרו עמוד להתחלה';paint();};
  paint();
  g.solve=function(){rs.click();var deg=P.map(function(){return 0;});E0.forEach(function(e){deg[e[0]]++;deg[e[1]]++;});var s0=0;for(var i=0;i<deg.length;i++)if(deg[i]%2){s0=i;break;}
    var u=E0.map(function(){return false;}),path=[];(function dfs(v){for(var i=0;i<E0.length;i++)if(!u[i]&&(E0[i][0]===v||E0[i][1]===v)){u[i]=true;dfs(E0[i][0]===v?E0[i][1]:E0[i][0]);}path.push(v);})(s0);
    path.reverse();path.forEach(function(v){press(v,true);});};
});

/* 3. g_veg: חפרפרת בתל עפר; לחיצה: מציצה, מצחקקת ונעלמת */
(function(){
  var X=28.5,Z=-6.9,g=G(X,.17,Z,.6),dr=M(0x6a4a2c,1),mo=M(0x4a4a58,.9),pk=M(0xe8a0a0,.8),bk=new T.MeshBasicMaterial({color:0x111111});
  Cy(g,.3,.05,dr,0,.03,0);El(g,.24,.14,.24,dr,0,.06,0);
  var m=new T.Group();m.position.set(0,-.12,0);g.add(m);
  El(m,.1,.12,.1,mo,0,.1,0);El(m,.035,.03,.04,pk,0,.1,.1);El(m,.012,.012,.012,bk,-.04,.15,.08);El(m,.012,.012,.012,bk,.04,.15,.08);El(m,.03,.04,.03,mo,-.1,.0,.05);El(m,.03,.04,.03,mo,.1,.0,.05);
  var k0=0;
  C.items.g48_mole=function(){k0=gt+3;C.sfx('chat');C.toast('🦔 החפרפרת מציצה מהתל, מרימה את האף ומתעטשת מהאבק. היא טוענת שהיא לא הייתה כאן.');tone(600,.06,'square',.02);tone(800,.06,'square',.02,.1);};
  hit("g48_mole",X,.5,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=q>0?Math.sin(Math.min(1,(1-q)*5)*PI/2)*Math.min(1,q*3):0,idle=Math.max(0,Math.sin(t*.6))*.22;m.position.y=-.12+Math.max(u*.3,idle);m.rotation.z=q>0?Math.sin(t*20)*.15:0;});
  F48('mole','g_veg');
})();

/* 4. g_stable: גלגלת עם חבל ובול חציר תלוי; לחיצה: הבול עולה ויורד */
(function(){
  var X=29.5,Z=22.9,g=G(X,0,Z,-.5),wd=M(0x8a5a30,.9),hy=M(0xd8b848,.95),rp=M(0xb09060,.9),mt=M(0x555560,.5,.6);
  Bx(g,.1,2.2,.1,wd,0,1.1,0);Bx(g,.7,.08,.08,wd,.3,2.1,0);Cy(g,.1,.06,mt,.6,2.1,0).rotation.x=PI/2;
  var bl=new T.Group();bl.position.set(.6,.6,0);g.add(bl);Bx(bl,.34,.24,.24,hy,0,0,0);Bx(bl,.36,.02,.02,rp,0,.05,.12);Bx(bl,.36,.02,.02,rp,0,-.05,.12);
  var rope=Cy(g,.01,1.4,rp,.6,1.4,0);var k0=0;
  C.items.g48_pulley=function(){k0=gt+4;C.sfx('chat');C.toast('🪢 הגלגלת חורקת, ובול החציר עולה לעליית האורווה. הסוסים מסתכלים למעלה בתקווה.');tone(300,.12,'sawtooth',.02);tone(380,.12,'sawtooth',.02,.15);};
  hit('g48_pulley',X+.5,1.0,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/4),h=q>0?Math.sin((1-q)*PI)*.9:0,y=.6+h,sw=Math.sin(t*1.2)*.04*(q>0?3:1);bl.position.y=y;bl.rotation.z=sw;var rl2=Math.max(.1,2.1-y-.12);rope.scale.set(.01,rl2,.01);rope.position.y=y+.12+rl2/2;});
  F48('pulley','g_stable');
})();

/* 5. g_court: חנוכיית גן מאבן, שמונה נרות; לחיצה: מדליקים עוד נר עד שכולם דולקים */
(function(){
  var X=23.2,Z=4.2,g=G(X,0,Z,-PI/2),sn=M(0x8a8a90,.9),gd=M(0xc8a040,.4,.6),fm=new T.MeshBasicMaterial({color:0xffb030}),fl=[],lit=1;
  Bx(g,.9,.12,.3,sn,0,.06,0);Bx(g,.8,.06,.22,sn,0,.15,0);Cy(g,.05,.5,sn,0,.4,0);Bx(g,.9,.04,.1,gd,0,.66,0);
  for(var i=0;i<9;i++){var x=-.4+i*.1;Cy(g,.012,.12,gd,x,.74,0);var f=El(g,.015,.03,.015,fm,x,.84+(i===4?.06:0),0);f.visible=i===4;fl.push(f);}
  function show(){for(var i=0;i<9;i++)if(i!==4){var j=i<4?i:i-1;fl[i].visible=(7-j)<lit;}}show();
  var k0=0;
  C.items.g48_menorah=function(){lit=lit>=8?1:lit+1;k0=gt+2;show();C.sfx('chat');C.toast('🕎 נר '+(lit)+' בחנוכיית הגן נדלק. '+(lit>=8?'כל שמונת הנרות דולקים, חג אורים שמח!':'ממשיכים בנר הבא.'));tone(700+lit*60,.15,'sine',.03);};
  hit('g48_menorah',X,.5,Z,.5);
  anim(function(t){fl.forEach(function(f,i){if(f.visible){f.scale.set(.015,.03*(1+Math.sin(t*9+i*2)*.25),.015);}});});
  F48('menorah','g_court');
})();

/* 6. g_orchard: בית ציפור על עמוד; גוזל מציץ, לחיצה: ההורה מביא תולעת */
(function(){
  var X=27.5,Z=11.2,g=G(X,0,Z,-.3),wd=M(0x8a5a30,.9),rf=M(0xa04a30,.8),dk=new T.MeshBasicMaterial({color:0x140c08}),bd=M(0x5a8ac8,.8),or=M(0xe8a030,.7),wr=M(0xd88888,.8);
  Cy(g,.04,1.3,wd,0,.65,0);var hs=new T.Group();hs.position.set(0,1.3,0);g.add(hs);
  Bx(hs,.3,.26,.26,wd,0,.13,0);Bx(hs,.38,.04,.32,rf,0,.3,0).rotation.z=.15;Bx(hs,.38,.04,.32,rf,0,.3,0).rotation.z=-.15;
  El(hs,.06,.06,.01,dk,0,.14,.131);Bx(hs,.14,.02,.08,wd,0,.05,.18);
  var ch=new T.Group();ch.position.set(0,.1,.13);hs.add(ch);El(ch,.04,.04,.03,bd,0,.04,0);Cn(ch,.012,.03,or,0,.04,.04).rotation.x=PI/2;
  var pa=new T.Group();g.add(pa);El(pa,.05,.04,.07,bd,0,0,0);Cn(pa,.012,.035,or,0,0,.08).rotation.x=PI/2;var w=El(pa,.02,.02,.05,wr,0,-.02,.12);
  var k0=0;
  C.items.g48_birdhouse=function(){k0=gt+4;C.sfx('chat');C.toast('🐦 הציפור ההורה מגיעה עם תולעת, והגוזל פותח מקור רחב. ארוחת ערב בגן הפרדס.');tone(1800,.05,'sine',.025);tone(2200,.05,'sine',.025,.08);tone(2000,.05,'sine',.025,.16);};
  hit('g48_birdhouse',X,1.4,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/4),p=q>0?1-q:0;ch.position.y=.1+(Math.sin(t*1.3)>.6?.04:0)+(q>0?.03:0);ch.scale.y=1+(q>0?Math.abs(Math.sin(t*12))*.4:0);
    if(q>0){pa.visible=true;var a=Math.min(1,p*3),b=Math.max(0,(p-.6)/.4);pa.position.set(-1.2+1.2*a+b*1.2,1.4+Math.sin(a*PI)*.4+b*.5,.2*(1-a));w.visible=p<.5;}else pa.visible=false;});
  F48('birdhouse','g_orchard');
})();
}catch(e){console.warn('r48_garden',e);}
});
