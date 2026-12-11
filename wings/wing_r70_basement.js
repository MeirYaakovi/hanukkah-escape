addWing('r70_basement',function(C){
  /* ריצה 56: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r70force=true כופה) וחפץ אחד: שממית על אבן. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r70_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r70_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r70:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r70=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r70force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r70games=C.r70games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המחסן: "מעגל הנרות" - ג'וזפוס, בוחרים נר פותח כדי שהנר הזהוב יישאר אחרון */
  try{variant('b_storage','candlering',function(box,g){
    var N=7,K=3,gold=Math.floor(Math.random()*N),busy=false,btns=[],i;
    head(box,'🕯️ מעגל הנרות','שבעה נרות במעגל, אחד מהם זהוב. בוחרים נר פותח (הוא נספר "אחד"). סופרים בכיוון השעון וכל נר שלישי כבה, וממשיכים לספור רק על הדולקים. הנר הזהוב צריך להישאר האחרון.');
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px','בחרו נר פותח',box);
    var ring=el('div','position:relative;width:250px;height:250px;margin:6px auto;direction:ltr',null,box);
    function survivor(s){var a=[],o=[],p=s,k;for(k=0;k<N;k++)a.push((s+k)%N);var idx=0;while(a.length>1){idx=(idx+K-1)%a.length;o.push(a.splice(idx,1)[0]);}return {order:o,last:a[0]};}
    function paint(){btns.forEach(function(b,k){b.textContent=k===gold?'🌟':'🕯️';b.style.opacity='1';b.style.background=k===gold?'#6a5320':'rgba(255,255,255,.1)';});}
    for(i=0;i<N;i++){(function(k){var a=k/N*PI*2-PI/2;var b=el('button',BTN+'position:absolute;width:52px;height:52px;font-size:24px;left:'+(125+Math.cos(a)*92-26)+'px;top:'+(125+Math.sin(a)*92-26)+'px',null,ring);btns.push(b);b.onclick=function(){pick(k);};})(i);}
    paint();
    function pick(s){if(g.dead||busy)return;busy=true;C.sfx('pick');paint();var r=survivor(s),n=0;btns[s].style.borderColor='#ffd070';info.textContent='סופרים מהנר שבחרתם...';
      r.order.forEach(function(k,j){g.later(function(){btns[k].textContent='💨';btns[k].style.opacity='.35';blip(260-j*12,0,.08);},450*(j+1));});
      g.later(function(){if(r.last===gold){info.textContent='הנר הזהוב נשאר דולק!';g.later(function(){g.win('הנר הזהוב נשאר אחרון.');},300);}else{info.textContent='נשאר נר אחר. נסו נר פותח אחר.';C.sfx('bad');busy=false;paint();}},450*(r.order.length+1));}
    g.solve=function(){for(var s=0;s<N;s++)if(survivor(s).last===gold){pick(s);return;}};
  });}catch(e){ERR('candlering',e);}

  /* החדר הסודי: "ריצוף הרצפה" - ארבע על ארבע עם חור, חמש אריחי ר */
  try{variant('b_secret','lfloor',function(box,g){
    var cols=['#d9534f','#4a90d9','#5cb85c','#e8b923','#a05cc0'],cur=0,hole=Math.floor(Math.random()*16),cell=[],bs=[],i;
    for(i=0;i<16;i++)cell.push(i===hole?-2:-1);
    head(box,'🧱 ריצוף הרצפה','צבעו את הלוח בחמישה אריחים. כל אריח הוא שלושה ריבועים בצורת האות ר (פינה). אין חפיפות, ורק המשבצת האפורה נשארת ריקה. נוגעים במשבצת כדי לצבוע, ושוב כדי למחוק.');
    var pal=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box),pb=[];
    cols.forEach(function(c,k){var b=el('button',BTN+'width:48px;background:'+c+';border-width:3px',null,pal);pb.push(b);b.onclick=function(){cur=k;sel();};});
    function sel(){pb.forEach(function(b,k){b.style.borderColor=k===cur?'#fff':'rgba(255,255,255,.25)';});}
    sel();
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:6px;min-height:20px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:4px;justify-content:center;direction:ltr',null,box);
    function draw(){cell.forEach(function(v,k){var b=bs[k];b.style.background=v===-2?'#333':v<0?'rgba(255,255,255,.1)':cols[v];});}
    for(i=0;i<16;i++){(function(k){var b=el('button',BTN+'width:56px;height:56px',null,grid);bs.push(b);b.onclick=function(){if(g.dead||cell[k]===-2)return;C.sfx('pick');cell[k]=cell[k]===cur?-1:cur;draw();check();};})(i);}
    function okL(a){if(a.length!==3)return false;var r=a.map(function(k){return k>>2;}),c=a.map(function(k){return k&3;});
      return Math.max.apply(0,r)-Math.min.apply(0,r)===1&&Math.max.apply(0,c)-Math.min.apply(0,c)===1;}
    function check(){var left=cell.filter(function(v){return v===-1;}).length;if(left){info.textContent='נשארו '+left+' משבצות לצביעה';return;}
      var good=true;for(var k=0;k<5;k++){var a=[];cell.forEach(function(v,j){if(v===k)a.push(j);});if(!okL(a))good=false;}
      if(good){info.textContent='הרצפה מרוצפת!';g.later(function(){g.win('הרצפה רוצפה במלואה.');},300);}else{info.textContent='יש אריח שאינו בצורת ר. תקנו אותו.';C.sfx('bad');}}
    function tile(c,out){var f=c.indexOf(-1);if(f<0)return true;var r=f>>2,q=f&3,br,bc,sk,k;
      for(br=r-1;br<=r;br++)for(bc=q-1;bc<=q;bc++){if(br<0||bc<0||br>2||bc>2)continue;
        for(sk=0;sk<4;sk++){var cs=[br*4+bc,br*4+bc+1,(br+1)*4+bc,(br+1)*4+bc+1];cs.splice(sk,1);
          if(cs.indexOf(f)<0||cs.some(function(x){return c[x]!==-1;}))continue;
          var id=out.length;cs.forEach(function(x){c[x]=id;});out.push(cs);
          if(tile(c,out))return true;
          cs.forEach(function(x){c[x]=-1;});out.pop();}}
      return false;}
    draw();
    g.solve=function(){var c=cell.map(function(v){return v===-2?-2:-1;}),o=[];if(!tile(c,o))return;c.forEach(function(v,k){cell[k]=v;});draw();check();};
  });}catch(e){ERR('lfloor',e);}

  /* ===== חפצים ===== */
  /* חדר הדוודים: שממית על אבן חמה */
  try{var a1=gp(.5,0,26.8,-.5),tail,head1,gk=sm(0x6f8f4a,.8),k1;
    ad(a1,gB,sm(0x6a5a50,.95),.55,.1,.4,0,.05,0);
    ad(a1,gS,gk,.12,.04,.05,0,.14,0);
    head1=ad(a1,gS,gk,.05,.035,.045,.14,.14,0);
    ad(a1,gS,sm(0x111111,.3),.01,.01,.01,.17,.17,.03);ad(a1,gS,sm(0x111111,.3),.01,.01,.01,.17,.17,-.03);
    for(k1=0;k1<4;k1++)ad(a1,gB,gk,.04,.012,.012,(k1<2?.07:-.07),.12,(k1%2?.06:-.06)).rotation.y=(k1%2?.6:-.6);
    tail=new T.Group();tail.position.set(-.12,.14,0);a1.add(tail);ad(tail,gB,gk,.12,.02,.02,-.06,0,0);
    var tl2=new T.Group();tl2.position.set(-.12,0,0);tail.add(tl2);ad(tl2,gB,gk,.1,.012,.012,-.05,0,0);
    a1.userData.r70=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;tail.rotation.y=Math.sin(t*2.4)*.45;tl2.rotation.y=Math.sin(t*2.4-1)*.5;head1.position.y=.14+Math.max(0,Math.sin(t*1.3))*.025;});
    item('b70_gecko',.5,.2,26.8,.55,['שממית קטנה על אבן חמה 🦎. היא אוהבת את החום של הדוד.','היא הניעה את הראש ופתאום קפאה. כנראה שמעה אתכם.','שממית לא מתרגשת מכלום. בטח לא מסופגניות.']);
    F('obj_gecko','b_boiler');}catch(e){ERR('gecko',e);}
  }catch(e){console.error('r70_basement',e);}
});
