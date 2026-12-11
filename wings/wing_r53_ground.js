/* wing_r53_ground: קומת הקרקע, ריצה 53. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r53force כופה, CASTLE.r53games[id]):
   "מי גנב את הסופגניה" (exit_b), "חציית הנהר" (pool_b) + 4 אביזרים: פינגווין (exit_r), מגדל קוביות (tower), חייזר (exit_b), מקדחה (garage). בלי אורות. */

addWing('r53_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r53_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r53=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r53_'+key]=room;C.feats.push('r53:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r53force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR53=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r53games=C.r53games||{};C.r53games[id]=f;reg('game_'+key,id);
}







/* ===== משחק 1: מי גנב את הסופגניה (exit_b). בדיוק אחד מהחשודים משקר ואפשר לגלות מי הגנב ===== */
try{variant('exit_b','whodunit',function(box,done,g){
  var NMS=['🐱 החתול','🐶 הכלב','🐭 העכבר','🦉 הינשוף'],NR=3;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🍩 מי גנב את הסופגניה?',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','כל חשוד אומר משפט אחד. בדיוק אחד מהם משקר, וכל השאר דוברי אמת. מצאו את הגנב ב-'+NR+' תחקירים ברצף. טעות מחזירה להתחלה.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var list=el('div','margin:4px 4px 8px',null,box),bar=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,box);
  var round=0,ans=-1,btns=[];
  function truth(s,c){return s.neg?c!==s.t:c===s.t;}
  function gen(){
    for(var n=0;n<500;n++){
      var S=[];for(var i=0;i<4;i++)S.push({by:i,t:rnd(4),neg:rnd(2)});
      var cs=[];for(var c=0;c<4;c++){var ok=false;for(var l=0;l<4&&!ok;l++){var all=true;for(i=0;i<4;i++)if(truth(S[i],c)!==(i!==l))all=false;if(all)ok=true;}if(ok)cs.push(c);}
      if(cs.length===1)return {S:S,c:cs[0]};
    }
    return {S:[{by:0,t:1,neg:1},{by:1,t:2,neg:0},{by:2,t:2,neg:0},{by:3,t:2,neg:1}],c:2};
  }
  function sentence(s){var w=NMS[s.t];if(s.t===s.by)return s.neg?'אני לא הגנב.':'אני הגנב.';return s.neg?w.split(' ')[1]+' לא הגנב.':w.split(' ')[1]+' הגנב.';}
  function show(){
    var p=gen();ans=p.c;list.textContent='';
    p.S.forEach(function(s){el('div','background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;margin:4px 0;font-size:16px',NMS[s.by]+' אומר: "'+sentence(s)+'"',list);});
    st.textContent='תחקיר '+(round+1)+' מתוך '+NR;
  }
  function guess(k){
    if(g.won||g.dead)return;
    if(k===ans){round++;tone(500+round*100,720+round*100,.12,'triangle',.05);
      if(round>=NR){sfx('ok');st.textContent='🎉 הגנב נתפס';g.later(function(){g.win('פיצחתם את תעלומת הסופגניה הגנובה ביציאת הכחולים.');},450);return;}
      show();
    }else{round=0;tone(200,120,.2,'sawtooth',.04);sfx('bad');show();st.textContent='טעות. מתחילים מחדש. תחקיר 1 מתוך '+NR;}
  }
  NMS.forEach(function(n,k){var b=el('button',BTN+'padding:0 12px;font-size:16px',n,bar);b.onclick=function(){guess(k);};btns.push(b);});
  show();
  g.solve=function(){var n=0;while(!g.won&&n++<10)btns[ans].onclick();};
});}catch(e){ERR('whodunit',e);}

