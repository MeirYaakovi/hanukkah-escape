/* wing_r47_attic: ריצה 46 - עליית הגג. 2 משחקי חדר (attic_stairs חם-קר, attic_obs כוכבים נודדים) + 4 עצמים. */
addWing('r47_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r47_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r47force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR47=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r47games=C.r47games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r47:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r47:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. גרם המדרגות: חם-קר - מוצאים מפתח מתחת לקרש לפי מרחק */
game('attic_stairs','hotcold',function(box,g){
  head(box,'🔑 חם-קר על הקרשים','מפתח מוסתר מתחת לאחד הקרשים. לחצו על קרש וראו כמה צעדים (למעלה, למטה, ימינה, שמאלה) המפתח רחוק ממנו. 0 זה המפתח! יש 7 ניסיונות.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(5,1fr);gap:6px;direction:ltr;max-width:260px;margin:8px auto',null,box);
  var bt=[],kx,ky,left;
  function reset(){kx=Math.floor(Math.random()*5);ky=Math.floor(Math.random()*5);left=7;bt.forEach(function(b){b.textContent='';b.style.background='#3a2a1a';b.dataset.d='';});stat.textContent='נותרו '+left+' ניסיונות.';}
  for(var i=0;i<25;i++)(function(k){var b=el('button',BT+'height:46px;font-size:18px;background:#3a2a1a',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won||b.dataset.d!=='')return;var x=k%5,y=Math.floor(k/5),d=Math.abs(x-kx)+Math.abs(y-ky);b.dataset.d=d;left--;
      if(d===0){b.textContent='🔑';b.style.background='#c08a20';C.sfx('ok');g.tm.push(setTimeout(function(){g.win('מצאתם את המפתח מתחת לקרש! המדרגות חורקות בהכרת תודה.');},400));return;}
      b.textContent=d;b.style.background=d<=1?'#b03020':d<=2?'#c07020':d<=3?'#7a6a2a':'#2a4a7a';C.sfx('pick');tone(300+(8-d)*60,.07,'triangle',.03);
      if(left<=0){C.sfx('bad');stat.textContent='נגמרו הניסיונות. המפתח זז למקום אחר...';g.tm.push(setTimeout(reset,1100));}else stat.textContent='נותרו '+left+' ניסיונות.';};})(i);
  reset();
  g.solve=function(){g.win('מצאתם את המפתח מתחת לקרש! המדרגות חורקות בהכרת תודה.');};
});

/* 2. המצפה: כוכבים נודדים - לוחצים 1 עד 9 לפי הסדר, והכוכבים מתערבבים אחרי כל לחיצה */
game('attic_obs','wanderstars',function(box,g){
  head(box,'🌟 כוכבים נודדים','לחצו על הכוכבים לפי הסדר מ-1 עד 9. אחרי כל לחיצה נכונה הכוכבים הנותרים מחליפים מקום!');
  var stat=el('div','text-align:center;font-size:15px;color:#bfe3ff;min-height:22px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:240px;margin:8px auto',null,box);
  var bt=[],next=1,pos=[];
  for(var i=0;i<9;i++)(function(k){var b=el('button',BT+'height:58px;font-size:22px;background:#16244a',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;var v=pos[k];if(!v)return;
      if(v!==next){C.sfx('bad');stat.textContent='לא זה. עכשיו מחפשים את '+next+'.';if(next>1){next=1;stat.textContent='טעות! מתחילים מ-1.';shuffle(true);}return;}
      pos[k]=0;next++;C.sfx('pick');tone(400+next*60,.07,'sine',.04);
      if(next>9){paint();g.tm.push(setTimeout(function(){g.win('כל תשעת הכוכבים נתפסו בסדר הנכון!');},300));return;}
      stat.textContent='הבא: '+next;shuffle(false);};})(i);
  function paint(){bt.forEach(function(b,k){b.textContent=pos[k]?'⭐ '+pos[k]:'';b.style.background=pos[k]?'#2a4a8a':'#0c1430';});}
  function shuffle(all){var vals=all?[1,2,3,4,5,6,7,8,9]:pos.filter(function(v){return v;});
    vals.sort(function(){return Math.random()-.5;});var idx=[0,1,2,3,4,5,6,7,8],j;
    if(!all)idx.sort(function(){return Math.random()-.5;});
    pos=[0,0,0,0,0,0,0,0,0];for(j=0;j<vals.length;j++)pos[idx[j]]=vals[j];paint();}
  shuffle(true);stat.textContent='הבא: 1';
  g.solve=function(){g.win('כל תשעת הכוכבים נתפסו בסדר הנכון!');};
});

