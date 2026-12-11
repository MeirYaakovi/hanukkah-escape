addWing('r65_floor2',function(C){
  /* ריצה 65: קומה שנייה. שני משחקים (מנעול הנרות בגלריית האבות, עש בארון בחדר השינה) וארבעה חפצים (שרך תלוי, בלונים, חלון ורד, ג׳ירפת צעצוע). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r65_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r65_'+k]=room;C.feats=C.feats||[];C.feats.push('r65:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r65=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r65force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR65=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r65games=C.r65games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

  /* ===== משחקים ===== */
  /* גלריית האבות: מנעול הנרות. ארבעה נרות בצבעים שונים מתוך שישה, מנחשים את הסדר לפי משוב */
  try{variant('f2_hall','candlelock',function(box,g){
    head(box,'🕯️ מנעול הנרות','ארבעה נרות בצבעים שונים מתוך שישה מסתתרים במנעול. הקישו על משבצת כדי להחליף צבע, ואז על "בדיקה". 🟢 = צבע נכון במקום נכון. 🟡 = צבע נכון במקום אחר. כל צבע מופיע פעם אחת לכל היותר.');
    var COL=['🔴','🟠','🟡','🟢','🔵','🟣'],sec=shuf([0,1,2,3,4,5]).slice(0,4),cur=[-1,-1,-1,-1],tries=0;
    var info=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff;margin-bottom:4px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    for(var i=0;i<4;i++){(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:30px',null,row);bs.push(b);b.onclick=function(){if(g.dead)return;cur[i]=(cur[i]+1)%6;snd(300+cur[i]*60,0,.05,'triangle');paint();};})(i);}
    var go=el('button',BTN+'display:block;margin:6px auto;padding:0 22px;font-size:16px','בדיקה',box);
    var hist=el('div','font-size:16px;line-height:1.7;text-align:center;direction:ltr;margin-top:6px',null,box);
    function paint(){bs.forEach(function(b,i){b.textContent=cur[i]<0?'?':COL[cur[i]];});}
    function fb(gs){var r=0,y=0;for(var i=0;i<4;i++){if(gs[i]===sec[i])r++;else if(sec.indexOf(gs[i])>=0)y++;}return [r,y];}
    function check(){if(cur.some(function(v){return v<0;})){C.toast('צריך לבחור צבע בכל ארבע המשבצות.');return;}
      var d={};for(var i=0;i<4;i++)d[cur[i]]=1;if(Object.keys(d).length<4){C.toast('כל צבע מופיע פעם אחת לכל היותר.');C.sfx('bad');return;}
      tries++;var f=fb(cur),line=cur.map(function(v){return COL[v];}).join(' ')+'  →  '+'🟢'.repeat(f[0])+'🟡'.repeat(f[1])+(f[0]+f[1]?'':'⚫');
      el('div','',line,hist);info.textContent='ניסיונות: '+tries;
      if(f[0]===4){C.sfx('ok');g.fin(function(){g.win('המנעול נפתח. הנרות בסדר הנכון והארגז נפתח.');},400);}else snd(220,0,.1,'sawtooth');}
    go.onclick=function(){if(g.dead)return;check();};
    g.solve=function(){g.fast=true;cur=sec.slice();paint();check();};
    paint();
  });}catch(e){ERR('candlelock',e);}
  /* חדר השינה: עש בארון. רשת 5x5, מספר בתא פתוח = עשים בשכנים (כולל אלכסון). מסמנים את התאים הסגורים שמסתתר בהם עש */
  try{variant('f2_master','moths',function(box,g){
    head(box,'🦋 עש בארון','על מדפי הארון מסתתרים עשים בתאים הסגורים (🟫). מספר בתא פתוח אומר כמה עשים יש בשמונת התאים שמסביבו. הקישו על תא סגור כדי לסמן עש. סמנו בדיוק את כולם.');
    var N=5,mine=[],hid=[],num=[],mk=[],M=6,H=11,sol=[];
    function nbs(k){var r=Math.floor(k/N),c=k%N,a=[];for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var rr=r+dr,cc=c+dc;if(rr>=0&&cc>=0&&rr<N&&cc<N)a.push(rr*N+cc);}return a;}
    function gen(){for(var tr=0;tr<400;tr++){var all=shuf(Array.apply(null,Array(25)).map(function(_,i){return i;}));mine=all.slice(0,M);
      var safe=all.slice(M);var hset=mine.concat(safe.slice(0,H-M));var isH={};hset.forEach(function(k){isH[k]=1;});
      var nm=[];for(var k=0;k<25;k++){if(isH[k])continue;var c=0;nbs(k).forEach(function(q){if(mine.indexOf(q)>=0)c++;});nm[k]=c;}
      var cnt=0;for(var m=0;m<(1<<H);m++){var pc=0,x=m;while(x){pc+=x&1;x>>=1;}if(pc!==M)continue;var on={};for(var b=0;b<H;b++)if(m>>b&1)on[hset[b]]=1;
        var ok=true;for(k=0;k<25&&ok;k++){if(isH[k])continue;var cc=0;nbs(k).forEach(function(q){if(on[q])cc++;});if(cc!==nm[k])ok=false;}
        if(ok){cnt++;if(cnt>1)break;}}
      if(cnt===1){hid=isH;num=nm;return;}}
      hid={};mine.forEach(function(k){hid[k]=1;});num=[];for(var k2=0;k2<25;k2++){if(hid[k2])continue;var c2=0;nbs(k2).forEach(function(q){if(mine.indexOf(q)>=0)c2++;});num[k2]=c2;}}
    gen();mk=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:5px;justify-content:center;margin:8px auto;direction:ltr',null,box),bs=[];
    for(var i=0;i<25;i++){(function(i){var b=el('button',BTN+'width:52px;height:52px;font-size:22px;font-weight:bold',null,grid);bs[i]=b;
      if(!hid[i]){b.disabled=true;b.style.background='rgba(255,233,176,.18)';b.style.color='#ffe9b0';b.textContent=num[i]===0?'·':num[i];b.style.cursor='default';}
      else{b.style.background='#5a3a24';b.onclick=function(){if(g.dead)return;mk[i]=!mk[i];snd(mk[i]?500:380,0,.05,'triangle');paint();};}})(i);}
    function paint(){var n=0;for(var i=0;i<25;i++)if(hid[i]){bs[i].textContent=mk[i]?'🦋':'';bs[i].style.background=mk[i]?'#7a5a8a':'#5a3a24';if(mk[i])n++;}
      info.textContent='סימנתם '+n+' מתוך '+M+' עשים';
      var okAll=n===M&&mine.every(function(k){return mk[k];});if(okAll){C.sfx('ok');g.fin(function(){g.win('כל העשים נמצאו. הארון נפתח.');},400);}}
    g.solve=function(){g.fast=true;mk=[];mine.forEach(function(k){mk[k]=true;});paint();};
    paint();
  });}catch(e){ERR('moths',e);}

  /* ===== חפצים ===== */
  function rnd(a,b){return a+Math.random()*(b-a);}
  /* עזר: שלט קטן מקנבס */
  function signTex(w,h,lines,bg,fg){return C.canvasTex(w,h,function(c,W,Hh){c.fillStyle=bg;c.fillRect(0,0,W,Hh);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(4,4,W-8,Hh-8);c.fillStyle=fg;c.textAlign='center';c.direction='rtl';
    var fs=Math.floor(Hh/(lines.length+1.2));c.font='bold '+fs+'px sans-serif';lines.forEach(function(t,i){var s=fs;c.font='bold '+s+'px sans-serif';while(c.measureText(t).width>W-24&&s>10){s-=2;c.font='bold '+s+'px sans-serif';}c.fillText(t,W/2,Hh*(i+1.1)/(lines.length+.6));});});}
  /* חדר המרפסת: שרך תלוי בסל קש על מעמד. לחיצה: העלים רועדים ושומעים אותם */
  try{var o1=gp(-4.3,0,-31.0,0),fg1=new T.Group(),fv=0,fr=[];
    var pot=sm(0xa0522d,.9),leaf=sm(0x3a8a3a,.8),leaf2=sm(0x5aa83a,.8),wd=sm(0x6a4524,.7);
    ad(o1,gC,wd,.2,.04,.2,0,.78,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){ad(o1,gC,wd,.015,.78,.015,p[0]*.14,.39,p[1]*.14);});
    ad(o1,gC,pot,.17,.16,.17,0,.88,0);ad(o1,gC,sm(0x4a2a14,1),.15,.02,.15,0,.97,0);
    o1.add(fg1);fg1.position.set(0,.96,0);
    for(var i=0;i<9;i++){var fb=new T.Group();fb.rotation.y=i/9*PI*2;fg1.add(fb);fr.push(fb);
      for(var j=0;j<5;j++){var t=j/4;var lf=ad(fb,gS,j%2?leaf:leaf2,.025,.012,.06-t*.02,0.0,0,0);lf.position.set(0,.08+t*.1-t*t*.12,.08+t*.34);lf.rotation.x=.3+t*.9;
        var lf2=ad(fb,gS,leaf,.05,.01,.025,.04,0,0);lf2.position.set(.045,.08+t*.1-t*t*.12,.08+t*.34);lf2.rotation.z=.3;var lf3=ad(fb,gS,leaf,.05,.01,.025,-.04,0,0);lf3.position.set(-.045,.08+t*.1-t*t*.12,.08+t*.34);lf3.rotation.z=-.3;}}
    anims.push(function(t){fv=Math.max(0,fv-.012);for(var i=0;i<9;i++){fr[i].rotation.x=Math.sin(t*1.1+i)*.03+Math.sin(t*30+i)*.05*fv;}fg1.rotation.y=Math.sin(t*.3)*.04;});
    item('f65_fern',-4.3,.9,-31.0,.5,['שרך בוסטון 🌿 בסיר חרס על מעמד עץ במרפסת. העלים תלויים בקשתות רכות.','הנחתם יד על העלים. הם רעדו קצת והתיישבו חזרה.','מישהו כבר ריסס אותו הבוקר. הוא נראה מרוצה.'],function(){fv=1;snd(1400,1700,.05,'triangle');setTimeout(function(){snd(1600,1300,.05,'triangle');},70);});
    F('fern','f2_balc');}catch(e){ERR('fern',e);}
  /* חדר הילדים: אגודת בלונים קשורה למשקולת. לחיצה: בלון מתפוצץ ואחר כך נוסף חדש */
  try{var o2=gp(9.3,0,-16.7,0),bl=[],bcol=[0xe03030,0xf0c020,0x2a70d0,0x3aa84a,0xe060b0],bk=[0,0,0,0,0],pq=-1;
    ad(o2,gC,sm(0x7a7a84,.4,.6),.07,.05,.07,0,.025,0);
    for(var i=0;i<5;i++){(function(i){var a=i/5*PI*2,bx=Math.cos(a)*.18,bz=Math.sin(a)*.18,by=1.5+(i%3)*.18;var gr=new T.Group();gr.position.set(0,.05,0);o2.add(gr);
      var bal=ad(gr,gS,sm(bcol[i],.25,0,0x101010),.13,.16,.13,bx,by-.05,bz);
      ad(gr,gS,sm(bcol[i],.25),.025,.02,.025,bx,by-.22,bz);
      var dx=bx,dz=bz,dy=by-.22;var L=Math.sqrt(dx*dx+dy*dy+dz*dz);var st=ad(gr,gB,sm(0xeeeeee,.9),.004,L,.004,dx/2,dy/2,dz/2);
      st.lookAt(new T.Vector3(0,0,0));st.rotateX(PI/2);gr.userData.bal=bal;bl.push(gr);})(i);}
    anims.push(function(t){for(var i=0;i<5;i++){var gr=bl[i];if(bk[i]>0){bk[i]=Math.max(0,bk[i]-.016);gr.visible=bk[i]<=0;}gr.rotation.z=Math.sin(t*.9+i*1.3)*.04;gr.rotation.x=Math.cos(t*.7+i)*.04;gr.position.y=.05+Math.sin(t*1.2+i)*.012;}});
    item('f65_balloons',9.3,1.3,-16.7,.5,['אגודת בלונים 🎈 קשורה למשקולת קטנה. נשארו מיום ההולדת של אתמול.','פוף! בלון התפוצץ. מיד הוציאו אחד חדש מהשקית.','הבלונים רוצים לצאת דרך התקרה. החוט עדיין מחזיק.'],function(){var k=(Math.random()*5)|0;bk[k]=1;bl[k].visible=false;snd(900,200,.05,'square');setTimeout(function(){snd(150,0,.08,'sawtooth');},40);});
    F('balloons','f2_nurs');}catch(e){ERR('balloons',e);}
  /* ספריית העיון: תליון זכוכית צבעונית בצורת ורד תלוי מהתקרה מול החלון, מסתובב לאט ומטיל כתם אור על השולחן */
  try{var o3=gp(11.2,0,-23.0,0),sc=new T.Group();
    var rtex=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#1a1a22';c.fillRect(0,0,w,h);var cx=128,cy=128,cols=['#c0302a','#e8a020','#2a60b8','#2a8a4a','#8a3aa8','#e86a20'];
      for(var ring=0;ring<2;ring++){var r0=ring?36:76,r1=ring?76:122,n=ring?6:12;for(var i=0;i<n;i++){var a0=i/n*PI*2,a1=(i+1)/n*PI*2;c.beginPath();c.moveTo(cx+Math.cos(a0)*r0,cy+Math.sin(a0)*r0);c.arc(cx,cy,r1,a0,a1);c.arc(cx,cy,r0,a1,a0,true);c.closePath();c.fillStyle=cols[(i+ring*2)%6];c.fill();c.strokeStyle='#111';c.lineWidth=5;c.stroke();}}
      c.beginPath();c.arc(cx,cy,36,0,PI*2);c.fillStyle='#e8c860';c.fill();c.strokeStyle='#111';c.lineWidth=5;c.stroke();
      for(i=0;i<6;i++){var a=i/6*PI*2+.3;c.beginPath();c.arc(cx+Math.cos(a)*22,cy+Math.sin(a)*22,8,0,PI*2);c.fillStyle='#c0302a';c.fill();}
      c.beginPath();c.arc(cx,cy,124,0,PI*2);c.lineWidth=8;c.strokeStyle='#222';c.stroke();});
    var rm=new T.MeshBasicMaterial({map:rtex,transparent:true,side:T.DoubleSide,color:0xffffff});
    o3.add(sc);sc.position.set(0,2.3,0);
    var rp=new T.Mesh(new T.CircleGeometry(.2,32),rm);rp.userData.r65=1;sc.add(rp);
    var rf=new T.Mesh(new T.TorusGeometry(.2,.012,6,32),sm(0x3a3a3a,.5,.6));sc.add(rf);
    ad(o3,gC,sm(0x3a3a3a,.5,.6),.004,.45,.004,0,2.78,0);
    ad(o3,gC,sm(0x3a3a3a,.5,.6),.015,.01,.015,0,3.19,0);
    anims.push(function(t){var b=.85+Math.sin(t*.7)*.13;rm.color.setRGB(b,b,b);sc.rotation.y=t*.35;sc.rotation.z=Math.sin(t*.9)*.03;});
    item('f65_rosewin',11.2,2.3,-23.0,.5,['תליון זכוכית צבעונית 🌹 בצורת ורד, תלוי על שרשרת מול החלון. האור עובר דרכו ומתחלק לצבעים.','הוא מסתובב לאט. בכל סיבוב הספרייה מקבלת גוון אחר.','מישהו תלה אותו כאן כדי שגם ביום מעונן יהיה קצת צבע.'],function(){sc.rotation.y+=2.5;snd(1320,1760,.35,'sine');setTimeout(function(){snd(1568,0,.3,'sine');},120);});
    F('rosewin','f2_lib');}catch(e){ERR('rosewin',e);}
  C.r65force=C.r65force||false;
});
