addWing('r5_garden', function(C){
  var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
  var grp=new T.Group();grp.visible=false;C.scene.add(grp);
  function feat(id){(C.feats=C.feats||[]).push('r5:garden:'+id);}
  function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
  function M(c,r,e){return new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,emissive:e||0x000000});}
  function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
  function Cy(par,rt,rb,h,mat,x,y,z){return mesh(par,new T.CylinderGeometry(rt,rb,h,8),mat,x,y,z);}
  function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,new T.SphereGeometry(1,10,8),mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
  function Bx(par,w,h,d,mat,x,y,z){return mesh(par,new T.BoxGeometry(w,h,d),mat,x,y,z);}
  function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
  function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
  function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
  function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
  /* מעקב מצלמה: הכל גלוי רק כשהשחקן בגן */
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function btn(par,txt,css){return el('button','min-height:56px;min-width:56px;border-radius:14px;border:2px solid rgba(255,255,255,.3);font-size:26px;cursor:pointer;touch-action:manipulation;color:#fff;background:rgba(60,70,90,.7);'+(css||''),txt,par);}
  function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',sub,box);}

  /* 1. g_green: משחק "סדר הצמיחה בחממה" */
  (function(){var last=null;
    var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false};
      head(box,'🪴 סדר הצמיחה בחממה','הגננת השאירה רמזים: החמניה גבוהה מכולם. העגבנייה נמוכה מהחמניה אך גבוהה מהגזר. הפטרייה קטנה מהגזר. לחצו על הצמחים מהגבוה אל הנמוך.');
      var P=[['🌻','חמניה'],['🍅','עגבנייה'],['🥕','גזר'],['🍄','פטרייה']],ord=[0,1,2,3],i;
      for(i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ord[i];ord[i]=ord[j];ord[j]=t;}
      if(ord.join()==='0,1,2,3')ord=[2,0,3,1];
      var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px',null,box),nx=0;
      ord.forEach(function(k){var b=btn(row,P[k][0],'font-size:38px;min-width:70px;min-height:80px');b.onclick=function(){if(g.won||g.dead||b.disabled)return;
        if(k===nx){b.disabled=true;b.style.opacity='.4';nx++;C.sfx('pick');info.textContent=P[k][1]+' במקומה ('+nx+'/4)';if(nx===4){g.won=true;setTimeout(function(){done('החממה מסודרת מהגבוה לנמוך. הגננת מחייכת.');},350);}}
        else{C.sfx('bad');nx=0;info.textContent='לא בסדר, מתחילים מחדש';Array.prototype.forEach.call(row.children,function(c){c.disabled=false;c.style.opacity='1';});}};});
      g.solve=function(){if(g.won)return;g.won=true;done('החממה מסודרת מהגבוה לנמוך. הגננת מחייכת.');};};
    f.roomId='g_green';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.roomGames['g_green']=f;feat('green-growth-game');})();

  /* 2. g_stable: משחק "מי אוכל מה" */
  (function(){var last=null;
    var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false};
      head(box,'🐴 ארוחת ערב באורווה','בחרו חיה ואז את האוכל שלה. כל החיות צריכות לאכול.');
      var A=['🐴','🐇','🐄','🐑'],F=['🥕','🌾','🍎','🌿'],pair=[2,1,0,3];/* פרה-חציר? מוגדר בטבלה למטה */
      /* התאמות: סוס-תפוח, ארנב-גזר, פרה-חציר, כבשה-עשב */
      var want={'🐴':'🍎','🐇':'🥕','🐄':'🌾','🐑':'🌿'},fo=F.slice().sort(function(){return Math.random()-.5;}),sel=null,done_=0;
      var r1=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box),r2=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px',null,box);
      var ab=[];A.forEach(function(a){var b=btn(r1,a,'font-size:36px;min-width:68px');ab.push(b);b.onclick=function(){if(g.won||b.disabled)return;sel=a;ab.forEach(function(x){x.style.borderColor='rgba(255,255,255,.3)';});b.style.borderColor='#ffe9b0';C.sfx('click');info.textContent='עכשיו בחרו אוכל';};});
      fo.forEach(function(food){var b=btn(r2,food,'font-size:36px;min-width:68px');b.onclick=function(){if(g.won||b.disabled)return;if(!sel){info.textContent='קודם בוחרים חיה';return;}
        if(want[sel]===food){b.disabled=true;b.style.opacity='.4';ab.forEach(function(x){if(x.textContent===sel){x.disabled=true;x.style.opacity='.4';}});sel=null;done_++;C.sfx('pick');info.textContent='מצוין! ('+done_+'/4)';if(done_===4){g.won=true;setTimeout(function(){done('כולם אכלו והאורווה שקטה.');},350);}}
        else{C.sfx('bad');info.textContent='החיה הזאת לא אוהבת את זה, נסו שוב';sel=null;ab.forEach(function(x){x.style.borderColor='rgba(255,255,255,.3)';});}};});
      g.solve=function(){if(g.won)return;g.won=true;done('כולם אכלו והאורווה שקטה.');};};
    f.roomId='g_stable';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.roomGames['g_stable']=f;feat('stable-feeding-game');})();

  /* 3. g_pond: משחק "ספרו את הברווזים" */
  (function(){var last=null;
    var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false};
      head(box,'🦆 ספירת ברווזים','הברווזים מופיעים לרגע על המים. ספרו אותם ובחרו את המספר הנכון. שלוש פעמים ברצף.');
      var ok=0,stage=el('div','font-size:34px;text-align:center;min-height:90px;line-height:1.3;margin:6px 0;letter-spacing:4px',null,box),row=el('div','display:flex;gap:10px;justify-content:center',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;margin-top:6px',null,box),ans=0,show=false;
      function round(){if(g.dead||g.won)return;ans=3+Math.floor(Math.random()*4);show=false;stage.textContent='🌊🌊🌊';info.textContent='מוכנים...';
        setTimeout(function(){if(g.dead)return;var s='';for(var i=0;i<ans;i++)s+='🦆'+(i===2||i===5?'\n':'');stage.style.whiteSpace='pre';stage.textContent=s;show=true;C.sfx('chat');
          setTimeout(function(){if(g.dead)return;stage.textContent='🌊🌊🌊';info.textContent='כמה ברווזים היו?';},1700);},900);}
      for(var n=3;n<=6;n++)(function(n){var b=btn(row,String(n));b.onclick=function(){if(g.won||g.dead||!show)return;
        if(n===ans){ok++;C.sfx('pick');info.textContent='נכון! ('+ok+'/3)';if(ok===3){g.won=true;setTimeout(function(){done('ספרתם נכון את כל הברווזים.');},350);}else{show=false;setTimeout(round,700);}}
        else{C.sfx('bad');ok=0;info.textContent='לא מדויק. מתחילים מחדש.';show=false;setTimeout(round,900);}};})(n);
      g.ans=function(){return ans;};round();
      g.solve=function(){if(g.won)return;g.won=true;done('ספרתם נכון את כל הברווזים.');};};
    f.roomId='g_pond';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.roomGames['g_pond']=f;feat('pond-duck-count-game');})();

  /* 4. g_court: אמבט ציפורים עם ציפור קופצת */
  (function(){var X=22.4,Z=3.2,g=G(X,0,Z),st=M(0x9a9a98,.9),bd=M(0x3a78c8,.7),bk=M(0xf2a020,.6),dk=M(0x111111);
    Cy(g,.1,.14,.8,st,0,.4,0);Cy(g,.4,.12,.12,st,0,.86,0);Cy(g,.34,.34,.02,M(0x4a7ab0,.2),0,.93,0);
    var b=G(.12,.94,0);b.parent.remove(b);g.add(b);El(b,.07,.06,.09,bd,0,.07,0);El(b,.05,.05,.05,bd,0,.14,.06);Bx(b,.015,.015,.04,bk,0,.14,.12);Bx(b,.015,.015,.015,dk,.03,.16,.09);Bx(b,.04,.03,.1,bd,0,.06,-.1);
    var MS=['🐦 הציפור מצייצת: "ציוץ ציוץ! המים קרים!"','🐦 היא מתיזה מים על כולם ומתנהגת כאילו לא קרה כלום.','🐦 "זה אמבט פרטי", היא מצייצת, ולא זזה.'],n=0,ht=-9;
    C.items.r5_bird=function(){C.toast(MS[(n++)%3]);C.sfx('chat');setTimeout(function(){C.sfx('chat');},180);ht=gt;};hit('r5_bird',X+.1,1.0,Z,.5);
    anim(function(t){var q=t-ht<1.2;b.position.y=.94+(q?Math.abs(Math.sin((t-ht)*10))*.12:0);b.rotation.y=Math.sin(t*.8)*.8;b.rotation.x=(t%3<.3)?.5:0;});
    feat('court-birdbath');})();

  /* 5. g_rose: פרפר מרחף */
  (function(){var cx=19.0,cz=-4.2,b=G(cx,1.1,cz),mw=M(0xf09030,.6,0x401800);mw.side=T.DoubleSide;var wl=Bx(b,.18,.01,.12,mw,-.09,0,0),wr=Bx(b,.18,.01,.12,mw,.09,0,0);Bx(b,.015,.015,.12,M(0x222222),0,0,0);
    var MS=['🦋 הפרפר נחת לרגע על היד ופרש כנפיים כתומות.','🦋 הפרפר אומר: "הוורדים פה יפים, אבל המגדל גבוה מדי".','🦋 הוא התעופף הלאה בלי להגיד שלום.'],n=0,fl=0;
    var h=hit('r5_butterfly',cx,1.1,cz,.45);
    C.items.r5_butterfly=function(){C.toast(MS[(n++)%3]);C.sfx('chat');fl=gt;};
    anim(function(t){var a=t*.5;var x=cx+Math.cos(a)*1.6,z=cz+Math.sin(a*1.3)*1.0;b.position.set(x,1.1+Math.sin(t*1.7)*.18,z);b.rotation.y=-a+PI/2;var f=Math.sin(t*22)*.8;wl.rotation.z=f;wr.rotation.z=-f;h.position.copy(b.position);});
    feat('rose-butterfly');})();

  /* 6. g_veg: ארנב שמזיז אוזניים */
  (function(){var X=32.4,Z=-7.3,g=G(X,0,Z,.5),fur=M(0xc8b8a0,.95),wh=M(0xf4efe8,.9);
    var body=El(g,.2,.17,.28,fur,0,.17,0);var hd=G(0,.3,.22);g.add(hd);El(hd,.11,.1,.12,fur,0,0,0);El(hd,.03,.03,.02,M(0x111111),-.06,.02,.1);El(hd,.03,.03,.02,M(0x111111),.06,.02,.1);El(hd,.025,.02,.02,M(0xe08a90),0,-.02,.12);
    var e1=El(hd,.03,.14,.015,fur,-.05,.16,0),e2=El(hd,.03,.14,.015,fur,.05,.16,0);El(g,.07,.07,.07,wh,0,.18,-.28);
    var gr=Cy(g,.05,.04,.02,M(0x3f8a2e),.2,.015,.25);
    var MS=['🐇 הארנב מכרסם גזר וממצמץ אליכם.','🐇 "זה הגזר האחרון שלי", הוא מכריז בגאווה.','🐇 הוא קפץ בבהלה ואז חזר לאכול כאילו כלום.'],n=0,ht=-9;
    C.items.r5_rabbit=function(){C.toast(MS[(n++)%3]);C.sfx('chat');ht=gt;};hit('r5_rabbit',X,.3,Z,.5);
    anim(function(t){var q=t-ht<.8;g.position.y=q?Math.abs(Math.sin((t-ht)*8))*.25:0;e1.rotation.z=Math.sin(t*3.1)*.25;e2.rotation.z=-Math.sin(t*2.3)*.25;hd.position.y=.3+((t%1.2)<.3?-.03:0);});
    feat('veg-rabbit');})();

  /* 7. g_pond: צפרדע על עלה נילופר */
  (function(){var X=39.2,Z=-3.0,g=G(X,.05,Z),gm=M(0x4aa83a,.7),lp=M(0x2f7a30,.8);
    Cy(g,.38,.38,.02,lp,0,0,0);var fr=G(0,.02,0);g.add(fr);El(fr,.12,.08,.14,gm,0,.08,0);El(fr,.06,.05,.06,gm,0,.14,.1);El(fr,.02,.02,.02,M(0xf0e060),-.04,.2,.12);El(fr,.02,.02,.02,M(0xf0e060),.04,.2,.12);El(fr,.05,.02,.08,gm,-.12,.03,-.06);El(fr,.05,.02,.08,gm,.12,.03,-.06);
    var fl=mesh(g,new T.CircleGeometry(.1,8),M(0xf080b0,.6),.2,.03,.15);fl.rotation.x=-PI/2;
    var MS=['🐸 "קרוֹאָק!" הצפרדע קופצת ועוד רגע חוזרת לעלה.','🐸 היא מחכה לנסיכה. אתם לא נראים לה.','🐸 "קרוֹאָק". תרגום חופשי: "אפשר שקט, אני מתרכז".'],n=0,ht=-9;
    C.items.r5_frog=function(){C.toast(MS[(n++)%3]);C.sfx('chat');setTimeout(function(){C.sfx('chat');},150);ht=gt;};hit('r5_frog',X,.3,Z,.5);
    anim(function(t){var q=t-ht<.9;fr.position.y=.02+(q?Math.sin((t-ht)/.9*PI)*.35:0);fr.scale.y=1+Math.sin(t*2.2)*.05;g.rotation.z=Math.sin(t*1.1)*.03;});
    feat('pond-frog');})();

  /* 8. g_green: קקטוס שפורח בלחיצה */
  (function(){var X=16.2,Z=17.6,g=G(X,0,Z),pot=M(0xb5532c,.85),cg=M(0x3a8a4a,.8);
    Cy(g,.17,.12,.26,pot,0,.13,0);Cy(g,.07,.07,.5,cg,0,.5,0);Cy(g,.04,.04,.2,cg,-.12,.52,0);Cy(g,.04,.04,.2,cg,.12,.58,0);
    var fl=G(0,.78,0);g.add(fl);for(var i=0;i<6;i++){var p=El(fl,.04,.015,.03,M(0xf24a8a,.6),Math.cos(i)*.05,0,Math.sin(i)*.05);}El(fl,.02,.02,.02,M(0xf2d030),0,.01,0);fl.scale.set(.1,.1,.1);
    var MS=['🌵 הקקטוס פתח פרח ורוד. זה קורה פעם בשנה, ואתם במקרה שם.','🌵 אל תחבקו אותו. פשוט אל תחבקו.','🌵 הפרח נסגר שוב. קקטוסים ביישנים.'],n=0,ht=-9;
    C.items.r5_cactus=function(){C.toast(MS[(n++)%3]);C.sfx('pick');ht=gt;};hit('r5_cactus',X,.6,Z,.4);
    anim(function(t){var q=t-ht,s=q>0&&q<4?Math.sin(Math.min(q/4,1)*PI)*1:.1;s=Math.max(.1,s);fl.scale.set(s,s,s);});
    feat('green-cactus');})();

  /* 9. g_orchard: לטאה על אבן שמזיזה את הראש */
  (function(){var X=41.5,Z=11.8,g=G(X,0,Z,-.4),st=M(0x8a8780,.95),lz=M(0x6a9a3a,.8);
    El(g,.35,.14,.28,st,0,.07,0);var l=G(0,.17,0);g.add(l);El(l,.06,.025,.12,lz,0,0,0);var hd=El(l,.035,.02,.04,lz,0,.005,.13);El(l,.015,.012,.1,lz,0,0,-.18);El(l,.02,.01,.04,lz,-.07,-.005,.05);El(l,.02,.01,.04,lz,.07,-.005,.05);
    var MS=['🦎 הלטאה עושה שכיבות סמיכה על האבן. היא בתחרות עם עצמה.','🦎 היא קפצה, ננעצה במקום, והתעלמה מכם בשיא הקור.','🦎 "תנו לי לשזוף", היא לוחשת, למרות שזה לילה.'],n=0,ht=-9;
    C.items.r5_lizard=function(){C.toast(MS[(n++)%3]);C.sfx('chat');ht=gt;};hit('r5_lizard',X,.25,Z,.45);
    anim(function(t){var q=t-ht<1;l.position.y=.17+(q?Math.abs(Math.sin((t-ht)*9))*.04:0);l.rotation.y=Math.sin(t*.6)*.4;});
    feat('orchard-lizard');})();
});
