/* wing_r80_garden: 2 משחקי חדר (g_veg תעלות ההשקיה, g_court טבעות המזרקה; CASTLE.r80force=true כופה) + 4 עצמים (נחש, אלפקה, דוב, חזירון). */
addWing('r80_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r80:garden:'+id);}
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
var BT='box-sizing:border-box;border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F80(key,room){C.feat=C.feat||{};C.feat['garden_r80_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR80&&!C.r80force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR80=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r80games=C.r80games||{})[id]=nf;F80('game_'+key,id);
}



grp.userData.r80=true;
var P_SNAKE=[21.4,-4.36,0],P_ALP=[38.4,3.2,-0.5],P_BEAR=[40.5,2.7,0],P_PIG=[28.3,23.0,0.4];
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function item(key,X,Y,Z,r,msg,snd,dur){
  var st={bz:0};
  C.items[key]=function(){st.bz=gt+(dur||4);C.sfx('chat');C.toast(msg);if(snd)snd();};
  hit(key,X,Y,Z,r);return st;
}

/* 1. g_veg: "תעלות ההשקיה" - מחברים כל ברז לערוגה בצבע שלו בלי שהתעלות יחתכו */
variant('g_veg','irrigation',function(box,g){
  var N=5,NC=4,CL=['#d9534f','#3f7fd0','#d6a82a','#3fa05a'],LT=['A','B','C','D'];
  head(box,'💧 תעלות ההשקיה','חברו כל ברז לערוגה באותה אות. לחצו על ברז, ואז על משבצות סמוכות כדי לחפור תעלה. תעלות לא יכולות להצטלב. לחיצה על תעלה קיימת מקצרת אותה, ולחיצה על ברז מתחילה מחדש.');
  var sol,dots,paths,owner,sel=-1,cells=[],msg;
  function nb(i){var x=i%N,y=(i-x)/N,r=[];if(x>0)r.push(i-1);if(x<N-1)r.push(i+1);if(y>0)r.push(i-N);if(y<N-1)r.push(i+N);return r;}
  function ham(){var p=[],used={};
    function go(i){p.push(i);used[i]=1;if(p.length===N*N)return true;var ns=shuf(nb(i));
      for(var k=0;k<ns.length;k++)if(!used[ns[k]]&&go(ns[k]))return true;p.pop();used[i]=0;return false;}
    var ev=[];for(var q=0;q<N*N;q++)if(((q%N)+(q-q%N)/N)%2===0)ev.push(q);go(ev[R(ev.length)]);return p;}
  function mk(){
    var p=ham(),cuts,ok;
    do{cuts=[];var pool=shuf([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]).slice(0,NC-1).sort(function(a,b){return a-b;});
      ok=true;var prev=0;pool.concat([N*N]).forEach(function(c){if(c-prev<3)ok=false;prev=c;});cuts=pool;}while(!ok);
    sol=[];var a=0;cuts.concat([N*N]).forEach(function(c){sol.push(p.slice(a,c));a=c;});
    dots={};sol.forEach(function(sg,c){dots[sg[0]]=c;dots[sg[sg.length-1]]=c;});
    paths=sol.map(function(){return [];});owner=[];for(var i=0;i<N*N;i++)owner.push(-1);
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0;color:#ffd9a0',null,box);
  function draw(){cells.forEach(function(b,i){var c=owner[i],d=dots[i];
    b.style.background=c>=0?CL[c]+(d!=null?'':'99'):'#2a3a2a';
    b.style.outline=(sel>=0&&paths[sel].length&&paths[sel][paths[sel].length-1]===i)?'3px solid #fff':'none';
    b.textContent=d!=null?LT[d]:'';b.style.fontWeight='bold';});}
  function clear(c){paths[c].forEach(function(i){owner[i]=-1;});paths[c]=[];}
  function cut(c,i){var k=paths[c].indexOf(i);paths[c].slice(k+1).forEach(function(j){owner[j]=-1;});paths[c]=paths[c].slice(0,k+1);}
  function done(c){var p=paths[c];return p.length>1&&dots[p[0]]===c&&dots[p[p.length-1]]===c&&p[0]!==p[p.length-1];}
  function tap(i){if(g.won)return;msg.textContent='';C.sfx('pick');
    var d=dots[i],c=owner[i];
    if(sel>=0&&paths[sel].length&&!done(sel)){
      var p=paths[sel],end=p[p.length-1];
      if(nb(end).indexOf(i)>=0){
        if(c===sel){cut(sel,i);draw();return;}
        if(d!=null&&d!==sel){msg.textContent='שם יושב ברז של צבע אחר.';tone(200,.15,'square',.03);return;}
        if(c>=0)clear(c);
        p.push(i);owner[i]=sel;draw();if(done(sel))tone(600,.1,'sine',.04);verdict();return;}}
    if(d!=null){clear(d);sel=d;paths[d]=[i];owner[i]=d;}
    else if(c>=0){sel=c;cut(c,i);}
    else sel=-1;
    draw();}
  function verdict(){for(var c=0;c<NC;c++)if(!done(c))return;g.win('כל הערוגות מושקות! הגינה מרוויחה.');}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:20px;border-radius:8px;',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:130px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rs.onclick=function(){if(g.won)return;for(var c=0;c<NC;c++)clear(c);sel=-1;msg.textContent='';draw();};
  draw();
  g.solve=function(){for(var c=0;c<NC;c++)clear(c);sol.forEach(function(sg,c){sg.forEach(function(i){owner[i]=c;});paths[c]=sg.slice();});sel=-1;draw();verdict();};
});

/* 2. g_court: "טבעות המזרקה" - מגדל הנוי עם ארבע טבעות */
variant('g_court','rings',function(box,g){
  var NR=4,CL=['#d9694a','#d6b23a','#4d9a5e','#4a7fc0'],st,src=-1,tgt,moves=0,cols=[];
  head(box,'⛲ טבעות המזרקה','העבירו את כל הטבעות אל העמוד המסומן 🎯 בלי לשנות את הסדר שלהן. מזיזים טבעת אחת בכל פעם, ואסור להניח טבעת גדולה על קטנה. לחצו על עמוד מקור ואז על עמוד יעד.');
  var s0=R(3);tgt=(s0+1+R(2))%3;st=[[],[],[]];for(var k=NR;k>=1;k--)st[s0].push(k);
  var msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0;color:#ffd9a0',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var cnt=el('div','text-align:center;font-size:13px;opacity:.8;margin:4px 0',null,box);
  function draw(){
    cols.forEach(function(c,p){c.textContent='';c.style.outline=src===p?'3px solid #fff':'none';
      el('div','font-size:16px;height:22px;line-height:22px',p===tgt?'🎯':'',c);
      el('div','flex:1',null,c);
      st[p].slice().reverse().forEach(function(v){el('div','width:'+(18+16*v)+'px;height:24px;margin-top:2px;border-radius:12px;background:'+CL[v-1]+';border:1px solid rgba(0,0,0,.35)',null,c);});
      el('div','width:70px;height:8px;margin-top:2px;border-radius:4px;background:#6a4a2a',null,c);});
    cnt.textContent='מהלכים: '+moves;}
  for(var p=0;p<3;p++)(function(p){var c=el('button',BT+'width:88px;height:190px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;background:linear-gradient(90deg,transparent 46%,#8a6a3a 46%,#8a6a3a 54%,transparent 54%),#243a4a;padding:4px 0;',null,row);cols.push(c);
    c.onclick=function(){if(g.won)return;C.sfx('pick');msg.textContent='';
      if(src<0){if(!st[p].length){msg.textContent='העמוד ריק.';return;}src=p;draw();return;}
      if(src===p){src=-1;draw();return;}
      var a=st[src],b=st[p],v=a[a.length-1];
      if(b.length&&b[b.length-1]<v){msg.textContent='אסור להניח טבעת גדולה על קטנה.';tone(200,.2,'square',.03);src=-1;draw();return;}
      a.pop();b.push(v);src=-1;moves++;draw();tone(500+v*80,.08,'sine',.03);
      if(st[tgt].length===NR)g.win('כל הטבעות על העמוד! המזרקה פועלת.');};})(p);
  draw();
  g.solve=function(){st=[[],[],[]];for(var k=NR;k>=1;k--)st[tgt].push(k);src=-1;draw();g.win('כל הטבעות על העמוד! המזרקה פועלת.');};
});

/* 3. g_rose: נחש גינה מתפתל */
(function(){
  var X=P_SNAKE[0],Z=P_SNAKE[1],g=G(X,0,Z,P_SNAKE[2]),gr=M(0x4f9a3c,.6),ye=M(0xe8c840,.6),dk=M(0x111111,.5),rd=M(0xd03030,.6),
    N=12,seg=[];
  for(var i=0;i<N;i++){var s=El(g,1,1,1,i%3==1?ye:gr,0,.07,i*.075);var r=.07-i*.003;s.scale.set(r,r*.85,r*1.1);seg.push(s);}
  var hd=El(g,.085,.06,.1,gr,0,.09,-.1);El(hd,.2,.2,.2,dk,.55,.5,-.7);El(hd,.2,.2,.2,dk,-.55,.5,-.7);
  var tg=Bx(g,.012,.006,.07,rd,0,.07,-.2);
  var st=item('g80_snake',X,.2,Z,.6,'🐍 נחש גינה ירוק עם פסים צהובים. הוא מתפתל בעשב וכולו חביב, לא רעיל ולא מסוכן.',function(){tone(1800,.2,'sawtooth',.01);tone(1500,.25,'sawtooth',.01,.1);},4);
  anim(function(t){var a=st.bz>t?2.2:1,sp=st.bz>t?6:2.2;
    for(var i=0;i<N;i++){var s=seg[i];s.position.x=Math.sin(t*sp-i*.7)*.1*a*(1-i*.02);}
    hd.position.x=Math.sin(t*sp+.7)*.1*a;hd.rotation.y=Math.cos(t*sp+.7)*.4*a;hd.position.y=.09+(st.bz>t?.08:0);
    tg.position.x=hd.position.x;tg.visible=Math.sin(t*(st.bz>t?14:3))>.55;});
  F80('rose-snake','g_rose');
})();

/* 4. g_orchard: אלפקה רכה עם צמר מתנופף */
(function(){
  var X=P_ALP[0],Z=P_ALP[1],g=G(X,0,Z,P_ALP[2]),cr=M(0xf0e4cc,.95),br=M(0xb08a62,.9),dk=M(0x111111,.5),pk=M(0xe8a0a8,.8);
  var bd=El(g,.3,.24,.2,cr,0,.55,0);
  [[.14,.1],[.14,-.1],[-.14,.1],[-.14,-.1]].forEach(function(l){Cy(g,.03,.4,br,l[0],.2,l[1]);});
  var nk=new T.Group();nk.position.set(.22,.62,0);g.add(nk);
  var ne=Cy(nk,.06,.5,cr,.04,.24,0);ne.rotation.z=-.2;
  var hd=new T.Group();hd.position.set(.1,.52,0);nk.add(hd);
  El(hd,.11,.09,.08,cr,0,0,0);El(hd,.07,.06,.06,br,.08,-.02,0);El(hd,.014,.014,.014,dk,.15,0,0);
  El(hd,.016,.016,.016,dk,.06,.04,.06);El(hd,.016,.016,.016,dk,.06,.04,-.06);
  var e1=Cn(hd,.025,.1,cr,-.02,.12,.04),e2=Cn(hd,.025,.1,cr,-.02,.12,-.04);
  El(hd,.09,.06,.08,cr,-.03,.09,0);
  var tf=El(g,.08,.08,.08,cr,-.3,.6,0);
  var st=item('g80_alpaca',X,.7,Z,.7,'🦙 אלפקה רכה כמו ענן. היא לועסת בשלווה, מקמטת אף ומסתכלת עליכם בעיניים שחורות גדולות.',function(){tone(520,.15,'triangle',.04);tone(700,.2,'triangle',.04,.18);},4);
  anim(function(t){var a=st.bz>t;nk.rotation.z=a?-.35+Math.sin(t*3)*.12:Math.sin(t*.6)*.05;hd.rotation.z=Math.sin(t*(a?9:4))*.06;
    hd.position.y=.52+Math.abs(Math.sin(t*(a?9:4)))*.01;e1.rotation.z=Math.max(0,Math.sin(t*.9))*.4;e2.rotation.z=-e1.rotation.z*.5;tf.position.y=.6+Math.sin(t*1.5)*.012;});
  F80('orchard-alpaca','g_orchard');
})();

/* 5. g_orchard: דוב קטן שמלקק דבש */
(function(){
  var X=P_BEAR[0],Z=P_BEAR[1],g=G(X,0,Z,P_BEAR[2]),br=M(0x7a4a28,.9),lt=M(0xc89a62,.9),dk=M(0x111111,.5),pot=M(0x6a3a22,.8),hn=M(0xe8a820,.3);
  El(g,.3,.34,.27,br,0,.38,0);El(g,.2,.2,.05,lt,0,.36,.22);
  El(g,.11,.07,.14,br,.18,.07,.2);El(g,.11,.07,.14,br,-.18,.07,.2);
  var hd=new T.Group();hd.position.set(0,.8,.02);g.add(hd);
  El(hd,.19,.17,.17,br,0,0,0);El(hd,.08,.06,.07,lt,0,-.05,.14);El(hd,.025,.02,.02,dk,0,-.02,.2);
  El(hd,.055,.055,.03,br,.15,.14,0);El(hd,.055,.055,.03,br,-.15,.14,0);
  El(hd,.02,.02,.02,dk,.07,.04,.15);El(hd,.02,.02,.02,dk,-.07,.04,.15);
  var tn=Bx(hd,.03,.005,.05,M(0xe06080,.6),0,-.09,.15);
  var ar=new T.Group();ar.position.set(.28,.52,.05);g.add(ar);El(ar,.07,.16,.07,br,0,-.12,0);
  var al=new T.Group();al.position.set(-.28,.52,.05);g.add(al);El(al,.07,.16,.07,br,0,-.12,.0);
  Cy(g,.14,.2,pot,.0,.1,.6);Cy(g,.115,.02,hn,0,.2,.6);
  var st=item('g80_bear',X,.6,Z,.8,'🐻 דובון חום יושב ליד קדירת דבש. הוא מלקק כפה, מקמט אף ומסתכל עליכם כאילו אמרתם לו שנגמר הדבש.',function(){tone(180,.2,'triangle',.04);tone(160,.25,'triangle',.04,.2);},4);
  anim(function(t){var a=st.bz>t,sp=a?6:1.6,k=.5+.5*Math.sin(t*sp);
    ar.rotation.x=-.2-k*1.0;ar.rotation.z=-k*.25;al.rotation.x=Math.sin(t*.9)*.06;
    hd.rotation.x=k*.18;hd.rotation.z=Math.sin(t*.8)*.05;tn.visible=k>.6;tn.scale.z=1+k*1.5;});
  F80('orchard-bear','g_orchard');
})();

/* 6. g_stable: חזירון מתפלש בשלולית בוץ */
(function(){
  var X=P_PIG[0],Z=P_PIG[1],g=G(X,0,Z,P_PIG[2]),pk=M(0xf0a8b0,.8),pk2=M(0xd47a88,.8),mud=M(0x4a3020,.4),dk=M(0x111111,.5);
  El(g,.7,.02,.5,mud,0,.01,0);
  var bd=new T.Group();bd.position.set(0,.2,0);g.add(bd);
  El(bd,.3,.2,.2,pk,0,0,0);
  var hd=new T.Group();hd.position.set(.28,.05,0);bd.add(hd);El(hd,.13,.12,.12,pk,0,0,0);
  var sn=Cy(hd,.05,.06,pk2,.12,-.01,0);sn.rotation.z=PI/2;
  El(hd,.016,.016,.016,dk,.12,.0,0);
  El(hd,.02,.02,.02,dk,.09,.05,.1);El(hd,.02,.02,.02,dk,.09,.05,-.1);
  var e1=Cn(hd,.045,.1,pk2,-.02,.14,.08),e2=Cn(hd,.045,.1,pk2,-.02,.14,-.08);e1.rotation.x=-.5;e2.rotation.x=.5;
  var tl=new T.Mesh(new T.TorusGeometry(1,.25,5,10),pk2);tl.scale.set(.04,.04,.04);tl.position.set(-.3,.05,0);bd.add(tl);
  var st=item('g80_pig',X,.35,Z,.7,'🐷 חזירון ורוד מתפלש בבוץ בהנאה גמורה. הזנב מסתלסל, האף מרחרח, ואף אחד לא מעז להושיט לו יד נקייה.',function(){tone(160,.12,'sawtooth',.05);tone(190,.1,'sawtooth',.05,.15);tone(150,.14,'sawtooth',.05,.3);},3);
  anim(function(t){var a=st.bz>t;bd.scale.y=1+Math.sin(t*(a?9:2))*.04;bd.position.y=.2+(a?Math.abs(Math.sin(t*8))*.05:0);
    sn.position.x=.12+Math.sin(t*(a?14:3))*.012;tl.rotation.x=t*(a?6:1.2);e1.rotation.z=Math.sin(t*(a?9:.8))*.15;e2.rotation.z=-e1.rotation.z;});
  F80('stable-pig','g_stable');
})();
}catch(e){console.warn('r80_garden',e);}
});
