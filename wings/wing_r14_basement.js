addWing('r14_basement',function(C){
  /* ריצה 8: מרתף. שבעה חפצים חדשים (בלי משחקים). */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r14_'+k]=room;C.feats&&C.feats.push('r14:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gT=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r14=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(hit){say(key,msgs);C.sfx('pick');if(fn)fn(hit);};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* מסדרון: לוח מפתחות על הקיר, המפתחות מתנדנדים בלחיצה */
  try{var a1=gp(-13.68,0,20.2,PI/2),keys=[];
    ad(a1,gB,sm(0x5a3a1c,.9),.7,.5,.04,0,1.5,0);
    for(var i=0;i<5;i++){var k=new T.Group();k.position.set(-.26+i*.13,1.68,.04);a1.add(k);
      ad(k,gT,sm(0xc09a40,.4,.7),.025,.025,.02,0,-.02,0);ad(k,gC,sm(0xc09a40,.4,.7),.006,.09,.006,0,-.1,0);ad(k,gB,sm(0xc09a40,.4,.7),.03,.012,.008,.012,-.16,0);keys.push(k);}
    var kw=0;anims.push(function(t){if(!kw||!inRoom('basement_hall'))return;kw=Math.max(0,kw-.012);for(var i=0;i<5;i++)keys[i].rotation.z=Math.sin(t*9+i)*kw*.4;if(!kw)for(i=0;i<5;i++)keys[i].rotation.z=0;});
    item('b14_keys',-13.5,1.5,20.2,.7,['לוח מפתחות 🗝️. חמישה ווים, ואף מפתח לא מתאים לדלת הסודית.','המפתחות מצלצלים בשקט. מישהו סידר אותם לפי גודל.','מתחת ללוח חרוט: "מי שמאבד מפתח, מוצא דלת".'],function(){kw=1;blip(2200,2600,.06);});
    F('keys','basement_hall');}catch(e){}

  /* יקב: סל ענבים עם זבובי פירות מזמזמים */
  try{var a2=gp(-7.7,0,27.1,0),fl=[];
    ad(a2,gC,sm(0x8a6a3a,.95),.2,.16,.2,0,.08,0);
    var gm=sm(0x5a2a7a,.5);for(var j=0;j<9;j++){var an=j*2.4;ad(a2,gS,gm,.045,.045,.045,Math.cos(an)*.11*(j%3?1:.4),.18+(j>5?.05:0),Math.sin(an)*.11*(j%3?1:.4));}
    ad(a2,gC,sm(0x4a7a2a,.8),.01,.03,.01,0,.25,0);
    var fm=sm(0x111111,.9);for(var q=0;q<3;q++){fl.push(ad(a2,gS,fm,.008,.008,.008,0,.4,0));}
    anims.push(function(t){if(!inRoom('b_cellar'))return;for(var i=0;i<3;i++){var a=t*(2.5+i*.7)+i*2;fl[i].position.set(Math.cos(a)*.18,.38+Math.sin(t*3+i)*.05,Math.sin(a*1.3)*.18);}});
    item('b14_grapes',-7.7,.3,27.1,.55,['סל ענבים סגולים 🍇. זבובי פירות מזמזמים סביבו.','הענבים מתוקים מדי. היין יהיה מצוין בעוד שנה.','זבוב נחת על ענב. הוא לא מתכוון לתת לכם אחד.'],function(){blip(900,700,.08);});
    F('grapes','b_cellar');}catch(e){}

  /* דוודים: מאוורר קיר מסתובב, מהר יותר אחרי לחיצה */
  try{var a3=gp(1.2,0,29.68,PI),fan=new T.Group(),fs=0;
    ad(a3,gB,sm(0x4a4a52,.6,.5),.6,.6,.04,0,1.9,0);ad(a3,gC,sm(0x0a0a0e,.9),.27,.02,.27,0,1.9,.03).rotation.x=PI/2;
    fan.position.set(0,1.9,.07);a3.add(fan);
    for(var b=0;b<4;b++){var bl=ad(fan,gB,sm(0xd0d0d8,.4,.5,0x202028),.07,.2,.012,0,0,0);bl.position.set(Math.cos(b*PI/2)*.11,Math.sin(b*PI/2)*.11,0);bl.rotation.z=b*PI/2;}
    ad(fan,gC,sm(0xc0c0c8,.3,.8),.025,.02,.025,0,0,0).rotation.x=PI/2;
    anims.push(function(t){if(!inRoom('b_boiler'))return;fs=Math.max(0,fs-.01);fan.rotation.z=-t*(2+fs*14);});
    item('b14_fan',1.2,1.9,29.4,.6,['מאוורר אוורור ישן 🌀. מזיז אוויר חם ואבק.','מי שהתקין אותו שכח לחבר חשמל. הוא מסתובב מהחום.','המאוורר מזמזם נעים. כמעט כמו מנגינת חנוכה.'],function(){fs=1.3;blip(300,500,.12);});
    F('fan','b_boiler');}catch(e){}

  /* מחסן: ארגז סופגניות עם אדים */
  try{var a4=gp(7.3,0,24.9,0),st=[];
    ad(a4,gB,sm(0x9a6a34,.9),.5,.2,.4,0,.1,0);ad(a4,gB,sm(0x7a5226,.9),.46,.02,.36,0,.21,0);
    var dm=sm(0xc88a3c,.7),sg=sm(0xf2e8d8,.9);
    for(var r=0;r<6;r++){var x=-.13+(r%3)*.13,z=-.07+Math.floor(r/3)*.14;ad(a4,gT,dm,.06,.06,.05,x,.25,z).rotation.x=PI/2;ad(a4,gS,sg,.03,.01,.03,x,.28,z);}
    var sm2=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.25,depthWrite:false});
    for(var s=0;s<3;s++){var p=ad(a4,gS,sm2,.03,.03,.03,0,.3,0);p.userData.p=s/3;st.push(p);}
    anims.push(function(t){if(!inRoom('b_storage'))return;for(var i=0;i<3;i++){var u=(t*.5+st[i].userData.p)%1;st[i].position.set(-.1+i*.1+Math.sin(t+i)*.03,.3+u*.4,0);st[i].material===sm2&&0;st[i].scale.setScalar(.025+u*.03);}});
    item('b14_donuts',7.3,.4,24.9,.6,['ארגז סופגניות 🍩. עדיין חמות, ואף אחד לא יודע מי הכין אותן.','סוכר אבקה על האצבעות. ראיה מרשיעה.','"סופגנייה אחת בלבד", אמר הארגז. הוא שיקר.'],function(){blip(500,700,.1);});
    F('donuts','b_storage');}catch(e){}

  /* כביסה: גיגית עץ עם מים ורחש גלים */
  try{var a5=gp(-8.5,0,30.9,0),wv;
    ad(a5,gC,sm(0x8a6232,.9),.4,.28,.4,0,.14,0);ad(a5,gC,sm(0x3a2a18,.8),.36,.02,.36,0,.29,0);
    wv=ad(a5,gC,new T.MeshStandardMaterial({color:0x6aa8d8,roughness:.1,transparent:true,opacity:.8}),.33,.004,.33,0,.275,0);
    var bb=ad(a5,gS,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}),.04,.015,.04,.05,.285,.04);
    ad(a5,gB,sm(0xd8d0c0,.9),.12,.03,.07,-.12,.3,.08);
    anims.push(function(t){if(!inRoom('b_laundry'))return;wv.scale.set(.33+Math.sin(t*2)*.01,.004,.33+Math.cos(t*1.7)*.01);bb.position.x=.05+Math.sin(t*.8)*.08;bb.position.z=.04+Math.cos(t*.6)*.08;});
    item('b14_tub',-8.5,.35,30.9,.6,['גיגית כביסה מעץ 🛁. מים פושרים ובועות סבון.','פעם כיבסו כך את הטליתות לפני החג.','הסבון בצד. מישהו כבר התחיל, ועזב באמצע.'],function(){wv.scale.x=.4;blip(400,300,.15);});
    F('tub','b_laundry');}catch(e){}

  /* כספת: ערימת מטילי זהב עם ברק מסתובב */
  try{var a6=gp(-2.4,0,34.6,0),gl;
    var gm2=sm(0xe0b030,.25,.9,0x2a1c00);
    for(var u=0;u<3;u++)for(var v=0;v<3-u;v++)ad(a6,gB,gm2,.2,.07,.1,-.1*(2-u)+v*.2+(.0),.04+u*.075,0);
    ad(a6,gB,gm2,.2,.07,.1,0,.04,.12);
    gl=ad(a6,gB,new T.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:.9}),.025,.025,.002,0,.3,.06);
    anims.push(function(t){if(!inRoom('b_vault'))return;gl.rotation.z=t*3;var k=.5+.5*Math.sin(t*3.3);gl.scale.set(.012+k*.03,.012+k*.03,.002);});
    item('b14_ingots',-2.4,.2,34.6,.6,['ערימת מטילי זהב 🪙. כבדים. אפילו מדי כבדים לנשיאה.','כל מטיל חרוט: "רכוש המשפחה". לא לקחת.','הברק בעיניים. זה בטח זהב אמיתי. או אולי סתם צבע.'],function(){blip(1500,2000,.1);});
    F('ingots','b_vault');}catch(e){}

  /* מעבר סודי: צנצנת נר דולק שהלהבה מהבהבת */
  try{var a7=gp(7.3,0,36.6,0),fl2;
    ad(a7,gC,sm(0x6a5a48,.9),.18,.18,.18,0,.09,0);
    ad(a7,gC,new T.MeshStandardMaterial({color:0xcfe8f0,transparent:true,opacity:.4,roughness:.1}),.09,.12,.09,0,.26,0);
    ad(a7,gC,sm(0xf0e8d0,.9),.025,.06,.025,0,.23,0);
    fl2=ad(a7,gS,new T.MeshBasicMaterial({color:0xffc040}),.02,.04,.02,0,.31,0);
    anims.push(function(t){if(!inRoom('b_secret'))return;fl2.scale.set(.02+Math.sin(t*17)*.004,.04+Math.sin(t*11+1)*.008,.02);fl2.position.x=Math.sin(t*7)*.003;});
    item('b14_candle',7.3,.3,36.6,.55,['נר בצנצנת 🕯️. הלהבה רועדת מרוח שלא ידוע מנין.','"חושך גדול כאן. נר קטן מספיק כדי לראות את הצעד הבא".','הנר דולק כבר שמונה ימים. או לפחות כך נראה.'],function(){blip(800,1000,.1);});
    F('candle','b_secret');}catch(e){}
});
