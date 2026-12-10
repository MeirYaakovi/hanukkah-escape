var rep=[];function F(m){rep.push('FAIL '+m);}function P(m){rep.push('PASS '+m);}function I(m){rep.push('INFO '+m);}
me.inv=me.inv||{};me.id=me.id||'tester';
setupChallenges();
var ST=0.1;
function key(i,j){return i+','+j;}
// flood fill from a point using walkOK; returns Set of cells and set of rooms touched
function flood(sx,sz){
  var seen={},q=[[Math.round(sx/ST),Math.round(sz/ST)]],rooms={};seen[key(q[0][0],q[0][1])]=1;
  while(q.length){var c=q.pop(),x=c[0]*ST,z=c[1]*ST;var r=roomAtPos(x,z);if(r)rooms[r.id]=1;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var i=c[0]+d[0],j=c[1]+d[1],k=key(i,j);if(seen[k])return;if(!walkOK(i*ST,j*ST))return;seen[k]=1;q.push([i,j]);});}
  return {seen:seen,rooms:rooms};
}
function setAllOpen(){CONNS.forEach(function(c){connOpen[c.room]=true;});}
function lockState(){updateLocks();}
// 1. spawns walkable & inside own room
ROOMS.forEach(function(r){var s=r.spawn;if(!walkOK(s[0],s[1]))F('spawn לא ניתן להליכה: '+r.id);else if(roomAtPos(s[0],s[1])&&roomAtPos(s[0],s[1]).id!==r.id){var o=roomAtPos(s[0],s[1]);if(o.y===r.y)I('spawn של '+r.id+' בתוך '+o.id+' (חפיפת חדרים)');else F('spawn של '+r.id+' בקומה אחרת ('+o.id+')');}});
// room overlaps at different y
for(var a=0;a<ROOMS.length;a++)for(var b2=a+1;b2<ROOMS.length;b2++){var A=ROOMS[a],B=ROOMS[b2];var ox=Math.min(A.b[1],B.b[1])-Math.max(A.b[0],B.b[0]),oz=Math.min(A.b[3],B.b[3])-Math.max(A.b[2],B.b[2]);if(ox>0.01&&oz>0.01){var d=Math.abs((A.y||0)-(B.y||0));if(d>0.01)I('חפיפה בין קומות: '+A.id+'/'+B.id+' '+ox.toFixed(2)+'x'+oz.toFixed(2)+' y '+A.y+'/'+B.y);else F('חדרים חופפים באותה קומה: '+A.id+'/'+B.id+' '+ox.toFixed(2)+'x'+oz.toFixed(2));}}
// 2. geometric reachability with every door open
setAllOpen();
var h=ridx('hall');var f=flood(h.spawn[0],h.spawn[1]);
ROOMS.forEach(function(r){if(!f.rooms[r.id])F('חדר לא נגיש גיאומטרית מהאולם (גם עם כל הדלתות פתוחות): '+r.id);});
if(!rep.some(function(x){return x.indexOf('לא נגיש')>=0;}))P('כל '+ROOMS.length+' החדרים נגישים גיאומטרית');
// spawn reachable from hall
ROOMS.forEach(function(r){var s=r.spawn;if(!f.seen[key(Math.round(s[0]/ST),Math.round(s[1]/ST))])F('נקודת הופעה לא מחוברת לאולם: '+r.id);});
// 3. conn sanity: each conn overlaps at least one room, and its width >=0.5; ramp ends meet floors
CONNS.forEach(function(c,i){var rc=c.rect;var ov=ROOMS.filter(function(r){return Math.min(r.b[1],rc[1])-Math.max(r.b[0],rc[0])>=0&&Math.min(r.b[3],rc[3])-Math.max(r.b[2],rc[2])>=0;});
  var w=Math.min(rc[1]-rc[0],rc[3]-rc[2]);
  if(ov.length<1&&!c.ramp)F('פתח #'+i+' ('+c.room+') מחבר פחות משני חדרים: '+ov.map(function(r){return r.id;}));
  if(w<0.2)F('פתח צר מדי #'+i+' ('+c.room+') רוחב '+w.toFixed(2));
  if(c.ramp&&Math.abs(c.ramp.a[1]-c.ramp.b[1])>0.01){var rp=c.ramp;var lo=rp.a[0],hi=rp.b[0];
    // ends: sample just outside both ends along axis, at mid of cross axis
    var mid=c.ramp.axis==='z'?(rc[0]+rc[1])/2:(rc[2]+rc[3])/2;
    function pt(v){return rp.axis==='z'?[mid,v]:[v,mid];}
    [[lo,rp.a[1],-1],[hi,rp.b[1],1]].forEach(function(e){var dir=(hi>lo?1:-1)*e[2];var p=pt(e[0]+dir*0.15);var ok=walkOK(p[0],p[1]);var r=roomAtPos(p[0],p[1]);
      if(!ok)F('רמפה #'+i+' ('+c.room+') קצה לא מחובר ל-'+JSON.stringify(p));
      else{var gy=groundY(p[0],p[1]);if(Math.abs(gy-e[1])>0.3)F('רמפה #'+i+' ('+c.room+') קצה '+JSON.stringify(p)+' גובה רצפה '+gy.toFixed(2)+' מול רמפה '+e[1]);}});}
});
// 4. ground continuity: neighbouring walkable cells with y jump > .45
(function(){var worst=[],cnt=0;Object.keys(f.seen).forEach(function(k){var p=k.split(',').map(Number),x=p[0]*ST,z=p[1]*ST,y0=groundY(x,z);[[1,0],[0,1]].forEach(function(d){var x2=x+d[0]*ST,z2=z+d[1]*ST;if(!walkOK(x2,z2))return;var nearR=CONNS.some(function(c){return c.ramp&&Math.abs(c.ramp.a[1]-c.ramp.b[1])>0.01&&x>=c.rect[0]-0.25&&x<=c.rect[1]+0.25&&z>=c.rect[2]-0.25&&z<=c.rect[3]+0.25;});var dy=Math.abs(groundY(x2,z2)-y0);if(dy>0.45&&!nearR){cnt++;if(worst.length<12)worst.push([x.toFixed(1),z.toFixed(1),y0.toFixed(2),groundY(x2,z2).toFixed(2)].join('/'));}});});
  if(cnt)F('קפיצת גובה רצפה בין צעדים ('+cnt+'): '+worst.join(' '));else P('גובה הרצפה רציף בכל המסלולים');})();