/* ===== משחק 2: חציית הנהר (pool_b). מעבירים חתול, עכבר וגבינה בסירה קטנה ===== */
try{variant('pool_b','river',function(box,done,g){
  var IT=['🐱','🐭','🧀'],IN=['החתול','העכבר','הגבינה'];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🚣 חציית הנהר',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','העבירו את כולם לגדה הימנית. הסירה מחזיקה את המשוט ועוד אחד לכל היותר. בלי המשוט החתול אוכל את העכבר והעכבר אוכל את הגבינה.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var cols=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;align-items:stretch',null,box);
  var bank=[el('div','flex:1;min-height:150px;border-radius:12px;background:rgba(120,90,40,.35);padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,cols),
    el('div','width:34px;border-radius:12px;background:rgba(60,140,220,.5);display:flex;align-items:center;justify-content:center;font-size:22px',null,cols),
    el('div','flex:1;min-height:150px;border-radius:12px;background:rgba(120,90,40,.35);padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,cols)];
  var pos=[0,0,0,0],moves=0;/* 0 משוט, 1 חתול, 2 עכבר, 3 גבינה; 0 שמאל 1 ימין */
  function bad(p){var f=p[0]^1;return (p[1]===f&&p[2]===f)||(p[2]===f&&p[3]===f);}
  function render(){
    bank[0].textContent='';bank[2].textContent='';bank[1].textContent=pos[0]?'⬅':'➡';
    for(var s=0;s<2;s++){
      el('div','font-size:20px',pos[0]===s?'🚣 המשוט':'',bank[s*2]);
      if(pos[0]===s){var a=el('button',BTN+'padding:0 10px;font-size:15px','חצו לבד',bank[s*2]);a.onclick=function(){mv(0);};}
      for(var k=1;k<4;k++)if(pos[k]===s)(function(k){var b=el('button',BTN+'padding:0 10px;font-size:20px',IT[k-1]+' '+IN[k-1],bank[s*2]);
        b.style.opacity=pos[0]===s?'1':'.5';b.onclick=function(){mv(k);};})(k);
    }
    st.textContent='מהלכים: '+moves;
  }
  function mv(k){
    if(g.won||g.dead)return;
    if(k&&pos[k]!==pos[0]){st.textContent='הסירה בצד השני';tone(200,150,.1,'square',.03);return;}
    var p=pos.slice();p[0]^=1;if(k)p[k]=p[0];moves++;
    if(bad(p)){var f=p[0]^1,eaten=(p[1]===f&&p[2]===f)?'החתול אכל את העכבר':'העכבר אכל את הגבינה';
      st.textContent='😱 '+eaten+'. מתחילים מחדש.';sfx('bad');tone(200,100,.25,'sawtooth',.04);pos=[0,0,0,0];moves=0;g.later(render,1100);return;}
    pos=p;tone(330+moves*20,360+moves*20,.08,'triangle',.04);render();
    if(pos[1]&&pos[2]&&pos[3]&&pos[0]){sfx('ok');st.textContent='🎉 כולם חצו בשלום';g.later(function(){g.win('העברתם את כולם בשלום מעבר לנהר במרפסת הכחולה.');},500);}
  }
  render();
  g.solve=function(){
    var key=function(p){return p.join('');},q=[[0,0,0,0]],prev={},seen={};seen['0000']=1;var goal=null;
    while(q.length&&!goal){var p=q.shift();for(var k=0;k<4;k++){if(k&&p[k]!==p[0])continue;var n=p.slice();n[0]^=1;if(k)n[k]=n[0];if(bad(n)||seen[key(n)])continue;seen[key(n)]=1;prev[key(n)]=[key(p),k];if(n.join('')==='1111'){goal=n;break;}q.push(n);}}
    var path=[],c='1111';while(c!=='0000'){path.unshift(prev[c][1]);c=prev[c][0];}
    pos=[0,0,0,0];moves=0;path.forEach(function(k){if(!g.won)mv(k);});
  };
});}catch(e){ERR('river',e);}

/* ===== אביזרים ===== */
/* 1. יציאת האדומים: פינגווין צעצוע מתנדנד */
try{var PX=-7.4,PZ=-1.3,pg=grp(PX,0,PZ,.2),pb=new T.Group(),pt=0,pm=M(0x1c1f26,.6),pw=M(0xf4f4f0,.6),po=M(0xf08a1c,.5);
  pg.add(pb);pb.position.y=.01;
  sp(pb,.17,.27,.15,pm,0,.3,0);sp(pb,.13,.22,.1,pw,0,.28,.07);sp(pb,.11,.11,.11,pm,0,.62,0);
  sp(pb,.025,.015,.05,po,0,.6,.12);sp(pb,.02,.02,.02,pw,.05,.65,.09);sp(pb,.02,.02,.02,pw,-.05,.65,.09);
  sp(pb,.02,.09,.06,pm,.18,.32,0).rotation.z=-.4;sp(pb,.02,.09,.06,pm,-.18,.32,0).rotation.z=.4;
  sp(pb,.07,.02,.09,po,.07,.02,.05);sp(pb,.07,.02,.09,po,-.07,.02,.05);
  A.push(function(t){if(!near(PX,PZ,7))return;pt=Math.max(0,pt-.016);pb.rotation.z=Math.sin(t*1.8)*.05+(pt>0?Math.sin(pt*24)*.25*Math.min(1,pt):0);pb.rotation.x=pt>0?Math.sin(pt*12)*.1:0;});
  hit('h53_penguin',PX,.35,PZ,.6,function(){pt=1.4;sfx('pick');tone(700,500,.12,'square',.03);setTimeout(function(){tone(800,600,.12,'square',.03);},150);C.toast(['🐧 פינגווין צעצוע מתנדנד. הוא מתעקש שחם לו כאן.','🐧 לחצתם והוא רקד. הוא עדיין מחכה לקרח.'][rnd(2)]);});
  reg('exit_r_penguin','exit_r');}catch(e){ERR('penguin',e);}

/* 2. מבוא המגדל: מגדל קוביות רוטט, ולחיצה מפילה את העליונה */
try{var KX=-1.7,KZ=-13.0,kg=grp(KX,0,KZ,.3),kc=[],kt=0,kcol=[0xd94a4a,0x4a8ad9,0xe0b92f,0x58b058,0xa05ad0];
  bx(kg,.7,.06,.7,M(0x6b4a2a,.8),0,.03,0);
  for(var ki=0;ki<5;ki++){var cg=new T.Group();cg.position.set((ki%2?.015:-.015),.06+.15*ki+.075,0);bx(cg,.28-ki*.01,.15,.28-ki*.01,M(kcol[ki],.6),0,0,0);bx(cg,.12,.01,.01,M(0xfff4d0,.6),0,0,(.28-ki*.01)/2+.003);kg.add(cg);kc.push(cg);}
  var kv=0,ky=0,kfall=0;
  A.push(function(t){if(!near(KX,KZ,7))return;var top=kc[4];
    if(kfall>0){kfall-=.016;kv-=.02;ky+=kv;top.position.x+=.012;top.position.y=Math.max(.06+.075,.81+ky);top.rotation.z-=.05;if(top.position.y<=.15){top.position.y=.135;}
      if(kfall<=0){top.position.set(.0,.06+.6+.075,0);top.rotation.z=0;kv=0;ky=0;}return;}
    for(var i=1;i<5;i++)kc[i].position.x=Math.sin(t*(2+i*.3)+i)*.004*i*(kt>0?4:1);kt=Math.max(0,kt-.016);});
  hit('h53_cubes',KX,.45,KZ,.6,function(){if(kfall>0)return;kfall=1.6;kv=0;ky=0;kt=1;sfx('pick');tone(300,90,.35,'triangle',.06);C.toast(['🧱 המגדל נפל חלקית. הקובייה העליונה חזרה למקומה, מוזר.','🧱 קוביית האות עפה מהמגדל וחזרה. כנראה היא מחוברת.'][rnd(2)]);});
  reg('tower_cubes','tower');}catch(e){ERR('cubes',e);}

/* 3. יציאת הכחולים: חייזר ירוק על דוכן עם אנטנה נוצצת */
try{var ZX=8.2,ZZ=2.2,zg=grp(ZX,0,ZZ,-1.57),zh=new T.Group(),zbulb,zbm=new T.MeshStandardMaterial({color:0xffe070,emissive:0xffc030,emissiveIntensity:.9,roughness:.5}),zt=0,zeyes=[];
  cy(zg,.22,.55,M(0x3a3f4a,.6),0,.275,0);cy(zg,.24,.04,M(0x8a6a3a,.4,.6),0,.57,0);
  zg.add(zh);zh.position.y=.9;var zm=M(0x5ed26a,.5);
  sp(zh,.1,.1,.1,zm,0,-.13,0);sp(zh,.2,.26,.17,zm,0,.1,0);
  zeyes.push(sp(zh,.07,.1,.03,M(0x0a0a12,.2),.09,.12,.14),sp(zh,.07,.1,.03,M(0x0a0a12,.2),-.09,.12,.14));
  sp(zh,.015,.015,.01,M(0xffffff,.3),.1,.16,.17);sp(zh,.015,.015,.01,M(0xffffff,.3),-.08,.16,.17);
  cy(zh,.008,.2,zm,.06,.4,0).rotation.z=-.3;cy(zh,.008,.2,zm,-.06,.4,0).rotation.z=.3;
  zbulb=sp(zh,.03,.03,.03,zbm,.1,.5,0);var zbulb2=sp(zh,.03,.03,.03,zbm,-.1,.5,0);
  A.push(function(t){if(!near(ZX,ZZ,7))return;zt=Math.max(0,zt-.016);zbm.emissiveIntensity=.5+Math.abs(Math.sin(t*(zt>0?9:2)))*.9;zh.rotation.z=Math.sin(t*1.3)*.06+(zt>0?Math.sin(zt*14)*.2:0);
    var bl=zt>0&&Math.sin(zt*10)>.6?.2:1;zeyes[0].scale.y=zeyes[1].scale.y=.1*bl;});
  hit('h53_alien',ZX,.95,ZZ,.6,function(){zt=1.6;sfx('pick');tone(1200,400,.2,'sine',.04);setTimeout(function(){tone(400,1300,.2,'sine',.04);},220);C.toast(['👽 חייזר מקרטון. הוא אמר "קחו אותי אל מנהיגכם" ושכח את המשך המשפט.','👽 האנטנות נצצו. אין לנו מושג מה הוא ביקש.'][rnd(2)]);});
  reg('exit_b_alien','exit_b');}catch(e){ERR('alien',e);}

/* 4. מוסך: מקדחה חשמלית על שולחן עבודה */
try{var DX=9.8,DZ=8.05,dg=grp(DX,0,DZ,0),dch=new T.Group(),dt=0,dwm=M(0xd1402f,.5);
  bx(dg,.8,.06,.4,M(0x7a5a38,.8),0,.8,0);[[-.35,-.15],[.35,-.15],[-.35,.15],[.35,.15]].forEach(function(p){bx(dg,.05,.8,.05,M(0x5a4228,.8),p[0],.4,p[1]);});
  bx(dg,.1,.14,.3,dwm,0,.97,0);bx(dg,.1,.14,.1,M(0x222222,.7),-.02,.86,-.04).rotation.x=.1;
  cy(dg,.04,.1,M(0x222222,.6),0,1.0,.2).rotation.x=PI/2;
  dch.position.set(0,.97,.27);dg.add(dch);cy(dch,.025,.07,M(0xaaaaaa,.3,.8),0,0,0).rotation.x=PI/2;
  var bitm=M(0xe0e0e0,.3,.9);[0,1,2].forEach(function(i){var b=bx(dch,.006,.05,.008,bitm,0,0,.07);b.rotation.z=i*PI/3;b.rotation.x=0;});
  bx(dg,.12,.01,.12,M(0x9b7b4a,.9),.25,.84,0);
  A.push(function(t){if(!near(DX,DZ,7))return;if(dt>0){dt=Math.max(0,dt-.016);dch.rotation.z+=.6;dg.position.y=Math.sin(t*80)*.002;}else dg.position.y=0;});
  hit('h53_drill',DX,.95,DZ,.6,function(){dt=2;sfx('pick');tone(180,420,.5,'sawtooth',.04);setTimeout(function(){tone(420,200,.5,'sawtooth',.03);},550);C.toast(['🔩 מקדחה על שולחן. היא זמזמה, ולא היה לה מה לקדוח.','🔩 ברררר. מי שהשאיר אותה מחוברת לא עומד כאן.'][rnd(2)]);});
  reg('garage_drill','garage');}catch(e){ERR('drill',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
