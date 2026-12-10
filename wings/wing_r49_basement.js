addWing('r49_basement',function(C){
  /* ריצה 49: מרתף. שני משחקים חדשים (50/50; CASTLE.r49force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r49_'+k]=room;C.feats.push('r49:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r49=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r49force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r49games=C.r49games||{};C.r49games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR49=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן: "נרות מתמזגים" - מחליקים נרות על לוח 4x4; שני נרות זהים מתמזגים; מגיעים ל-32 */
  variant('b_storage','mergecandles',function(box,g){
    head(box,'🕯️ נרות מתמזגים','הזיזו את הנרות בעזרת החיצים. שני נרות עם אותו מספר מתמזגים לנר גדול יותר. הגיעו לנר שמספרו 32.');
    var N=4,B,over=false;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:6px 0;direction:ltr',null,box);
    function ref(){for(var i=0;i<16;i++){var v=B[i];cells[i].textContent=v?v:'';var l=v?Math.min(70,30+Math.log(v)/Math.LN2*7):20;cells[i].style.background=v?'hsl(40,85%,'+l+'%)':'rgba(255,255,255,.08)';cells[i].style.color=v>=8?'#2a1500':'#fff';}}
    function spawn(){var e=[];for(var i=0;i<16;i++)if(!B[i])e.push(i);if(!e.length)return;B[e[Math.floor(Math.random()*e.length)]]=Math.random()<.85?2:4;}
    function fresh(){B=[];for(var i=0;i<16;i++)B[i]=0;spawn();spawn();over=false;info.textContent='';ref();}
    function line(d,k){var r=[];for(var j=0;j<N;j++){if(d===0)r.push(k*N+j);else if(d===1)r.push(k*N+N-1-j);else if(d===2)r.push(j*N+k);else r.push((N-1-j)*N+k);}return r;}
    function slide(d){var moved=false;for(var k=0;k<N;k++){var ix=line(d,k),v=ix.map(function(i){return B[i];}).filter(function(x){return x;}),o=[];
        for(var a=0;a<v.length;a++){if(v[a+1]===v[a]){o.push(v[a]*2);a++;}else o.push(v[a]);}
        while(o.length<N)o.push(0);for(var j=0;j<N;j++){if(B[ix[j]]!==o[j]){moved=true;B[ix[j]]=o[j];}}}return moved;}
    function stuck(){for(var i=0;i<16;i++){if(!B[i])return false;var x=i%4;if(x<3&&B[i]===B[i+1])return false;if(i<12&&B[i]===B[i+4])return false;}return true;}
    function mv(d){if(g.dead||over)return;if(!slide(d)){C.sfx('bad');return;}C.sfx('pick');blip(350,0,.05);spawn();ref();
      var mx=0;for(var i=0;i<16;i++)if(B[i]>mx)mx=B[i];
      if(mx>=32){over=true;info.textContent='נר 32 נדלק!';blip(600,900,.15);g.later(function(){g.win('הנרות התמזגו.');},400);return;}
      if(stuck()){over=true;info.textContent='אין מהלכים. הלוח מתאפס.';C.sfx('bad');g.later(fresh,900);}}
    for(var i=0;i<16;i++)cells.push(el('div','width:64px;height:64px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:bold;border:2px solid rgba(255,255,255,.2)',null,grid));
    var arr=[null,['⬆️',2],null,['⬅️',0],['⬇️',3],['➡️',1]],bts=[];
    arr.forEach(function(a){if(!a){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:56px;font-size:22px',a[0],pad);b.onclick=function(){mv(a[1]);};bts.push(b);});
    fresh();
    g.solve=function(){over=false;B=[];for(var i=0;i<16;i++)B[i]=0;B[0]=16;B[1]=16;ref();bts[1].click();};
  });
  /* מעבר סודי: "מילת הסף" - ניחוש מילה בת 4 אותיות, 6 ניסיונות, ירוק/צהוב/אפור */
  variant('b_secret','wordgate',function(box,g){
    head(box,'🔤 מילת הסף','נחשו מילה בת 4 אותיות על נושא החג והטירה. ירוק: אות במקום. צהוב: אות במילה, במקום אחר. אפור: אין.');
    var W=['נרות','טירה','כספת','חבית','מפתח','חומה','שמחה','ברכה','תפוח'],ans,rows=[],cur,tries,over=false,key={};
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var bd=el('div','display:flex;flex-direction:column;gap:5px;align-items:center;margin:6px 0',null,box);
    var kb=el('div','display:grid;grid-template-columns:repeat(6,1fr);gap:5px;max-width:320px;margin:8px auto;direction:rtl',null,box),kbt={};
    var ac=el('div','display:flex;gap:8px;justify-content:center;margin:4px 0',null,box);
    var CL={g:'#2e7d32',y:'#b8860b',x:'#444'};
    for(var r=0;r<6;r++){var rw=el('div','display:flex;gap:5px;direction:rtl',null,bd),cs=[];for(var c=0;c<4;c++)cs.push(el('div','width:46px;height:46px;border-radius:8px;border:2px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold',null,rw));rows.push(cs);}
    function draw(){for(var r=0;r<6;r++)if(r===tries)for(var c=0;c<4;c++)rows[r][c].textContent=cur[c]||'';}
    function score(w,a){var s=['x','x','x','x'],u=[0,0,0,0],i,j;for(i=0;i<4;i++)if(w[i]===a[i]){s[i]='g';u[i]=1;}
      for(i=0;i<4;i++){if(s[i]==='g')continue;for(j=0;j<4;j++)if(!u[j]&&w[i]===a[j]){s[i]='y';u[j]=1;break;}}return s;}
    function fresh(){ans=W[Math.floor(Math.random()*W.length)];cur=[];tries=0;over=false;key={};info.textContent='ניסיון 1 מתוך 6';
      for(var r=0;r<6;r++)for(var c=0;c<4;c++){rows[r][c].textContent='';rows[r][c].style.background='transparent';}
      for(var k in kbt)kbt[k].style.background='rgba(255,255,255,.1)';}
    'אבגדהוזחטיכלמנסעפצקרשת'.split('').forEach(function(L){var b=el('button',BTN+'min-width:0;width:100%;min-height:44px;font-size:18px',L,kb);kbt[L]=b;
      b.onclick=function(){if(g.dead||over||cur.length>=4)return;C.sfx('pick');cur.push(L);draw();};});
    var bk=el('button',BTN+'width:110px;height:48px;font-size:16px','⌫ מחיקה',ac),ok=el('button',BTN+'width:110px;height:48px;font-size:16px','✔ ניחוש',ac);
    bk.onclick=function(){if(g.dead||over)return;cur.pop();C.sfx('pick');for(var c=0;c<4;c++)if(tries<6)rows[tries][c].textContent=cur[c]||'';};
    ok.onclick=function(){if(g.dead||over)return;if(cur.length<4){info.textContent='צריך 4 אותיות.';C.sfx('bad');return;}
      var s=score(cur,ans.split(''));for(var c=0;c<4;c++){rows[tries][c].style.background=CL[s[c]];var L=cur[c],rank={x:1,y:2,g:3};if(!key[L]||rank[s[c]]>rank[key[L]]){key[L]=s[c];kbt[L].style.background=CL[s[c]];}}
      blip(400,0,.05);
      if(cur.join('')===ans){over=true;info.textContent='המילה: '+ans+'!';blip(600,900,.15);g.later(function(){g.win('המילה נפתרה.');},500);return;}
      tries++;cur=[];if(tries>=6){over=true;info.textContent='לא נחשפה. מילה חדשה...';C.sfx('bad');g.later(fresh,1200);}else info.textContent='ניסיון '+(tries+1)+' מתוך 6';};
    fresh();
    g.solve=function(){var a=ans.split('');cur=[];a.forEach(function(L){kbt[L].click();});ok.click();};
  });

  /* ===== חפצים ===== */
  /* מסדרון: שרשרת נורות חג מנצנצות */
  try{var q4=gp(-4.4,0,18.38,0),bm=[sm(0xff4a4a,.5,0,0),sm(0xffd24a,.5,0,0),sm(0x4aa0ff,.5,0,0)].map(function(m,i){return new T.MeshBasicMaterial({color:[0xff4a4a,0xffd24a,0x4aa0ff][i]});}),bl=[],i;
    for(i=0;i<13;i++){var xx=-4.6+i*.767,yy=2.6-Math.sin(i/12*PI)*.25;bl.push(ad(q4,gS,bm[i%3],.05,.065,.05,xx,yy,.03));if(i)ad(q4,gB,sm(0x222222,.8),.767,.008,.008,xx-.383,yy+.045+(i<7?.01:-.01),.02);}
    anims.push(function(t){if(!inRoom('basement_hall'))return;var ph=Math.floor(t*2)%3;for(var k=0;k<3;k++)bm[k].color.setHex(k===ph?[0xff4a4a,0xffd24a,0x4aa0ff][k]:[0x501515,0x504010,0x152850][k]);});
    item('b49_lights',-4.4,2.5,18.5,1.2,['שרשרת נורות חג 🎄 מנצנצת. מישהו חשב שעוד לא מספיק אור במרתף.','אדום, צהוב, כחול, וחוזר חלילה. נורת הגיבוי חלשה, אל תצפו לנס.','השרשרת תלויה בקו ישר... כמעט. היא נשענת קצת.'],function(){blip(700,1000,.06);});
    F('lights','basement_hall');}catch(e){}
  }catch(e){console.error('r49_basement',e);}
});
