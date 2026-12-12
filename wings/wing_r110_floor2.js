addWing('r110_floor2',function(C){
  /* ריצה 110: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r110force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var MBX=7.6,MBZ=-17.3,FNX=8.0,FNZ=-25.6,CTX=-1.6,CTZ=-23.2;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r110_'+k]=room;C.feats.push('r110:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r110=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR105=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r110games=C.r110games||{};C.r110games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* המרפסת: מגדלי המרפסת. כל שורה ועמודה מכילה גבהים 1-4 פעם אחת, והמספרים בשוליים אומרים כמה מגדלים נראים משם */
  variant('f2_balc','towers4',function(box,g){
    head(box,'🏰 מגדלי המרפסת','מלאו בכל תא גובה מגדל 1 עד 4. בכל שורה ובכל עמודה כל גובה מופיע פעם אחת. המספר בשוליים הוא כמה מגדלים רואים משם (מגדל גבוה מסתיר את הנמוכים שמאחוריו).');
    var N=4,sol=[],i,j;
    function shuf(a){for(var k=a.length-1;k>0;k--){var q=ri(0,k),t=a[k];a[k]=a[q];a[q]=t;}return a;}
    var pr=shuf([0,1,2,3]),pc=shuf([0,1,2,3]),pv=shuf([1,2,3,4]);
    for(i=0;i<N;i++)for(j=0;j<N;j++)sol[i*N+j]=pv[(pr[i]+pc[j])%N];
    function vis(a){var m=0,c=0;for(var k=0;k<a.length;k++)if(a[k]>m){m=a[k];c++;}return c;}
    function line(arr,idx){return idx.map(function(q){return arr[q];});}
    var rowI=[],colI=[];for(i=0;i<N;i++){rowI[i]=[];colI[i]=[];for(j=0;j<N;j++){rowI[i].push(i*N+j);colI[i].push(j*N+i);}}
    var cl={L:[],R:[],T:[],B:[]};
    for(i=0;i<N;i++){cl.L[i]=vis(line(sol,rowI[i]));cl.R[i]=vis(line(sol,rowI[i].slice().reverse()));cl.T[i]=vis(line(sol,colI[i]));cl.B[i]=vis(line(sol,colI[i].slice().reverse()));}
    var cur=[];for(i=0;i<16;i++)cur.push(0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(6,48px);gap:4px;justify-content:center;margin:10px auto;direction:ltr;align-items:center',null,box);
    var cs='font-size:18px;font-weight:bold;text-align:center;color:#ffe9b0;height:48px;line-height:48px;';
    var cells=[],clE={L:[],R:[],T:[],B:[]};
    el('div','',null,grid);for(i=0;i<N;i++)clE.T[i]=el('div',cs,null,grid);el('div','',null,grid);
    for(i=0;i<N;i++){clE.L[i]=el('div',cs,null,grid);
      for(j=0;j<N;j++)(function(q){var b=el('button',BTN+'width:48px;height:48px;font-size:22px;color:#fff',null,grid);cells[q]=b;b.setAttribute('aria-label','תא '+(q+1));b.onclick=function(){if(g.dead)return;cur[q]=(cur[q]+1)%5;snd(260+cur[q]*70,0,.05,'triangle');draw();};})(i*N+j);
      clE.R[i]=el('div',cs,null,grid);}
    el('div','',null,grid);for(i=0;i<N;i++)clE.B[i]=el('div',cs,null,grid);el('div','',null,grid);
    function full(a){return a.every(function(v){return v>0;});}
    function okL(a){var s={};return a.every(function(v){if(!v||s[v])return false;s[v]=1;return true;});}
    function draw(){var ok=true,k,v;
      for(k=0;k<16;k++){v=cur[k];cells[k].textContent=v?String(v):'';cells[k].style.background=v?'rgba(120,170,255,'+(.15+v*.1)+')':'rgba(255,255,255,.1)';}
      function paint(e,want,a){var f=full(a),good=f&&okL(a)&&vis(a)===want;e.textContent=want;e.style.color=f?(good?'#8f8':'#f99'):'#ffe9b0';if(!good)ok=false;}
      for(k=0;k<N;k++){var r=line(cur,rowI[k]),c=line(cur,colI[k]);
        paint(clE.L[k],cl.L[k],r);paint(clE.R[k],cl.R[k],r.slice().reverse());paint(clE.T[k],cl.T[k],c);paint(clE.B[k],cl.B[k],c.slice().reverse());}
      if(ok&&!g.dead){C.sfx('ok');info.textContent='כל המגדלים במקום!';g.later(function(){g.win('המגדלים סודרו.');},450);}
      else info.textContent='ירוק: קו שמתאים. אדום: קו מלא שלא מתאים.';}
    draw();
    g.solve=function(){cur=sol.slice();draw();};
  });
  /* חדר השינה הראשי: קופסת התכשיטים. ניחוש קוד של ארבע אבנים */
  variant('f2_master','jewelbox',function(box,g){
    head(box,'💎 קופסת התכשיטים','בקופסה מסתתר קוד של ארבע אבנים שונות מחמישה צבעים. נחשו, וקבלו: ● אבן בצבע נכון ובמקום נכון, ○ אבן בצבע נכון במקום אחר.');
    var COL=['#d8283a','#2a62c8','#e8b030','#2f9e5a','#a040c8'],NM=['אדום','כחול','צהוב','ירוק','סגול'],MAXT=10;
    var secret,gs=[0,0,0,0],hist,tries;
    function newSecret(){var p=[0,1,2,3,4],r=[];while(r.length<4)r.push(p.splice(ri(0,p.length-1),1)[0]);return r;}
    function score(gu){var ex=0,mi=0,i,j;for(i=0;i<4;i++)if(gu[i]===secret[i])ex++;
      for(i=0;i<5;i++){var a=0,b=0;for(j=0;j<4;j++){if(gu[j]===i)a++;if(secret[j]===i)b++;}mi+=Math.min(a,b);}
      return [ex,mi-ex];}
    secret=newSecret();hist=[];tries=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var hb=el('div','display:flex;flex-direction:column;gap:4px;align-items:center;margin:6px 0;direction:ltr',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var sl=[];
    for(var s=0;s<4;s++)(function(q){var b=el('button',BTN+'width:56px;height:56px;border-radius:50%;font-size:14px;color:#fff',null,row);sl[q]=b;b.setAttribute('aria-label','אבן '+(q+1));b.onclick=function(){if(g.dead)return;gs[q]=(gs[q]+1)%5;snd(300+gs[q]*80,0,.05,'triangle');draw();};})(s);
    var ck=el('button',BTN+'display:block;margin:6px auto;padding:0 22px;font-size:17px','בדיקה',box);
    function draw(){for(var q=0;q<4;q++){sl[q].style.background=COL[gs[q]];sl[q].textContent=NM[gs[q]];}
      hb.textContent='';hist.forEach(function(h){var r=el('div','display:flex;gap:6px;align-items:center',null,hb);
        h.g.forEach(function(v){el('div','width:22px;height:22px;border-radius:50%;background:'+COL[v],null,r);});
        el('div','font-size:16px;color:#ffe9b0;min-width:64px;text-align:left;letter-spacing:2px','●'.repeat(h.e)+'○'.repeat(h.m),r);});
      if(!g.dead&&!info.dataset.m)info.textContent='ניסיונות: '+tries+' מתוך '+MAXT;}
    function check(){if(g.dead)return;var sc=score(gs);tries++;hist.push({g:gs.slice(),e:sc[0],m:sc[1]});info.dataset.m='';snd(500,sc[0]*90+500,.08,'sine');
      if(sc[0]===4){C.sfx('ok');info.dataset.m='1';info.textContent='הקופסה נפתחה!';draw();g.later(function(){g.win('קופסת התכשיטים נפתחה.');},450);return;}
      if(tries>=MAXT){secret=newSecret();hist=[];tries=0;info.dataset.m='1';info.textContent='הקוד התחלף. מנסים שוב.';g.later(function(){info.dataset.m='';draw();},1500);}
      draw();}
    ck.onclick=check;
    draw();
    g.solve=function(){gs=secret.slice();draw();check();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8),brass=sm(0xc9a24a,.35,.8);
  /* חדר הילדים: מובייל כוכבים וירחים תלוי מהתקרה */
  try{var mb=gp(MBX,0,MBZ,0),mg=new T.Group(),mbp=0,mst=[];
    ad(mb,gC,sm(0xdddddd,.9),.004,.35,.004,0,3.0,0);mb.add(mg);mg.position.set(0,2.8,0);
    ad(mg,gC,brass,.012,.012,.012,0,.1,0).scale.set(.012,.1,.012);
    var mcol=[0xf4d46a,0xd8e8ff,0xf4a0b0,0xa0e0c0,0xf4d46a];
    for(var mi=0;mi<5;mi++){var ma=mi/5*PI*2,mr=.2+(mi%2)*.05;
      ad(mg,gC,sm(0xcccccc,.9),.002,.18,.002,Math.cos(ma)*mr,-.03-(mi%2)*.04,Math.sin(ma)*mr);
      var ms=ad(mg,mi%2?gS:gK,sm(mcol[mi],.5,0,0x403010),.05,.05,.015,Math.cos(ma)*mr,-.2-(mi%2)*.08,Math.sin(ma)*mr);mst.push(ms);}
    ad(mg,gC,brass,.24,.006,.24,0,.0,0).scale.set(.24,.006,.24);
    anims.push(function(t){if(!near(MBX,MBZ,7))return;mbp=Math.max(0,mbp-.01);mg.rotation.y=t*(.35+mbp*2.5);mg.rotation.z=Math.sin(t*.7)*.03;
      for(var q=0;q<mst.length;q++)mst[q].rotation.y=t*1.2+q;});
    item('f110_mobile',MBX,2.4,MBZ,.5,['מובייל כוכבים ⭐ תלוי מעל העריסה. כל כוכב מסתובב לאט, וגם הירחים.','הילדים נרדמים מהר יותר כשהמובייל מסתובב. כך לפחות הוא טוען.','כוכב אחד תמיד מביט בכם. כנראה אותו אחד שרוצה סופגנייה.'],function(){mbp=1;snd(880,1100,.1,'sine');});
    F('mobile','f2_nurs');}catch(e){}
  /* ספריית העיון: מאוורר תקרה עם להבים מעץ */
  try{var fn=gp(FNX,0,FNZ,0),fb=new T.Group(),fsp=0,fr=0,fw=sm(0x6a4020,.6);
    ad(fn,gC,brass,.015,.2,.015,0,3.1,0);fn.add(fb);fb.position.set(0,2.98,0);
    ad(fb,gC,brass,.07,.05,.07,0,0,0);
    for(var bi=0;bi<4;bi++){var bg2=new T.Group();bg2.rotation.y=bi*PI/2;fb.add(bg2);ad(bg2,gB,fw,.32,.008,.07,.2,0,0).rotation.z=.08;}
    ad(fb,gS,sm(0xf4e8c0,.4,0,0x806020),.045,.03,.045,0,-.05,0);
    anims.push(function(t){if(!near(FNX,FNZ,7))return;fsp=Math.max(0,fsp-.008);fr+=.025+fsp*.12;fb.rotation.y=fr;});
    item('f110_fan',FNX,2.7,FNZ,.5,['מאוורר תקרה 🌀 עם להבי אגוז. הוא מסתובב לאט ומזיז את אבק הספרים.','רוח קלה. אפילו הנרות לא מסכימים להישאר במקום.','במשרד כזה עדיף מאוורר מאשר פקיד.'],function(){fsp=1.6;snd(240,200,.14,'triangle');});
    F('fan','f2_lib');}catch(e){}
  /* גלריית האבות: חתול ישן מכורבל על כרית, נושם וזנבו מתנועע */
  try{var ct=gp(CTX,0,CTZ,.6),cb=new T.Group(),chd=new T.Group(),ctl=new T.Group(),cw=0,fur=sm(0xc8782e,.95),cr=sm(0x8a2a3a,.9);
    ad(ct,gC,cr,.26,.07,.26,0,.035,0);ad(ct,gC,sm(0xd8b060,.8),.27,.012,.27,0,.075,0);
    ct.add(cb);cb.position.set(0,.16,0);
    ad(cb,gS,fur,.19,.1,.13,0,0,0);ad(cb,gS,sm(0xf0e4d0,.95),.1,.06,.08,.02,-.03,.07);
    cb.add(chd);chd.position.set(.15,.02,.06);
    ad(chd,gS,fur,.075,.065,.065,0,0,0);ad(chd,gK,fur,.02,.04,.02,-.03,.07,.03);ad(chd,gK,fur,.02,.04,.02,.03,.07,.03);
    ad(chd,gS,sm(0xf0e4d0,.9),.03,.025,.025,.05,-.015,.03);
    cb.add(ctl);ctl.position.set(-.16,-.02,-.02);
    ad(ctl,gS,fur,.08,.025,.025,-.06,0,0);ad(ctl,gS,sm(0x6a3a14,.9),.05,.022,.022,-.13,0,.03);
    anims.push(function(t){if(!near(CTX,CTZ,6))return;cw=Math.max(0,cw-.012);var br=Math.sin(t*1.6);cb.scale.set(1,1+br*.05,1+br*.03);ctl.rotation.y=Math.sin(t*.9)*.25+cw*Math.sin(t*9)*.3;chd.rotation.z=cw*.5;});
    item('f110_hallcat',CTX,.3,CTZ,.4,['חתול ישן 🐈 מכורבל על כרית אדומה, בדיוק מול דיוקן אחד האבות. הוא נושם לאט.','הוא פתח עין אחת, בחן אתכם, וחזר לישון. הדיוקן נראה מקנא.','פררר. הוא מקבל הכל כל עוד אין סופגניות.'],function(){cw=1;snd(110,130,.3,'sine');});
    F('hallcat','f2_hall');}catch(e){}
  /* תיקון: במרפסת היו שלושה טלסקופים. זה של r66 ישב על תיבת הזכוכית של החנוכייה ועל המעקה, לכן מוסתר, ואזור הלחיצה שלו עבר לטלסקופ הראשון בפינה */
  try{var hid=0;C.scene.traverse(function(o){if(hid||!o.isGroup)return;if(Math.abs(o.position.x+5.2)<.01&&Math.abs(o.position.z+33.2)<.01&&Math.abs(o.position.y-Y0)<.01&&o.children.length>=5){o.visible=false;o.position.y=-200;hid=1;}});
    C.scene.traverse(function(o){if(o.userData&&o.userData.item==='f66_telescope'){o.position.set(-10.6,Y0+1.1,-32.6);}});
    F('fix_telescope','f2_balc');}catch(e){}
});
