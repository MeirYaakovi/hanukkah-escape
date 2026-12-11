addWing('r49_extra',function(C){
  /* ריצה 49: ארבעה חפצים קטנים: פעמון שולחן (מרתף), מגדל קוביות (מרתף), קנקן דיו עם נוצה (ארכיון), גלשן נשען (בריכה כחולה). עלות לפריים: אפס מחוץ לחדר. */
  try{
  var T=C.THREE,scene=C.scene;C.feat=C.feat||{};C.feats=C.feats||[];
  function F(k,room){C.feat['extra_r49_'+k]=room;C.feats.push('r49:extra-'+k);}
  var SM={};function sm(h,r,m){var k=h+'_'+r+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r49=1;scene.add(g);return g;}
  function tn(a,d){try{if(typeof tone==='function')tone(a,d||.15,'sine',.05,0);}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  var cnt={};function say(k,a){cnt[k]=(cnt[k]||0)+1;C.toast(a[(cnt[k]-1)%a.length]);}
  function item(key,fy,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h;C.atY(fy,function(){h=C.mkHit(key,x,y,z,r);});h.material.visible=false;}
  var an=[];C.winAnim.push(function(t){for(var i=0;i<an.length;i++)an[i](t);});
  /* 1. מרתף כביסה: פעמון שולחן פליז על ארגז */
  var b1=gp(-11.8,-3.6,32.4,0),bt=0;
  ad(b1,gB,sm(0x5a3a1a,.8),.22,.2,.22,0,.1,0);ad(b1,gC,sm(0xc8a24a,.35,.7),.1,.012,.1,0,.21,0);
  var dome=ad(b1,gS,sm(0xd8b25a,.3,.8),.08,.06,.08,0,.22,0);ad(b1,gC,sm(0x8a1a1a,.5),.012,.02,.012,0,.29,0);
  an.push(function(t){if(bt>0){bt=Math.max(0,bt-.02);dome.rotation.z=Math.sin(bt*40)*.12*bt;}});
  item('b49_bell',-3.6,-11.8,.45,32.4,.6,['🛎️ דינג! אף אחד לא בא לשירות.','🛎️ הפעמון מצלצל בכל המרתף.','🛎️ דינג דינג. הכביסה לא מגיבה.'],function(){bt=1;tn(1568,.3);setTimeout(function(){tn(2093,.25);},90);});
  F('bell','b_laundry');
  /* 2. מחסן: מגדל קוביות עץ שמתנדנד */
  var b2=gp(6.5,-3.6,23.6,0),tw=new T.Group(),tt=0;b2.add(tw);
  [0xc0392b,0x2e86c1,0xf1c40f,0x27ae60,0xe67e22].forEach(function(c,i){ad(tw,gB,sm(c,.7),.16-i*.012,.16,.16-i*.012,(i%2?.012:-.012),.08+i*.16,0);});
  an.push(function(t){if(tt>0){tt=Math.max(0,tt-.016);tw.rotation.z=Math.sin(tt*18)*.07*tt;}});
  item('b49_blocks',-3.6,6.5,.45,23.6,.6,['🧱 מגדל קוביות. הוא מתנדנד, אבל עומד.','🧱 עוד קובייה אחת והכול נופל.','🧱 מישהו כאן בנה ולא סיים.'],function(){tt=1;tn(300,.1);});
  F('blocks','b_storage');
  /* 3. ארכיון: קנקן דיו עם נוצה מתנדנדת */
  var b3=gp(-7.62,0,4.95,0),qu=new T.Group(),qt=0;ad(b3,gB,sm(0x4a2e18,.7),.4,.7,.3,0,.35,0);ad(b3,gC,sm(0x15151f,.3,.4),.07,.09,.07,0,.74,0);
  qu.position.set(0,.8,0);b3.add(qu);ad(qu,gC,sm(0xf4efe0,.9),.008,.28,.008,.03,.14,0).rotation.z=-.3;ad(qu,gS,sm(0xf4efe0,.9),.03,.12,.01,.07,.22,0).rotation.z=-.3;
  an.push(function(t){if(!inRoom('archive'))return;qu.rotation.z=Math.sin(t*1.2)*.04+(qt>0?Math.sin(qt*20)*.15*qt:0);if(qt>0)qt=Math.max(0,qt-.02);});
  item('h49_quill',0,-7.62,.9,4.95,.5,['🪶 קנקן דיו ונוצה. הדיו עוד רטוב.','🪶 הנוצה כותבת מילה ונעצרת.','🪶 כאן נכתבו הרבה סודות.'],function(){qt=1;tn(700,.1);});
  F('quill','archive');
  /* 4. בריכה כחולה: גלשן נשען על עמוד */
  var b4=gp(4.4,0,-13.6,0.3);ad(b4,gB,sm(0xf4f4f4,.4),.28,1.3,.04,0,.68,0).rotation.x=-.18;ad(b4,gB,sm(0x1e90ff,.4),.1,1.1,.045,0,.7,.02).rotation.x=-.18;ad(b4,gB,sm(0xff6b6b,.4),.05,.04,.05,0,.1,.12);
  item('h49_surf',0,4.4,.7,-13.6,.6,['🏄 גלשן נשען. אין גלים, אבל הוא מקווה.','🏄 הגלשן יבש לגמרי.','🏄 מישהו תכנן יום בים וקיבל בריכה.']);
  F('surf','pool_b');
  }catch(e){console.error('r49_extra',e);}
});