// 5. locked state: nothing reachable that roomState says locked (bypass) -- state: fresh player
function realLock(){me.inv={};me.inv.rc={};updateLocks();}
realLock();
var fl=flood(h.spawn[0],h.spawn[1]);
ROOMS.forEach(function(r){var st=roomState(r);if(fl.rooms[r.id]&&!st.ok&&r.id!=='hall')F('עקיפת מנעול: חדר נעול נגיש ללא התקדמות: '+r.id+' ('+st.why+')');});
// door ordering: which rooms reachable fresh
I('נגישים בתחילה: '+Object.keys(fl.rooms).join(','));
// 6. progression simulation
function reachable(){updateLocks();var s=flood(h.spawn[0],h.spawn[1]);return s.rooms;}
function sim(setup,label){
  me.inv={rc:{}};setup&&setup();updateLocks();var solved={},guard=0,steps=[];
  while(guard++<200){var rr=reachable(),prog=false;
    for(var i=0;i<ROOMS.length;i++){var r=ROOMS[i];if(rr[r.id]&&!NOCHAL[r.id]&&!solved[r.id]&&roomState0(r)&&true){solved[r.id]=1;me.inv.rc[r.id]=1;prog=true;steps.push(r.id);break;}}
    var bad=[];ROOMS.forEach(function(r){if(rr[r.id]&&!roomState(r).ok)bad.push(r.id);});if(bad.length)F(label+': עקיפת מנעול אחרי '+steps.length+' אתגרים: '+bad.join(','));
    if(!prog)break;}
  var rr2=reachable(),miss=[];ROOMS.forEach(function(r){if(!rr2[r.id])miss.push(r.id+'('+roomState(r).why+')');});
  I(label+': נפתרו '+Object.keys(solved).length+' אתגרים; חדרים שלא הושגו: '+(miss.length?miss.join(' | '):'אין'));
  return {miss:miss,solved:solved,steps:steps};
}
// player with no key, no stages, no esc
var s1=sim(null,'שחקן בלי מפתח/נרות');
// with key + 4 stage candles for team (mock teamStages)
var realTS=teamStages;
var s2=(function(){var save=teamStages;teamStages=function(){return 4;};var r=sim(function(){me.inv.key=1;},'עם מפתח ו-4 נרות');return r;})();
var s3b=(function(){var oldT=teamOf;teamOf=function(){return 'b';};teamStages=function(){return 4;};var r=sim(function(){me.inv.key=1;me.inv.esc=1;},'צוות כחול: מפתח, נרות ויציאה');teamStages=realTS;teamOf=oldT;return r;})();
s3b.miss.forEach(function(m){if(m.indexOf('archive')!==0&&m.indexOf('attic_secret')!==0&&m.indexOf('b_secret')!==0&&m.indexOf('pool_r')!==0&&m.indexOf('exit_r')!==0)F('צוות כחול: חדר שלעולם לא נגיש: '+m);});
var s3=(function(){teamStages=function(){return 4;};var r=sim(function(){me.inv.key=1;me.inv.esc=1;me.inv.bsafe=1;me.inv.at_secret=1;},'עם מפתח, נרות, יציאה וחידות סתר');teamStages=realTS;return r;})();
s3.miss.forEach(function(m){if(m.indexOf('archive')===0||m.indexOf('exit_b')===0||m.indexOf('pool_b')===0)return;F('חדר שלעולם לא נגיש (הכול פתור, מפתח, נרות, יציאה): '+m);});
if(!s3.miss.length)P('כל החדרים נגישים בסוף ההתקדמות המלאה');
// NEED table sanity: for every room with need n, number of challenge rooms reachable before it must be >= n
Object.keys(NEED).forEach(function(id){var n=NEED[id],i=s3.steps.indexOf(id);I('NEED '+id+'='+n+' סדר פתרון '+i);});
var totalCh=ROOMS.filter(function(r){return !NOCHAL[r.id];}).length;
var maxNeed=Math.max.apply(null,Object.keys(NEED).map(function(k){return NEED[k];}));
if(maxNeed>totalCh)F('NEED גבוה ממספר האתגרים '+maxNeed+'>'+totalCh);else P('מקסימום NEED '+maxNeed+' ≤ אתגרים '+totalCh);
// unlock-all-at-once: how many rooms unlock per single challenge (fresh player)
(function(){me.inv={rc:{}};updateLocks();var prev=ROOMS.filter(function(r){return roomState(r).ok;}).length,done={},out=[];
  for(var g=0;g<40;g++){var rr=reachable(),pick=null;for(var i=0;i<ROOMS.length;i++){var r=ROOMS[i];if(rr[r.id]&&!NOCHAL[r.id]&&!done[r.id]){pick=r.id;break;}}if(!pick)break;done[pick]=1;me.inv.rc[pick]=1;updateLocks();var now=ROOMS.filter(function(r){return roomState(r).ok;}).length;out.push(pick+':+'+(now-prev));if(now-prev>5)F('נפתחו '+(now-prev)+' חדרים בבת אחת אחרי '+pick);prev=now;}
  I('פתיחה לפי אתגר: '+out.join(' '));})();
