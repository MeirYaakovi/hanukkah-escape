/* wing_run5_floor2: ריצה 5, קומה שנייה: 2 משחקי חדר חדשים (גלריית האבות: מנורות הגלריה, האמבטיה: כדי המים)
   ועוד 4 אביזרים (שעון מטוטלת בגלריה, מחמם מגבות עם קיטור באמבטיה, מטרונום בחדר המוזיקה, ינשוף בספרייה). */
addWing('run5_floor2',function(C){
  var T=C.THREE,S=C.scene;
  if(!C.feat)C.feat={};
  C.feats=C.feats||[];
  C.roomGames=C.roomGames||{};
  function FEAT(key,room){C.feat['f2_r5_'+key]=room;C.feats.push('run5:floor2-'+key.replace(/_/g,'-'));}

  /* ========================= משחקי חדר ========================= */
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function rnd(n){return Math.floor(Math.random()*n);}
  var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;padding:0 8px';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  var last={};
  function def(id,fn,force){
    if(C.roomGames[id]&&!force)return false;
    var f=function(box,done){var g={dead:false,won:false};if(last[id])last[id].dead=true;last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;return true;}

  /* א. גלריית האבות: מנורות הגלריה (חידת "כבו את האורות" 3x3, תמיד פתירה כי נוצרת מלחיצות אקראיות) */
  try{
    def('f2_hall',function(box,g){
      head(box,'🕯️ מנורות הגלריה','תשע מנורות בגלריה דולקות. לחיצה על מנורה מחליפה אותה ואת שכנותיה (למעלה, למטה, ימין, שמאל). כבו את כולן.');
      var st=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px;color:#bfe3ff',null,box);
      var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box);
      var s,moves,cells=[];
      function press(i,arr){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)arr[rr*3+cc]^=1;});}
      function fresh(){s=[0,0,0,0,0,0,0,0,0];moves=0;var n=3+rnd(4),i;for(i=0;i<n;i++)press(rnd(9),s);if(s.join('')==='000000000')press(4,s);}
      function draw(){for(var i=0;i<9;i++){var b=cells[i];b.textContent=s[i]?'🕯️':'·';b.style.background=s[i]?'rgba(255,200,90,.35)':'rgba(0,0,0,.4)';b.style.borderColor=s[i]?'#ffe9b0':'rgba(255,255,255,.2)';}}
      function click(i){if(g.won||g.dead)return;press(i,s);moves++;try{C.sfx('pick');}catch(e){}draw();
        if(s.every(function(v){return !v;})){st.textContent='';setTimeout(function(){g.win('כל המנורות כבויות אחרי '+moves+' לחיצות: כשכל לחיצה משנה כמה דברים, כדאי לחשוב על התוצאה לפני שלוחצים.');},250);}
        else st.textContent='לחיצות: '+moves;}
      for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+';width:72px;height:72px;font-size:30px;padding:0',null,grid);b.onclick=function(){click(i);};cells.push(b);})(i);
      el('button',BTN+';display:block;margin:10px auto 0;font-size:14px','🔄 ערבוב חדש',box).onclick=function(){if(g.won)return;fresh();draw();st.textContent='';};
      g.solve=function(){var m,k,a;for(m=0;m<512;m++){a=s.slice();for(k=0;k<9;k++)if(m>>k&1)press(k,a);if(a.every(function(v){return !v;})){for(k=0;k<9;k++)if(m>>k&1)click(k);return;}}};
      fresh();draw();
    });
    FEAT('hall_lights','f2_hall');
  }catch(e){try{console.error('r5 hall game',e);}catch(_){}}

  /* ב. האמבטיה: כדי המים (מדידת כמות מדויקת בשני כדים). מחליף את אתגר האמבטיה הקודם, לכן force */
  try{
    def('f2_bath',function(box,g){
      head(box,'🪣 כדי המים','לפניכם שני כדים בלי סימוני מדידה. אפשר למלא כד, לרוקן אותו או לשפוך אותו לכד השני. צריך שבאחד הכדים יהיה בדיוק הכמות המבוקשת.');
      var VARS=[[5,3,4],[7,4,5],[8,5,6],[9,4,6],[7,5,6]],V=VARS[rnd(VARS.length)],cap=[V[0],V[1]],goal=V[2];
      var st=el('div','text-align:center;font-size:16px;min-height:22px;margin-bottom:8px;color:#ffe9b0',null,box);
      var row=el('div','display:flex;gap:14px;justify-content:center;direction:ltr',null,box);
      var lv,moves,disp=[],btns=[];
      function ops(a,i){var j=1-i,pr=Math.min(a[i],cap[j]-a[j]),o=[];
        if(a[i]<cap[i]){var f=a.slice();f[i]=cap[i];o.push(['fill'+i,f]);}
        if(a[i]>0){var e=a.slice();e[i]=0;o.push(['empty'+i,e]);}
        if(pr>0){var p=a.slice();p[i]-=pr;p[j]+=pr;o.push(['pour'+i,p]);}
        return o;}
      function draw(){for(var i=0;i<2;i++){var pc=Math.round(100*lv[i]/Math.max(cap[0],cap[1]));disp[i].fill.style.height=pc+'%';disp[i].num.textContent=lv[i]+'/'+cap[i];}
        st.textContent='המטרה: '+goal+' ליטר בכד אחד · מהלכים: '+moves;}
      function act(name){if(g.won||g.dead)return;var i=+name.slice(-1),o=ops(lv,i),k;
        for(k=0;k<o.length;k++)if(o[k][0]===name){lv=o[k][1];moves++;try{C.sfx('pick');}catch(e){}draw();
          if(lv[0]===goal||lv[1]===goal){st.textContent='';setTimeout(function(){g.win('מדדתם '+goal+' ליטר ב־'+moves+' מהלכים: אפשר למדוד בלי סימונים אם ממלאים, שופכים ומרוקנים בתבונה.');},250);}
          return;}
        try{C.sfx('bad');}catch(e){}}
      for(var i=0;i<2;i++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
        el('div','font-size:14px;color:#bfe3ff','כד של '+cap[i]+' ליטר',col);
        var tank=el('div','position:relative;width:'+(50+cap[i]*8)+'px;height:'+(40+cap[i]*14)+'px;border:3px solid #cbb27a;border-top:none;border-radius:0 0 18px 18px;background:rgba(255,255,255,.06);overflow:hidden',null,col);
        var fill=el('div','position:absolute;left:0;right:0;bottom:0;height:0;background:#3a8ad8;transition:height .25s',null,tank);
        var num=el('div','position:absolute;left:0;right:0;top:4px;text-align:center;font-weight:bold;font-size:15px;z-index:1',null,tank);
        disp[i]={fill:fill,num:num};
        [['fill'+i,'💧 מלאו'],['empty'+i,'🚰 רוקנו'],['pour'+i,'↔️ שפכו לכד השני']].forEach(function(p){var b=el('button',BTN+';font-size:14px;width:100%',p[1],col);b.onclick=function(){act(p[0]);};btns.push(b);});})(i);
      el('button',BTN+';display:block;margin:10px auto 0;font-size:14px','🔄 התחלה מחדש',box).onclick=function(){if(g.won)return;lv=[0,0];moves=0;draw();};
      g.solve=function(){var start=lv.join(','),q=[lv.slice()],par={},seen={},cur,k,i,o,key,path=[];seen[start]=1;
        while(q.length){cur=q.shift();if(cur[0]===goal||cur[1]===goal)break;
          for(i=0;i<2;i++){o=ops(cur,i);for(k=0;k<o.length;k++){key=o[k][1].join(',');if(!seen[key]){seen[key]=1;par[key]=[cur.join(','),o[k][0]];q.push(o[k][1]);}}}}
        if(!(cur[0]===goal||cur[1]===goal)){lv=[0,0];moves=0;return g.solve();}
        key=cur.join(',');while(key!==start){path.unshift(par[key][1]);key=par[key][0];}
        path.forEach(function(n){act(n);});};
      lv=[0,0];moves=0;draw();
    },true);
    FEAT('bath_jugs','f2_bath');
  }catch(e){try{console.error('r5 bath game',e);}catch(_){}}

  /* ========================= אביזרים ========================= */
  var matC={},geoC={},GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,12,8);
  function mt(c,r,m){var k=c+'_'+r+'_'+(m||0);return matC[k]||(matC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.8:r,metalness:m||0}));}
  function gcy(rt,rb,h,s){var k=rt+'_'+rb+'_'+h+'_'+s;return geoC[k]||(geoC[k]=new T.CylinderGeometry(rt,rb,h,s||10));}
  function B(g,w,h,d,m,x,y,z,rx,ry,rz){var o=new T.Mesh(GB,m);o.scale.set(w,h,d);o.position.set(x,y,z);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
  function Cy(g,rt,rb,h,m,x,y,z,s,rx,rz){var o=new T.Mesh(gcy(rt,rb,h,s),m);o.position.set(x,y,z);if(rx||rz)o.rotation.set(rx||0,0,rz||0);g.add(o);return o;}
  function Sp(g,a,b,c,m,x,y,z){var o=new T.Mesh(GS,m);o.scale.set(a,b,c);o.position.set(x,y,z);g.add(o);return o;}
  function P(x,z,ry,fn){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;fn(g);S.add(g);return g;}
  var wood=mt(0x6a4524,.7),dark=mt(0x3e2614,.7),gold=mt(0xc9a24a,.4,.5),cream=mt(0xf0e4c8,.9),brass=mt(0xb08a3a,.35,.6);
  var steamTex=C.canvasTex(64,64,function(c){var q=c.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,64,64);});
  var steamMat=new T.SpriteMaterial({map:steamTex,transparent:true,opacity:.45,depthWrite:false,fog:true});
  var pend=null,pendBoost=0,steam=[],towelHeat=0,metro=null,metroOn=0,owlHead=null,owlSpin=0;

  C.atY(3.6,function(){
    /* ג. גלריית האבות: שעון מטוטלת על הקיר המזרחי */
    try{
      P(2.62,-29.2,-Math.PI/2,function(g){
        B(g,.5,.12,.3,dark,0,.06,0);B(g,.42,1.6,.26,wood,0,.92,0);B(g,.4,.46,.28,wood,0,1.95,0);B(g,.46,.05,.3,dark,0,2.2,0);
        Cy(g,.17,.17,.02,cream,0,1.95,.145,20,Math.PI/2);B(g,.015,.12,.01,dark,0,2.0,.16);B(g,.1,.015,.01,dark,.04,1.95,.16,0,0,.5);
        B(g,.3,.88,.02,mt(0x1a1208,.6),0,.95,.131);
        pend=new T.Group();pend.position.set(0,1.32,.14);g.add(pend);
        B(pend,.012,.7,.01,brass,0,-.35,0);Cy(pend,.08,.08,.02,gold,0,-.72,0,14,Math.PI/2);
      });
      var cn=0,cm=['🕰️ שעון מטוטלת ישן. הוא מצלצל תמיד בדיוק חמש דקות אחרי כל השאר.','בונג... בונג... בונג! הנרות רעדו קצת.','מי שיעצור את המטוטלת יגלה שהזמן ממשיך בלעדיה.'];
      C.mkHit('f2r5clock',2.6,1.2,-29.2,.5);
      C.items.f2r5clock=function(){pendBoost=3;C.sfx('pick');C.toast(cm[cn++%cm.length]);};
      C.winAnim.push(function(t){if(!pend)return;if(pendBoost>0)pendBoost=Math.max(0,pendBoost-.016);pend.rotation.z=Math.sin(t*3.1)*(.16+.14*Math.min(1,pendBoost));});
      FEAT('hall_clock','f2_hall');
    }catch(e){try{console.error('r5 clock',e);}catch(_){}}

    /* ד. האמבטיה: מחמם מגבות מצינור נחושת עם קיטור עולה */
    try{
      P(-9.6,-25.52,0,function(g){
        B(g,.7,.05,.03,brass,0,.5,0);B(g,.7,.05,.03,brass,0,.8,0);B(g,.7,.05,.03,brass,0,1.1,0);
        B(g,.04,.65,.05,brass,-.33,.8,.01);B(g,.04,.65,.05,brass,.33,.8,.01);
        B(g,.56,.34,.05,mt(0x3a8a9a,.9),0,.93,.05);B(g,.56,.12,.04,mt(0xf0e4c8,.9),0,.58,.04);
        for(var i=0;i<3;i++){var sp=new T.Sprite(steamMat);sp.position.set(-.15+i*.15,1.2,.1);sp.scale.set(.01,.01,1);g.add(sp);steam.push({s:sp,o:i/3});}
      });
      var tn=0,tm=['♨️ מחמם מגבות: המגבות חמות ויבשות, ממש פינוק בחורף.','מגבת חמה אחת פלוס כוס תה היא הדרך הטובה ביותר לסיים יום חנוכה.','על הצינור תלויה מגבת עם רקמה: "ל"ו נרות בחנוכה".'];
      C.mkHit('f2r5towel',-9.6,.9,-25.4,.5);
      C.items.f2r5towel=function(){towelHeat=3;C.sfx('pick');C.toast(tm[tn++%tm.length]);};
      C.winAnim.push(function(t){var k=.5+.5*Math.min(1,towelHeat);if(towelHeat>0)towelHeat=Math.max(0,towelHeat-.016);
        for(var i=0;i<steam.length;i++){var u=((t*.35*(1+(k-.5))+steam[i].o)%1),sp=steam[i].s;sp.position.y=1.2+u*.55;sp.scale.setScalar(Math.sin(u*Math.PI)*.35*(.8+k*.4)+.001);}});
      FEAT('bath_towel_warmer','f2_bath');
    }catch(e){try{console.error('r5 towel',e);}catch(_){}}

    /* ה. חדר המוזיקה: מטרונום על כן קטן, מתנדנד בלחיצה */
    try{
      P(5.4,-26.85,Math.PI,function(g){
        B(g,.34,.7,.34,wood,0,.35,0);B(g,.4,.04,.4,dark,0,.72,0);
        Cy(g,.03,.1,.34,mt(0x7a4a22,.6),0,.91,0,4);
        B(g,.012,.28,.012,brass,0,.95,.04);
        metro=new T.Group();metro.position.set(0,.8,.045);g.add(metro);
        B(metro,.012,.3,.012,brass,0,.15,0);B(metro,.05,.035,.03,gold,0,.22,0);
      });
      var mn=0,mm=['🎼 מטרונום: טיק... טוק... טיק... הקצב קבוע, בניגוד לנכד.','♩ = 60: מי שיודע לספור עד ארבע כבר כמעט מוזיקאי.','המטרונום נעצר. הפסנתר נשם לרווחה.'];
      C.mkHit('f2r5metro',5.4,.9,-26.85,.4);
      C.items.f2r5metro=function(){metroOn=metroOn>0?0:9;C.sfx(metroOn?'ok':'pick');C.toast(metroOn?mm[mn++%2]:mm[2]);};
      C.winAnim.push(function(t){if(!metro)return;if(metroOn>0){metroOn=Math.max(0,metroOn-.016);metro.rotation.z=Math.sin(t*6.3)*.5;if(!metroOn)metro.rotation.z=0;}});
      FEAT('music_metronome','f2_music');
    }catch(e){try{console.error('r5 metro',e);}catch(_){}}

    /* ו. הספרייה: ינשוף על מוט עמידה, הראש מסתובב לאט */
    try{
      P(4.2,-22.0,Math.PI/2,function(g){
        Cy(g,.18,.2,.04,dark,0,.02,0,12);Cy(g,.02,.02,1.1,wood,0,.58,0,6);B(g,.34,.03,.03,wood,0,1.12,0);
        var body=mt(0x8a6a44,.9),belly=mt(0xd8c4a0,.9),eye=mt(0xf8e8a0,.5);
        Sp(g,.1,.15,.09,body,0,1.3,0);Sp(g,.075,.1,.04,belly,0,1.28,.055);
        owlHead=new T.Group();owlHead.position.set(0,1.46,0);g.add(owlHead);
        Sp(owlHead,.085,.08,.08,body,0,0,0);B(owlHead,.03,.05,.03,body,-.05,.08,0);B(owlHead,.03,.05,.03,body,.05,.08,0);
        Sp(owlHead,.03,.03,.015,eye,-.035,.01,.07);Sp(owlHead,.03,.03,.015,eye,.035,.01,.07);Sp(owlHead,.012,.012,.01,dark,-.035,.01,.083);Sp(owlHead,.012,.012,.01,dark,.035,.01,.083);
        Sp(owlHead,.015,.025,.015,mt(0xe0a030,.6),0,-.03,.08);
      });
      var on=0,om=['🦉 ינשוף חכם על מוט. עיניו עוקבות אחריכם, או שרק נדמה לכם.','הוּ־הוּ! הינשוף מעדיף ספרים עבים וצלילים שקטים.','הינשוף סובב את ראשו עד הסוף ונראה מרוצה מאוד מעצמו.'];
      C.mkHit('f2r5owl',4.2,1.3,-22.0,.4);
      C.items.f2r5owl=function(){owlSpin=2.5;C.sfx('pick');C.toast(om[on++%om.length]);};
      C.winAnim.push(function(t){if(!owlHead)return;if(owlSpin>0)owlSpin=Math.max(0,owlSpin-.016);owlHead.rotation.y=Math.sin(t*(.7+owlSpin*1.6))*(owlSpin>0?2.4:.9);});
      FEAT('lib_owl','f2_lib');
    }catch(e){try{console.error('r5 owl',e);}catch(_){}}
  });
});
