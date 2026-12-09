/* wing_r22_garden: ריצה 15 - הגן. 2 משחקי חדר חדשים (g_pond הצפת האגם, g_veg שביל הגנן; מתחלפים 50/50 מול הקיים, CASTLE.r22force=true כופה) + 5 עצמים (שחמט, ברבור, קשת ורדים, צמח טורף, פיקניק). הכל גלוי רק בגן; אנימציה רק בגן. */
addWing('r22_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function F15(key,room){C.feat=C.feat||{};C.feat['garden_r22_'+key]=room;C.feats=C.feats||[];C.feats.push('r22:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR22&&!C.r22force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR22=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F15('game_'+key,id);
}

/* 1. g_pond: "הצפת האגם" - רשת 6x6 של אבני צבע; בוחרים צבע והאזור שמתחיל בפינה מתמלא בו ובולע שכנים באותו צבע. ממלאים את כל האגם בצבע אחד בפחות מ-17 מהלכים */
variant('g_pond','flood',function(box,g){
  var N=6,LIM=16,COL=['#3a8ad8','#e8b020','#d8503a','#4aa860'],NM=['כחול','צהוב','אדום','ירוק'];
  var info=head(box,'🌊 הצפת האגם','האזור שבפינה הימנית-עליונה מתמלא בכל צבע שתבחרו ובולע את השכנים שבאותו צבע. הציפו את כל האגם בצבע אחד בתוך '+LIM+' מהלכים.');
  var grid,cells=[],mv=0,i,j;
  function region(gr){var seen={},st=[[0,0]],c=gr[0][0],out=[];seen['0,0']=1;while(st.length){var p=st.pop();out.push(p);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var r=p[0]+d[0],q=p[1]+d[1],k=r+','+q;if(r>=0&&r<N&&q>=0&&q<N&&!seen[k]&&gr[r][q]===c){seen[k]=1;st.push([r,q]);}});}return out;}
  function apply(gr,c){var rg=region(gr);rg.forEach(function(p){gr[p[0]][p[1]]=c;});}
  function done(gr){var c=gr[0][0];for(var r=0;r<N;r++)for(var q=0;q<N;q++)if(gr[r][q]!==c)return false;return true;}
  function greedy(gr){var cp=gr.map(function(r){return r.slice();}),seq=[],guard=0;while(!done(cp)&&guard++<60){var best=-1,bs=-1;for(var c=0;c<4;c++){if(c===cp[0][0])continue;var t=cp.map(function(r){return r.slice();});apply(t,c);var s=region(t).length;if(s>bs){bs=s;best=c;}}apply(cp,best);seq.push(best);}return seq;}
  var tries=0;do{grid=[];for(i=0;i<N;i++){grid.push([]);for(j=0;j<N;j++)grid[i].push(Math.floor(Math.random()*4));}tries++;}while((done(grid)||greedy(grid).length>LIM-4)&&tries<200);
  var gd=el('div','display:grid;grid-template-columns:repeat('+N+',44px);gap:2px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  for(i=0;i<N;i++)for(j=0;j<N;j++)cells.push(el('div','width:44px;height:44px;border-radius:6px',null,gd));
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bts=[];
  function paint(){for(var r=0;r<N;r++)for(var q=0;q<N;q++)cells[r*N+q].style.background=COL[grid[r][q]];info.textContent='מהלכים: '+mv+' / '+LIM;}
  function reset(msg){var t=0;do{grid=[];for(var r=0;r<N;r++){grid.push([]);for(var q=0;q<N;q++)grid[r].push(Math.floor(Math.random()*4));}t++;}while((done(grid)||greedy(grid).length>LIM-4)&&t<200);mv=0;paint();if(msg)info.textContent=msg;}
  function pick(c){if(g.won)return;if(c===grid[0][0]){C.sfx('bad');return;}apply(grid,c);mv++;C.sfx('pick');paint();
    if(done(grid)){g.tm.push(setTimeout(function(){g.win('כל האגם התמלא בצבע אחד והברווזים התלהבו. אפילו הצפרדעים עצרו לצלם.');},250));return;}
    if(mv>=LIM){C.sfx('bad');g.tm.push(setTimeout(function(){reset('נגמרו המהלכים. מערבבים את האגם מחדש.');},500));}}
  COL.forEach(function(c,k){var b=el('button',BT+'width:64px;height:48px;font-size:13px;background:'+c,NM[k],bar);bts.push(b);b.onclick=function(){pick(k);};});
  paint();
  g.solve=function(){var guard=0;while(!done(grid)&&guard++<40){var seq=greedy(grid);if(!seq.length)break;if(mv+seq.length>=LIM){reset();continue;}seq.forEach(function(c){bts[c].click();});}};
});

