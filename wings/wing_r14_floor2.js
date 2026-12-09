addWing('r14_floor2',function(C){
  /* ריצה 8: קומה שנייה, שבעה חפצים חדשים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r14_'+k]=room;C.feats.push('r14:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== חפצים ===== */
  var M=function(h,r,m){return sm(h,r,m);};
  /* גלריית האבות: פסל חזה על כן שמסתובב קצת */
  try{var b1=gp(2.35,0,-29.5,-PI/2),hd1=new T.Group(),sp1=0;
    ad(b1,gB,M(0x6a6a6e,.7),.34,.8,.34,0,.4,0);ad(b1,gB,M(0x7a7a80,.6),.4,.05,.4,0,.82,0);
    hd1.position.set(0,.82,0);b1.add(hd1);ad(hd1,gC,M(0xd8d4c8,.5),.12,.16,.08,0,.2,0);ad(hd1,gS,M(0xe0dccf,.5),.1,.12,.1,0,.4,0);ad(hd1,gB,M(0xe0dccf,.5),.025,.05,.03,0,.38,.1);
    anims.push(function(t){sp1=Math.max(0,sp1-.02);hd1.rotation.y=Math.sin(t*.5)*.25+sp1*Math.sin(t*6)*.5;});
    item('f14_bust',2.35,.9,-29.5,.5,['פסל חזה 🗿. אחד הסבים, בשיש. לא שמחים לראות אותנו.','האף שבור קצת. ככה זה כשהיו משחקים כדורגל בגלריה.','הפסל מסובב את הראש. או שזה רק נדמה.'],function(){sp1=1.5;snd(260,200,.12,'triangle');});
    F('bust','f2_hall');}catch(e){}
  /* חדר השינה: חתול ישן על שטיח, נושם */
  try{var b2=gp(-4.7,0,-16.9,.4),ct=new T.Group();
    ad(b2,gC,M(0x7a2a3a,.95),.55,.012,.55,0,.006,0);
    ct.position.set(0,.02,0);b2.add(ct);ad(ct,gS,M(0xc8803a,.9),.2,.1,.13,0,.1,0);ad(ct,gS,M(0xc8803a,.9),.09,.08,.08,.18,.09,.04);
    ad(ct,gB,M(0xc8803a,.9),.025,.04,.02,.2,.16,.08);ad(ct,gB,M(0xc8803a,.9),.025,.04,.02,.2,.16,.0);ad(ct,gC,M(0xc8803a,.9),.02,.22,.02,-.2,.06,-.04).rotation.z=PI/2;
    anims.push(function(t){var s=1+Math.sin(t*1.6)*.04;ct.scale.set(1,s,1);});
    item('f14_cat',-4.7,.2,-16.9,.4,['חתול ישן 🐈. חולם על סופגניות וחמאה.','מור-ר-ר. הוא פותח עין אחת וחוזר לישון.','חתול כתום על שטיח אדום. שקט כאן בקומה.'],function(){snd(520,700,.2,'sine');});
    F('cat','f2_master');}catch(e){}
  /* חדר הילדים: צרור בלונים צפים */
  try{var b3=gp(11.4,0,-16.8,0),bl=[];
    ad(b3,gB,M(0xd8c8a0,.8),.1,.05,.1,0,.025,0);var cl=[0xe03a3a,0x3a7ae0,0xf0c030,0x3ab060];
    for(var i=0;i<4;i++){var g3=new T.Group();g3.position.set((i-1.5)*.08,.05,0);b3.add(g3);ad(g3,gC,M(0xdddddd,.9),.004,.9+i*.08,.004,0,.45+i*.04,0);ad(g3,gS,M(cl[i],.3),.12,.15,.12,0,1.0+i*.08,0);bl.push(g3);}
    anims.push(function(t){for(var i=0;i<4;i++){bl[i].rotation.z=Math.sin(t*1.1+i*1.7)*.07;bl[i].position.y=.05+Math.sin(t*.9+i)*.015;}});
    item('f14_balloons',11.4,.9,-16.8,.5,['בלונים 🎈. מישהו חגג כאן יום הולדת בחנוכה.','הבלון האדום רוצה לברוח לתקרה.','פופ! לא, זה רק ריחוף. הבלונים בסדר.'],function(){snd(900,1200,.08);bl.forEach(function(g){g.rotation.z=.2;});});
    F('balloons','f2_nurs');}catch(e){}
  /* המרפסת: פעמון רוח תלוי */
  try{var b4=gp(-4.4,0,-30.7,0),ch=[],cw=0;
    ad(b4,gC,M(0x4a3220,.9),.18,.02,.18,0,2.2,0);
    for(var i=0;i<5;i++){var g4=new T.Group();g4.position.set(Math.cos(i*1.26)*.1,2.2,Math.sin(i*1.26)*.1);b4.add(g4);var ln=.4+(i%3)*.08;ad(g4,gC,M(0xb8bcc4,.3,.8),.012,ln,.012,0,-ln/2,0);ch.push(g4);}
    anims.push(function(t){cw=Math.max(0,cw-.01);for(var i=0;i<5;i++){ch[i].rotation.z=Math.sin(t*1.3+i)*.05+cw*Math.sin(t*8+i*2)*.25;}});
    item('f14_chimes',-4.4,1.9,-30.7,.5,['פעמון רוח 🎐. מצלצל בשקט עם הרוח מהכוכבים.','דינג דינג. הצלילים נישאים מעל הגג.','צינוריות מתכת מתנדנדות. נשמע כמו חג מרחוק.'],function(){cw=1.6;snd(1200,1500,.3,'triangle');snd(1800,0,.4,'sine');});
    F('chimes','f2_balc');}catch(e){}
  /* חדר המוזיקה: גונג קטן על מסגרת */
  try{var b5=gp(4.3,0,-29.4,PI/2),gg=new T.Group(),gs=0;
    ad(b5,gC,M(0x3a2a1a,.8),.03,.9,.03,-.35,.45,0);ad(b5,gC,M(0x3a2a1a,.8),.03,.9,.03,.35,.45,0);ad(b5,gB,M(0x3a2a1a,.8),.76,.04,.04,0,.88,0);
    ad(b5,gB,M(0x3a2a1a,.8),.04,.03,.4,-.35,.015,0);ad(b5,gB,M(0x3a2a1a,.8),.04,.03,.4,.35,.015,0);
    gg.position.set(0,.88,0);b5.add(gg);ad(gg,gC,M(0x8a6a2a,.5),.004,.15,.004,0,-.07,0);var gd=ad(gg,gC,M(0xc9a24a,.3,.8),.25,.02,.25,0,-.4,0);gd.rotation.x=PI/2;
    anims.push(function(t){gs=Math.max(0,gs-.008);gg.rotation.x=gs*Math.sin(t*7)*.12;});
    item('f14_gong',4.3,.5,-29.4,.5,['גונג קטן 🔔. בום עמוק שממלא את החדר.','רטט ארוך. אפילו הפסנתר מצטמרר.','הגונג לא אוהב כשנוגעים. הוא מבהיר זאת.'],function(){gs=2;snd(110,165,.6,'sine');snd(220,0,.5,'triangle');});
    F('gong','f2_music');}catch(e){}
  /* חדר המשחקים: שורת דומינו שנופלת */
  try{var b6=gp(8.8,.0,-31.0,0),dm=[],dt=-1,dd=0;
    for(var i=0;i<8;i++){var g6=new T.Group();g6.position.set(-.35+i*.1,0,0);b6.add(g6);g6.userData.px=-.35+i*.1;var dg=new T.Group();dg.position.set(.02,0,0);g6.add(dg);ad(dg,gB,M(0xf2eee0,.5),.02,.1,.06,0,.05,0);ad(dg,gB,M(0x222222,.5),.022,.01,.06,0,.05,0);dm.push(g6);}
    anims.push(function(t){if(dt<0)return;dd+=1;var k=dd/10;for(var i=0;i<8;i++){var a=Math.max(0,Math.min(1,k-i*.5));dm[i].rotation.z=-a*1.25;}if(dd>150){dt=-1;dd=0;for(var i=0;i<8;i++)dm[i].rotation.z=0;}});
    item('f14_dominoes',8.8,.12,-31.0,.6,['דומינו 🁢. שמונה אבנים בשורה. נופלות בסדר מושלם.','קליק קליק קליק. יפה, ומי יסדר מחדש?','הדומינו אוהב לרדת בצניעות. אחת אחרי השנייה.'],function(){if(dt>=0)return;dt=1;dd=0;snd(400,500,.05,'square');});
    F('dominoes','f2_games');}catch(e){}
  /* חדר האמבטיה: משקל רצפה עם מחוג מקפץ */
  try{var b7=gp(-10.4,0,-23.2,.5),nd=new T.Group(),jp=0;
    ad(b7,gB,M(0xe8e8e0,.4),.4,.04,.4,0,.02,0);ad(b7,gB,M(0xaaaaaa,.5),.34,.005,.34,0,.045,0);
    nd.position.set(0,.05,.05);b7.add(nd);ad(b7,gC,M(0xffffff,.3),.07,.006,.07,0,.05,.05);ad(nd,gB,M(0xd02020,.5),.006,.002,.06,0,.003,.03);
    anims.push(function(t){jp=Math.max(0,jp-.012);nd.rotation.y=jp*Math.sin(t*6)*1.2;});
    item('f14_scale',-10.4,.15,-23.2,.4,['משקל רצפה ⚖️. המחוג מתחמק מהתשובה.','המשקל משקר. כמעט תמיד. במיוחד אחרי סופגניות.','המחוג קופץ ומתיישב על אפס. נחמד מצידו.'],function(){jp=1.5;snd(700,500,.08,'square');});
    F('scale','f2_bath');}catch(e){}
});
