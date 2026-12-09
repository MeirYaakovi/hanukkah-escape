addWing('r9_basement', function(C){
  /* ריצה 9: מרתף. שני משחקי חדר חדשים וחמישה חפצים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];
  function F(s){C.feats.push('r9:basement:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק חדש שמתחלף אקראית עם המשחק הקיים בחדר (C.r9force=true כופה את החדש) */
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      if(old&&!C.r9force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    nf.isR9=true;C.roomGames[id]=nf;F('game-'+slug);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הדוודים: משחק הפחם (ניים). מי שלוקח את הפחם האחרון מנצח */
  variant('b_boiler','coal',function(box,g){
    head(box,'🔥 פחם לדוד','בערימה 15 גושי פחם. כל תור לוקחים 1 עד 3 גושים, ואז הדוודן לוקח. מי שלוקח את הגוש האחרון מנצח. תתכננו מראש!');
    var left=15,busy=false;
    var info=el('div','text-align:center;font-size:20px;margin:8px 0;color:#ffd9a0;direction:ltr;min-height:56px;line-height:1.3',null,box);
    var msg=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center',null,box),bt=[];
    function draw(){info.textContent=left>0?('⚫'.repeat(left)):'';}
    function take(n){if(g.dead||busy||n>left)return;left-=n;C.sfx('pick');draw();
      if(left===0){g.win('לקחתם את הגוש האחרון והדוד בער.');return;}
      busy=true;var r=left%4,m=r===0?1+Math.floor(Math.random()*Math.min(3,left)):r;
      setTimeout(function(){if(g.dead)return;left-=m;msg.textContent='הדוודן לקח '+m;draw();busy=false;
        if(left===0){msg.textContent='הדוודן לקח את האחרון. מתחילים מחדש.';C.sfx('bad');left=15;draw();}},g.fast?0:450);}
    [1,2,3].forEach(function(n){var b=el('button',BTN+'width:80px;font-size:16px','קחו '+n,row);bt.push(b);b.onclick=function(){take(n);};});
    draw();
    g.solve=function(){g.fast=true;var guard=0;while(left>0&&!g.dead&&guard++<40){busy=false;var r=left%4;take(r===0?1:r);}};
  });
  /* מסדרון: סודוקו קטן 4x4 */
  variant('basement_hall','sudoku',function(box,g){
    head(box,'🧩 אריחי הקטקומבות','בכל שורה, בכל עמודה ובכל ריבוע של 2×2 צריכים להופיע ארבעת הסמלים פעם אחת בדיוק. לחצו על משבצת ריקה כדי להחליף סמל.');
    var S=['🕎','⭐','🪔','🍩'],base=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]],sym=shuf([0,1,2,3]);
    var rb=shuf([0,1]),rr=[shuf([0,1]),shuf([0,1])],cs=shuf([0,1]),cc=[shuf([0,1]),shuf([0,1])];
    var rows=[],cols=[],r,c;for(r=0;r<4;r++)rows.push(rb[r>>1]*2+rr[r>>1][r&1]);for(c=0;c<4;c++)cols.push(cs[c>>1]*2+cc[c>>1][c&1]);
    var sol=[];for(r=0;r<4;r++){sol.push([]);for(c=0;c<4;c++)sol[r].push(sym[base[rows[r]][cols[c]]]);}
    var fixed=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,8),cur=[],btn=[];
    for(r=0;r<16;r++)cur.push(fixed.indexOf(r)>=0?sol[r>>2][r&3]:-1);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:5px;justify-content:center;direction:ltr',null,box);
    function ok(){var i,j,k,s;for(i=0;i<4;i++){s={};for(j=0;j<4;j++)s[cur[i*4+j]]=1;if(Object.keys(s).length<4||s[-1])return false;s={};for(j=0;j<4;j++)s[cur[j*4+i]]=1;if(Object.keys(s).length<4)return false;}
      for(i=0;i<4;i++){s={};var br=(i>>1)*2,bc=(i&1)*2;for(j=0;j<2;j++)for(k=0;k<2;k++)s[cur[(br+j)*4+bc+k]]=1;if(Object.keys(s).length<4)return false;}return true;}
    function draw(){cur.forEach(function(v,i){btn[i].textContent=v<0?'':S[v];});}
    for(var i=0;i<16;i++)(function(i){var fx=fixed.indexOf(i)>=0;var b=el('button',BTN+'width:58px;height:58px;font-size:26px;'+(fx?'background:rgba(255,200,60,.28)':'')+((i&3)===1?';margin-right:6px':'')+(((i>>2)===1)?';margin-bottom:6px':''),null,grid);btn.push(b);
      b.onclick=function(){if(g.dead||fx)return;cur[i]=cur[i]>=3?-1:cur[i]+1;C.sfx('pick');draw();if(ok())setTimeout(function(){g.win('כל האריחים במקומם. הקיר נפתח.');},250);};})(i);
    draw();
    g.solve=function(){for(var i=0;i<16;i++)cur[i]=sol[i>>2][i&3];draw();setTimeout(function(){if(!g.won&&ok())g.win('כל האריחים במקומם.');},0);};
  });

  /* ===== חפצים ===== */
  /* מחסן: קופסת קפיץ עם בובה קופצת */
  try{var h1=gp(8.2,0,22.4,0),jp=0;
    ad(h1,gB,sm(0x2f5fa8,.7),.5,.4,.5,0,.2,0);ad(h1,gB,sm(0xf0c040,.5,.3),.52,.04,.52,0,.41,0);ad(h1,gB,sm(0xf0c040,.5,.3),.04,.4,.52,.0,.2,0);
    var clown=new T.Group();clown.position.set(0,.4,0);h1.add(clown);
    ad(clown,gC,sm(0xc03030,.6),.03,.15,.03,0,.1,0);ad(clown,gS,sm(0xf0d0a8,.7),.1,.1,.1,0,.3,0);ad(clown,gC,sm(0x2f9f4f,.6),.07,.08,.07,0,.42,0);ad(clown,gS,sm(0xc03030,.5),.025,.025,.025,0,.3,.09);
    var lid=ad(h1,gB,sm(0x1f4f98,.7),.52,.03,.5,0,.415,0);
    anims.push(function(t){jp=Math.max(0,jp-.012);var u=jp>0?Math.abs(Math.sin(jp*9)):0;clown.position.y=.4+(jp>0?u*.35*Math.min(1,jp):0);clown.scale.y=jp>0?1+u*.4:1;lid.rotation.z=jp>0?.5*Math.min(1,jp*3):0;lid.position.x=jp>0?-.1*Math.min(1,jp*3):0;});
    item("r9jack",8.2,.5,22.8,.6,['קופסת קפיץ 🤡. הדלת קפצה והבובה יצאה ישר אל הפנים.','"פופ!" היא תמיד עושה את זה בדיוק כשלא מצפים.','הבובה לבשה כובע ירוק. אולי היא רוצה להיות סביבון.'],function(){jp=1.4;blip(400,900,.15);});
    F('jack');}catch(e){}
  /* כספת: קופסת תכשיטים שנפתחת וזוהרת */
  try{var h2=gp(3.55,0,34.0,-PI/2),op=0,tgt=0;
    ad(h2,gB,sm(0x5a3a22,.8),.5,.5,.5,0,.25,0);
    ad(h2,gB,sm(0x5a2030,.7),.3,.12,.22,0,.56,0);
    var jl=new T.Group();jl.position.set(0,.62,-.12);h2.add(jl);var jlid=ad(jl,gB,sm(0x7a2a40,.6,.2),.3,.03,.22,0,.02,.11);
    var gm=new T.MeshBasicMaterial({color:0x40e0ff,transparent:true,opacity:0});
    ad(h2,gS,gm,.04,.04,.04,.05,.64,0);ad(h2,gS,sm(0xe03050,.3,.2,0x601020),.03,.03,.03,-.06,.63,.02);
    anims.push(function(t){op+=(tgt-op)*.1;jl.rotation.x=-op*1.7;gm.opacity=op>.2?.5+.5*Math.sin(t*8):0;});
    item("r9jewel",3.4,.6,34.0,.6,['קופסת תכשיטים נפתחה 💎. בפנים אבן תכולה זוהרת.','היא נסגרה. כנראה היא סוד של סבתא.','בפנים פתק קטן: "לשמור לחג". אין עוד פרטים.'],function(){tgt=tgt?0:1;blip(900,1300,.12);});
    F('jewel');}catch(e){}
  /* מסדרון: שלט יציאה ירוק מהבהב */
  try{var h5=gp(6.0,0,18.35,0);
    ad(h5,gB,sm(0x1a1a1e,.6),.5,.2,.04,0,2.5,0);
    var ex=C.canvasTex(128,48,function(x,w,hh){x.fillStyle='#103a1a';x.fillRect(0,0,w,hh);x.fillStyle='#7dffa0';x.font='bold 30px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('יציאה ←',w/2,hh/2+2);});
    var em=new T.MeshBasicMaterial({map:ex,transparent:true,opacity:1});
    var pl=new T.Mesh(new T.PlaneGeometry(.46,.17),em);pl.position.set(0,2.5,.025);h5.add(pl);
    anims.push(function(t){em.opacity=.75+.25*Math.sin(t*3)>.9?1:.75+.2*Math.sin(t*3);});
    item("r9exit",6.0,2.4,18.5,.6,['שלט יציאה ירוק מהבהב 🟢. הוא מבטיח שיש יציאה. אנחנו מאמינים לו.','"יציאה" זה תמיד עניין של זווית.','החץ מצביע שמאלה. או שאולי הדלת היא ימינה? קשה לדעת במרתף.'],function(){blip(660,880,.1);});
    F('exitsign');}catch(e){}
});
