/* בדיקות יחידה לנרמול ולבדיקת התשובות של פנקס החידות (wings/wing_puzzles.js).
   בכוונה אין כאן אף תשובה אמיתית: רק מילים ומספרים סינתטיים, והגיבובים נבנים בזמן הריצה. */
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','wings','wing_puzzles.js'),'utf8');
const a=src.indexOf('/*PZH-BEGIN*/'),b=src.indexOf('/*PZH-END*/');
const cs=src.indexOf('function check('),ce=src.indexOf('/* ===== נתוני החידות');
if(a<0||b<0||cs<0||ce<0){console.log('FAIL לא נמצאו בלוקי הנרמול/הבדיקה');process.exit(1);}
var SEAL={},C={me:{inv:{}},sha256:function(x){return require('crypto').createHash('sha256').update(x,'utf8').digest('hex');}};
function inv(){return C.me.inv;}
eval(src.slice(a,b)+src.slice(cs,ce)+';global.nz=nz;global.check=check;');
function hsh(c){return c;}
function setA(k,v){SEAL[k]={s:'t',ah:v.map(function(c){return C.sha256('t|'+c);})};}
let bad=0;function t(name,ok){console.log((ok?'PASS ':'FAIL ')+name);if(!ok)bad++;}
t('חידות פנקס: מספר עם יחידה במילים שווה למספר',nz('7 נרות')===nz('7')&&nz('7 פעולות')===nz('7'));
t('חידות פנקס: מספר במילים שווה לספרות',nz('ארבע')===nz('4')&&nz('חמישה')===nz('5')&&nz('שתים עשרה')===nz('12')&&nz('שנים-עשר')===nz('12'));
t('חידות פנקס: שעה ומספרים עם מפרידים כמו קודם',nz('3:25')===nz('03.25')&&nz('1 2 3')===nz('1,2,3'));
t('חידות פנקס: מילים רגילות לא הופכות למספר',nz('שלום')!==nz('7')&&nz('נר')==='נר');
t('חידות פנקס: סימני כיוון בלתי נראים (RLM/LRM) לא שוברים תשובה',nz('7\u200f')===nz('7')&&nz('\u200fדוגמה\u200e')===nz('דוגמה')&&nz('3:25\u200f')===nz('3:25'));
/* חידות השלבים/משחקי החדרים: parseNum (index.html) מקבל מספר גם עם סימני כיוון/רוחב אפס מהדבקה ועם ספרות ערביות או רחבות */
(function(){
  const ix=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
  const i=ix.indexOf('var NUMW='),j=ix.indexOf('function inputRow(');
  if(i<0||j<0){t('parseNum: לא נמצא בקוד',false);return;}
  const pn=new Function(ix.slice(i,j)+';return parseNum;')();
  t('parseNum: מספר רגיל, במילים ועם יחידה',pn('7')===7&&pn('שבע')===7&&pn('8 ימים')===8&&isNaN(pn('0.5')));
  t('parseNum: סימני כיוון ורוחב אפס בלתי נראים לא שוברים מספר',pn('7\u200f')===7&&pn('\u200b7')===7&&pn('\u202b12\u202c')===12&&pn('\u20669\u2069')===9&&pn('\ufeff8')===8&&pn('\u200fשבע\u200e')===7);
  t('parseNum: ספרות ערביות-הודיות ורחבות',pn('\u0667')===7&&pn('\uff11\uff12')===12);
})();
setA('t1',[hsh(nz('דוגמה'))]);
t('חידות פנקס: ״ה״ הידיעה מתעלמת',check('t1','הדוגמה')&&check('t1','דּוּגְמָה!')&&!check('t1','דוגמאות'));
setA('logic',[hsh(nz('נועה גיל דנה אלי'))]);   /* סדר שרירותי (שגוי) של שמות הלוח, רק לבדיקת הנרמול */
t('חידות פנקס: חידת התור מקבלת ״ו״ חיבור לפני שם',check('logic','נועה, גיל, דנה ואלי')&&check('logic','נועה גיל דנה אלי')&&!check('logic','אלי דנה גיל נועה'));
/* שיבוש טקסט: "לוח לוח" (מילה כפולה בטעות) במשפט הבדיחה של הינשוף בעליית הגג */
t('טקסט עברי: אין "מתחת לוח לוח" בעליית הגג',fs.readFileSync(path.join(__dirname,'..','wings','wing_attic.js'),'utf8').indexOf('מתחת לוח לוח')<0);
/* שם פריט כפול (C.items.X=) גורם לכך שהמטפל המאוחר דורס את המוקדם: חידות עם פרס בקבצי האגפים אבדו כך (פנסי הזיכרון, ספירת הצפרדעים, לחץ הדוד, כוכבי הטלסקופ).
   לכן כל שם כפול חייב להיות ברשימת הקישוט המותרת (טקסט הערה בלבד, בלי פרס), ושמות החידות שתוקנו חייבים להופיע פעם אחת בדיוק. */
(function(){
  const dir=path.join(__dirname,'..','wings'),cnt={};
  fs.readdirSync(dir).filter(f=>/\.js$/.test(f)).forEach(function(f){
    const t=fs.readFileSync(path.join(dir,f),'utf8'),re=/C\.items(?:\.([A-Za-z0-9_]+)|\['([^']+)'\])\s*=(?!=)/g;let m;
    while((m=re.exec(t))){const k=m[1]||m[2];(cnt[k]=cnt[k]||[]).push(f);}
  });
  const flavor={at_vane:1,bmouse:1,g_cat:1,g_crow:1,g_owl:1};
  const dups=Object.keys(cnt).filter(k=>cnt[k].length>1&&!flavor[k]);
  t('פריטים: אין שם פריט כפול שדורס חידה ('+dups.join(',')+')',dups.length===0);
  t('פריטים: הפריטים שהוחלפו בשם ייחודי רשומים פעם אחת',['g_lant','g_pondlant','g_frog','g_frogsolo','bvalve','bvalve2','f2scope','f2scope2'].every(k=>cnt[k]&&cnt[k].length===1));
})();
/* ארכיון 160 החידות (stages.sealed.js): כותרות ייחודיות (בקטלוג המארח), רמזים לא ריקים, ואין מילים משובשות ברמזים */
(function(){
  const sj=fs.readFileSync(path.join(__dirname,'..','stages.sealed.js'),'utf8');
  const P=JSON.parse(/var POOL=(\[[\s\S]*?\]);/.exec(sj)[1]);
  const ti={};P.forEach(x=>{(ti[x.title]=ti[x.title]||[]).push(x.id);});
  const dt=Object.keys(ti).filter(k=>ti[k].length>1);
  t('ארכיון החידות: 160 חידות עם מזהים ייחודיים',P.length===160&&new Set(P.map(x=>x.id)).size===160);
  t('ארכיון החידות: אין כותרות כפולות ('+dt.join(',')+')',dt.length===0);
  t('ארכיון החידות: לכל חידה רמז לא ריק',P.every(x=>x.hint&&x.hint.trim().length>=4));
  t('ארכיון החידות: אין בחירה עם אפשרויות כפולות',P.every(x=>x.type!=='choice'||new Set(x.opts).size===x.opts.length));
  t('ארכיון החידות: רמז העכביש תקין (בלי "מלחרק"/"מרבון")',!/מלחרק|מרבון/.test(sj));
})();
process.exit(bad?1:0);
