/* wing_r65_roles (ריצה 65): מתייוון - "פתקים דביקים" (ev/r65note, 2 שימושים), מתייוון - "קשקושי טוש" (ev/r65scrib, 2 שימושים),
   מארח - "עדר כבשים" (ev/r65sheep), סאונד: מטוס רחוק, סאונד: גלים רחוקים, ביצועים: האטת עדכון הצללים של אור הטירה הקבוע (CASTLE.roles65.shadowThrottle).
   עלות לפריים: אפס לאפקטים (CSS בזמן הפעלה, אלמנט אחד לכל אפקט). */
addWing('r65_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r65_'+k]=t||'roles';C.feats.push('r65:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles65=C.roles65||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r65note==null)m.tk.r65note=2;if(m.tk.r65scrib==null)m.tk.r65scrib=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r65nt{0%{opacity:0;transform:translateY(-30px) rotate(0) scale(.6)}12%{opacity:1}88%{opacity:1}100%{opacity:0}}@keyframes r65sc{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes r65fd{0%{opacity:0}8%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r65sh{0%{transform:translateX(-14vw)}100%{transform:translateX(114vw)}}@keyframes r65hp{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: פתקים דביקים - שישה פתקים צהובים נדבקים על המסך (7 שניות, לא חוסמים לחיצות) ---- */
  var nt={e:null,t:0},NT=['זה לא הנר הנכון','שכחתם משהו?','מישהו מסתכל עליכם','אל תסמכו על אף אחד','להזכיר: לקנות סופגניות','הדלת הייתה פתוחה, נכון?'];
  function notes(){try{css();clean(nt);
    nt.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++){var p=el('div','position:absolute;width:118px;padding:10px 8px;background:#ffe86a;color:#4a3a10;font-size:14px;font-weight:bold;text-align:center;direction:rtl;box-shadow:2px 4px 8px rgba(0,0,0,.45);opacity:0;animation:r65nt 6.4s ease-out '+(i*.35)+'s 1 both',NT[i],nt.e);
      p.style.left=(2+(i%3)*30+Math.random()*6)+'%';p.style.top=(10+Math.floor(i/3)*38+Math.random()*14)+'%';p.style.transform='rotate('+(-9+Math.random()*18)+'deg)';}
    clearTimeout(nt.t);nt.t=setTimeout(function(){clean(nt);},8800);
    for(var k=0;k<4;k++)tn(1300-k*60,.03,'square',.004,k*.35);}catch(e){}}
  API.notes=notes;
  API.sendNotes=function(){var t=myTeam();if(!t)return false;C.pub('ev/r65note',{t:t,ts:C.nowT()});return true;};
  C.evh.r65note=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;notes();C.toast('📌 פתקים נדבקו על המסך שלכם!');}catch(e){}};
  reg('tk_note');

  /* ---- מתייוון 2: קשקושי טוש - שלושה קווים מרושלים נמתחים על המסך ונמוגים ---- */
  var sc={e:null,t:0};
  function scrib(){try{css();clean(sc);
    var NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');
    s.setAttribute('viewBox','0 0 100 100');s.setAttribute('preserveAspectRatio','none');
    s.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:62;pointer-events:none;opacity:0;animation:r65fd 6.6s ease-in-out 1 both';
    var cols=['#d62a2a','#2a4ad6','#1a1a1a'];
    for(var i=0;i<3;i++){var d='M'+(5+Math.random()*10)+' '+(15+i*30+Math.random()*10);
      for(var k=1;k<=7;k++)d+=' L'+(5+k*13+Math.random()*6)+' '+(10+i*30+(k%2?22:2)+Math.random()*10);
      var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke',cols[i]);p.setAttribute('stroke-width','5');
      p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');p.setAttribute('pathLength','1');p.setAttribute('vector-effect','non-scaling-stroke');
      p.style.cssText='stroke-dasharray:1;stroke-dashoffset:1;opacity:.8;animation:r65sc 1.5s ease-out '+(i*1.1)+'s 1 forwards';s.appendChild(p);}
    document.body.appendChild(s);sc.e=s;
    clearTimeout(sc.t);sc.t=setTimeout(function(){clean(sc);},7000);
    for(var j=0;j<9;j++)tn(700+(j%3)*220,.05,'sawtooth',.004,j*.4);}catch(e){}}
  API.scrib=scrib;
  API.sendScrib=function(){var t=myTeam();if(!t)return false;C.pub('ev/r65scrib',{t:t,ts:C.nowT()});return true;};
  C.evh.r65scrib=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;scrib();C.toast('🖍️ מישהו קשקש על המסך שלכם!');}catch(e){}};
  reg('tk_scrib');

  /* ---- מארח: עדר כבשים חולף בתחתית המסך אצל כולם ---- */
  var sh={e:null,t:0};
  function sheep(){try{css();clean(sh);
    sh.e=el('div','position:fixed;left:0;right:0;bottom:9%;height:60px;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<5;i++){var w=el('div','position:absolute;left:0;top:0;font-size:'+(34+(i%2)*8)+'px;animation:r65sh '+(7.5+(i%3)*.4)+'s linear '+(i*.9)+'s 1 both',null,sh.e);
      el('div','animation:r65hp .6s ease-in-out '+(i*.13)+'s infinite','🐑',w);}
    clearTimeout(sh.t);sh.t=setTimeout(function(){clean(sh);},13000);
    [0,1.6,3.4].forEach(function(d){tn(420,.35,'sawtooth',.01,d);tn(360,.35,'sawtooth',.01,d+.18);});}catch(e){}}
  API.sheep=sheep;
  API.sendSheep=function(){C.pub('ev/r65sheep',{ts:C.nowT()});sheep();C.showAnn('🐑 המארח שחרר עדר כבשים בטירה!');return true;};
  C.evh.r65sheep=function(){try{sheep();C.feedLine({e:'🐑',n:'המארח',m:'עדר כבשים חוצה את הטירה',t:''});}catch(e){}};
  reg('host_sheep');

  /* ---- סאונד 1: מטוס רחוק (זמזום נמוך שעולה ויורד) ---- */
  API.plane=function(){var f=[96,102,108,112,108,100,92,84];f.forEach(function(v,i){tn(v,.9,'sawtooth',.0045,i*.55);tn(v*2.01,.9,'sine',.0025,i*.55);});return true;};
  /* ---- סאונד 2: גלים רחוקים (שלוש התנפצויות עדינות) ---- */
  API.waves=function(){[0,2.4,4.9].forEach(function(d){for(var k=0;k<5;k++)tn(180+k*45+Math.random()*30,.9,'triangle',.003,d+k*.12);tn(90,1.6,'sine',.006,d);});return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||''),x=Math.random();
    if(/^(g_pond|exit_|pool_)/.test(r)){if(x<.2)API.waves();}
    else if(/^(g_|attic_|tower)/.test(r)){if(x<.1)API.plane();}}catch(e){}},19000);
  reg('snd_plane','snd');reg('snd_waves','snd');

  /* ---- ביצועים: האור הראשי של הטירה קבוע וצל נקודתי מצייר את הסצנה 6 פעמים בכל פריים. מעדכנים מפת צללים רק פעם בכ-20 פריימים וכשהשחקן בטווח האור ---- */
  var fr=0,thr=false,rd0=null,cam0=null,lt=null,sw=new C.THREE.Mesh(new C.THREE.PlaneGeometry(.001,.001),new C.THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
  sw.frustumCulled=false;C.scene.add(sw);
  sw.onBeforeRender=function(rd,sc,cam){try{
    if(!rd0){rd0=rd;cam0=cam;sc.traverse(function(o){if(!lt&&o.isPointLight&&o.castShadow)lt=o;});}
    if(!thr||!rd.shadowMap.enabled)return;
    rd.shadowMap.autoUpdate=false;fr++;
    if(fr<90||fr%20===0){var cp=cam.position;if(fr<90||!lt||Math.abs(cp.x-lt.position.x)<16&&Math.abs(cp.z-lt.position.z)<16)rd.shadowMap.needsUpdate=true;}}catch(e){}};
  API.shadowThrottle=function(on){thr=on!==false;if(!thr&&rd0)rd0.shadowMap.autoUpdate=true;return thr;};
  API.renderer=function(){return rd0;};API.camera=function(){return cam0;};
  

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles61');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles61';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('📌 פתקים דביקים','r65note',API.sendNotes,'📌 הפתקים נשלחו לקבוצה השנייה.');
    row('🖍️ קשקושי טוש','r65scrib',API.sendScrib,'🖍️ הקשקושים נשלחו לקבוצה השנייה.');
  }catch(e){console.error('r65 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles61'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles61';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🐑 עדר כבשים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendSheep();msg.textContent='🐑 הכבשים יצאו לדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r65 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r65_roles',e);}});
