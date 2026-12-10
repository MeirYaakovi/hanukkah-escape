/* wing_r38_garden: ריצה 36 - הגן. 2 משחקי חדר (g_court קוד הפסל, g_green סכום הזרעים; 50/50, CASTLE.r38force=true כופה) + 4 עצמים (מזלף, סנאי, פנס גחליליות, צפרדע). */
addWing('r38_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r38=1;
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
function F33(key,room){C.feat=C.feat||{};C.feat['garden_r38_'+key]=room;C.feats=C.feats||[];C.feats.push('r38:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r38force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR33=true;nf.isR36=true;(C.r38games=C.r38games||{})[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F33('game_'+key,id);
}



/* משחק 1. g_court: "קוד הפסל" - ארבעה סמלים שונים מתוך חמישה, בסדר סודי. מנחשים ומקבלים רמז: כמה במקום הנכון וכמה בסמל הנכון במקום שגוי */
variant('g_court','statue-code',function(box,g){
  head(box,'🗿 קוד הפסל','לפסל בחצר יש קוד סודי של ארבעה סמלים שונים, מתוך חמישה. בחרו ארבעה סמלים ולחצו "נחשו". תקבלו רמז: כמה סמלים במקום הנכון, וכמה סמלים נכונים אבל במקום אחר. הקוד משתנה בכל פעם.');
  var E=['🌙','⭐','🍃','🔥','💧'],sec=E.map(function(_,i){return i;}).sort(function(){return Math.random()-.5;}).slice(0,4),cur=[-1,-1,-1,-1],n=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px auto',null,box),sl=[];
  var hist=el('div','text-align:center;font-size:15px;direction:rtl;max-height:120px;overflow:auto;line-height:1.6;color:#e8e0c8',null,box);
  var go=el('button',BT+'display:block;margin:8px auto;padding:8px 22px;font-size:16px;background:#3a6a3a','נחשו',box);
  function paint(){sl.forEach(function(b,i){b.textContent=cur[i]<0?'?':E[cur[i]];});st.textContent='ניחושים: '+n;}
  function guess(sync){if(g.won||cur.indexOf(-1)>=0){if(!g.won)st.textContent='מלאו את כל ארבעת המקומות';return;}
    var a=0,b=0,i;for(i=0;i<4;i++){if(cur[i]===sec[i])a++;else if(sec.indexOf(cur[i])>=0)b++;}
    n++;C.sfx('pick');el('div',null,cur.map(function(v){return E[v];}).join(' ')+'  במקום: '+a+'  במקום אחר: '+b,hist);hist.scrollTop=9999;paint();
    if(a===4){var m='הקוד נפרץ! הפסל מזיז את הכן והמזרקה פורצת בשירה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  for(var k=0;k<4;k++)(function(k){var q=el('button',BT+'width:60px;height:60px;font-size:28px;background:#3a3a4a',null,row);sl.push(q);q.onclick=function(){cur[k]=cur[k]>=4?-1:cur[k]+1;C.sfx('pick');paint();};})(k);
  go.onclick=function(){guess();};
  paint();
  g.solve=function(box2){cur=sec.slice();paint();guess(true);};
});

/* משחק 2. g_green: "סכום הזרעים" - רשת מספרים 3x3. מסמנים זרעים כך שסכום כל שורה וכל עמודה יהיה כמו המספר שבצד */
variant('g_green','seed-sums',function(box,g){
  head(box,'🌱 סכום הזרעים','בכל משבצת יש שקית זרעים עם מספר. לחצו כדי לבחור שקיות כך שסכום השקיות הנבחרות בכל שורה יהיה כמו המספר בצד, ובכל עמודה כמו המספר למעלה.');
  var N=[],H=[],i,j,tries=0;
  do{N=[];H=[];for(i=0;i<3;i++){N.push([]);H.push([]);for(j=0;j<3;j++){N[i].push(1+Math.floor(Math.random()*9));H[i].push(Math.random()<.5?1:0);}}tries++;}while(tries<50&&H.join().split('1').length<4);
  var rt=[0,0,0],ct=[0,0,0],S=[[0,0,0],[0,0,0],[0,0,0]];
  for(i=0;i<3;i++)for(j=0;j<3;j++)if(H[i][j]){rt[i]+=N[i][j];ct[j]+=N[i][j];}
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box),bt=[];
  function sums(){var r=[0,0,0],c=[0,0,0];for(i=0;i<3;i++)for(j=0;j<3;j++)if(S[i][j]){r[i]+=N[i][j];c[j]+=N[i][j];}return [r,c];}
  function ok(){var s=sums();for(i=0;i<3;i++)if(s[0][i]!==rt[i]||s[1][i]!==ct[i])return false;return true;}
  function paint(){var s=sums();for(i=0;i<3;i++)for(j=0;j<3;j++){var b=bt[i*3+j];b.style.background=S[i][j]?'#3a7a3a':'#3a2a14';b.style.border=S[i][j]?'3px solid #ffe9b0':'2px solid rgba(255,255,255,.3)';}
    for(i=0;i<3;i++){hr[i].style.color=s[0][i]===rt[i]?'#7aff9a':'#ffe9b0';hc[i].style.color=s[1][i]===ct[i]?'#7aff9a':'#ffe9b0';hr[i].textContent=rt[i];hc[i].textContent=ct[i];}st.textContent='';}
  var hc=[],hr=[];
  el('div','',null,gr);for(j=0;j<3;j++)hc.push(el('div','font-size:20px;font-weight:bold;line-height:30px;text-align:center',null,gr));
  for(i=0;i<3;i++){hr.push(el('div','font-size:20px;font-weight:bold;line-height:58px;text-align:center',null,gr));for(j=0;j<3;j++)(function(a,b){var q=el('button',BT+'height:58px;font-size:24px;background:#3a2a14','🌰 '+N[a][b],gr);q.style.fontSize='18px';bt.push(q);q.onclick=function(){if(g.won)return;S[a][b]^=1;C.sfx('pick');paint();if(ok())g.tm.push(setTimeout(function(){g.win('כל הסכומים מדויקים! הזרעים נקברים באדמה והחממה מתמלאת בניצנים.');},350));};})(i,j);}
  paint();
  g.solve=function(){for(i=0;i<3;i++)for(j=0;j<3;j++)S[i][j]=H[i][j];paint();if(ok())g.win('כל הסכומים מדויקים! הזרעים נקברים באדמה והחממה מתמלאת בניצנים.');};
});

/* 3. g_green: מזלף מתכת שמטה את החרטום ויורד ממנו גשם טיפות; לחיצה */
(function(){
  var X=20.2,Z=22.4,g=G(X,0,Z,.4),mt=M(0x4a8a6a,.5,.5),dk=M(0x2a4a3a,.6,.4),wm=new T.MeshBasicMaterial({color:0x9ad0ff,transparent:true,opacity:.8});
  Cy(g,.2,.05,M(0x6a4a2a,.9),0,.03,0);
  var cn=new T.Group();cn.position.set(0,.4,0);g.add(cn);
  Cy(cn,.15,.26,mt,0,0,0);Bx(cn,.04,.05,.28,dk,0,.04,-.2).rotation.x=.5;Cy(cn,.06,.03,dk,0,.1,-.34);Bx(cn,.03,.2,.03,dk,0,.18,.1).rotation.x=-.4;
  var ds=[];for(var i=0;i<5;i++)ds.push(El(g,.012,.02,.012,wm,0,-9,0));
  var k0=0;
  C.items.g38_can=function(){k0=gt+3;C.sfx('chat');C.toast('🚿 המזלף נוטה, ומשקה את הערוגה בטיפות קטנות. השתילים מצטלמים לתמונה בצל העלים.');tone(900,.08,'sine',.03);tone(1100,.08,'sine',.03,.12);tone(800,.1,'sine',.03,.25);};
  hit('g38_can',X,.45,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=q>0?Math.sin(Math.min(1,(1-q)*6)*PI/2)*Math.min(1,q*4):0;cn.rotation.x=u*.7;cn.position.y=.4+u*.04;
    ds.forEach(function(d,i){if(u<.2){d.position.y=-9;return;}var p=((t*1.8+i*.37)%1);d.position.set(0,.45-p*.45-p*p*.1,-.34-.15*Math.sin(p*PI)-p*.25);});});
  F33('watercan','g_green');
})();

/* 4. g_orchard: סנאי על גדם מכרסם אגוז; לחיצה: מקפץ ומחביא */
(function(){
  var X=33.6,Z=8.0,g=G(X,0,Z,-.6),wd=M(0x7a5a38,.9),rg=M(0xb89868,.9),fu=M(0xb86a2a,.9),cr=M(0xf0dcc0,.9),bk=new T.MeshBasicMaterial({color:0x111111}),nt=M(0x8a5a2a,.7);
  Cy(g,.25,.35,wd,0,.175,0);Cy(g,.2,.02,rg,0,.36,0);
  var s=new T.Group();s.position.set(0,.36,0);g.add(s);
  El(s,.09,.1,.12,fu,0,.1,0);El(s,.06,.06,.06,fu,0,.22,.07);El(s,.02,.03,.01,fu,-.03,.28,.07);El(s,.02,.03,.01,fu,.03,.28,.07);El(s,.01,.01,.01,bk,-.03,.23,.12);El(s,.01,.01,.01,bk,.03,.23,.12);El(s,.05,.04,.04,cr,0,.14,.1);
  var tl=new T.Group();tl.position.set(0,.1,-.1);s.add(tl);El(tl,.05,.14,.06,fu,0,.1,-.02);
  var nu=El(s,.025,.03,.025,nt,0,.15,.13);
  var k0=0;
  C.items.g38_squirrel=function(){k0=gt+3;C.sfx('chat');C.toast('🐿️ הסנאי קופץ מהגדם, מחבק את האגוז ובורח. אחרי רגע הוא חוזר וממשיך לכרסם כאילו כלום.');tone(1500,.04,'square',.02);tone(1900,.04,'square',.02,.07);tone(1700,.04,'square',.02,.14);};
  hit('g38_squirrel',X,.6,Z,.4);
  anim(function(t){var q=Math.max(0,(k0-t)/3),j=q>0?Math.abs(Math.sin((1-q)*PI*3))*.2:0;s.position.y=.36+j;s.rotation.y=q>0?q*PI*2:0;tl.rotation.x=Math.sin(t*3)*.25;nu.position.y=.15+Math.sin(t*14)*.008;});
  F33('squirrel','g_orchard');
})();

/* 5. g_rose: פנס גן על עמוד עם גחליליות מרחפות; לחיצה: נדלקות בזוהר */
(function(){
  var X=19.0,Z=-4.6,g=G(X,0,Z,0),mt=M(0x2a2a30,.5,.6),gl=new T.MeshBasicMaterial({color:0xffd870,transparent:true,opacity:.55}),ff=new T.MeshBasicMaterial({color:0xd8ff60}),fs=[];
  Cy(g,.04,1.4,mt,0,.7,0);Cy(g,.1,.04,mt,0,.02,0);Cn(g,.17,.1,mt,0,1.5,0);var lm=Cy(g,.11,.22,gl,0,1.32,0);
  for(var i=0;i<4;i++)fs.push(El(g,.02,.02,.02,ff,0,1.3,0));
  var k0=0;
  C.items.g38_fireflies=function(){k0=gt+3;C.sfx('chat');C.toast('✨ הגחליליות מתקבצות סביב הפנס ומרקדות ריקוד קטן. כשהן עייפות הן נחות על ורד.');tone(1200,.2,'sine',.025);tone(1500,.2,'sine',.025,.2);tone(1800,.25,'sine',.025,.4);};
  hit('g38_fireflies',X,1.3,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);gl.opacity=.5+.15*Math.sin(t*2)+q*.3;fs.forEach(function(f,i){var R=.5-q*.3,a=t*(.5+i*.15)+i*1.6;f.position.set(Math.cos(a)*R,1.0+Math.sin(t*.9+i*2)*.3,Math.sin(a)*R);f.visible=Math.sin(t*3+i*1.7)>-.3||q>0;});});
  F33('fireflies','g_rose');
})();