// stuck: challenge rooms that are always unreachable until need cannot be met => step count
// 7. every room has a way back: reachable room -> hall in flood from room spawn
setAllOpen();
ROOMS.forEach(function(r){var fr=flood(r.spawn[0],r.spawn[1]);if(!fr.rooms.hall)F('אין דרך חזרה לאולם מ-'+r.id);});
P('בדיקת דרך חזרה הושלמה');
// 8. challenge marker hit reachable (center of room walkable & not in a blocked cell)
ROOMS.forEach(function(r){if(NOCHAL[r.id])return;var cx=(r.b[0]+r.b[1])/2,cz=(r.b[2]+r.b[3])/2;if(!walkOK(cx,cz))F('סמן אתגר מחוץ למסלול הליכה: '+r.id);});
// 9. item hits: inside a room (or conn) of matching floor, reachable within 4.2m of a walkable point
(function(){var all=hitList.concat(itemHits),bad=[],seen={};
  all.forEach(function(h){var x=h.position.x,z=h.position.z,hy=h.position.y;var rs=ROOMS.filter(function(r){return inRect(r.b,x,z);});
    if(!rs.length){var okn=false;for(var a0=0;a0<16&&!okn;a0++)for(var r0=0;r0<=4;r0+=0.4)if(walkOK(x+Math.cos(a0*Math.PI/8)*r0,z+Math.sin(a0*Math.PI/8)*r0)){okn=true;break;}if(!okn)bad.push('חפץ מחוץ לכל חדר ולא נגיש '+x.toFixed(1)+','+z.toFixed(1)+' '+(h.userData.item||h.userData.stage));return;}
    var r=rs[0];if(rs.length>1&&Math.abs((rs[0].y||0)-(rs[1].y||0))>0.01){bad.push('חפץ בחפיפת קומות '+x.toFixed(1)+','+z.toFixed(1)+' '+rs.map(function(q){return q.id;})+' '+(h.userData.item||h.userData.stage));return;}
    var rad=(h.geometry&&h.geometry.parameters&&h.geometry.parameters.radius)||0.3;var dy=hy-(r.y||0);if(dy<-0.2-rad||dy>3.4+rad+1.5){bad.push('גובה חפץ '+dy.toFixed(1)+' '+r.id+' '+(h.userData.item||h.userData.stage));return;}
    // nearest walkable point in the same room within 4.2 incl vertical offset
    var eye=1.55,vy=dy-eye,maxh=Math.sqrt(Math.max(0,(4.2+rad)*(4.2+rad)-vy*vy)),ok=false;
    for(var a=0;a<16&&!ok;a++){for(var rr=0;rr<=maxh&&!ok;rr+=0.4){var px=x+Math.cos(a*Math.PI/8)*rr,pz=z+Math.sin(a*Math.PI/8)*rr;if(rr===0&&a>0)continue;if(walkOK(px,pz)&&roomAtPos(px,pz)===r)ok=true;}}
    if(!ok)bad.push('חפץ שאי אפשר להגיע אליו '+x.toFixed(1)+','+z.toFixed(1)+' '+r.id+' '+(h.userData.item||h.userData.stage));});
  if(bad.length)F('חפצים לחיצים בעייתיים ('+bad.length+'): '+bad.slice(0,15).join(' | '));else P('כל '+all.length+' החפצים לחיצים ונגישים');})();
