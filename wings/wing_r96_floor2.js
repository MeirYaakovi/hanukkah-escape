addWing('r96_floor2',function(C){
  /* ריצה 96: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r96force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var CNX=9.5,CNZ=-19.5,CCX=-8.6,CCZ=-22.9,CPX=9.6,CPZ=-25.5,TRX=-1.7,TRZ=-30.1;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r96_'+k]=room;C.feats.push('r96:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10),gT=new T.TorusGeometry(1,.12,6,14);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r96=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:44px;min-width:44px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r96force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR96=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r96games=C.r96games||{};C.r96games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנת התפירה: פוטושיקי 4x4. ספרות 1 עד 4 בכל שורה ועמודה, וסימני גדול וקטן בין תאים שכנים */
  variant('f2_work','futoshiki',function(box,g){
    head(box,'🧵 סימני הגדול והקטן','מלאו כל שורה וכל עמודה בספרות 1 עד 4, בלי חזרות. בין תאים שכנים מופיע סימן, וקצהו החד מצביע על המספר הקטן יותר. תאים צהובים קבועים. לחיצה על תא מחליפה את הספרה.');
    var N=4,i,j;
    function latin(){var a=[];for(i=0;i<16;i++)a.push(0);
      function ok(p,v){var r=p/4|0,c=p%4,k;for(k=0;k<c;k++)if(a[r*4+k]===v)return false;for(k=0;k<r;k++)if(a[k*4+c]===v)return false;return true;}
      function bt(p){if(p===16)return true;var vs=shuf([1,2,3,4]);for(var k=0;k<4;k++){if(ok(p,vs[k])){a[p]=vs[k];if(bt(p+1))return true;}}a[p]=0;return false;}
      bt(0);return a;}
    function count(fx,cons){var a=[],cnt=0,byB=[];for(var p=0;p<16;p++){a.push(0);byB.push([]);}
      cons.forEach(function(c){byB[Math.max(c[0],c[1])].push(c);});
      function bt(p){if(cnt>1)return;if(p===16){cnt++;return;}
        for(var v=1;v<=4;v++){if(fx[p]&&fx[p]!==v)continue;var r=p/4|0,c=p%4,bad=false,k;
          for(k=0;k<c;k++)if(a[r*4+k]===v)bad=true;for(k=0;k<r;k++)if(a[k*4+c]===v)bad=true;if(bad)continue;
          a[p]=v;for(k=0;k<byB[p].length;k++){var q=byB[p][k];if(!(a[q[0]]<a[q[1]])){bad=true;break;}}
          if(!bad)bt(p+1);a[p]=0;}}
      bt(0);return cnt;}
    var sol,cons,fx,tries=0,best=null;
    while(tries<40){tries++;sol=latin();cons=[];
      for(i=0;i<4;i++)for(j=0;j<4;j++){var q=i*4+j;
        if(j<3&&Math.random()<.4)cons.push(sol[q]<sol[q+1]?[q,q+1]:[q+1,q]);
        if(i<3&&Math.random()<.4)cons.push(sol[q]<sol[q+4]?[q,q+4]:[q+4,q]);}
      fx={};var order=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),used=0;
      while(count(fx,cons)>1&&used<16){fx[order[used]]=sol[order[used]];used++;}
      if(!best||used<best.used)best={sol:sol,cons:cons,fx:fx,used:used};
      if(used<=3)break;}
    sol=best.sol;cons=best.cons;fx=best.fx;
    var cur=[];for(i=0;i<16;i++)cur.push(fx[i]||0);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:48px 24px 48px 24px 48px 24px 48px;grid-template-rows:48px 24px 48px 24px 48px 24px 48px;justify-content:center;margin:10px auto;direction:ltr;align-items:center;justify-items:center',null,box);
    var cells=[],conEl=[];
    for(i=0;i<7;i++)for(j=0;j<7;j++){
      if(i%2===0&&j%2===0){(function(q){var b=el('button',BTN+'width:48px;height:48px;font-size:26px;color:#fff',null,grid);cells[q]=b;
        b.onclick=function(){if(g.dead||fx[q])return;cur[q]=(cur[q]+1)%5;snd(300+cur[q]*70,0,.06,'triangle');draw();};})((i/2)*4+j/2);}
      else{var e=el('div','font-size:22px;font-weight:bold;color:#ffe9b0;line-height:1',null,grid);conEl.push([i,j,e]);}}
    cons.forEach(function(c){var a=c[0],b=c[1],r1=a/4|0,c1=a%4,r2=b/4|0,c2=b%4,pi,pj,ch;
      if(r1===r2){pi=r1*2;pj=Math.min(c1,c2)*2+1;ch=c1<c2?'<':'>';}else{pi=Math.min(r1,r2)*2+1;pj=c1*2;ch=r1<r2?'∧':'∨';}
      conEl.forEach(function(x){if(x[0]===pi&&x[1]===pj)x[2].textContent=ch;});});
    function bad(){var s={},k,r,c;
      for(r=0;r<4;r++)for(c=0;c<4;c++){var v=cur[r*4+c];if(!v)continue;
        for(k=0;k<4;k++){if(k!==c&&cur[r*4+k]===v)s[r*4+c]=1;if(k!==r&&cur[k*4+c]===v)s[r*4+c]=1;}}
      cons.forEach(function(q){if(cur[q[0]]&&cur[q[1]]&&!(cur[q[0]]<cur[q[1]])){s[q[0]]=1;s[q[1]]=1;}});return s;}
    function draw(){var s=bad(),full=true,p;
      for(p=0;p<16;p++){var b=cells[p];b.textContent=cur[p]||'';if(!cur[p])full=false;
        b.style.background=fx[p]?'rgba(255,214,90,.32)':'rgba(255,255,255,.1)';b.style.borderColor=s[p]?'#f66':'rgba(255,255,255,.25)';}
      if(full&&!Object.keys(s).length&&!g.dead){C.sfx('ok');info.textContent='כל הסימנים מסתדרים!';g.later(function(){g.win('הרקמה מסודרת לפי הסימנים.');},450);}
      else info.textContent=Object.keys(s).length?'תאים מסומנים באדום סותרים כלל.':'מלאו את כל השישה-עשר.';}
    draw();
    g.solve=function(){for(var p=0;p<16;p++)cur[p]=sol[p];draw();};
  });
  /* האמבטיה: הצי באמבט. ספינות 3, 2, 1, 1 על לוח 5x5 עם ספירת שורות ועמודות */
  variant('f2_bath','fleet',function(box,g){
    head(box,'🚢 הצי באמבט','בלוח מסתתרות ארבע ספינות צעצוע: אחת באורך 3, אחת באורך 2 ושתיים באורך 1. הן לא נוגעות זו בזו, גם לא באלכסון. המספרים בצד ובתחתית אומרים כמה תאי ספינה יש בשורה ובעמודה. לחיצה: ספינה, אחר כך מים, אחר כך ריק.');
    var N=5,i,j,P3=[],P2=[],P1=[];
    function mk(cs){var m=0,rc=[0,0,0,0,0],cc=[0,0,0,0,0],d=0;cs.forEach(function(q){m|=1<<q;rc[q/5|0]++;cc[q%5]++;});
      for(var q=0;q<25;q++){var r=q/5|0,c=q%5;for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){var rr=r+dr,c2=c+dc;if(rr>=0&&rr<5&&c2>=0&&c2<5&&(m&(1<<(rr*5+c2)))){d|=1<<q;}}}
      return {m:m,d:d,rc:rc,cc:cc,cs:cs};}
    for(i=0;i<5;i++)for(j=0;j<5;j++){var q=i*5+j;P1.push(mk([q]));
      if(j<=2)P3.push(mk([q,q+1,q+2]));if(i<=2)P3.push(mk([q,q+5,q+10]));
      if(j<=3)P2.push(mk([q,q+1]));if(i<=3)P2.push(mk([q,q+5]));}
    function fits(a,rt,ct){for(var k=0;k<5;k++)if(a[0][k]>rt[k]||a[1][k]>ct[k])return false;return true;}
    function count(rt,ct,gS,gW){var n=0,s3,s2,a,b,c,d,k;
      var acc=[[0,0,0,0,0],[0,0,0,0,0]];
      function add(x,sg){for(var k=0;k<5;k++){acc[0][k]+=sg*x.rc[k];acc[1][k]+=sg*x.cc[k];}}
      for(var x=0;x<P3.length&&n<2;x++){a=P3[x];if(a.m&gW)continue;add(a,1);
        if(fits(acc,rt,ct))for(var y=0;y<P2.length&&n<2;y++){b=P2[y];if((b.m&gW)||(b.m&a.d))continue;add(b,1);
          if(fits(acc,rt,ct))for(var z=0;z<25&&n<2;z++){c=P1[z];if((c.m&gW)||(c.m&(a.d|b.d)))continue;add(c,1);
            if(fits(acc,rt,ct))for(var w=z+1;w<25;w++){d=P1[w];if((d.m&gW)||(d.m&(a.d|b.d|c.d)))continue;
              var all=a.m|b.m|c.m|d.m;if((all&gS)!==gS)continue;
              var ok=true;add(d,1);for(k=0;k<5;k++)if(acc[0][k]!==rt[k]||acc[1][k]!==ct[k])ok=false;add(d,-1);
              if(ok)n++;}
            add(c,-1);}
          add(b,-1);}
        add(a,-1);}
      return n;}
    var solM=0,rt,ct,gS=0,gW=0,tries=0,ok=false;
    while(!ok&&tries<60){tries++;
      var pick=[],blocked=0;
      var lst=[P3,P2,P1,P1];
      for(var l=0;l<4;l++){var cand=lst[l].filter(function(p){return !(p.m&blocked)&&!(p.m&0);});
        cand=cand.filter(function(p){return pick.every(function(o){return !(p.m&o.d);});});
        if(!cand.length)break;pick.push(cand[ri(0,cand.length-1)]);blocked|=pick[pick.length-1].m;}
      if(pick.length<4)continue;
      rt=[0,0,0,0,0];ct=[0,0,0,0,0];solM=0;
      pick.forEach(function(p){solM|=p.m;for(var k=0;k<5;k++){rt[k]+=p.rc[k];ct[k]+=p.cc[k];}});
      gS=0;gW=0;var hints=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]),hp=0;
      while(count(rt,ct,gS,gW)>1&&hp<25){var hc=hints[hp++];if(solM&(1<<hc)){if(Math.random()<.5)gS|=1<<hc;else continue;}else gW|=1<<hc;}
      if(count(rt,ct,gS,gW)===1&&hp<=7)ok=true;}
    if(!ok){/* גיבוי: פריסה קבועה עם רמזים מלאים */
      solM=(1<<0)|(1<<1)|(1<<2)|(1<<10)|(1<<11)|(1<<24)|(1<<19);rt=[0,0,0,0,0];ct=[0,0,0,0,0];
      for(i=0;i<25;i++)if(solM&(1<<i)){rt[i/5|0]++;ct[i%5]++;}gS=solM;gW=0;}
    var st=[];for(i=0;i<25;i++){st.push((gS&(1<<i))?1:((gW&(1<<i))?2:0));}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,48px) 30px;grid-template-rows:repeat(5,48px) 30px;gap:3px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    var cells=[],rl=[],cl=[];
    for(i=0;i<5;i++){for(j=0;j<5;j++)(function(q){var b=el('button',BTN+'width:48px;height:48px;font-size:24px;color:#fff',null,grid);cells[q]=b;
        b.onclick=function(){if(g.dead||(gS&(1<<q))||(gW&(1<<q)))return;st[q]=(st[q]+1)%3;snd(st[q]===1?500:(st[q]===2?260:340),0,.06,'triangle');draw();};})(i*5+j);
      rl[i]=el('div','font-size:18px;font-weight:bold;line-height:48px;text-align:center;color:#ffe9b0',null,grid);}
    for(j=0;j<5;j++)cl[j]=el('div','font-size:18px;font-weight:bold;line-height:30px;text-align:center;color:#ffe9b0',null,grid);
    function draw(){var rc=[0,0,0,0,0],cc=[0,0,0,0,0],q,k,m=0;
      for(q=0;q<25;q++){var b=cells[q],s=st[q];b.textContent=s===1?'🚢':(s===2?'≈':'');
        b.style.background=s===1?'rgba(90,170,255,.4)':(s===2?'rgba(255,255,255,.04)':'rgba(255,255,255,.1)');
        b.style.color=s===2?'#9bd':'#fff';if((gS|gW)&(1<<q))b.style.borderColor='#ffd65a';
        if(s===1){rc[q/5|0]++;cc[q%5]++;m|=1<<q;}}
      for(k=0;k<5;k++){rl[k].textContent=rt[k];rl[k].style.color=rc[k]===rt[k]?'#8f8':(rc[k]>rt[k]?'#f66':'#ffe9b0');
        cl[k].textContent=ct[k];cl[k].style.color=cc[k]===ct[k]?'#8f8':(cc[k]>ct[k]?'#f66':'#ffe9b0');}
      if(m===solM&&!g.dead){C.sfx('ok');info.textContent='כל הצי נמצא!';g.later(function(){g.win('הצי באמבט נמצא.');},450);}
      else info.textContent='ספינות שסומנו: '+(function(){var n=0;for(var z=0;z<25;z++)if(st[z]===1)n++;return n;})()+' מתוך 7 תאים.';}
    draw();
    g.solve=function(){for(var q=0;q<25;q++)st[q]=(solM&(1<<q))?1:((gW&(1<<q))?2:0);draw();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8),brass=sm(0xd4a640,.3,.8);
  /* חדר הילדים: מנוף בנייה צעצוע עם קרס מתנדנד */
  try{var cn=gp(CNX,0,CNZ,-PI/2),arm,line,load,cnb=0,yel=sm(0xf0c020,.55),red=sm(0xd8283a,.6);
    ad(cn,gB,sm(0x333333,.7),.5,.06,.4,0,.03,0);
    ad(cn,gB,yel,.07,.9,.07,0,.51,0);ad(cn,gB,red,.1,.06,.1,0,.96,0);
    ad(cn,gB,yel,.14,.12,.12,0,.12,.12);
    arm=new T.Group();cn.add(arm);arm.position.set(0,1.02,0);
    ad(arm,gB,yel,.08,.05,.7,0,0,.15);ad(arm,gB,sm(0x666666,.5),.1,.1,.1,0,-.02,-.2);
    ad(arm,gB,sm(0x3a3a3a,.6),.05,.05,.12,0,.08,.36).rotation.x=0;
    line=ad(arm,gC,sm(0x222222,.8),.004,1,.004,0,-.2,.46);
    load=new T.Group();arm.add(load);load.position.set(0,-.4,.46);
    ad(load,gB,sm(0x8a5a2a,.8),.12,.12,.12,0,-.08,0);ad(load,gT,brass,.03,.03,.03,0,.01,0);
    anims.push(function(t){if(!near(CNX,CNZ,7))return;cnb=Math.max(0,cnb-.01);var sp=.45+cnb*1.6;
      arm.rotation.y=Math.sin(t*sp)*.8;var L=.4+(Math.sin(t*sp*1.3)*.5+.5)*.35;
      line.scale.y=L;line.position.y=-.04-L/2;load.position.y=-.04-L;load.rotation.y=Math.sin(t*3)*.1*(1+cnb*3);});
    item('f96_toycrane',CNX,.6,CNZ,.5,['מנוף בנייה צעצוע 🏗️ עם קרס וארגז. הזרוע מסתובבת לאט והארגז מתנדנד.','המנוף מרים ארגז, מוריד אותו, מרים שוב. עבודה יציבה בלי הפסקת קפה.','הוא מתעקש לבנות מגדל נרות. עד עכשיו יצא רק מגדל קוביות.'],function(){cnb=1;[420,520,620].forEach(function(q,i){setTimeout(function(){snd(q,0,.07,'square');},i*90);});});
    F('toycrane','f2_nurs');}catch(e){}
  /* האמבטיה: תנין גומי עם לסת שנפתחת */
  try{var cc=gp(CCX,0,CCZ,.5),jaw,tail,ccb=0,grn=sm(0x4aa040,.6),grn2=sm(0x8fd070,.6);
    ad(cc,gC,sm(0x3a8ad8,.5),.4,.015,.4,0,.008,0);
    ad(cc,gS,grn,.26,.07,.1,0,.09,0);ad(cc,gS,grn2,.2,.03,.08,0,.06,0);
    tail=new T.Group();cc.add(tail);tail.position.set(-.24,.09,0);
    ad(tail,gK,grn,.06,.22,.06,-.1,0,0).rotation.z=PI/2;
    ad(cc,gB,grn,.16,.045,.09,.3,.1,0);
    jaw=new T.Group();cc.add(jaw);jaw.position.set(.24,.075,0);
    ad(jaw,gB,grn2,.15,.025,.08,.07,0,0);
    for(var tt=0;tt<3;tt++)ad(jaw,gK,sm(0xffffff,.5),.008,.02,.008,.03+tt*.04,.02,.03*(tt%2?1:-1));
    ad(cc,gS,sm(0xffffff,.4),.02,.02,.02,.31,.14,.04);ad(cc,gS,sm(0xffffff,.4),.02,.02,.02,.31,.14,-.04);
    ad(cc,gS,sm(0x111111,.4),.01,.01,.01,.325,.14,.04);ad(cc,gS,sm(0x111111,.4),.01,.01,.01,.325,.14,-.04);
    for(var cl2=0;cl2<4;cl2++)ad(cc,gC,grn,.025,.04,.025,(cl2<2?.12:-.12),.03,(cl2%2?.09:-.09));
    anims.push(function(t){if(!near(CCX,CCZ,7))return;ccb=Math.max(0,ccb-.01);var sn=Math.max(0,Math.sin(t*1.5));sn=sn*sn*sn;
      jaw.rotation.z=-(sn*.5+ccb*Math.abs(Math.sin(t*9))*.5);tail.rotation.y=Math.sin(t*2)*.25;});
    item('f96_croc',CCX,.12,CCZ,.4,['תנין גומי 🐊 על מחצלת הרחצה. הלסת נפתחת מדי פעם, אבל השיניים מצוירות.','צ׳אפ! הוא תפס סבון. הסבון ניצח.','התנין מבטיח לא לאכול אף אחד מהברווזים. כמעט מבטיח.'],function(){ccb=1;[200,150].forEach(function(q,i){setTimeout(function(){snd(q,0,.1,'square');},i*130);});});
    F('croc','f2_bath');}catch(e){}
  /* הספרייה: מצפן פליז גדול על מעמד, המחט מתנדנדת */
  try{var cp=gp(CPX,0,CPZ,2.2),nd,cps=0;
    ad(cp,gC,wood,.12,.04,.12,0,.02,0);ad(cp,gC,wood,.03,.8,.03,0,.42,0);
    var cf=new T.Group();cp.add(cf);cf.position.set(0,.88,0);cf.rotation.x=-.9;
    ad(cf,gC,brass,.2,.04,.2,0,0,0);ad(cf,gC,sm(0xf4f0e0,.8),.17,.01,.17,0,.024,0);
    ad(cf,gT,brass,.19,.19,.19,0,.03,0).rotation.x=PI/2;
    for(var tk=0;tk<4;tk++){var ta=tk*PI/2;ad(cf,gB,sm(0x222222,.6),.008,.004,.025,Math.sin(ta)*.14,.03,Math.cos(ta)*.14).rotation.y=ta;}
    nd=new T.Group();cf.add(nd);nd.position.set(0,.04,0);
    ad(nd,gK,sm(0xd8283a,.5),.02,.1,.02,0,0,.05).rotation.x=PI/2;ad(nd,gK,sm(0xf4f4f4,.5),.02,.1,.02,0,0,-.05).rotation.x=-PI/2;
    ad(nd,gS,brass,.014,.014,.014,0,.01,0);
    anims.push(function(t){if(!near(CPX,CPZ,7))return;cps=Math.max(0,cps-.008);nd.rotation.y=Math.sin(t*.9)*.12+cps*Math.sin(t*12)*2.5;});
    item('f96_compass',CPX,.88,CPZ,.4,['מצפן פליז 🧭 על מעמד. המחט האדומה מתנדנדת ומוצאת את הצפון, ואחר כך מתחרטת.','היא שוב סובבה את עצמה. מי אמר שבספרייה לא מתיישרים?','המצפן יודע איפה הצפון. את המדף הנכון הוא עוד לא מצא.'],function(){cps=1;snd(1100,1400,.07,'sine');});
    F('compass','f2_lib');}catch(e){}
  /* גלריית האבות: תלת אופן צעצוע עם גלגל מסתובב ופעמון */
  try{var tr=gp(TRX,0,TRZ,.25),fw,fsp=0,rd=sm(0xd8283a,.5),bl=sm(0x2a62c8,.5);
    fw=new T.Group();tr.add(fw);fw.position.set(0,.2,.3);
    ad(fw,gT,sm(0x222222,.8),.2,.2,.2,0,0,0).rotation.y=PI/2;ad(fw,gB,metal,.008,.4,.008,0,0,0);ad(fw,gB,metal,.008,.008,.4,0,0,0);
    ad(fw,gS,rd,.03,.03,.03,0,0,0);
    ad(tr,gB,rd,.05,.4,.05,0,.38,.3).rotation.x=.3;
    ad(tr,gB,rd,.05,.05,.6,0,.3,.05);
    ad(tr,gB,bl,.2,.04,.16,0,.5,-.2);
    ad(tr,gB,bl,.4,.03,.03,0,.58,.38);ad(tr,gS,brass,.035,.035,.035,.18,.62,.38);ad(tr,gS,sm(0x111111,.6),.025,.025,.025,-.2,.58,.38);
    for(var rw=-1;rw<=1;rw+=2){ad(tr,gT,sm(0x222222,.8),.14,.14,.14,rw*.2,.14,-.3).rotation.y=PI/2;ad(tr,gC,metal,.01,.28,.01,rw*.2,.14,-.3).rotation.z=PI/2;ad(tr,gB,rd,.02,.02,.02,rw*.1,.14,-.3);}
    ad(tr,gB,rd,.4,.025,.025,0,.14,-.3);
    anims.push(function(t){if(!near(TRX,TRZ,7))return;fsp=Math.max(0,fsp-.008);fw.rotation.x=t*(.6+fsp*14);});
    item('f96_trike',TRX,.35,TRZ,.5,['תלת אופן צעצוע 🚲 אדום עם פעמון. הגלגל הקדמי מסתובב לבד, כאילו מישהו מדווש מבפנים.','קלינג קלינג! הפעמון צלצל. אף אחד לא זז, והתלת אופן כבר מחכה לתור הבא.','הוא נראה קטן, אבל הוא ניצח את כל המירוצים במסדרון.'],function(){fsp=1;snd(1800,2200,.1,'sine');setTimeout(function(){snd(1800,2200,.1,'sine');},260);});
    F("trike","f2_hall");}catch(e){}
});