/* 6. g_pond: צפרדע על עלה נימפאה עם גרון מתנפח; לחיצה: קופצת למים וחוזרת */
(function(){
  var X=40.2,Z=-2.8,g=G(X,0,Z,.5),lf=M(0x2a8a3a,.7),fg=M(0x4aa83a,.7),yl=M(0xd8e8a0,.7),bk=new T.MeshBasicMaterial({color:0x111111}),pk=M(0xf0a0c8,.7);
  Cy(g,.3,.02,lf,0,.06,0);Cy(g,.07,.03,pk,.18,.09,.12);Cy(g,.04,.05,pk,.18,.1,.12);
  var f=new T.Group();f.position.set(0,.08,0);g.add(f);
  El(f,.1,.07,.13,fg,0,.07,0);El(f,.07,.06,.07,fg,0,.12,.1);El(f,.025,.025,.025,fg,-.05,.17,.1);El(f,.025,.025,.025,fg,.05,.17,.1);El(f,.01,.01,.01,bk,-.05,.19,.11);El(f,.01,.01,.01,bk,.05,.19,.11);
  var th=El(f,.04,.03,.04,yl,0,.09,.16);El(f,.03,.05,.08,fg,-.1,.04,-.05);El(f,.03,.05,.08,fg,.1,.04,-.05);
  var k0=0;
  C.items.g38_frog=function(){k0=gt+3;C.sfx('chat');C.toast('🐸 הצפרדע קופצת למים עם ציפצוף קטן ועולה בחזרה על העלה. היא מתנפחת בגאווה כאילו ניצחה במרוץ.');tone(250,.1,'sine',.05);tone(180,.15,'sine',.05,.12);};
  hit('g38_frog',X,.25,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),b=Math.max(0,Math.sin(t*2.2)),j=q>0?Math.sin((1-q)*PI):0;th.scale.set(.04*(1+b*.9),.03*(1+b*1.1),.04*(1+b*.9));f.position.y=.08+j*.3-(q>0&&q<.5?.1:0);f.rotation.y=q>0?(1-q)*PI*2:0;g.position.y=Math.sin(t*1.1)*.01;});
  F33('frog','g_pond');
})();
}catch(e){console.warn('r38_garden',e);}
});