/* 3. המחסן: כסא נדנדה */
(function(){
  var g=grp(-10.3,0,-38.2,.6),w=M(0x7a4a28,.8);
  mesh(g,new T.BoxGeometry(.5,.05,.45),w,0,.45,0);
  var rk=new T.Group();rk.position.set(0,.1,0);g.add(rk);
  mesh(rk,new T.BoxGeometry(.5,.05,.45),w,0,.35,0);
  mesh(rk,new T.BoxGeometry(.5,.5,.04),w,0,.62,-.2).rotation.x=-.15;
  var cg=new T.BoxGeometry(.04,.35,.04),i;
  for(i=0;i<4;i++)mesh(rk,cg,w,(i%2?.22:-.22),.17,(i<2?.18:-.18));
  var rg=new T.BoxGeometry(.03,.03,.5),eg=new T.BoxGeometry(.03,.03,.22),sx;
  for(sx=-1;sx<=1;sx+=2){mesh(rk,rg,w,sx*.25,.03,0);mesh(rk,eg,w,sx*.25,.07,.33).rotation.x=-.5;mesh(rk,eg,w,sx*.25,.07,-.33).rotation.x=.5;}
  mesh(rk,new T.BoxGeometry(.46,.06,.4),M(0xa03030,.9),0,.39,0);
  var k0=0;
  C.items.a47_rocker=function(){k0=now()+2600;C.sfx('chat');C.toast('🪑 כסא נדנדה ישן. הוא מתנדנד לבד, וכנראה מישהו עדיין יושב בו, רק לא רואים.');tone(220,.2,'triangle',.04);tone(200,.2,'triangle',.04,.4);};
  hit('a47_rocker',-10.3,.6,-38.2,.5);
  ANI.push(function(t){var q=k0>now()?3:1;rk.rotation.z=Math.sin(t*1.1*q)*.1*(q>1?2:1);});
  feat('rocker','attic_store');
})();

/* 4. הגניזה: מטרונום */
(function(){
  var g=grp(7.7,0,-37.0,3.1),w=M(0x4a2a18,.6);
  mesh(g,new T.BoxGeometry(.5,.3,.4),w,0,.15,0);
  var pg=new T.CylinderGeometry(.06,.14,.5,4);
  var b=mesh(g,pg,w,0,.55,0);b.rotation.y=Math.PI/4;
  var rod=new T.Group();rod.position.set(0,.55,.1);g.add(rod);
  mesh(rod,new T.BoxGeometry(.012,.45,.012),M(0xd0b060,.4),0,.15,0);
  var wt=mesh(rod,new T.BoxGeometry(.06,.04,.04),M(0xd0a030,.4),0,.28,0);
  var k0=0,lastS=0;
  C.items.a47_metronome=function(){k0=now()+2600;C.sfx('chat');C.toast('🎼 מטרונום תקתק על ארגז. הוא מחזיק קצב מושלם, כלומר בדיוק מה שאין לאף אחד בגניזה.');tone(900,.04,'square',.03);tone(900,.04,'square',.03,.3);tone(900,.04,'square',.03,.6);};
  hit('a47_metronome',7.7,.55,-37.0,.45);
  ANI.push(function(t){var q=k0>now()?1.8:1;rod.rotation.z=Math.sin(t*3*q)*.5;});
  feat('metronome','attic_genizah');
})();

