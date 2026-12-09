/* wing_r8_floor2: ריצה 6 - קומה שנייה: 2 משחקי חדר (צנרת באמבט, קנקני שמן במשחקים) + חתול, מובייל, עגלת ספרים, סל כביסה, גונג */
addWing('r8_floor2', function(C){
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.feats=C.feats||[];C.roomGames=C.roomGames||{};
  function F(s){C.feats.push('r8:floor2:'+s);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
  var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:16px;cursor:pointer;touch-action:manipulation;padding:0 8px;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);
    el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  var last={};
  function def(id,feat,fn){
    var f=function(box,done){var g={dead:false,won:false};if(last[id])last[id].dead=true;last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
    C.r8mix(id,f);F(feat);}

  /* 1. חדר האמבטיה: צנרת האמבט, מסובבים 9 אריחי צינור עד שהמים זורמים מהברז אל הניקוז */
  try{def('f2_bath','game:f2_bath',function(box,g){
    head(box,'🚰 צנרת האמבט','המים צריכים לזרום מהברז (מצד שמאל למעלה) אל הניקוז (מצד ימין למטה). הקישו על אריח כדי לסובב אותו.');
    var st=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var wrap=el('div','display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr',null,box);
    el('div','font-size:26px','🚰',wrap);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:4px;direction:ltr',null,wrap);
    el('div','font-size:26px','🕳️',wrap);
    var N=1,E=2,S=4,Wd=8;
    var path=[[0,0],[0,1],[0,2],[1,2],[1,1],[1,0],[2,0],[2,1],[2,2]];
    function dirTo(a,b){return b[1]>a[1]?E:b[1]<a[1]?Wd:b[0]>a[0]?S:N;}
    function opp(d){return d===N?S:d===S?N:d===E?Wd:E;}
    var need=[],cur=[],tiles=[];
    for(var i=0;i<9;i++){
      var inD=i===0?Wd:opp(dirTo(path[i-1],path[i]));
      var outD=i===8?E:dirTo(path[i],path[i+1]);
      need.push(inD|outD);
    }
    /* סידור פיזי של האריחים לפי הרשת: path[i] -> תא */
    function rot(m){return((m<<1)|(m>>3))&15;}
    var cell={};path.forEach(function(p,i){cell[p[0]*3+p[1]]=i;});
    function paint(i,ok){
      var b=tiles[i];b.textContent='';var m=cur[i],c=ok?'#5fe0ff':'#4a90c8';
      el('div','position:absolute;left:25px;top:25px;width:14px;height:14px;border-radius:7px;background:'+c,null,b);
      if(m&N)el('div','position:absolute;left:25px;top:0;width:14px;height:32px;background:'+c,null,b);
      if(m&S)el('div','position:absolute;left:25px;top:32px;width:14px;height:32px;background:'+c,null,b);
      if(m&Wd)el('div','position:absolute;left:0;top:25px;width:32px;height:14px;background:'+c,null,b);
      if(m&E)el('div','position:absolute;left:32px;top:25px;width:32px;height:14px;background:'+c,null,b);
    }
    function solved(){for(var i=0;i<9;i++)if(cur[i]!==need[i])return false;return true;}
    function repaint(){var ok=solved();for(var i=0;i<9;i++)paint(i,ok);}
    for(var r=0;r<3;r++)for(var c=0;c<3;c++)(function(i){
      var b=el('button','position:relative;width:64px;height:64px;padding:0;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:#1d2a3a;overflow:hidden;cursor:pointer;touch-action:manipulation',null,grid);
      tiles[i]=b;
      b.onclick=function(){if(g.won)return;cur[i]=rot(cur[i]);sfx('pick');repaint();
        if(solved()){st.textContent='המים זורמים אל הניקוז!';sfx('ok');setTimeout(function(){g.win('כל הצינורות מחוברים: מים זורמים רק כשהחלקים מתיישרים בזה אחר זה.');},500);}};
    })(cell[r*3+c]);
    for(i=0;i<9;i++){cur[i]=need[i];var k=1+Math.floor(Math.random()*3);while(k--)cur[i]=rot(cur[i]);}
    if(solved())cur[1]=rot(rot(rot(cur[1])));
    if(solved())cur[0]=rot(cur[0]);
    st.textContent='סובבו עד שהמים מגיעים לניקוז.';repaint();
    g.solve=function(){for(var j=0;j<9;j++)cur[j]=need[j];repaint();st.textContent='המים זורמים אל הניקוז!';setTimeout(function(){g.win('כל הצינורות מחוברים: מים זורמים רק כשהחלקים מתיישרים בזה אחר זה.');},0);};
  });}catch(e){try{console.error('r8_floor2 game bath',e);}catch(_){}}

  /* 2. חדר המשחקים: קנקני השמן, מדידת כמות מדויקת בעזרת שני קנקנים (מילוי, ריקון ושפיכה) */
  try{def('f2_games','game:f2_games',function(box,g){
    var cfgs=[[5,3,4],[7,3,5],[4,3,2],[7,5,6]];
    var cf=cfgs[Math.floor(Math.random()*cfgs.length)],cap=[cf[0],cf[1]],goal=cf[2];
    head(box,'🫗 קנקני השמן','צריך בדיוק '+goal+' מידות שמן לחנוכייה. יש קנקן של '+cap[0]+' וקנקן של '+cap[1]+' (בלי סימונים). מלאו, רוקנו ושפכו מקנקן לקנקן עד שאחד מהם מכיל '+goal+'.');
    var st=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:18px;justify-content:center;align-items:flex-end;direction:ltr;margin-bottom:10px',null,box);
    var v=[0,0],bars=[],lbl=[];
    for(var j=0;j<2;j++){var col=el('div','text-align:center',null,row);
      var jar=el('div','position:relative;width:70px;height:'+(cap[j]*22+12)+'px;border:3px solid #cfe0ee;border-top:none;border-radius:0 0 14px 14px;background:rgba(255,255,255,.07);overflow:hidden',null,col);
      bars[j]=el('div','position:absolute;left:0;right:0;bottom:0;background:#e8b830;transition:height .2s',null,jar);
      lbl[j]=el('div','font-size:16px;margin-top:4px',null,col);}
    function draw(){for(var j=0;j<2;j++){bars[j].style.height=(v[j]/cap[j]*100)+'%';lbl[j].textContent=v[j]+' / '+cap[j];}}
    function chk(){draw();if(v[0]===goal||v[1]===goal){st.textContent='בדיוק '+goal+' מידות!';sfx('ok');setTimeout(function(){g.win('מדדתם '+goal+' מידות שמן בלי שום סימון: אפשר למדוד גם בלי סרגל אם חושבים בסדר הנכון.');},400);}}
    function op(k){
      if(k===0)v[0]=cap[0];else if(k===1)v[1]=cap[1];else if(k===2)v[0]=0;else if(k===3)v[1]=0;
      else if(k===4){var t=Math.min(v[0],cap[1]-v[1]);v[0]-=t;v[1]+=t;}
      else{var u=Math.min(v[1],cap[0]-v[0]);v[1]-=u;v[0]+=u;}}
    var names=['מלאו את הגדול','מלאו את הקטן','רוקנו את הגדול','רוקנו את הקטן','שפכו גדול ← קטן','שפכו קטן ← גדול'];
    var bw=el('div','display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:320px;margin:0 auto',null,box);
    names.forEach(function(n,k){el('button',BTN,n,bw).onclick=function(){if(g.won)return;op(k);sfx('pick');chk();};});
    el('button',BTN+'display:block;margin:8px auto 0;font-size:14px','🔄 התחלה מחדש',box).onclick=function(){if(g.won)return;v=[0,0];st.textContent='';draw();};
    /* פתרון: חיפוש לרוחב על מצבי הקנקנים */
    g.solve=function(){
      var q=[[0,0,[]]],seen={'0,0':1},ans=null;
      while(q.length&&!ans){var s=q.shift();
        for(var k=0;k<6;k++){var sv=v;v=[s[0],s[1]];op(k);var n=[v[0],v[1]];v=sv;var key=n[0]+','+n[1];if(seen[key])continue;seen[key]=1;
          var p=s[2].concat([k]);if(n[0]===goal||n[1]===goal){ans=p;break;}q.push([n[0],n[1],p]);}}
      v=[0,0];(ans||[]).forEach(op);chk();};
    draw();st.textContent='';
  });}catch(e){try{console.error('r8_floor2 game games',e);}catch(_){}}

  /* ===== עצמים חדשים (בלי הצללה, אנימציה זולה, בלי אורות) ===== */
  var anims=[];
  function grp(x,z,ry,fn){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;fn(g);g.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});C.scene.add(g);return g;}
  function msgs(slug,item,x,y,z,r,list,snd,extra){
    C.mkHit(item,x,y,z,r);var n=0;
    C.items[item]=function(){sfx(snd||'pick');if(extra)extra();C.toast(list[n++%list.length]);};F(slug);}
  var WD=0x6a4524,BR=0xb8923a;

  /* 3. חדר השינה: חתול ישן על כרית ליד החלון, נושם לאט */
  try{(function(){
    var a=C.putAnimal('cat',-10.3,-18.3,.9,.7);a.g.position.y=Y0+.12;
    var pil=new T.Group();pil.position.set(-10.3,Y0,-18.3);C.lc(pil,.3,.3,.12,0x7a3a4a,0,.06,0);C.lc(pil,.24,.24,.02,0xd8b868,0,.125,0);C.scene.add(pil);
    var base=a.g.scale.x;
    anims.push(function(t){var b=1+Math.sin(t*1.6)*.03;a.g.scale.set(base,base*b,base);});
    msgs('master:sleepycat','r8f_cat',-10.3,Y0+.45,-18.3,.45,['😺 חתול ישן על כרית. הוא נושם לאט ומתעלם מכל העולם.','פרררר. החתול פקח עין אחת, בדק שאין סיכון, וחזר לישון.','החתול חולם על סופגנייה גדולה. לפחות כך אומרים הזנב והשפם.'],'pick');
  })();}catch(e){try{console.error('r8_floor2 cat',e);}catch(_){}}

  try{C.atY(Y0,function(){
    /* 4. חדר הילדים: מובייל ירחים וכוכבים שמסתובב מעל הרצפה */
    var mob=null;
    grp(7.2,-18.6,0,function(g){
      C.lc(g,.006,.006,.55,0xcfc8b8,0,2.92,0);
      mob=new T.Group();mob.position.set(0,2.62,0);
      C.lc(mob,.2,.2,.012,0xd8b868,0,0,0);
      for(var i=0;i<4;i++){var a=i*PI/2,x=Math.cos(a)*.17,z=Math.sin(a)*.17;
        C.lc(mob,.003,.003,.2,0xcfc8b8,x,-.1,z);
        if(i%2)C.cone(mob,.05,.1,0xf4d46a,x,-.25,z,0);
        else C.ell(mob,.045,.045,.02,0xf4eedc,x,-.25,z);}
      g.add(mob);
    });
    anims.push(function(t){if(mob){mob.rotation.y=t*.5;mob.rotation.z=Math.sin(t*.9)*.03;}});
    msgs('nurs:mobile','r8f_mobile',7.2,2.45,-18.6,.4,['🌙 מובייל ירחים וכוכבים מעל הרצפה. הוא מסתובב לאט, כמו שירת ערש.','הכוכב הצהוב ביקש להישאר ער עוד שיר אחד.','מי שמסתכל על המובייל מספיק זמן נרדם. נבדק על שלושה דודים.'],'ok');

    /* 5. הספרייה: עגלת ספרים על גלגלים */
    grp(5.0,-25.65,.1,function(g){
      var cols=[0x8a2a2a,0x2a4c8a,0x2a6a3a,0xb8923a,0x5a2a6a,0xa8602a];
      C.lm(g,.8,.03,.36,WD,0,.34,0);C.lm(g,.8,.03,.36,WD,0,.72,0);C.lm(g,.8,.03,.36,WD,0,.1,0);
      C.lm(g,.03,.7,.34,WD,-.39,.4,0);C.lm(g,.03,.7,.34,WD,.39,.4,0);
      for(var i=0;i<4;i++){C.lc(g,.03,.03,.04,0x2a2a2a,i%2?.34:-.34,.03,i<2?.14:-.14);}
      [[.34,.2],[.72,.0]].forEach(function(s,r){for(var k=0;k<6;k++){var h=.16+((k*3+r)%3)*.03;C.lm(g,.045,h,.2,cols[(k+r*2)%6],-.32+k*.1,s[0]+.015+h/2,0);}});
      C.lm(g,.5,.05,.22,0x8a2a2a,.0,.76,0);C.lm(g,.5,.05,.22,0x2a6a3a,.0,.81,.01);
      C.lc(g,.012,.012,.34,BR,.0,.88,.18).rotation.z=PI/2;C.lm(g,.02,.2,.02,BR,-.2,.8,.18);C.lm(g,.02,.2,.02,BR,.2,.8,.18);
    });
    msgs('lib:bookcart','r8f_bookcart',5.0,.5,-25.65,.45,['📚 עגלת ספרים על גלגלים. מישהו שכח להחזיר אותם למדף כבר שבוע.','העגלה חורקת קצת. כנראה כי היא נושאת יותר מדי שירה.','בספרייה אומרים: ספר שנלקח ולא חזר, ימצא את דרכו חזרה בסוף החנוכה.'],'pick');

    /* 6. חדר האמבטיה: סל כביסה עם גרב שמבצבצת */
    grp(-11.1,-26.0,0,function(g){
      C.lc(g,.2,.17,.55,0xc8a46a,0,.28,0);C.lc(g,.21,.21,.03,0xa88444,0,.57,0);
      C.lc(g,.2,.2,.015,0xb89454,0,.35,0);C.lc(g,.2,.2,.015,0xb89454,0,.18,0);
      C.lm(g,.16,.05,.1,0x4a90c8,.04,.62,0);C.lm(g,.03,.12,.05,0xe8e0d0,.1,.68,0);
    });
    msgs('bath:hamper','r8f_hamper',-11.1,.5,-26.0,.4,['🧺 סל כביסה. מבצבצת ממנו גרב כחולה שמחפשת את בת הזוג שלה.','הכביסה מלאה, והמכונה במרתף מחכה. נשמע כמו תוכנית לשבוע הבא.','בתוך הסל מצאתם כובע רחצה. הוא פשוט שייך לברווזון.'],'pick');

    /* 7. חדר המוזיקה: גונג קטן במסגרת עץ, מתנדנד אחרי הקשה */
    var gong=null,gs=0;
    grp(3.95,-27.2,PI/2,function(g){
      C.lm(g,.05,1.4,.05,WD,-.4,.7,0);C.lm(g,.05,1.4,.05,WD,.4,.7,0);C.lm(g,.9,.05,.05,WD,0,1.38,0);C.lm(g,.9,.05,.08,WD,0,.05,0);
      gong=new T.Group();gong.position.set(0,1.35,0);
      C.lc(gong,.003,.003,.2,0xcfc8b8,0,-.1,0);
      var d=C.lc(gong,.26,.26,.025,BR,0,-.45,0);d.rotation.x=PI/2;
      var d2=C.lc(gong,.07,.07,.03,0x8a6a2a,0,-.45,.012);d2.rotation.x=PI/2;
      g.add(gong);
    });
    anims.push(function(t){if(gong){gs=Math.max(0,gs-.012);gong.rotation.z=Math.sin(t*7)*gs*.12;}});
    msgs('music:gong','r8f_gong',3.95,.9,-27.2,.45,['🔔 גונג קטן במסגרת עץ. בוּוּוּם! הצליל נמשך עוד כמה שניות.','הגונג ענה בצליל עמוק. השכנים בקומה למטה רטנו.','מי שמכה בגונג בעדינות מקבל שקט. מי שמכה חזק מקבל בעיקר כאב אוזניים.'],'ok',function(){gs=1.5;});
  });}catch(e){try{console.error('r8_floor2 objects',e);}catch(_){}}
  C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});
});