// 10. רגרסיות ספציפיות לבאגים שתוקנו
(function(){
  setAllOpen();
  var gy=groundY(8.6,18.0);if(Math.abs(gy+3.6)>0.05)F('נחיתת מדרגות המוסך בגובה '+gy.toFixed(2)+' ולא -3.6');else P('נחיתת מדרגות המוסך בגובה המרתף');
  var ov=[];ROOMS.forEach(function(a){ROOMS.forEach(function(b){if(a.id<b.id&&Math.abs((a.y||0)-(b.y||0))>0.5&&Math.min(a.b[1],b.b[1])>Math.max(a.b[0],b.b[0])&&Math.min(a.b[3],b.b[3])>Math.max(a.b[2],b.b[2]))ov.push(a.id+'/'+b.id);});});
  if(ov.length)F('חדרים בקומות שונות חופפים בתחום ההליכה (עקיפת מנעולים): '+ov.join(','));else P('אין חפיפת חדרים בין קומות');
  // garage key + no challenges: basement must stay locked
  me.inv={rc:{},key:1};updateLocks();var r0=flood(h.spawn[0],h.spawn[1]).rooms;
  if(r0.basement_hall||r0.b_cellar||r0.b_boiler)F('עם מפתח בלבד המרתף נגיש (עקיפת NEED דרך מדרגות המוסך)');else P('מדרגות המוסך לא עוקפות את מנעול המרתף');
  if(!r0.garage)F('עם מפתח המוסך עדיין נעול');else P('מפתח פותח את המוסך');
  me.inv={rc:{},key:1};['studio','archive','tower','basement_hall'].forEach(function(id){me.inv.rc[id]=1;});updateLocks();var r1=flood(h.spawn[0],h.spawn[1]).rooms;
  if(!r1.b_storage)F('b_storage אמור להיות נגיש ב-NEED 4 | '+Object.keys(r1).join(','));else if(r1.b_boiler)F('הדוד נגיש דרך המחסן לפני NEED 6');else P('הדוד לא נגיש דרך המחסן לפני NEED 6');
  delete me.inv.key;updateLocks();var r2=flood(h.spawn[0],h.spawn[1]).rooms;if(r2.g_green||r2.g_court)F('הגינה נגישה מהמרתף ללא מפתח');else P('אין מעבר מהמרתף לגינה בלי מפתח');
  me.inv={rc:{}};updateLocks();
})();
// 12. חפצים מחוברים ברגל לאולם ואין איי הליכה מנותקים (מחמיר מסעיף 9)
(function(){setAllOpen();var f=flood(h.spawn[0],h.spawn[1]);
// A. hits connected-reachable
var all=hitList.concat(itemHits),bad=[];
all.forEach(function(hh){var x=hh.position.x,z=hh.position.z,ok=false;
 for(var a=0;a<16&&!ok;a++)for(var r=0;r<=3.6&&!ok;r+=0.2){if(r===0&&a>0)continue;var px=x+Math.cos(a*Math.PI/8)*r,pz=z+Math.sin(a*Math.PI/8)*r;if(f.seen[key(Math.round(px/ST),Math.round(pz/ST))])ok=true;}
 if(!ok)bad.push((hh.userData.item||hh.userData.stage)+'@'+x.toFixed(1)+','+z.toFixed(1)+' room '+(roomAtPos(x,z)||{}).id);});
bad.length?F('חפצים שלא מחוברים לאולם ('+bad.length+'): '+bad.slice(0,20).join(' | ')):P('כל '+all.length+' החפצים מחוברים ברגל לאולם');
// B. walkable islands
var seenAll={},islands=[];ROOMS.forEach(function(r){for(var x=r.b[0]+0.3;x<r.b[1]-0.3;x+=0.2)for(var z=r.b[2]+0.3;z<r.b[3]-0.3;z+=0.2){if(!walkOK(x,z)||roomAtPos(x,z)!==r)continue;if(!f.seen[key(Math.round(x/ST),Math.round(z/ST))]){var k=r.id;seenAll[k]=(seenAll[k]||0)+1;}}});
Object.keys(seenAll).length?F('איים הליכים מנותקים: '+JSON.stringify(seenAll)):P('אין איי הליכה מנותקים');
me.inv={rc:{}};updateLocks();})();
// 11. רגרסיה: חדר שהמפה מציגה כפתוח חייב להיות נגיש ברגל (בלי לעבור בחדר נעול) בכל ספירת אתגרים; גינה דורשת מפתח (טלפורט מהמפה לא עוקף את המוסך)
(function(){
  var tsv=teamStages;teamStages=function(){return 8;};var bad=[];
  for(var c=0;c<=20;c++){me.inv={rc:{},key:1,bsafe:1,at_secret:1,bkey:1};for(var i=0;i<c;i++)me.inv.rc['fake'+i]=1;updateLocks();
    var rr=flood(h.spawn[0],h.spawn[1]).rooms;
    ROOMS.forEach(function(r){if(r.team||r.pool)return;if(roomState(r).ok&&!rr[r.id])bad.push(r.id+'@'+c);});}
  teamStages=tsv;
  if(bad.length)F('חדר פתוח במפה אבל לא נגיש ברגל (מלכודת טלפורט / NEED לא מונוטוני): '+bad.slice(0,8).join(' '));else P('כל חדר פתוח נגיש ברגל בכל ספירת אתגרים (NEED מונוטוני לאורך המסלול)');
  me.inv={rc:{}};for(var j=0;j<20;j++)me.inv.rc['fake'+j]=1;updateLocks();
  var gl=ROOMS.filter(function(r){return r.id.indexOf('g_')===0&&roomState(r).ok;}).map(function(r){return r.id;});
  if(gl.length)F('חדרי גינה פתוחים לטלפורט בלי מפתח (עוקף את המוסך): '+gl.join(','));else P('הגינה נעולה בלי מפתח נחושת גם בטלפורט');
  me.inv.key=1;updateLocks();if(!roomState(ridx('g_court')).ok)F('הגינה לא נפתחת עם מפתח ומספיק אתגרים');
  me.inv={rc:{}};updateLocks();
})();
// 12. רגרסיה: שחקן שעומד בתוך פתח שננעל (איפוס/ירידת נרות) לא נשאר קפוא
(function(){
  var bad=[],n=0,cx0=camera.position.x,cz0=camera.position.z;
  me.inv={rc:{}};updateLocks();
  CONNS.forEach(function(c){var mx=(c.rect[0]+c.rect[1])/2,mz=(c.rect[2]+c.rect[3])/2;if(roomAtPos(mx,mz))return;if(walkOK(mx,mz))return;
    n++;camera.position.x=mx;camera.position.z=mz;var moved=unstick();
    if(!moved||!walkOK(camera.position.x,camera.position.z))bad.push(c.room);
    });
  // עם הרשאה מלאה לחדר אחד: השחקן מוזז לחדר הפתוח ולא לנעול
  me.inv={rc:{},key:1};for(var q=0;q<20;q++)me.inv.rc['fake'+q]=1;updateLocks();var okc=0;
  var gc=CONNS.filter(function(c){return c.room==='studio';})[0];
  if(gc){var sx=(gc.rect[0]+gc.rect[1])/2,sz=(gc.rect[2]+gc.rect[3])/2;connOpen.studio=false;camera.position.x=sx;camera.position.z=sz;unstick();var rm0=roomAtPos(camera.position.x,camera.position.z);if(!rm0||!roomState(rm0).ok)bad.push('studio->לא חדר פתוח');connOpen.studio=true;}
  camera.position.x=cx0;camera.position.z=cz0;
  if(!n)I('אין פתחים נעולים לבדיקת unstick');
  if(bad.length)F('שחקן בתוך פתח נעול נשאר קפוא או הוזז לחדר נעול: '+bad.join(','));else P('unstick: שחקן בפתח שננעל מוזז לחדר פתוח ('+n+' פתחים)');
  me.inv={rc:{}};updateLocks();
})();
// 13. רגרסיה: תיקו בבעלות על נרות (הקבוצות פתרו אותן במספר שווה) לא נועל את דלת היציאה לכולם לנצח
(function(){
  var oo=candleOwners,ot=teamOf,id0=me.id;me.id=me.id||'tester';
  try{
    candleOwners=function(){var o={};for(var n=1;n<=8;n++)o[n]='x';return o;};
    ['r','b'].forEach(function(tm){teamOf=function(){return tm;};me.inv={rc:{}};tryEscape();
      if(!me.inv.esc)F('כל 8 הנרות בתיקו (שתי הקבוצות פתרו הכול): דלת היציאה לא נפתחת לקבוצה '+tm);else P('תיקו בכל הנרות: דלת היציאה נפתחת ל-'+tm);});
    candleOwners=function(){var o={};for(var n=1;n<=8;n++)o[n]=n<=4?'r':'b';return o;};
    teamOf=function(){return 'r';};me.inv={rc:{}};tryEscape();
    if(me.inv.esc)F('פיצול 4-4 פתח יציאה (צריך לפחות 5 נרות של הקבוצה)');else P('פיצול 4-4 עדיין לא פותח יציאה');
  }finally{candleOwners=oo;teamOf=ot;me.id=id0;me.inv={rc:{}};updateLocks();}
})();
// 14. רגרסיה: פנל תחתון (0.9 מ׳) לא חוצה את פתחי האולם (מגדל, יציאה אדום/כחול): נראה כמחסום בפתח
(function(){var bad=[];scene.updateMatrixWorld(true);
  scene.traverse(function(m){if(!m.isMesh||!m.geometry||m.geometry.type!=='BoxGeometry')return;var q=m.geometry.parameters;if(!q||Math.abs(q.height-0.9)>0.001)return;
    var p=new THREE.Vector3();m.getWorldPosition(p);if(Math.abs(p.y-0.45)>0.01||Math.abs(p.x)>4.1||Math.abs(p.z)>4.1)return;
    var hx=q.width/2,hz=q.depth/2;
    CONNS.forEach(function(c){if(c.room!=='tower'&&c.room!=='exit_r'&&c.room!=='exit_b')return;var r=c.rect;
      var cx=(r[0]+r[1])/2,cz=(r[2]+r[3])/2;if(Math.min(q.width,q.depth)<0.2&&r[1]-0.05>p.x-hx&&r[0]+0.05<p.x+hx&&r[3]-0.05>p.z-hz&&r[2]+0.05<p.z+hz)bad.push(c.room);});});
  if(bad.length)F('פנל תחתון חוצה פתח האולם: '+bad.join(','));else P('אין פנל תחתון שחוצה את פתחי מגדל/יציאה');})();