/* 5. המצפה: צמח טורף */
(function(){
  var g=grp(8.0,0,-45.3,0);
  mesh(g,new T.CylinderGeometry(.15,.11,.22,8),M(0xb05a30,.8),0,.11,0);
  mesh(g,new T.CylinderGeometry(.015,.02,.5,5),M(0x2a8a3a,.8),0,.45,0);
  var hd=new T.Group();hd.position.set(0,.72,0);g.add(hd);
  var gm=M(0x3aa040,.7),rm=M(0xc03030,.7),hg=new T.SphereGeometry(.13,8,5,0,Math.PI*2,0,Math.PI/2);
  var up=mesh(hd,hg,gm,0,0,0);up.scale.set(1,.8,.7);
  var dn=mesh(hd,hg,rm,0,0,0);dn.rotation.x=Math.PI;dn.scale.set(1,.8,.7);
  var tg=new T.ConeGeometry(.012,.05,3);
  for(var i=-3;i<=3;i++)mesh(hd,tg,B(0xf0f0d0),i*.034,0,.085);
  var k0=0;
  C.items.a47_flytrap=function(){k0=now()+2400;C.sfx('chat');C.toast('🪴 צמח טורף קטן סוגר את הפה. הוא אוכל רק זבובים, ובעיקר מעמיד פנים שהוא מסוכן.');tone(300,.06,'square',.04);tone(150,.1,'square',.04,.15);};
  hit('a47_flytrap',8.0,.6,-45.3,.4);
  ANI.push(function(t){var q=k0>now(),o=q?(.5+.5*Math.sin(t*9))*.7:(.5+.5*Math.sin(t*.8))*.35;up.rotation.x=-o;dn.rotation.x=Math.PI+o*.0;hd.rotation.z=Math.sin(t*.7)*.08;});
  feat('flytrap','attic_obs');
})();

/* 6. האולם הישן: תוכי על מוט */
(function(){
  var g=grp(2.0,0,-43.2,-Math.PI/2);
  mesh(g,new T.CylinderGeometry(.14,.16,.04,8),M(0x6a4a2a,.7),0,.02,0);
  mesh(g,new T.CylinderGeometry(.015,.015,1.0,5),M(0x6a4a2a,.7),0,.5,0);
  mesh(g,new T.CylinderGeometry(.012,.012,.4,5),M(0x6a4a2a,.7),0,1.0,0,[Math.PI/2,0,0]);
  var bd=new T.Group();bd.position.set(0,1.18,0);g.add(bd);
  var el1=mesh(bd,new T.SphereGeometry(.1,8,6),M(0xd02828,.7),0,0,0);el1.scale.set(.8,1.3,.8);
  var hd=new T.Group();hd.position.set(0,.15,.0);bd.add(hd);
  mesh(hd,new T.SphereGeometry(.07,8,6),M(0xe04030,.7),0,0,0);
  mesh(hd,new T.ConeGeometry(.03,.07,5),M(0xe8c040,.5),0,-.02,.07,[Math.PI/2+.4,0,0]);
  mesh(hd,new T.SphereGeometry(.012,5,4),B(0x000000),.04,.02,.05);
  mesh(hd,new T.SphereGeometry(.012,5,4),B(0x000000),-.04,.02,.05);
  var tl=mesh(bd,new T.BoxGeometry(.06,.35,.015),M(0x2a6ad0,.7),0,-.25,-.06);tl.rotation.x=.2;
  var wg=new T.BoxGeometry(.02,.2,.1);
  mesh(bd,wg,M(0x30a050,.7),.1,0,0);mesh(bd,wg,M(0x30a050,.7),-.1,0,0);
  var k0=0;
  C.items.a47_parrot=function(){k0=now()+2600;C.sfx('chat');C.toast('🦜 תוכי אדום על מוט. הוא חוזר על כל מה שנאמר בעליית הגג, ולכן כבר יודע יותר מדי סודות.');tone(900,.07,'square',.03);tone(1200,.07,'square',.03,.1);tone(1000,.1,'square',.03,.2);};
  hit('a47_parrot',2.0,1.2,-43.2,.4);
  ANI.push(function(t){var q=k0>now()?3:1;hd.rotation.x=Math.sin(t*1.5*q)*.25;hd.rotation.z=Math.sin(t*.6*q)*.2;bd.rotation.z=Math.sin(t*.9*q)*.04*q;});
  feat('parrot','attic_main');
})();

}catch(e){console.warn('r47_attic',e);}
});