/* 2. g_veg: "שביל הגנן" - רשת ערוגות 5x4. הגנן מתחיל בערוגה המסומנת ועובר בין ערוגות שכנות (לא באלכסון), בכל ערוגה פעם אחת בדיוק, עד שהשקה את כולן. לחיצה על הערוגה האחרונה מבטלת אותה */
variant('g_veg','gardenpath',function(box,g){
  var W=5,H=4,info=head(box,'🚿 שביל הגנן','הגנן מתחיל בערוגה המסומנת בטל. עברו בין ערוגות שכנות (ימין, שמאל, למעלה, למטה) והשקו כל ערוגה פעם אחת בדיוק. לחיצה על הערוגה האחרונה מבטלת אותה.');
  var path=[],bt=[],trail=[],i,tries=0;
  function nb(k){var r=Math.floor(k/W),c=k%W,o=[];if(r>0)o.push(k-W);if(r<H-1)o.push(k+W);if(c>0)o.push(k-1);if(c<W-1)o.push(k+1);return o;}
  function sh(a){a=a.slice();for(var x=a.length-1;x>0;x--){var y=Math.floor(Math.random()*(x+1)),t=a[x];a[x]=a[y];a[y]=t;}return a;}
  var cnt=0;
  function dfs(cur,used){if(path.length===W*H)return true;if(cnt++>20000)return false;var o=sh(nb(cur));for(var x=0;x<o.length;x++){if(used[o[x]])continue;used[o[x]]=1;path.push(o[x]);if(dfs(o[x],used))return true;path.pop();used[o[x]]=0;}return false;}
  do{path=[Math.floor(Math.random()*W*H)];var u={};u[path[0]]=1;cnt=0;tries++;}while(!dfs(path[0],u)&&tries<50);
  if(path.length<W*H){path=[];for(var r=0;r<H;r++)for(var c=0;c<W;c++)path.push(r*W+(r%2?W-1-c:c));}
  var gd=el('div','display:grid;grid-template-columns:repeat('+W+',58px);gap:5px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  for(i=0;i<W*H;i++)bt.push(el('button',BT+'width:58px;height:58px;font-size:24px;background:#3a2c1c',null,gd));
  function paint(){bt.forEach(function(b,k){var at=trail.indexOf(k);b.textContent=at>=0?(at===trail.length-1?'🧑‍🌾':'💧'):'';b.style.background=at>=0?'#2a6a8a':'#3a2c1c';b.style.borderColor=k===path[0]?'#ffe9b0':'rgba(255,255,255,.3)';});info.textContent='הושקו: '+trail.length+' / '+(W*H);}
  function tap(k){if(g.won)return;var last=trail[trail.length-1];
    if(k===last&&trail.length>1){trail.pop();C.sfx('pick');paint();return;}
    if(trail.indexOf(k)>=0||nb(last).indexOf(k)<0){C.sfx('bad');return;}
    trail.push(k);C.sfx('pick');paint();
    if(trail.length===W*H)g.tm.push(setTimeout(function(){g.win('כל הערוגות הושקו, בלי לדרוך פעמיים על אותו תלם. הדחליל נראה מתרשם.');},250));}
  bt.forEach(function(b,k){b.onclick=function(){tap(k);};});
  trail=[path[0]];paint();
  g.solve=function(){while(trail.length>1)trail.pop();for(var x=1;x<path.length;x++)bt[path[x]].click();};
});

/* 3. g_court: שולחן שחמט מאבן; לחיצה: הפרש קופץ */
(function(){
  var X=18.1,Z=12.0,g=G(X,0,Z,.4),st=M(0x8a8a84,.9),dk=M(0x4a3a2a,.8),lt=M(0xe8dcc0,.8),bl=M(0x222222,.7);
  var tex=C.canvasTex(64,64,function(c,w,h){for(var i=0;i<8;i++)for(var j=0;j<8;j++){c.fillStyle=(i+j)%2?'#4a3a2a':'#e8dcc0';c.fillRect(i*8,j*8,8,8);}});
  Cy(g,.12,.62,st,0,.31,0);Cy(g,.26,.06,st,0,.03,0);Cy(g,.42,.06,st,0,.65,0);
  var bd=mesh(g,new T.PlaneGeometry(.64,.64),new T.MeshStandardMaterial({map:tex,roughness:.8}),0,.685,0);bd.rotation.x=-PI/2;
  [[-.18,-.18,lt],[.1,-.1,lt],[-.1,.18,bl],[.2,.2,bl],[-.25,.05,bl]].forEach(function(p){Cy(g,.03,.07,p[2],p[0],.72,p[1]);El(g,.025,.025,.025,p[2],p[0],.77,p[1]);});
  var kn=new T.Group();kn.position.set(.26,.72,-.22);g.add(kn);Cy(kn,.035,.08,lt,0,0,0);Bx(kn,.04,.07,.07,lt,0,.07,.02);
  var k0=0;
  C.items.g22_chess=function(){k0=gt+1.6;C.sfx('pick');C.toast('♞ הפרש קופץ שני צעדים קדימה ואחד הצידה. "שח!" קורא הדחליל מרחוק, כנראה בטעות.');tone(500,.08,'triangle',.04);tone(700,.1,'triangle',.04,.18);};
  hit('g22_chess',X,.75,Z,.5);
  anim(function(t){var q=(k0-t)/1.6;if(q<=0){kn.position.set(.26,.72,-.22);kn.rotation.y=0;return;}var u=1-q;kn.position.set(.26-u*.3,.72+Math.sin(u*PI)*.25,-.22+u*.1);kn.rotation.y=u*PI*2;});
  F15('chess','g_court');
})();

/* 4. g_pond: ברבור לבן שט לאט במעגל; לחיצה: מרים כנפיים */
(function(){
  var X=41.8,Z=-5.6,g=G(X,.07,Z,0),wh=M(0xf4f4f0,.6),bk=M(0xe87820,.6),dk=M(0x111111,.6);
  var sw=new T.Group();g.add(sw);El(sw,.2,.1,.11,wh,0,.1,0);
  var nk=new T.Group();nk.position.set(.14,.14,0);sw.add(nk);Bx(nk,.04,.2,.04,wh,0,.1,0).rotation.z=-.15;El(nk,.05,.04,.04,wh,.02,.21,0);Bx(nk,.07,.02,.025,bk,.08,.2,0);El(nk,.01,.01,.01,dk,.04,.22,.03);El(nk,.01,.01,.01,dk,.04,.22,-.03);
  var wl=Bx(sw,.14,.02,.12,wh,-.02,.17,.1),wr=Bx(sw,.14,.02,.12,wh,-.02,.17,-.1);
  var k0=0;
  C.items.g22_swan=function(){k0=gt+2.2;C.sfx('chat');C.toast('🦢 הברבור פורש כנפיים ומסתכל בגאווה. הברווזים מנסים להחזיק פנים אדישות.');tone(700,.15,'triangle',.03);tone(900,.2,'triangle',.03,.2);};
  var h=hit('g22_swan',X,.25,Z,.5);
  anim(function(t){var a=t*.22,q=k0>t;sw.position.set(Math.cos(a)*.9,0,Math.sin(a)*.5);sw.rotation.y=-a-PI/2+PI;wl.rotation.x=q?Math.sin(t*10)*.7:.1;wr.rotation.x=q?-Math.sin(t*10)*.7:-.1;nk.rotation.z=Math.sin(t*1.5)*.08;h.position.set(X+sw.position.x,.3,Z+sw.position.z);});
  F15('swan','g_pond');
})();

/* 5. g_rose: קשת ורדים מטפסים; לחיצה: עלי כותרת נושרים */
(function(){
  var X=16.0,Z=-7.0,g=G(X,0,Z,0),wd=M(0xe8e4d8,.8),gr=M(0x2f7a28,.85),rd=M(0xc82840,.6),pk=M(0xf0a0b8,.6),pt=M(0xf06080,.7);
  Bx(g,.07,1.9,.07,wd,-.7,.95,0);Bx(g,.07,1.9,.07,wd,.7,.95,0);
  var ar=mesh(g,new T.TorusGeometry(.7,.04,5,14,PI),wd,0,1.9,0);
  var arc2=mesh(g,new T.TorusGeometry(.7,.06,5,14,PI),gr,0,1.9,0);arc2.scale.set(1,1,1.2);
  [[-.7,.4],[-.72,1.0],[-.68,1.6],[.7,.6],[.72,1.2],[.68,1.75]].forEach(function(p,i){El(g,.1,.12,.1,gr,p[0],p[1],0);});
  var roses=[[-.55,2.3],[-.2,2.57],[.2,2.58],[.58,2.3],[-.72,1.3],[.72,.9]].map(function(p,i){return El(g,.07,.07,.07,i%2?rd:pk,p[0],p[1]-.4+.4,.05);});
  var fall=[];for(var i=0;i<4;i++){var f=El(g,.03,.012,.02,pt,0,2,0);f.visible=false;fall.push(f);}
  var k0=0;
  C.items.g22_arch=function(){k0=gt+2.6;C.sfx('pick');C.toast('🌹 קשת הוורדים מנערת כמה עלי כותרת. ריח של חג נדף בכל הגן.');tone(660,.12,'sine',.03);tone(880,.2,'sine',.03,.14);};
  hit('g22_arch',X,1.2,Z,.9);
  anim(function(t){var q=(k0-t)/2.6;roses.forEach(function(r,i){r.scale.setScalar(.07+Math.sin(t*1.2+i)*.006);});
    fall.forEach(function(f,i){if(q<=0){f.visible=false;return;}var u=Math.min(1,Math.max(0,(1-q)*1.3-i*.12));f.visible=u>0&&u<1;f.position.set(-.5+i*.33+Math.sin(u*6+i)*.1,2.5-u*2.4,.12);f.rotation.z=u*8;});});
  F15('arch','g_rose');
})();

/* 6. g_green: צמח טורף בעציץ; פותח וסוגר לסתות, בלחיצה נוגס */
(function(){
  var X=23.1,Z=21.0,g=G(X,0,Z,-1.2),pt=M(0xb4623a,.85),gr=M(0x2a8a30,.8),rd=M(0xc03030,.7),yl=M(0xf0e080,.8);
  Cy(g,.16,.26,pt,0,.13,0).scale.set(.16,.26,.16);Cy(g,.03,.4,gr,0,.45,0);
  var hd=new T.Group();hd.position.set(0,.68,0);g.add(hd);
  var j1=new T.Group(),j2=new T.Group();hd.add(j1);hd.add(j2);
  El(j1,.1,.03,.07,rd,.08,.0,0);El(j2,.1,.03,.07,rd,.08,.0,0);
  for(var i=0;i<4;i++){Cn(j1,.012,.05,yl,.02+i*.04,-.04,0).rotation.x=PI;Cn(j2,.012,.05,yl,.02+i*.04,.04,0);}
  [[.2,.1,.08],[-.2,.15,-.05]].forEach(function(p){var l=El(g,.1,.015,.04,gr,p[0],p[1]+.3,p[2]);l.rotation.z=p[0]>0?.4:-.4;});
  var k0=0;
  C.items.g22_flytrap=function(){k0=gt+1.8;C.sfx('chat');C.toast('🪴 הצמח הטורף נוגס באוויר ופולט: "רעב! אבל לא לסופגניות, תודה."');tone(300,.1,'sawtooth',.04);tone(200,.12,'sawtooth',.04,.25);};
  hit('g22_flytrap',X,.7,Z,.4);
  anim(function(t){var q=k0>t,o=q?Math.abs(Math.sin(t*9))*.5:.35+Math.sin(t*.8)*.15;j1.rotation.z=o;j2.rotation.z=-o;j2.rotation.x=PI;hd.rotation.y=Math.sin(t*.5)*.4;});
  F15('flytrap','g_green');
})();

/* 7. g_orchard: מפת פיקניק עם סל, קנקן תה מהביל ופרוסות תפוח; לחיצה: אדים גדלים */
(function(){
  var X=36.4,Z=2.6,g=G(X,0,Z,.3),wv=M(0x9a6a30,.9),wh=M(0xf4f4f0,.8),ap=M(0xc82a20,.5),hn=M(0xe0a020,.4),tp=M(0xd8d0c0,.4),st=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false});
  var tex=C.canvasTex(64,64,function(c,w,h){for(var i=0;i<8;i++)for(var j=0;j<8;j++){c.fillStyle=(i+j)%2?'#ffffff':'#c83030';c.fillRect(i*8,j*8,8,8);}});
  var bl=mesh(g,new T.PlaneGeometry(1.5,1.2),new T.MeshStandardMaterial({map:tex,roughness:.9}),0,.015,0);bl.rotation.x=-PI/2;
  mesh(g,new T.CylinderGeometry(.18,.14,.16,10),wv,-.45,.1,-.2);Bx(g,.34,.02,.04,wv,-.45,.24,-.2);
  Cy(g,.07,.1,tp,.2,.07,-.1);El(g,.045,.04,.04,tp,.2,.15,-.1).scale.set(.04,.025,.04);Bx(g,.05,.02,.02,tp,.28,.1,-.1);
  Cy(g,.05,.1,hn,.5,.07,.2);El(g,.07,.07,.07,ap,-.1,.06,.25);El(g,.07,.07,.07,ap,.05,.06,.3);
  var puffs=[0,1,2].map(function(i){var p=mesh(g,GS,st,.2,.2,-.1);p.scale.setScalar(.03);return p;});
  var k0=0;
  C.items.g22_picnic=function(){k0=gt+2.2;C.sfx('pick');C.toast('🧺 על המפה קנקן תה מהביל, דבש ותפוחים. מישהו השאיר פתק: "הלכנו לחפש את הסביבון".');tone(520,.1,'sine',.03);tone(620,.12,'sine',.03,.14);};
  hit('g22_picnic',X,.25,Z,.7);
  anim(function(t){var q=k0>t,s=q?2:1;puffs.forEach(function(p,i){var f=(t*.5+i/3)%1;p.position.set(.2+Math.sin(t+i)*.03,.2+f*.4*s,-.1);p.scale.setScalar((.025+f*.04)*s);});});
  F15('picnic','g_orchard');
})();
}catch(e){console.warn('r22_garden',e);}
});