// 15. רגרסיה (צייד #2 סבב 22): בתוך כל פתח, סריקה עדינה (2 ס״מ) לאורך ציר המעבר: גובה הרצפה לא קופץ (נקודה בפינת המבוא בצד המדרגות הועלתה בבת אחת 3.6 מ׳ דרך הקיר)
(function(){setAllOpen();var bad=[];
  CONNS.forEach(function(c,ci){var r=c.rect,w=r[1]-r[0],d=r[3]-r[2],ax=(c.ramp?c.ramp.axis:(d>w?'z':'x'));
    var lo=ax==='z'?r[2]:r[0],hi=ax==='z'?r[3]:r[1],c0=ax==='z'?r[0]:r[2],c1=ax==='z'?r[1]:r[3],mj=0;
    for(var cr=c0+0.02;cr<=c1-0.02;cr+=0.04){var ly=null;for(var v=lo-0.8;v<=hi+0.8;v+=0.02){var x=ax==='z'?cr:v,z=ax==='z'?v:cr;
      if(walkOK(x,z)){var y=groundY(x,z);if(ly!==null&&Math.abs(y-ly)>mj)mj=Math.abs(y-ly);ly=y;}else ly=null;}}
    if(mj>0.2)bad.push('#'+ci+' '+c.room+' '+mj.toFixed(2));});
  if(bad.length)F('קפיצת גובה רצפה בתוך פתח (מעבר דרך קיר בין קומות): '+bad.join(' | '));else P('אין קפיצות גובה רצפה בתוך פתחים (סריקה עדינה)');})();
return {report:rep};
