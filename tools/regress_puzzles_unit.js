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
setA('t1',[hsh(nz('דוגמה'))]);
t('חידות פנקס: ״ה״ הידיעה מתעלמת',check('t1','הדוגמה')&&check('t1','דּוּגְמָה!')&&!check('t1','דוגמאות'));
setA('logic',[hsh(nz('נועה גיל דנה אלי'))]);   /* סדר שרירותי (שגוי) של שמות הלוח, רק לבדיקת הנרמול */
t('חידות פנקס: חידת התור מקבלת ״ו״ חיבור לפני שם',check('logic','נועה, גיל, דנה ואלי')&&check('logic','נועה גיל דנה אלי')&&!check('logic','אלי דנה גיל נועה'));
/* שיבוש טקסט: "לוח לוח" (מילה כפולה בטעות) במשפט הבדיחה של הינשוף בעליית הגג */
t('טקסט עברי: אין "מתחת לוח לוח" בעליית הגג',fs.readFileSync(path.join(__dirname,'..','wings','wing_attic.js'),'utf8').indexOf('מתחת לוח לוח')<0);
process.exit(bad?1:0);
