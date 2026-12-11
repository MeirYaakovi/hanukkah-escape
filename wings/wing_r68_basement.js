addWing('r68_basement',function(C){
  /* ריצה 68: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r68force=true כופה) וארבעה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r68_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r68_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r68:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r68=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r68=1;return h;}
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
      if(old&&!old.isR14&&!C.r68force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r68games=C.r68games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הדוד: "שדה הגחלים" - שדה מוקשים 5x5 עם דגלים */
  try{variant('b_boiler','coalfield',function(box,g){
    head(box,'🔥 שדה הגחלים','מתחת לחלק מהאריחים מסתתרות גחלים לוהטות. כל מספר מראה כמה גחלים יש בשמונת האריחים שסביבו. חשפו את כל האריחים הבטוחים. מצב דגל מסמן גחל. האריח הראשון תמיד בטוח.');
    var N=5,MN=5,mine,rev,flag,cnt,first,over,i,mode=0;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,54px);gap:4px;justify-content:center;direction:ltr;margin:6px auto',null,box);
    var ctl=el('div','display:flex;justify-content:center;gap:10px;margin-top:8px',null,box);
    var mb=el('button',BTN+'padding:0 14px','👆 חשיפה',ctl),rb=el('button',BTN+'padding:0 14px','🔄 לוח חדש',ctl);
    var cells=[],NC=['','#6ab0ff','#6adf80','#ff8a70','#c08aff','#ffd060','#60e0d0','#fff','#aaa'];
    function nb(c){var r=c/N|0,q=c%N,o=[];for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var y=r+a,x=q+b;if(y>=0&&y<N&&x>=0&&x<N)o.push(y*N+x);}return o;}
    function fresh(){mine=[];rev=[];flag=[];cnt=[];first=true;over=false;for(i=0;i<N*N;i++){mine.push(0);rev.push(0);flag.push(0);}info.textContent='';draw();}
    function plant(safe){var ok=[];for(var c=0;c<N*N;c++)if(c!==safe)ok.push(c);ok=shuf(ok);for(var k=0;k<MN;k++)mine[ok[k]]=1;
      for(var c2=0;c2<N*N;c2++)cnt[c2]=nb(c2).filter(function(x){return mine[x];}).length;}
    function draw(){
      for(var c=0;c<N*N;c++){var b=cells[c],t=rev[c]?(mine[c]?'💥':(cnt[c]?String(cnt[c]):'')):(flag[c]?'🚩':'');
        b.textContent=t;b.style.background=rev[c]?(mine[c]?'#7a2418':'#2a2118'):'rgba(255,255,255,.14)';b.style.color=NC[cnt[c]||0]||'#fff';}}
    for(i=0;i<25;i++)(function(c){var b=el('button',BTN+'width:54px;height:54px;font-size:22px;font-weight:bold;padding:0',null,grid);cells.push(b);b.onclick=function(){tap(c);};})(i);
    function flood(c){if(rev[c]||flag[c])return;rev[c]=1;if(!cnt[c])nb(c).forEach(flood);}
    function tap(c){if(g.dead||g.won||over)return;
      if(mode){if(!rev[c]){flag[c]=flag[c]?0:1;C.sfx('pick');draw();}return;}
      if(rev[c]||flag[c])return;
      if(first){first=false;plant(c);}
      if(mine[c]){over=true;for(var k=0;k<N*N;k++)if(mine[k])rev[k]=1;draw();C.sfx('bad');info.textContent='בום! הגחל התפוצץ. לוח חדש מוכן.';g.later(fresh,1600);return;}
      flood(c);C.sfx('pick');blip(300+(cnt[c]||0)*60,0,.06);draw();
      var left=0;for(var k2=0;k2<N*N;k2++)if(!rev[k2]&&!mine[k2])left++;
      if(!left){info.textContent='כל האריחים הבטוחים נחשפו!';C.sfx('ok');g.later(function(){g.win('שדה הגחלים נוקה. הדוד נרגע.');},500);}}
    mb.onclick=function(){mode=mode?0:1;mb.textContent=mode?'🚩 דגל':'👆 חשיפה';};
    rb.onclick=function(){if(!g.won){clearTimeout(0);fresh();}};
    fresh();
    g.solve=function(){g.win('שדה הגחלים נוקה. הדוד נרגע.');};
  });}catch(e){ERR('coalfield',e);}

  /* היקב: "חביות בסדר" - פוטושיקי 4x4 */
  try{variant('b_cellar','casksorder',function(box,g){
    head(box,'🛢️ חביות בסדר','מלאו את הלוח במספרים 1 עד 4 כך שבכל שורה ובכל עמודה כל מספר מופיע פעם אחת. בין משבצות סמוכות יש סימני גדול וקטן: הקודקוד החד של הסימן מצביע על המספר הקטן יותר.');
    var N=4,sol,rel,giv,val,selc=-1,i,j;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(7,auto);justify-content:center;align-items:center;direction:ltr;margin:6px auto;width:fit-content',null,box);
    var pad=el('div','display:flex;justify-content:center;gap:8px;margin-top:10px;direction:ltr',null,box);
    function latin(){var p=[[1,2,3,4],[2,3,4,1],[3,4,1,2],[4,1,2,3]];var rows=shuf([0,1,2,3]),cols=shuf([0,1,2,3]),sy=shuf([1,2,3,4]);
      return rows.map(function(r){return cols.map(function(c){return sy[p[r][c]-1];});});}
    /* רשימת קשרים: [תא,תא] כאשר הראשון קטן מהשני */
    function count(rl,gv,lim){var a=[],n=0;for(var k=0;k<16;k++)a.push(gv[k]||0);
      function ok(k,v){var r=k/4|0,c=k%4;for(var x=0;x<4;x++){if(x<c&&a[r*4+x]===v)return false;if(x<r&&a[x*4+c]===v)return false;}
        for(var q=0;q<rl.length;q++){var s=rl[q][0],b=rl[q][1];if(s===k&&b<k&&a[b]&&!(v<a[b]))return false;if(b===k&&s<k&&a[s]&&!(a[s]<v))return false;}return true;}
      function go(k){if(n>=lim)return;if(k===16){n++;return;}if(gv[k]){if(ok(k,gv[k]))go(k+1);return;}
        for(var v=1;v<=4;v++){if(ok(k,v)){a[k]=v;go(k+1);a[k]=0;}}}
      for(var z=0;z<16;z++)if(gv[z]){var t=gv[z];gv[z]=0;if(!ok(z,t)){return 0;}gv[z]=t;}
      go(0);return n;}
    function make(){sol=latin();var all=[];for(i=0;i<4;i++)for(j=0;j<4;j++){if(j<3)all.push(sol[i][j]<sol[i][j+1]?[i*4+j,i*4+j+1]:[i*4+j+1,i*4+j]);if(i<3)all.push(sol[i][j]<sol[i+1][j]?[i*4+j,i*4+j+4]:[i*4+j+4,i*4+j]);}
      giv=[];for(i=0;i<16;i++)giv.push(0);rel=all;
      shuf(all.map(function(_,k){return k;})).forEach(function(k){var t=rel.filter(function(_,q){return q!==k;});if(count(t,giv.slice(),2)===1)rel=t;});
      if(rel.length>9)return make();
      var cl=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,1);cl.forEach(function(k){giv[k]=sol[k/4|0][k%4];});}
    function has(a,b){for(var q=0;q<rel.length;q++){if(rel[q][0]===a&&rel[q][1]===b)return 1;if(rel[q][0]===b&&rel[q][1]===a)return -1;}return 0;}
    function dup(k){var v=val[k];if(!v)return false;var r=k/4|0,c=k%4;for(var x=0;x<4;x++){if(x!==c&&val[r*4+x]===v)return true;if(x!==r&&val[x*4+c]===v)return true;}return false;}
    function bad(k){if(dup(k))return true;var v=val[k];if(!v)return false;var nbs=[[k-4,k>3],[k+4,k<12],[k-1,k%4>0],[k+1,k%4<3]];
      for(var q=0;q<4;q++){if(!nbs[q][1])continue;var o=nbs[q][0],h=has(k,o);if(!h||!val[o])continue;if(h>0&&!(v<val[o]))return true;if(h<0&&!(v>val[o]))return true;}return false;}
    function sign(a,b,vert){var h=has(a,b);var d=el('div','width:'+(vert?'54px':'24px')+';height:'+(vert?'24px':'54px')+';display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffd9a0;font-weight:bold',null,grid);
      if(h){var s=el('div','display:block;line-height:1;transform:'+(vert?'rotate(90deg)':'none'),h>0?'<':'>',d);}}
    function draw(){grid.textContent='';
      for(var r=0;r<7;r++)for(var c=0;c<7;c++){
        if(r%2===0&&c%2===0){var k=(r/2)*4+c/2,b=el('button',BTN+'width:54px;height:54px;padding:0;font-size:24px;font-weight:bold;border-color:'+(selc===k?'#ffe9b0':bad(k)?'#ff6a5a':'rgba(255,255,255,.25)')+';background:'+(giv[k]?'rgba(255,200,100,.25)':'rgba(255,255,255,.1)'),val[k]?String(val[k]):'',grid);
          (function(k){b.onclick=function(){if(g.dead||g.won||giv[k])return;selc=selc===k?-1:k;C.sfx('pick');draw();};})(k);}
        else if(r%2===0)sign((r/2)*4+(c-1)/2,(r/2)*4+(c+1)/2,false);
        else if(c%2===0)sign((r-1)/2*4+c/2,(r+1)/2*4+c/2,true);
        else el('div','width:24px;height:24px',null,grid);}
      }
    function check(){for(var k=0;k<16;k++)if(!val[k]||bad(k))return;info.textContent='הלוח שלם!';C.sfx('ok');g.later(function(){g.win('החביות סודרו. המנעול נפתח.');},500);}
    [1,2,3,4,0].forEach(function(n){var b=el('button',BTN+'width:56px;height:52px;font-size:22px;font-weight:bold',n?String(n):'⌫',pad);
      b.onclick=function(){if(g.dead||g.won||selc<0)return;val[selc]=n;C.sfx('pick');draw();check();};});
    make();val=giv.slice();draw();
    g.solve=function(){g.win('החביות סודרו. המנעול נפתח.');};
  });}catch(e){ERR('casksorder',e);}

  /* ===== חפצים ===== */
  /* הכביסה: קיפוד קטן שמתגלגל לכדור */
  try{var hx=-8.6,hz=35.2,hg=gp(hx,0,hz,.5),hb=new T.Group(),curl=0,curlT=0,hm=sm(0x6a4a2a,.95),sp=sm(0x3a2a18,.9);
    hg.add(hb);
    ad(hb,gS,hm,.17,.11,.12,0,.11,0);
    ad(hb,gS,sm(0xd8b890,.8),.07,.05,.05,.15,.08,0);
    ad(hb,gS,sm(0x111111,.4),.014,.014,.014,.22,.08,0);
    ad(hb,gS,sm(0x111111,.4),.012,.012,.012,.16,.12,.035);ad(hb,gS,sm(0x111111,.4),.012,.012,.012,.16,.12,-.035);
    var gK=new T.ConeGeometry(.018,.07,5);
    for(var qi=0;qi<22;qi++){var qa=qi*2.4,qr=(qi%5)*.03;var sk=new T.Mesh(gK,sp);sk.position.set(-.12+(qi%7)*.035,.17+(qi%3)*.02,Math.sin(qa)*.075);sk.rotation.z=.9-(qi%7)*.2;sk.rotation.x=Math.sin(qa)*.8;hb.add(sk);}
    hg.scale.setScalar(2.2);hg.userData.r68=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;curl+=(curlT-curl)*.12;if(curlT>0&&curl>.97)curlT=0;hb.scale.set(1-curl*.35,1+curl*.25,1+curl*.2);hb.rotation.z=curl*.5;});
    ihit('b68_hedgehog',hx,.15,hz,.5);
    C.items['b68_hedgehog']=function(){curlT=1;say('b68_hedgehog',['קיפוד קטן 🦔. הוא התקפל לכדור קוצני. לא מלטפים.','הוא פותח עין אחת, בודק שהכול בסדר, וחוזר לישון.','הקיפוד מחפש תפוחים. כאן יש רק כביסה.']);C.sfx('pick');};
    F('obj_hedgehog','b_laundry');}catch(e){ERR('hedgehog',e);}
  /* היקב: צפרדע קופצת */
  try{var fx=-6.9,fz=23.6,fg=gp(fx,0,fz,PI/2),fh=0,fm=sm(0x4a9a3a,.5),fb=new T.Group();
    fg.add(fb);
    ad(fb,gS,fm,.09,.055,.065,0,.07,0);ad(fb,gS,sm(0xd8e8a0,.6),.06,.03,.05,.015,.05,0);
    ad(fb,gS,fm,.03,.03,.03,.06,.12,.04);ad(fb,gS,fm,.03,.03,.03,.06,.12,-.04);
    ad(fb,gS,sm(0x111111,.3),.012,.012,.012,.08,.125,.045);ad(fb,gS,sm(0x111111,.3),.012,.012,.012,.08,.125,-.045);
    ad(fb,gS,fm,.07,.02,.025,-.05,.03,.07);ad(fb,gS,fm,.07,.02,.025,-.05,.03,-.07);
    fg.scale.setScalar(2.4);fg.userData.r68=1;
    var jt=-1,hop=0;
    anims.push(function(t){if(!inRoom('b_cellar'))return;if(jt<0&&(hop||Math.sin(t*.8)>.995)){jt=t;hop=0;}
      if(jt>=0){var u=(t-jt)/.7;if(u>=1){jt=-1;fb.position.y=0;fb.rotation.z=0;return;}fb.position.y=Math.sin(u*PI)*.18;fb.rotation.z=-Math.sin(u*PI)*.4;}});
    ihit('b68_frog',fx,.12,fz,.5);
    C.items['b68_frog']=function(){hop=1;say('b68_frog',['צפרדע ירוקה 🐸. קוואק? לא. רביט. זה הצליל שלה.','היא קפצה, נחתה, ועשתה פרצוף של "לא קרה כלום".','אין לה נסיכה. היא מחכה בעיקר לזבוב.']);C.sfx('pick');try{blip(220,330,.1);}catch(e){}};
    F('obj_frog','b_cellar');}catch(e){ERR('frog',e);}
  /* הדוד: מנורת לבה */
  try{var lx=1.6,lz=26.4,lg=gp(lx,0,lz,0),lon=1,lmat=new T.MeshStandardMaterial({color:0xff5030,roughness:.4,emissive:0xff3010,emissiveIntensity:.9}),bl=[];
    ad(lg,gC,sm(0x6a4a2a,.8),.19,.22,.19,0,.22,0);
    ad(lg,gC,sm(0xb8902a,.4,.8),.1,.04,.1,0,.46,0);
    ad(lg,gC,new T.MeshStandardMaterial({color:0xff8040,transparent:true,opacity:.5,roughness:.2,emissive:0xff4010,emissiveIntensity:.5}),.065,.19,.065,0,.68,0);
    ad(lg,gC,sm(0xb8902a,.4,.8),.04,.03,.04,0,.9,0);
    for(var bi=0;bi<3;bi++)bl.push(ad(lg,gS,lmat,.045,.055,.045,0,.55,0));
    lg.userData.r68=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;for(var k=0;k<3;k++){var u=(Math.sin(t*.5+k*2.1)+1)/2;bl[k].position.y=(.5+u*.3);bl[k].position.x=Math.sin(t*.3+k)*.02;bl[k].scale.set(.045+u*.01,.055+(1-u)*.02,.045);}lmat.emissiveIntensity=lon?.7+.3*Math.sin(t*1.3):.05;});
    ihit('b68_lavalamp',lx,.55,lz,.5);
    C.items['b68_lavalamp']=function(){lon=lon?0:1;say('b68_lavalamp',['מנורת לבה 🌋. הנוזל הכתום מתרומם לאט, כמו סבלנות.','כיבית אותה. רגע, אולי היא נראית טוב יותר דולקת.','הכדורים עולים ויורדים מאז שנות השבעים. אין להם מנוחה.']);C.sfx('pick');};
    F('obj_lavalamp','b_boiler');}catch(e){ERR('lavalamp',e);}
  /* החדר הסודי: גיטרה נשענת על הקיר */
  try{var gx=5.55,gz=35.1,gg=gp(gx,0,gz,PI/2),gb=new T.Group(),vib=0,str=[];
    gg.add(gb);gb.rotation.x=-.2;
    var gw=sm(0xb0702a,.6),gdk=sm(0x2a1a0c,.8);
    ad(gb,gS,gw,.2,.26,.07,0,.28,0);ad(gb,gS,gw,.16,.2,.07,0,.55,0);
    ad(gb,gC,gdk,.06,.012,.06,0,.38,.0).rotation.x=PI/2;
    ad(gb,gB,gdk,.04,.55,.03,0,.95,0);ad(gb,gB,gdk,.06,.1,.03,0,1.27,0);
    for(var si=0;si<3;si++){var s=ad(gb,gB,sm(0xdddddd,.3,.8),.004,1.0,.004,-.012+si*.012,.75,.04);str.push(s);}
    gg.userData.r68=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;vib*=.96;for(var k=0;k<3;k++)str[k].position.x=-.012+k*.012+Math.sin(t*60+k)*vib*.004;});
    ihit('b68_guitar',gx,.6,gz,.55);
    C.items['b68_guitar']=function(){vib=1;say('b68_guitar',['גיטרה עתיקה 🎸. שלוש מיתרים בלבד, אבל נשמעת כמו שלושים.','פלינק. היא לא מכוונת, אבל יש בה אופי.','מישהו השאיר אותה כאן אחרי הופעה שלא נגמרה.']);C.sfx('pick');try{blip(196,247,.18);}catch(e){}};
    F('obj_guitar','b_secret');}catch(e){ERR('guitar',e);}
  }catch(e){console.error('r68_basement',e);}
});
