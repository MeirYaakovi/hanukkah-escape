/* wing_puzzles: ציד האוצר של הטירה — 11 חידות פיזיות + חידת בונוס + חידת-על, ופנקס חידות (HUD: bQuest).
   הערת תכנון: התשובות והפתרונות לא נשמרים כטקסט. כל תשובה עוברת נרמול (בלי ניקוד, אותיות סופיות, רווחים, סימנים; מספרים נשמרים כספרות בלבד)
   ונבדקת מול SHA-256 עם מלח (בלוק SEAL); ההסבר מוצפן ונפתח רק עם התשובה הנכונה. המקור נשמר מחוץ לריפו.
   מצב שחקן: C.me.inv['pz_<id>']=1 לחידה שנפתרה (פרס פעם אחת), C.me.inv.pzh = רמות רמזים, C.me.inv.pzs = ממצאים שנראו. */
addWing('wing_puzzles',function(C){
var THREE=C.THREE,doc=document;
function $(id){return doc.getElementById(id);}
function el(tag,cls,txt){var e=doc.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function inv(){var m=C.me;if(!m)return {};m.inv=m.inv||{};return m.inv;}

/* ===== נרמול וגיבוב תשובות ===== */
/*PZH-BEGIN*/
function nz(s){
  s=String(s==null?'':s).toLowerCase().replace(/[֑-ׇ]/g,'').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'');
  if(/^[\d\s:.,\-\/׳'״"]+$/.test(s)&&/\d/.test(s))return 'd'+s.replace(/\D/g,'').replace(/^0+(?=\d)/,'');
  /* מספר עם יחידה במילים (״132 נרות״, ״6 פעולות״): מתעלמים מהאותיות */
  if(/\d/.test(s)&&/^[\d\s:.,\-\/׳'״"א-ת]+$/.test(s)&&!/\d[א-ת]+\d/.test(s.replace(/\s/g,'')))return 'd'+s.replace(/\D/g,'').replace(/^0+(?=\d)/,'');
  s=s.replace(/[^א-תa-z0-9]/g,'');
  s=s.replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ');
  /* מספר במילים (שש, שתים עשרה...) נחשב כמו הספרות */
  if(NUMW[s]!=null)return 'd'+NUMW[s];
  return s;
}
var NUMW0={'אחד':1,'אחת':1,'שניים':2,'שנים':2,'שתיים':2,'שתים':2,'שלוש':3,'שלושה':3,'ארבע':4,'ארבעה':4,'חמש':5,'חמישה':5,'שש':6,'שישה':6,'שבע':7,'שבעה':7,'שמונה':8,'תשע':9,'תשעה':9,'עשר':10,'עשרה':10,'אחדעשר':11,'אחתעשרה':11,'שניםעשר':12,'שתיםעשרה':12,'שניםעשרה':12,'שנימעשר':12,'שנייםעשר':12,'שתייםעשרה':12};
var NUMW={};Object.keys(NUMW0).forEach(function(k){NUMW[k.replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ')]=NUMW0[k];});
/*PZH-END*/
/*SEAL-BEGIN*/
var SEAL={
 "dreidel": {
  "s": "fee1a2f8",
  "ah": [
   "5e5b2d9446f5855f316589557a3ac8d904f03331ed9e0a7efe08874192025884"
  ],
  "wk": [
   "A6dgnL+99BGswRyAVHRvFI70hGu1EZB00apQGhszX8PEUybl5NoVoL24i3qhjTzc78zJDgCwj2N6P9Agb8KIIVQLj5y6cDPrvydWG9aiijqwDwidtoneWqmqzJcZ8I4ff0lYsxMFBzX7MYnESuNgR1rAhM5wyC2DUwDdIYWbUQMFSH7QNGjibqfnZ0FstPTC2z7d29yXsoTZG6aMXzEAmaXPVzqXJMiBGkY="
  ]
 },
 "painting": {
  "s": "13ad69e6",
  "ah": [
   "045f09d807f967862f3d7dcc138cc6ea8918e0a9edc4cdbcd023fd9d57f9662d"
  ],
  "wk": [
   "CLEiLQjv+5Xntvu0Xlz7GzFwZvpp8sXFq+s7VVoWUVdxMZWKYZDxlPxpPK86M1inijHrw1+HHW4RU8XuYHDLnPd/vHdHeXWwx7OPs6BPL+oVOOyyuh/ZHuxONQ6g4QS/LxTY0Cq0+LHd/FOi4Uorz9MvDk6xxuZNeGj9OjxL4qgP/H2zQ4eQ7TivkciEMr0TiDu1LOWPgKe0Hy4JMegoBFDI"
  ]
 },
 "mirror": {
  "s": "9ef6b3ad",
  "ah": [
   "b7faf5fb9326316e4a52861498f8c3dbc2186dac9ebfec3f01697c8d8e4a8b1e",
   "84b155f7bb3c37bfb1e32e6fd31fd77627e2ca0ec7cae663005cd339aef5868e"
  ],
  "wk": [
   "EmOtfzAukt8i6tKDRmsLGrphzj/OMUqrbhJV/gnYqwHb8RoAneMP6MH0zQgd4eCXZT8qumUlt6uSE7iuC/ti1FIz6KdTK8WG712d2uhPYph+RjEONvRsAwWS30LpK/X8CJhwplrmnhCNJMe9tQAdQhwrcoPPwLUqzUMNJc4ARcPPqANoLu7w5NtsEaoxLH80XHCKO1W0Wye3WMJGxHRid2bVjREJ7CrF5EiAoFtFwFNLiy+K5OM5CAmSpfNcynrPkT6cQSAbOq6WYjDLwjVDwlI=",
   "s8InVh82axZNvB4SBwHkfzWRLv72XMjCUWsrMRU/vHyCPDGXgXcYgerZsWIQ07lrjyPGm9QQEqLF0h7yCmet1vtsEaYT3ILZPQSc6MeHu5LKiQ8ZvRztUnAZ+n1cwKkpANtOx303el6Cr7o9F6AijJjeoOYNsdwQV5EO6pa+tAzSYmiHxR11ed6ga+R0I4KyVz5gaMahGtmp0H+ncPZ+HbmHti7fuiCfG/EUnpZWd0Px76L38n95Vdpr/8bJATPjx6gBUe1xRnN7x48JOa0Dxwc="
  ]
 },
 "gallery": {
  "s": "424c16a2",
  "ah": [
   "25d6fb768bcbf732a94df896e1c53f32088b69e511607b0227118b45b3307811"
  ],
  "wk": [
   "25gZvNUxmwgZ8XjMUR+Lo3YTM+6ZILOcNbONk60czYLYq500W++BFp43DZjkLsq8cQa/7FA18CXN+eCQ73Xopmp4D+gXDHk4LE+I1k4n2lKrOIzRtVsweBDDKyNvW9fKEvucjH4FKCXF4i4tKIF7FQ8RY9oBHzWC7IUs/WTgF8KSS9Nn0rAYnOZzgsewdX+c/Rel7j9FW6YyoNbLU9FD7M0UjJaVVqowtlL0oEFf5A79Gcrp2AleJtj7daU95EHsHdG8GajA"
  ]
 },
 "xylo": {
  "s": "1d4b775e",
  "ah": [
   "7a923e9e78441cea73a4962c127f40658fafef3085d61dd1289694a02a3b1c03"
  ],
  "wk": [
   "NyagZpdlZrR4sGzlrtsCda0B58raqwWPUpqmkXwunJxXROHahfkWppkKMrOhmzMcxrjlV47qGd4jO2U8g/rjrRJP0dFGVP7AyftTDADLHx0YhdZtUJ1J5w3I2XlroxrW+i6cemGO9O4jsK6mH0FucSdtyg=="
  ]
 },
 "clock": {
  "s": "68129cba",
  "ah": [
   "9cea2fa74e44202eaf2619592c6eb6336e03ed0b27526239f0f07b0d32d6fea2"
  ],
  "wk": [
   "eiVnG1m9ECAOwQdR0ZQIdFm6FbBsOOKy/LucmJvMqnNX8HQYmLoeEfD3nU76Oot0I+zdvI1vExox5cKrtdcJjBGW6zuOkJ6VwcUlYDrCnU8tbdqGsaJyv5o31znMGiypXElkX62meMM="
  ]
 },
 "atbash": {
  "s": "03121e37",
  "ah": [
   "400c4e387e5878d24d0a8886191ac0e8aa41cb38cbc5eedca02d6d394b1e3aba",
   "b9309f119cd5250e40b5dcb43c48f1a17b8cd19420340a84367af219adc46241",
   "05dda46f7f24d64a9560b8961eed805ee8e603aba41ad2a600f7dfe3d8f06fc9"
  ],
  "wk": [
   "WzBHw8OYpxV+SdIbDJLIPCwUwEupNl1AlTogutUXUdqHTbQjY81DO3+R6lrUAIJ9hFAcbg9weD2XnSR8HuIf8jaIXG76N/Aoezng8t/usnGlnR3+xMZasdqSZrA/oGkBogvuZPoG4a5oGj04NzA4K3Vz500ZK3X7K24tdLA9h0aXQn6v8pcWF53aFc2lftW750TFvSimFnMGwfzN",
   "WVGlzIW8JcQ8YKdBnCC/mJovR3YLtJPiBpKYxDA/+Z6xGtehyHI4zlUdPSmnUIqab8CbPUOk5bqdDMqFKJxGf/d8LSbEWglWtS0Ee+Xe2YxFWN8gUZo0gfv3aJfdoNbS6z4jhJ9Vy5AVvny6FKgvdhCuLQL67QouYC/t/QfWuO8Jgrdk07lJ5X1bKWH9JbyI2ZK5qwA6sk1YaRv9",
   "A8BiRCR9/g+5TVMt0QCcLeBr83liPXNpMGByn2PeLPo7sy2dF21euWd4xFn036xqvblwkwZLGgihnGBT1G8cgyvcHATl6+XFQeqJWFKVDC5zmN+hiK6wmR0VbZy7INYxtOhhZOBf00qqZzzR8dmb52EF75w1bjGzm0FLsAIfb1zMjafwzoFlSEVdOi+PIRRerf/ttd9nMWv0Y1S8"
  ]
 },
 "timeline": {
  "s": "216c73e0",
  "ah": [
   "602e86c47d42382512a39232aeff9c5b7a5f88a55dd0de088555be37c4c83fa9",
   "c3b1585b567cc1e55231f4573a4af77780574709e0febc66c78bd2e15d55148b"
  ],
  "wk": [
   "poHEMO+B/4RP31o0OBopXgM58WF9aC+sPkFBoTmDGJ9Vcblkj9+XlfPViJzFB45MN/ByPaTUAB6Rh2FB90ljS6oHrPFS1AfrA1hNYEOrS7l0uAVOSsoMTQdJc3ETThQXuEAbfEEpPTYN5ezeTb7CGrJfqGjDkz4aRtma2J9p+bc1TqdqVrON3m3NoygI+DrlpQY5H35Z4Kqow8lb0rRN6u6vuw+2mH3a6XHg9z6SvCLp/bbmoTqfeV5v0qHh0q8=",
   "TIjkPYIh2UesiWg2BOmIu8/Li1geAJ9Ws2+xDU5Dju2soWlF+cSqlqXq5CnidM/b+PNdf7snVcNkxvcC+2UsBD43SM7G3UFBlZCKYLDNjqylLdnJkg1xdweT0xDBOHh92HaxR7k8fOPRlgfIrzmPDchYSB59PNAqB6cqsvun+ZwVN9BY1wrUl1971Xx+w2akT1R2hhujIOtF9655nxC9UhGLmrRp0MUJJZ6DEk0jHTzITIX97t4R13wasT00Mb8="
  ]
 },
 "candles": {
  "s": "5d8cad3d",
  "ah": [
   "0ef5cc4e2a6fe138843d710740e5ab6bc4fb750075409490f3645b67984bf80a"
  ],
  "wk": [
   "tZL5Vpu0yHtjWpI9O/3qOg/Vym7QE1TNZSoKpHnt+v03ia8D9vivna+kmCBsfSj0APXqazxno7ErrcednadzE9ffLjKOjyjj+ZZxfbSBSxIG5tDqrNIycNoZmB0EW9XCoq9JdSGpc8i0"
  ]
 },
 "riddles": {
  "s": "59ce0707",
  "ah": [
   "daf6543c05580002162c368f6b85f68e0bdf6e7d974f0615faa9d485755b5a43",
   "6902326e22872008a880647d830f88c57b049694999e7acaa99e27b9ef45b38f"
  ],
  "wk": [
   "/IN9YeNguEku9qhRtE1qMF0oV30VljgTerpuo/f30xcrygI7hf8tRQd/Nwta44SrSUL9kaEtM06cvNHfHBuFDqSeQyUpXoIjG0QJzURaShiZfwMprsueFaIBmpfSGiomBnpQQr98VmX5lYfjk1O3C4MF4SVPyW6zd552yGMHwPuKj5wrL2YGAIQ1ZB2RtNGvTgoFD1e5bNfJ2hdSTIrFGD56pGycyWFWEMaKxk2LmJtnlOfsa21H4ZXZAY0w",
   "PTQD+zoHRPlVo+dQdAyktHVlRg+FGxMrF4ItC8SPqguNip1/AfJT4Rf5uoPGOXGeaz5L6L7l3yAjOBMHSLaXEfZN5LZ+yyLD+xlZgVHeRHat1pMMmwoSkfNxH63Dbj0BqK2xUB47CQHMHkawkQc2XGwMANfKjSuonqklXrL3IAXfLQIQ9WVKdXuQJmZRUdubFAo9/EU86eM4NniHtNEOiQTEAiHxuhS8I4tbFsqbRrdO5QiSephFvwnBQp6L"
  ]
 },
 "logic": {
  "s": "f642a37e",
  "ah": [
   "166d095219c391d166d203f3a529d4c030f0b5f3bc259575baec96753dd5727f",
   "20b4ccc5c613ec74a2af3b1d9e585dd31ff3e4ce1752ab3d587051c7a384889e"
  ],
  "wk": [
   "in+1ODK4ti1mNw++GyiWldtqblebaaOncRWAz/teti1wWryCHpNqRWv4AmRMHAbHH13G8iyUd4mBLO6i7dwZ0/2vlNumI0dwDUqbq7kAQZlFM/CkWRvBXRJ/wrJYASpD3Y9GDZpG/HgLQs4yTzn+UEyXz/epN2cChVF9X4oNcJRkozcPDBWU5A/oAarJl2mZrW+Clv7soo/yqJxTbI9YpktIw5pVEGxqqiqz1g5MsHaqbRscfN5hHxBDc8wgJBqPtXe0h312/PXAhIy8owqw0P9smt4DqIPwsW4O1aofPjPRO8y6FA==",
   "WbzmxvABtJsArzszwFmu8DgMnez6GmroPsSAMUAR1JzpeG4epqmJ4aif/6oBFt2YmW0jY/An/qHWcjbIfpzkqAGzoKAiXnWA9S/sUWsVIPTbQbgZmOkhkhowr+rqubwxYFO4uuxqxW8P1U6ZKfrZ22bQv+z3mf21kXF92x1lLAarjx4GRdPjUiMFY4nSHlDj4YshT6tyA9wpJWbA6pULk/5BIBtbgYoVMuoBdcAPCFcvaLae3+clZ281YZuiNKRG0Brrsg4so5xVUM9OpCKZDzBjpQdK8hfUrR/PDwAceIYQBhXM1w=="
  ]
 },
 "jugs": {
  "s": "c220a3f6",
  "ah": [
   "62fc2b354c34bf880db4367200a7420426baeb67c1dc772e64ebdba2b3caa160"
  ],
  "wk": [
   "W5J9uLJ1hxcnPRj859cPzBzCFBXZOHgNPS9lGkJNnNuBxElD94O2FGHAS3zh0aqAUOOm3dW/aydF44zMi2kO//dTCPkI6CRlTCCIZnCuBjxo0U6XL94lq4cQp8uJECOSzNiqBUxnjyOKkBadPpg1IWYJTtowLC2YLWiBIA/LIAgasvNk1S2Lfh/vUM0JeJ75pnnD9icnJFb4thSS15qs/2oaycjw092ATn0/4hwlWvVt1bUKx8d4krFgEsC2m279EKqI2ibNfq1lYbpJi5bPAgH3DH5t7zpetuUlPFkz4bYuQkTmN8BNoziclS9T"
  ]
 },
 "meta": {
  "s": "1b147b20",
  "ah": [
   "6c6d46dfd1a3a9c9cac119c50175128b8837d7adf2ccaf7edce4990690cb77bc"
  ],
  "wk": [
   "quohXVmAfd+YUR0NzL4gCWNakP2gJEcOyT6MJXSqFL44OoWdsNf4n8jCK5LDQQXrW6f0WmTbYHbUGPR8eb5Bs1GRZA=="
  ]
 }
};
/*SEAL-END*/
function whyOf(id,c){
  var S=SEAL[id];if(!S||c==null)return '';var i=S.ah.indexOf(C.sha256(S.s+'|'+c));
  return i>=0&&S.wk&&S.wk[i]?C.sealDec(S.wk[i],S.s+'|'+c):'';
}
function check(id,val){
  var S=SEAL[id];if(!S)return false;var base=nz(val),c=[base];
  if(base.charAt(0)==='ה'&&base.length>=4)c.push(base.slice(1));              /* ״הגבורה״ = ״גבורה״ */
  if(id==='logic')c.push(base.replace(/ו(?=דנה|אלי|נועה|גיל)/g,''));         /* ״...נועה וגיל״: ״ו״ החיבור לפני שם */
  for(var k=0;k<c.length;k++){
    if(S.ah.indexOf(C.sha256(S.s+'|'+c[k]))>=0){var i=inv();i.pzk=i.pzk||{};i.pzk[id]=c[k];return true;}
  }
  return false;
}
function whyShown(id){return whyOf(id,(inv().pzk||{})[id]);}

/* ===== נתוני החידות ===== */
var ROOMN={hall:'🏛️ הסלון',studio:'🎥 חדר ההפקה',garage:'🚗 המוסך',archive:'📚 ארכיון החידות',tower:'🏰 מבוא המגדל',exit:'🚪 חדר היציאה של הקבוצה שלכם',pool:'🍹 מרפסת הבריכה (אחרי היציאה מהטירה)'};
var HINT_COST=[5,10];
/* האות המוצפנת (אתב״ש) של כל חידה, לפי סדר הפנקס. */
var P=[
 {id:'dreidel',t:'קיר הסביבונים',room:'hall',pts:30,need:[],L:'ט',
  story:'במדף שעל קיר הסלון, משמאל לפתח המגדל, עומדים סביבונים. רק הזהובים שייכים לחידה: על כל אחד חרותה אות מהנס הגדול. את ערכי האותיות תמצאו על לוחית במבוא המגדל.',
  q:'מהו סכום ערכי הגימטריה של ארבע האותיות שעל הסביבונים הזהובים?',
  h:['התעלמו מהסביבונים הכחולים. על כל זהוב חרותה אות אחת.','מצאו בלוחית הגימטריה שבמבוא המגדל את הערך של כל אות, וחברו ארבעה מספרים.']},
 {id:'painting',t:'שולחן החג',room:'tower',pts:40,need:[],L:'ח',
  story:'צייר זהיר צייר את שולחן החג ולא שכח אף פרט. הציור תלוי במבוא המגדל.',
  q:'כפלו את מספר הסופגניות במספר הסביבונים שבציור, ואז חסרו את מספר מטבעות הזהב. מה התוצאה?',
  h:['ספרו כל סוג בנפרד: סופגניות (עגולות עם ריבה), סביבונים ומטבעות זהב. הלביבות והנרות אינם חלק מהחישוב.','קודם כפל ואחר כך חיסור.']},
 {id:'mirror',t:'הכתובת במראה',room:'tower',pts:40,need:['dreidel'],L:'ר',
  story:'במבוא המגדל כתב השומר משפט על לוחית נחושת. הוא כתב אותו מול מראה, ולכן הכתב הפוך.',
  q:'קחו את האות הראשונה של כל מילה במשפט שעל הלוחית. איזו מילה מתקבלת?',
  h:['המשפט הוא ארבע מילים משירת הים. האות הראשונה של כל מילה יוצרת מילה אחת. זכרו שהכתב הפוך.','קראו את האותיות לפי סדר המילים במשפט. המילה שתתקבל קשורה לגיבורי החג.']},
 {id:'gallery',t:'חמשת הבנים',room:'tower',pts:60,need:['mirror'],L:'ק',
  story:'בקיר המזרחי תלויים חמישה דיוקנאות: בני מתתיהו הכהן, מי שהצית את המרד. בכל ציור מסתתרים כמה פכי שמן.',
  q:'כתבו ברצף את מספר הפכים בדיוקן של כל אחד מהבנים, לפי סדר השמות שעל הלוחית (חמש ספרות).',
  h:['הציורים תלויים בסדר שונה מהרשימה. את שם הבן קוראים בתחתית כל ציור.','ספרו כל פך בנפרד, ורשמו מספר לכל שם לפי הסדר שברשימה.']},
 {id:'xylo',t:'קסילופון האותיות',room:'studio',pts:50,need:['clock'],L:'פ',
  story:'בחדר ההפקה נשכח קסילופון קטן, ולידו דף תווים. יחד הם מנגנים מילה.',
  q:'נגנו את התווים לפי הסדר שבדף. אילו אותיות הם מנגנים? כתבו את המילה.',
  h:['המוטות ממוספרים 1 עד 8 משמאל לימין. כל מספר בדף הוא מוט אחד.','רשמו את האות שעל כל מוט לפי סדר הנגינה שבדף, וקראו אותן כמילה אחת.']},
 {id:'clock',t:'השעון בסלפי',room:'studio',pts:50,need:['painting'],L:'כ',
  story:'על מסך המצלמה בחדר ההפקה מוצג שעון הקיר, אבל המצלמה במצב סלפי, ולכן התמונה הפוכה כמו במראה.',
  q:'מהי השעה האמיתית של שעון הקיר? (למשל: 7:45)',
  h:['במראה ימין הופך לשמאל. דמיינו איפה היו המחוגים בלי ההיפוך.','במראה לא מספיק להחליף צדדים: חשבו מה חסר לשעה ולדקות המוצגות עד סוף מחזור של 12 שעות.']},
 {id:'atbash',t:'מגילת אתב״ש',room:'archive',pts:60,need:[],L:'צ',
  story:'בארכיון נמצאה מגילה. מי שכתב אותה השתמש בשיטה עתיקה: אתב״ש, שכבר מופיעה בספר ירמיהו.',
  q:'פענחו את המילה המוצפנת שבמגילה: איזו עיר מסתתרת בה?',
  h:['אתב״ש: האות הראשונה (א) מוחלפת באחרונה (ת), השנייה (ב) בלפני האחרונה (ש), וכן הלאה. האותיות הסופיות כמו הרגילות.','כתבו את האלפבית בשורה אחת, ומתחתיו אותו אלפבית בסדר הפוך: א-ת, ב-ש, ג-ר, ד-ק, ה-צ, ו-פ, ז-ע, ח-ס, ט-נ, י-מ, כ-ל.']},
 {id:'timeline',t:'הלוח השבור',room:'archive',pts:50,need:['atbash'],L:'מ',
  story:'לוח ציר הזמן שבארכיון התפרק לחמש חתיכות. על כל אחת אירוע, ובפינה אות חרותה.',
  q:'סדרו את האירועים מהקדום למאוחר וכתבו את האותיות לפי הסדר. איזו מילה מתקבלת?',
  h:['שימו לב: ״לפנה״ס״ סופרים אחורה, כך שמספר גדול יותר פירושו אירוע קדום יותר.','הראשון הוא בית המקדש הראשון, והאחרון הוא חורבן בית שני.']},
 {id:'candles',t:'שובר הנרות',room:'garage',pts:30,need:[],L:'צ',
  story:'המוסך משמש גם מחסן. ליד ארגזי הנרות נשכח שובר אספקה מצהיב.',
  q:'כמה נרות צריך להזמין לכל החג, כולל השמשים?',
  h:['חנוכייה אחת: סכום המספרים 1 עד 8, ועוד שמונה שמשים.','זה מספר הנרות לחנוכייה אחת. עכשיו כפלו במספר החנוכיות.']},
 {id:'riddles',t:'לוח החידות',room:'garage',pts:40,need:['candles'],L:'ב',
  story:'על קיר המוסך תלוי לוח חידות שהשאיר השומר: שלוש חידות והוראה אחת.',
  q:'פתרו את שלוש החידות וקחו את האות הראשונה של כל תשובה, לפי הסדר. איזו מילה מתקבלת?',
  h:['כל חידה מתארת חפץ מהחג. כתבו קודם את שמות שלושת החפצים, ורק אחר כך קחו את האות הראשונה של כל אחד.','קראו את שלוש האותיות הראשונות ברצף. תתקבל מילה אחת, קצרה.']},
 {id:'logic',t:'התור לנר',room:'exit',pts:70,need:['timeline','riddles'],L:'י',
  story:'על לוח הגיר בחדר היציאה ארבעה ילדים מחכים בתור להדליק נר, והרשימה נמחקה למחצה.',
  q:'כתבו את ארבעת השמות לפי הסדר, מהראשון לאחרון (עם רווח בין שם לשם).',
  h:['דנה ואלי צמודים זה לזה. בדקו באילו מקומות בתור הם יכולים לעמוד.','התחילו מהרמז שמגביל את המקומות של נועה, ואז מקמו את הזוג הצמוד. נסו כל אפשרות עד שכל הרמזים מסתדרים.']},
 {id:'jugs',t:'שני הכדים',room:'pool',pts:50,need:[],L:'',bonus:1,
  story:'בבר שליד הבריכה שכחו חידה: שני כדי שמן, אחד של 5 ליטר ואחד של 3, בלי סימני מדידה.',
  q:'כמה פעולות לכל הפחות צריך (מילוי, ריקון או שפיכה מכד לכד) כדי למדוד בדיוק 4 ליטר?',
  h:['התחילו במילוי הכד הגדול ושפכו ממנו אל הקטן.','אחרי כל פעולה רשמו כמה ליטרים יש בכל כד.']}
];
var BYID={};P.forEach(function(p,i){BYID[p.id]=p;p.n=i+1;});
var CORE=P.filter(function(p){return !p.bonus;});
var ATBASH=[['א','ת'],['ב','ש'],['ג','ר'],['ד','ק'],['ה','צ'],['ו','פ'],['ז','ע'],['ח','ס'],['ט','נ'],['י','מ'],['כ','ל']];
var META_PTS=400;

/* ===== מצב ===== */
function solved(id){return !!inv()['pz_'+id];}
function unlocked(p){return p.need.every(solved);}
function seenMap(){var i=inv();return i.pzs||(i.pzs={});}
function seen(pid,key){return !!seenMap()[pid+'.'+key];}
function hintLv(id){return (inv().pzh||{})[id]||0;}
function coreDone(){return CORE.filter(function(p){return solved(p.id);}).length;}
function metaOpen(){return coreDone()===CORE.length;}
function save(){C.saveMe();C.refreshAll();updBtn();}

/* ===== עיצוב ===== */
var st=el('style');st.textContent=
'.pzx{max-width:420px}.pzx h2{margin-bottom:4px}.pz-story{font-size:13px;opacity:.9;line-height:1.55;margin:0 0 8px}'+
'.pz-slots{display:flex;flex-direction:row;gap:3px;flex-wrap:nowrap;justify-content:center;margin:8px 0 10px;direction:rtl}'+
'.pz-slot{width:24px;height:34px;border:1px solid rgba(255,179,71,.55);border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:19px;color:var(--gold);background:rgba(255,179,71,.06)}'+
'.pz-slot i{font-size:8px;opacity:.55;font-style:normal;line-height:1}.pz-slot.on{background:rgba(255,179,71,.18)}'+
'.pz-row{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;text-align:right;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:9px 10px;margin:0 0 6px;font-size:14px}'+
'.pz-row .st{font-size:18px;width:24px;text-align:center}.pz-row .nm{flex:1}.pz-row .rm{font-size:11px;opacity:.65}'+
'.pz-row.done{border-color:rgba(109,255,138,.45)}.pz-row.lock{opacity:.55}.pz-row.meta{border-color:rgba(255,179,71,.7)}'+
'.pz-box{background:rgba(255,179,71,.09);border:1px dashed rgba(255,179,71,.45);border-radius:12px;padding:8px 10px;margin:0 0 9px;font-size:13px;line-height:1.55}'+
'.pz-box b{display:block;font-size:11px;opacity:.7;font-weight:400;margin-bottom:2px}'+
'.pz-ok{background:rgba(109,255,138,.1);border:1px solid rgba(109,255,138,.5);border-radius:12px;padding:10px;font-size:14px;line-height:1.6;white-space:pre-line;margin:8px 0}'+
'.pz-bad{color:#ff9a8a}.pz-tbl{width:100%;border-collapse:collapse;font-size:15px;text-align:center}.pz-tbl td{padding:3px 4px;border-bottom:1px solid rgba(255,255,255,.1)}'+
'.pz-cv{width:100%;height:auto;border-radius:10px;display:block;margin:0 auto 8px;background:#000}'+
'.pz-bars{display:flex;direction:ltr;gap:5px;justify-content:center;margin:10px 0}.pz-bar{flex:1;max-width:44px;border-radius:6px;border:1px solid rgba(255,255,255,.35);background:#b9803c;color:#2a1606;font-size:22px;font-weight:700;padding:6px 0 4px;text-align:center}'+
'.pz-bar i{display:block;font-size:10px;font-style:normal;opacity:.7}.pz-bar.hit{background:#ffd36d}'+
'.pz-big{font-size:26px;text-align:center;letter-spacing:5px;color:var(--gold);margin:8px 0}'+
'.pz-tick{display:flex;gap:8px;margin:0 0 6px;align-items:flex-start;font-size:14px;line-height:1.5}.pz-tick b{min-width:26px;height:26px;border-radius:50%;background:var(--gold);color:#2a1606;display:flex;align-items:center;justify-content:center;font-size:15px}';
doc.head.appendChild(st);

function mkModal(id,cls){
  var m=el('div','modal');m.id=id;var c=el('div','card '+(cls||''));m.appendChild(c);
  var x=el('button','x','✕');x.setAttribute('aria-label','סגירה');x.addEventListener('click',function(){m.classList.remove('open');});
  c.appendChild(x);
  m.addEventListener('pointerdown',function(e){m._bd=(e.target===m);});
  m.addEventListener('click',function(e){if(e.target===m&&m._bd)m.classList.remove('open');m._bd=false;});
  doc.body.appendChild(m);return {m:m,c:c,x:x};
}
function clear(c,keep){while(c.childNodes.length>keep)c.removeChild(c.lastChild);}
function canvasEl(fn,w,h,opt){var cv=doc.createElement('canvas');cv.width=w;cv.height=h;cv.className='pz-cv';fn(cv.getContext('2d'),w,h,opt||{});return cv;}
var FONT='Arial,"Segoe UI","Noto Sans Hebrew",sans-serif';
function tx(g,s,x,y,size,col,al,bold){g.direction='rtl';g.textAlign=al||'center';g.textBaseline='middle';g.fillStyle=col||'#fff';g.font=(bold===false?'':'bold ')+size+'px '+FONT;g.fillText(s,x,y);}
function fit(g,s,x,y,maxW,size,col,al,bold){var f=size;do{g.font=(bold===false?'':'bold ')+f+'px '+FONT;f-=2;}while(g.measureText(s).width>maxW&&f>10);tx(g,s,x,y,f+2,col,al,bold);}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();}

/* ===== ציורים (משמשים גם כמרקם תלת-ממדי וגם בחלון הרמז) ===== */
function drawDreidel(g,cx,cy,s,col,letter,ink){
  g.save();g.translate(cx,cy);g.scale(s,s);
  g.fillStyle='#e9dfc2';g.fillRect(-4,-66,8,28);
  g.fillStyle=col;g.fillRect(-30,-38,60,58);
  g.beginPath();g.moveTo(-30,20);g.lineTo(30,20);g.lineTo(0,62);g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.moveTo(8,20);g.lineTo(30,20);g.lineTo(0,62);g.closePath();g.fill();g.fillRect(14,-38,16,58);
  g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-30,-38,6,58);
  tx(g,letter,-2,-9,46,ink,'center');
  g.restore();
}
function drawShelf(g,w,h){
  var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6a4426');gr.addColorStop(1,'#4a2e18');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(0,0,0,.18)';for(var i=0;i<14;i++)g.fillRect(0,i*h/14,w,2);
  g.fillStyle='#2b190c';g.fillRect(0,h*0.47,w,10);g.fillRect(0,h-14,w,14);g.fillStyle='rgba(255,220,160,.25)';g.fillRect(0,h*0.47,w,2);
  var top=['ש','ה','ג','נ'];
  for(var k=0;k<4;k++)drawDreidel(g,w*(0.14+k*0.24),h*0.25,0.95,'#d9a441',top[k],'#2a1606');
  var bot=['פ','ה'];
  for(var j=0;j<2;j++)drawDreidel(g,w*(0.3+j*0.4),h*0.72,0.95,'#2f5fb3',bot[j],'#ffffff');
}
function drawGem(g,w,h){
  g.fillStyle='#e7d6a8';g.fillRect(0,0,w,h);g.strokeStyle='#7a5a24';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);
  tx(g,'גימטריה',w/2,h*0.1,Math.round(h*0.075),'#4a2e0c');
  var L=[['א',1],['ב',2],['ג',3],['ד',4],['ה',5],['ו',6],['ז',7],['ח',8],['ט',9],['י',10],['כ',20],['ל',30],['מ',40],['נ',50],['ס',60],['ע',70],['פ',80],['צ',90],['ק',100],['ר',200],['ש',300],['ת',400]];
  var cols=4,rows=6,cw=(w-40)/cols,rh=(h*0.82)/rows;
  for(var i=0;i<L.length;i++){var cx=w-20-cw*(i%cols)-cw/2,cy=h*0.17+rh*Math.floor(i/cols)+rh/2;tx(g,L[i][0]+' '+L[i][1],cx,cy,Math.round(rh*0.55),'#2a1606');}
}
function drawPainting(g,w,h){
  var bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#3a2a52');bg.addColorStop(0.45,'#5a3d62');bg.addColorStop(0.46,'#7a4a28');bg.addColorStop(1,'#5a331a');g.fillStyle=bg;g.fillRect(0,0,w,h);
  g.fillStyle='#ffe9b0';for(var s=0;s<14;s++){g.fillRect((s*97)%w,(s*53)%90+8,3,3);}
  g.fillStyle='#b88a3a';g.fillRect(w/2-90,150,180,12);g.fillRect(w/2-6,100,12,52);
  for(var c=-4;c<=4;c++){var cx=w/2+c*20,hh=(c===0)?64:46;g.fillStyle='#e8d8b0';g.fillRect(cx-4,150-hh+(c===0?-8:0),8,hh);g.fillStyle='#ffcc4d';g.beginPath();g.ellipse(cx,150-hh-8+(c===0?-8:0),5,9,0,0,6.3);g.fill();}
  g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,h*0.46,w,6);
  var R=rng(77),placed=[];
  function spot(r,x0,y0,x1,y1){for(var t=0;t<4000;t++){var x=x0+R()*(x1-x0),y=y0+R()*(y1-y0),ok=true;for(var i=0;i<placed.length;i++){var dx=placed[i][0]-x,dy=placed[i][1]-y,m=placed[i][2]+r+6;if(dx*dx+dy*dy<m*m){ok=false;break;}}if(ok){placed.push([x,y,r]);return [x,y];}}return [x0,y0];}
  var X0=50,X1=w-50,Y0=h*0.52,Y1=h-40,i,p;
  for(i=0;i<7;i++){p=spot(26,X0,Y0,X1,Y1);g.fillStyle='#c27a35';g.beginPath();g.arc(p[0],p[1],24,0,6.3);g.fill();g.fillStyle='#e29a50';g.beginPath();g.arc(p[0]-3,p[1]-4,19,0,6.3);g.fill();g.fillStyle='#fff';for(var q=0;q<7;q++){g.fillRect(p[0]-15+q*5,p[1]-8+((q*7)%14),2,2);}g.fillStyle='#c4123b';g.beginPath();g.arc(p[0],p[1],6,0,6.3);g.fill();}
  for(i=0;i<3;i++){p=spot(34,X0,Y0,X1,Y1);drawDreidel(g,p[0],p[1]-4,0.55,['#2f7fb3','#b33f6a','#4aa35a'][i],['נ','ג','ה'][i],'#fff');}
  for(i=0;i<9;i++){p=spot(15,X0,Y0,X1,Y1);g.fillStyle='#b8860b';g.beginPath();g.arc(p[0],p[1],13,0,6.3);g.fill();g.fillStyle='#ffd24d';g.beginPath();g.arc(p[0],p[1],10,0,6.3);g.fill();tx(g,'★',p[0],p[1]+1,12,'#a8740a','center');}
  for(i=0;i<3;i++){p=spot(26,X0,Y0,X1,Y1);g.fillStyle='#8a6a3a';g.beginPath();g.ellipse(p[0],p[1],27,13,0.2,0,6.3);g.fill();g.fillStyle='#a8854a';g.beginPath();g.ellipse(p[0],p[1]-2,22,9,0.2,0,6.3);g.fill();}
  g.strokeStyle='#d8a64a';g.lineWidth=5;g.strokeRect(3,3,w-6,h-6);
}
function drawBrother(g,w,h,o){
  var bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,o.c1);bg.addColorStop(1,o.c2);g.fillStyle=bg;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(w/2,h*0.47,w*0.34,h*0.12,0,0,6.3);g.fill();
  g.fillStyle=o.coat;g.beginPath();g.ellipse(w/2,h*0.5,w*0.3,h*0.16,0,Math.PI,0);g.fill();g.fillRect(w/2-w*0.3,h*0.5-2,w*0.6,6);
  g.fillStyle='#e8bf96';g.beginPath();g.ellipse(w/2,h*0.28,w*0.15,h*0.12,0,0,6.3);g.fill();
  g.fillStyle=o.hair;g.beginPath();g.ellipse(w/2,h*0.2,w*0.16,h*0.07,0,Math.PI,0);g.fill();g.fillRect(w/2-w*0.16,h*0.2-2,w*0.32,h*0.05);
  g.fillStyle='#2a1606';g.fillRect(w/2-w*0.07,h*0.275,5,5);g.fillRect(w/2+w*0.04,h*0.275,5,5);
  g.fillStyle='#8a4a2a';g.fillRect(w/2-w*0.04,h*0.335,w*0.08,3);
  g.fillStyle='rgba(0,0,0,.38)';rr(g,10,h*0.56,w-20,h*0.3,10);g.fill();
  var per=5,jw=Math.min(40,(w-40)/per-8);
  for(var i=0;i<o.n;i++){var row=Math.floor(i/per),col=i%per,cnt=(row===0)?Math.min(per,o.n):o.n-per,cx=w/2+(col-(cnt-1)/2)*(jw+10),cy=h*0.63+row*h*0.11;
    g.fillStyle='#b5651d';g.beginPath();g.ellipse(cx,cy+4,jw*0.45,jw*0.5,0,0,6.3);g.fill();g.fillStyle='#8a4a14';g.fillRect(cx-jw*0.14,cy-jw*0.52,jw*0.28,jw*0.22);g.fillStyle='#d79a55';g.beginPath();g.ellipse(cx-jw*0.14,cy,jw*0.12,jw*0.3,0,0,6.3);g.fill();}
  g.fillStyle='#d9a441';rr(g,14,h-h*0.12,w-28,h*0.09,8);g.fill();
  fit(g,o.name,w/2,h-h*0.075,w-50,Math.round(h*0.065),'#2a1606');
  g.strokeStyle='#d8a64a';g.lineWidth=5;g.strokeRect(2,2,w-4,h-4);
}
var BROS=[
 {name:'יהודה',n:5,c1:'#2c3e6b',c2:'#17203a',coat:'#7b2222',hair:'#4a3020'},
 {name:'יונתן',n:9,c1:'#3b5a3a',c2:'#1d2e1d',coat:'#34506b',hair:'#2a1c10'},
 {name:'יוחנן',n:3,c1:'#6b3b2c',c2:'#3a1d17',coat:'#2e6b4a',hair:'#6a4a2a'},
 {name:'אלעזר',n:2,c1:'#4a2c6b',c2:'#251739',coat:'#8a6a22',hair:'#1c1c1c'},
 {name:'שמעון',n:7,c1:'#2c6b6b',c2:'#173a3a',coat:'#5a2e6b',hair:'#8a8a8a'}
];
function drawMirrorPlate(g,w,h,o){
  var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#b07a38');gr.addColorStop(0.5,'#d9a85a');gr.addColorStop(1,'#8a5a22');
  var off=doc.createElement('canvas');off.width=w;off.height=h;var q=off.getContext('2d');
  q.fillStyle=gr;q.fillRect(0,0,w,h);q.strokeStyle='#5a3a12';q.lineWidth=6;q.strokeRect(8,8,w-16,h-16);
  fit(q,'מי כמוכה באלים יהוה',w/2,h*0.36,w-70,Math.round(h*0.26),'#3a2208');
  fit(q,'קחו את האות הראשונה של כל מילה',w/2,h*0.72,w-70,Math.round(h*0.15),'#3a2208');
  if(o&&o.fix){g.drawImage(off,0,0);}else{g.save();g.translate(w,0);g.scale(-1,1);g.drawImage(off,0,0);g.restore();}
  g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.moveTo(0,0);g.lineTo(w*0.35,0);g.lineTo(0,h*0.6);g.fill();
}
function drawMirrorFrame(g,w,h){
  var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#cfe0ea');gr.addColorStop(0.5,'#8fa8b8');gr.addColorStop(1,'#d6e6ee');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(w*0.1,0);g.lineTo(w*0.45,0);g.lineTo(w*0.05,h);g.lineTo(0,h);g.lineTo(0,h*0.4);g.fill();
}
function drawClock(g,w,h){
  g.fillStyle='#0d1015';g.fillRect(0,0,w,h);
  g.save();g.translate(w,0);g.scale(-1,1);
  var cx=w/2,cy=h/2+4,R=Math.min(w,h)*0.4;
  g.fillStyle='#f3ead4';g.beginPath();g.arc(cx,cy,R,0,6.3);g.fill();g.strokeStyle='#4a3010';g.lineWidth=8;g.stroke();
  for(var i=1;i<=12;i++){var a=i*Math.PI/6;tx(g,String(i),cx+Math.sin(a)*R*0.8,cy-Math.cos(a)*R*0.8,Math.round(R*0.26),'#2a1606','center');}
  for(var m=0;m<60;m++){var b=m*Math.PI/30,l=(m%5===0)?0.1:0.05;g.strokeStyle='#4a3010';g.lineWidth=m%5===0?3:1;g.beginPath();g.moveTo(cx+Math.sin(b)*R*0.94,cy-Math.cos(b)*R*0.94);g.lineTo(cx+Math.sin(b)*R*(0.94-l),cy-Math.cos(b)*R*(0.94-l));g.stroke();}
  var ha=(3*30+12.5)*Math.PI/180,ma=150*Math.PI/180;
  g.strokeStyle='#1a1008';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(ha)*R*0.5,cy-Math.cos(ha)*R*0.5);g.stroke();
  g.lineWidth=5;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.sin(ma)*R*0.78,cy-Math.cos(ma)*R*0.78);g.stroke();
  g.fillStyle='#1a1008';g.beginPath();g.arc(cx,cy,7,0,6.3);g.fill();
  g.restore();
  g.fillStyle='#e5484d';g.beginPath();g.arc(22,20,7,0,6.3);g.fill();tx(g,'REC',w-80,20,18,'#ff9a8a','left');
  tx(g,'מצב סלפי',w-14,h-14,16,'#9fb4c8','right');
}
function drawScroll(g,w,h){
  var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#d9c28f');gr.addColorStop(1,'#bfa56d');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#8a6a3a';g.fillRect(0,0,w,14);g.fillRect(0,h-14,w,14);
  tx(g,'אתב״ש',w/2,h*0.15,Math.round(h*0.12),'#4a2e0c');
  var y=h*0.3;for(var i=0;i<4;i++){tx(g,ATBASH[i][0]+'  ↔  '+ATBASH[i][1],w*(i%2?0.28:0.72),y+Math.floor(i/2)*h*0.1,Math.round(h*0.075),'#4a2e0c');}
  tx(g,'ועוד… (כל האלפבית, בצורה הפוכה)',w/2,h*0.52,Math.round(h*0.055),'#6a4a22',null,false);
  g.strokeStyle='#6a4a22';g.lineWidth=2;g.beginPath();g.moveTo(w*0.1,h*0.6);g.lineTo(w*0.9,h*0.6);g.stroke();
  tx(g,'מילת הסוד:',w/2,h*0.7,Math.round(h*0.07),'#4a2e0c');
  tx(g,'יפקמזמט',w/2,h*0.85,Math.round(h*0.14),'#7a1a1a');
}
function drawSheet(g,w,h){
  g.fillStyle='#f4ecd6';g.fillRect(0,0,w,h);g.strokeStyle='#8a7a5a';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12);
  tx(g,'תיבת הנגינה',w/2,h*0.12,Math.round(h*0.1),'#3a2208');
  g.strokeStyle='#777';g.lineWidth=1.5;for(var l=0;l<5;l++){g.beginPath();g.moveTo(24,h*0.3+l*10);g.lineTo(w-24,h*0.3+l*10);g.stroke();}
  var N=[6,1,5,3,2];
  for(var i=0;i<5;i++){var x=w*0.14+i*(w*0.72/4);tx(g,String(N[i]),x,h*0.62,Math.round(h*0.22),'#7a1a1a');}
  tx(g,'המוטות ממוספרים 1 עד 8 משמאל לימין',w/2,h*0.88,Math.round(h*0.07),'#3a2208',null,false);
}
function drawBars(g,w,h){
  g.fillStyle='#2a1c10';g.fillRect(0,0,w,h);
  var L=['ב','ה','ר','ל','ו','ג','מ','ט'];
  for(var i=0;i<8;i++){var x=14+i*(w-28)/8,bw=(w-28)/8-6,bh=h*0.8-i*4;g.fillStyle=['#c0392b','#d35400','#d4a017','#27ae60','#16a085','#2980b9','#8e44ad','#c0392b'][i];rr(g,x,h*0.08,bw,bh,6);g.fill();tx(g,L[i],x+bw/2,h*0.2,Math.round(bw*0.7),'#fff');tx(g,String(i+1),x+bw/2,h*0.86,Math.round(bw*0.4),'#ffe9b0');}
}
function drawBoard(g,w,h,title,lines,ink,bg,frame){
  g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=frame;g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
  fit(g,title,w/2,h*0.17,w-60,Math.round(h*0.14),ink);
  for(var i=0;i<lines.length;i++)fit(g,lines[i],w/2,h*(0.38+i*0.17),w-60,Math.round(h*0.1),ink,null,false);
}

/* ===== חלון רמז (מציג חפץ שמצאתם) ===== */
var CL=mkModal('pzClue','pzx');var clTitle=el('h2'),clBody=el('div'),clFoot=el('div');
CL.c.appendChild(clTitle);CL.c.appendChild(clBody);CL.c.appendChild(clFoot);
var CLUES={};   /* pid.key -> def */
function openClue(pid,key){
  var p=BYID[pid],d=CLUES[pid+'.'+key];if(!p||!d)return;
  clTitle.textContent=d.t;clear(clBody,0);clear(clFoot,0);
  if(!unlocked(p)){
    var nm=p.need.filter(function(i){return !solved(i);}).map(function(i){return '״'+BYID[i].t+'״';}).join(' ו');
    clBody.appendChild(el('p','pz-story','🔒 החותם של השומר שמור על החפץ הזה, והכתב מטושטש. כדי לשבור אותו פתרו קודם בפנקס את: '+nm+'.'));
  }else{
    var sm=seenMap();if(!sm[pid+'.'+key]){sm[pid+'.'+key]=1;save();}
    d.render(clBody,p);
  }
  var b=el('button','go',unlocked(p)&&!solved(pid)?'📜 לפנקס, לפתרון':'📜 לפנקס');
  b.addEventListener('click',function(){CL.m.classList.remove('open');openJournal(pid);});
  clFoot.appendChild(b);
  J.m.classList.remove('open');CL.m.classList.add('open');C.sfx('pick');
}
C.items.pzClue=function(h){var d=h.userData.pz;openClue(d[0],d[1]);};
function clue(pid,key,def){CLUES[pid+'.'+key]=def;}
function hit(pid,key,x,y,z,r){var h=C.mkHit('pzClue',x,y,z,r||0.5);h.userData.pz=[pid,key];return h;}
function html(box,s){var d=el('div');d.innerHTML=s;box.appendChild(d);return d;}
function imgClue(draw,w,h,cap,opt){return function(box){box.appendChild(canvasEl(draw,w,h,opt));if(cap)html(box,'<p>'+cap+'</p>');};}

/* ----- הגדרות הרמזים ----- */
clue('dreidel','shelf',{t:'קיר הסביבונים',note:'בסלון, ליד פתח המגדל: על המדף 4 סביבונים זהובים ו-2 כחולים. רק הזהובים נספרים.',
  render:function(b){b.appendChild(canvasEl(drawShelf,512,384));html(b,'<p>על המדף עומדים שישה סביבונים: ארבעה זהובים ושניים כחולים. מתחת למדף חרוט: ״רק הזהב מדבר״.</p><p class="hint">איפה נחבא ערך האותיות? חפשו לוחית במבוא המגדל, שמעבר לפתח.</p>');}});
clue('dreidel','gem',{t:'לוחית הגימטריה',note:'לוחית גימטריה: א=1 ב=2 ג=3 ד=4 ה=5 ו=6 ז=7 ח=8 ט=9 י=10 כ=20 ל=30 מ=40 נ=50 ס=60 ע=70 פ=80 צ=90 ק=100 ר=200 ש=300 ת=400.',
  render:function(b){b.appendChild(canvasEl(drawGem,480,420));html(b,'<p>בגימטריה לכל אות יש ערך מספרי.</p>');}});
clue('painting','art',{t:'שולחן החג',note:'ציור שולחן חג עם סופגניות, סביבונים, מטבעות זהב ולביבות.',
  render:function(b){b.appendChild(canvasEl(drawPainting,640,480));html(b,'<p>שמן על בד. על לוחית הזהב: ״הצייר ספר הכול, כך שגם אתם תספרו״.</p>');}});
var mirrorFix=false;
clue('mirror','plate',{t:'הלוחית הפוכה',note:'לוחית נחושת עם משפט בכתב ראי.',
  render:function(b){var holder=el('div');b.appendChild(holder);
    function paint(){clear(holder,0);holder.appendChild(canvasEl(drawMirrorPlate,640,260,{fix:mirrorFix}));}
    paint();var bt=el('button','sm',mirrorFix?'🪞 החזירו להפוך':'🪞 הציבו מראה');bt.addEventListener('click',function(){mirrorFix=!mirrorFix;bt.textContent=mirrorFix?'🪞 החזירו להפוך':'🪞 הציבו מראה';paint();});
    b.appendChild(bt);html(b,'<p class="hint">הכתב הפוך כי נכתב מול מראה. אפשר לקרוא אותו בקושי, או להציב מראה.</p>');}});
BROS.forEach(function(br,i){clue('gallery','b'+i,{t:'דיוקן: '+br.name,note:'ראיתם את הדיוקן של '+br.name+'.',
  render:function(b){b.appendChild(canvasEl(function(g,w,h){drawBrother(g,w,h,br);},320,420));html(b,'<p>דיוקן של '+br.name+', אחד מבני מתתיהו. מתחת לדיוקן מונחים פכי שמן.</p>');}});});
clue('gallery','plaque',{t:'לוחית הבנים',note:'סדר בני מתתיהו: יוחנן, שמעון, יהודה, אלעזר, יונתן.',
  render:function(b){html(b,'<div class="pz-box"><b>על הלוחית חרוט</b>מתתיהו הכהן ממודיעין היה אב לחמישה בנים, לפי הסדר:<br><br>1. יוחנן<br>2. שמעון<br>3. יהודה<br>4. אלעזר<br>5. יונתן</div><p class="hint">הציורים בקיר תלויים בסדר אחר. בכל דיוקן יש פכי שמן.</p>');}});

/* קסילופון: אינטראקטיבי */
var AC=null;
function beep(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.18,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+0.7);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+0.75);}catch(e){}}
var XL=['ב','ה','ר','ל','ו','ג','מ','ט'],XF=[262,294,330,349,392,440,494,523];
clue('xylo','bars',{t:'קסילופון',note:'לקסילופון 8 מוטות. מהמוט הראשון משמאל: ב, ה, ר, ל, ו, ג, מ, ט.',
  render:function(b){html(b,'<p>שמונה מוטות ממוספרים משמאל לימין. לחצו על מוט כדי לשמוע אותו.</p>');var row=el('div','pz-bars');
    XL.forEach(function(l,i){var bt=el('button','pz-bar');bt.innerHTML=l+'<i>'+(i+1)+'</i>';bt.style.height=(150-i*8)+'px';bt.addEventListener('click',function(){beep(XF[i]);bt.classList.add('hit');setTimeout(function(){bt.classList.remove('hit');},220);});row.appendChild(bt);});b.appendChild(row);}});
clue('xylo','sheet',{t:'דף תווים',note:'דף התווים: 6 · 1 · 5 · 3 · 2 (מספרי מוטות, משמאל לימין).',
  render:function(b){b.appendChild(canvasEl(drawSheet,520,300));html(b,'<p>הדף מציג חמישה מספרים לפי סדר הנגינה: כל מספר הוא מוט אחד בקסילופון.</p>');}});
clue('clock','screen',{t:'מסך המצלמה',note:'מסך מצלמה במצב סלפי מציג את שעון הקיר הפוך כמו בראי.',
  render:function(b){b.appendChild(canvasEl(drawClock,520,420));html(b,'<p>המצלמה שומרת על תמונת מראה. השעון האמיתי תלוי בקיר שמול המצלמה, והיא רואה אותו הפוך.</p>');}});
clue('atbash','scroll',{t:'מגילת אתב״ש',note:'מגילה: אתב״ש (א↔ת, ב↔ש, ג↔ר, ד↔ק, ...). המילה המוצפנת: יפקמזמט.',
  render:function(b){b.appendChild(canvasEl(drawScroll,520,420));html(b,'<p>על המגילה ארבעה זוגות ראשונים בלבד. השאר בידיכם: האלפבית כולו מתהפך.</p>');}});
var TL=[['ר','חנוכת המקדש מחדש, ראשיתו של חג החנוכה','164 לפנה״ס'],['מ','שלמה המלך חונך את בית המקדש הראשון','כ־960 לפנה״ס'],['ה','חורבן בית המקדש השני','70 לספירה'],['ו','פרוץ מרד המכבים','167 לפנה״ס'],['נ','אלכסנדר מוקדון עובר בארץ ישראל','332 לפנה״ס']];
clue('timeline','board',{t:'הלוח השבור',note:'חמש חתיכות עם אות לכל אירוע: ר-חנוכת המקדש (164 לפנה״ס), מ-בית ראשון (כ־960 לפנה״ס), ה-חורבן בית שני (70 לספירה), ו-מרד המכבים (167 לפנה״ס), נ-אלכסנדר (332 לפנה״ס).',
  render:function(b){html(b,'<p>חמש חתיכות מהלוח, בסדר מבולבל:</p>');TL.forEach(function(t){html(b,'<div class="pz-tick"><b>'+t[0]+'</b><span>'+t[1]+'<br><span class="hint">'+t[2]+'</span></span></div>');});}});
clue('candles','slip',{t:'שובר אספקה',note:'3 חנוכיות. בכל חנוכייה, בכל לילה: נר לכל לילה לפי מספרו, ועוד שמש.',
  render:function(b){html(b,'<div class="pz-box"><b>שובר אספקה: נרות חג</b>משפחה אחת מדליקה בכל לילה שלוש חנוכיות: של סבתא, של אבא ושל הילדים.<br><br>בכל חנוכייה, בכל לילה: נר אחד לכל מספר הלילה (בליל הראשון נר אחד, בליל השני שניים, וכן הלאה עד שמונה), ועוד נר שמש אחד.<br><br>החג נמשך שמונה לילות.</div>');}});
clue('riddles','board',{t:'לוח החידות',note:'שלוש חידות: (1) כלי קטן עם שמן, (2) יש לו פתיל ונמס, (3) ארבע פנים ואות על כל אחת. הוראה: לקחת אות ראשונה מכל תשובה.',
  render:function(b){html(b,'<div class="pz-box"><b>חידה 1</b>קטן אני, חרס וחתום. בי שמן ליום אחד, והאיר שמונה.</div><div class="pz-box"><b>חידה 2</b>יש לי פתיל ואין לי חוט. אני נמס כדי להאיר.</div><div class="pz-box"><b>חידה 3</b>ארבע פנים לי, ואות על כל פן. אני סב וסב ואז נופל על צד אחד.</div><p class="hint">ההוראה בתחתית הלוח: ״האות הראשונה של כל תשובה, לפי הסדר״.</p>');}});
clue('logic','board',{t:'לוח הגיר',note:'דנה, אלי, נועה וגיל בתור. 1) נועה לא ראשונה ולא אחרונה. 2) אלי מיד אחרי דנה. 3) גיל אחרי נועה.',
  render:function(b){html(b,'<div class="pz-box"><b>לוח הגיר</b>ארבעה ילדים עומדים בתור להדליק נר: דנה, אלי, נועה וגיל.<br><br>1. נועה אינה הראשונה ואינה האחרונה.<br>2. אלי עומד מיד אחרי דנה.<br>3. גיל עומד אחרי נועה (לא בהכרח מיד אחריה).</div><p class="hint">הרשימה המקורית נמחקה. מי עומד איפה?</p>');}});
clue('jugs','jars',{t:'שני כדי שמן',note:'כד של 5 ליטר וכד של 3 ליטר, בלי סימונים. צריך למדוד בדיוק 4 ליטר.',
  render:function(b){html(b,'<div class="pz-box"><b>על הלוח שליד הכדים</b>כד אחד מחזיק 5 ליטר, השני מחזיק 3 ליטר. אין סימנים על הכדים. יש מקור שמן בלתי נגמר ואפשר לשפוך שמן לביוב.<br><br>צריך למדוד בדיוק 4 ליטר.<br>פעולה אחת היא: למלא כד, לרוקן כד, או לשפוך מכד אחד לאחר עד שהאחד מתרוקן או השני מתמלא.</div>');}});

/* ===== בניית עצמים בחדרים ===== */
function mb(tex,opt){return new THREE.MeshBasicMaterial(Object.assign({map:tex,color:0xe6e6e6},opt||{}));}
/* תמונה על קיר: nx,nz = כיוון הנורמל של הקיר (אחד מהם 0) */
function wallArt(x,y,z,nx,nz,w,h,tex,frameCol){
  var ry=nz>0?0:nz<0?Math.PI:nx>0?Math.PI/2:-Math.PI/2,t=0.05;
  var fw=w+0.1,fh=h+0.1;
  if(nz)C.box(fw,fh,t,C.mat(frameCol||0x5b3a22,.7),x,y,z+nz*t/2);else C.box(t,fh,fw,C.mat(frameCol||0x5b3a22,.7),x+nx*t/2,y,z);
  var m=C.plane(w,h,mb(tex),x+nx*(t+0.004),y,z+nz*(t+0.004),0,ry);return m;
}
function T(w,h,fn){return C.canvasTex(w,h,fn);}
function addGroup(x,y,z,ry){var g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
function labelTex(txt,col,bg,w,h,size){return T(w||128,h||64,function(g,W,H){g.fillStyle=bg||'#14102a';g.fillRect(0,0,W,H);g.strokeStyle='#d8a64a';g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);fit(g,txt,W/2,H/2,W-16,size||Math.round(H*0.6),col||'#ffe9b0');});}

/* --- סלון: מדף הסביבונים (קיר צפון, משמאל לפתח המגדל). בסלון אין מקום פנוי אחר: כדורי הלחיצה של תחנות השלבים (r=0.85) תופסים כמעט את כל הקירות --- */
(function(){
  wallArt(1.62,1.5,-3.97,0,1,0.58,0.5,T(512,440,drawShelf),0x3a2412);
  hit('dreidel','shelf',1.62,1.5,-3.75,0.32);
})();

/* --- מבוא המגדל: הלוחית ההפוכה + מראה (קיר מערב), גלריית הבנים (קיר מזרח) --- */
(function(){
  wallArt(2.0,1.55,-14.39,0,1,0.3,0.42,T(240,336,drawGem),0x3a2412);
  hit('dreidel','gem',2.0,1.55,-14.15,0.3);
  wallArt(-2.0,1.7,-14.39,0,1,1.2,0.9,T(640,480,drawPainting),0xb08a3a);
  hit('painting','art',-2.0,1.7,-14.1,0.65);
  wallArt(-3.56,1.55,-12.4,1,0,1.3,0.52,T(640,260,function(g,w,h){drawMirrorPlate(g,w,h,{});}),0x4a2e12);
  hit('mirror','plate',-3.4,1.55,-12.4,0.7);
  wallArt(-3.56,1.5,-11.0,1,0,0.7,1.0,T(256,360,drawMirrorFrame),0xb08a3a);
  var order=[0,1,2,3,4];
  order.forEach(function(bi,k){var z=-12.9+k*1.2;wallArt(3.56,1.65,z,-1,0,0.85,1.1,T(320,420,function(g,w,h){drawBrother(g,w,h,BROS[bi]);}),0x7a5a22);hit('gallery','b'+bi,3.4,1.65,z,0.5);});
  wallArt(3.56,1.5,-6.8,-1,0,0.5,0.62,T(250,310,function(g,w,h){g.fillStyle='#e7d6a8';g.fillRect(0,0,w,h);g.strokeStyle='#7a5a24';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);fit(g,'בני מתתיהו',w/2,h*0.14,w-30,34,'#3a2208');for(var i=1;i<=5;i++){g.fillStyle='#8a6a3a';g.fillRect(w*0.18,h*(0.2+i*0.14),w*0.64,3);tx(g,String(i),w*0.9,h*(0.2+i*0.14)-10,26,'#3a2208');}}),0x7a5a22);
  hit('gallery','plaque',3.4,1.5,-6.8,0.4);
})();

/* --- חדר ההפקה: מסך סלפי (קיר צפון), קסילופון ודף תווים --- */
(function(){
  var g=addGroup(2.3,2.0,4.62,0);
  C.lm(g,1.3,0.9,0.08,0x14141a,0,0,0.04);
  C.plane(1.15,0.76,mb(T(520,420,drawClock),{color:0xd0d0d0}),2.3,2.0,4.62+0.09,0,0);
  hit('clock','screen',2.3,1.9,4.9,0.7);
  /* קסילופון ומעמד תווים: ליבת החדר, פונים מערבה (הקירות והדלתות תפוסים בכדורי לחיצה של דלתות) */
  var x=addGroup(1.6,0,8.5,-Math.PI/2);
  C.lm(x,0.9,0.05,0.05,0x4a2e18,0,0.62,-0.16);C.lm(x,0.9,0.05,0.05,0x4a2e18,0,0.62,0.16);
  [-0.4,0.4].forEach(function(dx){[-0.16,0.16].forEach(function(dz){C.lm(x,0.04,0.62,0.04,0x4a2e18,dx,0.31,dz);});});
  var cols=[0xc0392b,0xd35400,0xd4a017,0x27ae60,0x16a085,0x2980b9,0x8e44ad,0xc0392b];
  for(var i=0;i<8;i++){var bx=-0.4+i*0.1143,len=0.34-i*0.02;C.lm(x,0.095,0.025,len,cols[i],bx,0.67,0);
    var pl=new THREE.Mesh(new THREE.PlaneGeometry(0.08,0.08),mb(labelTex(XL[i],'#ffffff','rgba(0,0,0,0)',64,64,48),{transparent:true,color:0xffffff}));pl.rotation.x=-Math.PI/2;pl.position.set(bx,0.683,len/2-0.09);x.add(pl);}
  hit('xylo','bars',1.6,0.75,8.5,0.55);
  /* מעמד תווים */
  var s=addGroup(1.6,0,7.5,-Math.PI/2);
  C.lc(s,0.015,0.02,1.2,0x222222,0,0.6,0);C.lm(s,0.3,0.03,0.3,0x222222,0,0.02,0);
  var sh=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.3),mb(T(520,300,drawSheet)));sh.position.set(0,1.28,0.04);sh.rotation.x=-0.25;s.add(sh);
  C.lm(s,0.54,0.34,0.02,0x3a3a3a,0,1.28,0.02).rotation.x=-0.25;
  hit('xylo','sheet',1.6,1.28,7.5,0.35);
})();

/* --- ארכיון: דוכן עם המגילה, לוח שבור על כן --- */
(function(){
  var g=addGroup(-8.6,0,6.0,Math.PI/2);
  C.lm(g,0.7,0.9,0.5,0x5b3a22,0,0.45,0);
  var top=C.lm(g,0.78,0.04,0.58,0x3a2412,0,0.92,0);
  var sc=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.5),mb(T(520,420,drawScroll)));sc.rotation.x=-Math.PI/2+0.35;sc.position.set(0,0.95,0.0);g.add(sc);
  hit('atbash','scroll',-8.6,1.0,6.0,0.55);
  var e=addGroup(-6.4,0,9.8,Math.PI);
  C.lm(e,0.05,1.9,0.05,0x4a2e18,-0.5,0.95,0);C.lm(e,0.05,1.9,0.05,0x4a2e18,0.5,0.95,0);C.lm(e,1.1,0.05,0.05,0x4a2e18,0,0.15,0);
  TL.forEach(function(t,i){var xx=-0.4+((i%3)*0.4),yy=1.6-Math.floor(i/3)*0.5;if(i>2)xx=-0.2+((i-3)*0.4);
    var pl=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.42),mb(T(170,210,function(c,w,h){c.fillStyle='#c9b88a';c.fillRect(0,0,w,h);c.strokeStyle='#6a4a22';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);tx(c,t[0],w/2,h*0.3,80,'#4a2e0c');c.fillStyle='#6a4a22';for(var k=0;k<4;k++)c.fillRect(24,h*0.58+k*16,w-48-(k%2)*30,5);})));pl.position.set(xx,yy,0.03);pl.rotation.z=((i*37)%7-3)*0.03;e.add(pl);});
  hit('timeline','board',-6.4,1.4,9.65,0.8);
})();

/* --- מוסך: ארגזי נרות ושובר, לוח חידות --- */
(function(){
  var g=addGroup(5.9,0,10.25,0);
  C.lm(g,0.7,0.4,0.5,0x9a7a44,-0.4,0.2,0);C.lm(g,0.7,0.4,0.5,0x8a6a38,0.4,0.2,0);C.lm(g,0.7,0.4,0.5,0xa78850,0,0.6,0);
  for(var i=0;i<3;i++){var p=C.plane(0.5,0.18,mb(labelTex('נרות','#3a2208','#e9d9a8',128,48,34)),5.9+[-0.4,0.4,0][i],[0.22,0.22,0.62][i],10.0,0,Math.PI);}
  wallArt(5.9,1.6,10.55,0,-1,0.55,0.72,T(220,290,function(g,w,h){g.fillStyle='#efe3bd';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a3a';g.lineWidth=6;g.strokeRect(5,5,w-10,h-10);fit(g,'שובר אספקה',w/2,h*0.14,w-30,32,'#3a2208');fit(g,'נרות חג',w/2,h*0.3,w-30,30,'#3a2208');for(var k=0;k<5;k++){g.fillStyle='#8a6a3a';g.fillRect(24,h*(0.45+k*0.1),w-48-(k%2)*40,4);}}),0x5b3a22);
  hit('candles','slip',5.9,1.5,10.2,0.8);
  wallArt(5.7,1.65,4.57,0,1,0.9,0.7,T(512,400,function(g,w,h){drawBoard(g,w,h,'לוח החידות',['שלוש חידות','האות הראשונה של כל תשובה'],'#2a1606','#d8c690','#5b3a22');}),0x3a2412);
  hit('riddles','board',5.7,1.6,4.9,0.6);
})();

/* --- חדרי יציאה: לוח גיר על הקיר החיצוני --- */
(function(){
  var tex=function(){return T(560,380,function(g,w,h){drawBoard(g,w,h,'התור לנר',['ארבעה ילדים','שלושה רמזים'],'#f2f2e6','#26352c','#8a6a3a');});};
  wallArt(-10.64,1.7,1.95,1,0,1.1,0.76,tex(),0x6a4a22);hit('logic','board',-10.4,1.7,1.95,0.6);
  wallArt(10.64,1.7,1.95,-1,0,1.1,0.76,tex(),0x6a4a22);hit('logic','board',10.4,1.7,1.95,0.6);
})();

/* --- מרפסות הבריכה: שולחן עם שני כדים --- */
(function(){
  [-1,1].forEach(function(sd){
    var x=sd*10.2,z=-8.0,g=addGroup(x,0,z,0);
    C.lm(g,0.6,0.05,0.9,0x6a4a22,0,0.78,0);[-0.25,0.25].forEach(function(dx){[-0.4,0.4].forEach(function(dz){C.lm(g,0.05,0.78,0.05,0x4a2e18,dx,0.39,dz);});});
    C.lc(g,0.1,0.14,0.34,0xb5651d,0,0.98,-0.2);C.lc(g,0.05,0.1,0.1,0x8a4a14,0,1.2,-0.2);
    C.lc(g,0.08,0.1,0.26,0xb5651d,0,0.94,0.2);C.lc(g,0.04,0.08,0.08,0x8a4a14,0,1.11,0.2);
    C.plane(0.34,0.16,mb(labelTex('5L ו־3L','#2a1606','#e9d9a8',256,96,46)),x-sd*0.34,1.15,z,0,-sd*Math.PI/2);
    hit('jugs','jars',x,1.0,z,0.6);
  });
})();

/* ===== הפנקס ===== */
var J=mkModal('pzJournal','pzx');var jt=el('h2'),jb=el('div');J.c.appendChild(jt);J.c.appendChild(jb);
function slotsBar(big){
  var row=el('div','pz-slots');
  CORE.forEach(function(p,i){var s=el('div','pz-slot'+(solved(p.id)?' on':''));s.textContent=solved(p.id)?p.L:'·';var n=el('i');n.textContent=String(i+1);s.appendChild(n);row.appendChild(s);});
  return row;
}
function updBtn(){var b=$('bQuest');if(b)b.textContent='📜 חידות '+coreDone()+'/'+CORE.length;}
function statusOf(p){return solved(p.id)?'✅':unlocked(p)?'🔎':'🔒';}
function openJournal(id){
  CL.m.classList.remove('open');renderJournal(id||null);J.m.classList.add('open');
}
function renderJournal(id){
  clear(jb,0);
  if(id==='meta')return renderMeta();
  if(id&&BYID[id])return renderDetail(BYID[id]);
  jt.textContent='📜 פנקס חידות הטירה';
  jb.appendChild(el('p','pz-story','שומר הטירה הזקן החביא בבית את ״פך השמן האחרון״. לפני שהלך פיזר בחדרים אחד-עשר פתקים: בכל חדר יש לוחות, תמונות וחפצים, והקשה על חפץ חשוד פותחת את הרמז. כל חידה שתפתרו תגלה אות מוצפנת. כשהאותיות כולן בידיכם, פענחו את המשפט שהשאיר.'));
  jb.appendChild(slotsBar());
  jb.appendChild(el('p','hint','פתרתם '+coreDone()+' מתוך '+CORE.length+'. חידות נעולות נפתחות אחרי שפותרים את החידה הקודמת בשרשרת.'));
  P.forEach(function(p){
    if(p.bonus)return;
    var r=el('button','pz-row'+(solved(p.id)?' done':unlocked(p)?'':' lock'));
    r.innerHTML='<span class="st"></span><span class="nm"></span><span class="rm"></span>';
    r.firstChild.textContent=statusOf(p);r.children[1].textContent=p.n+'. '+p.t;r.children[2].textContent=(p.room==='exit'?'חדר היציאה':ROOMN[p.room].replace(/^\S+\s/,''));
    r.addEventListener('click',function(){renderJournal(p.id);});jb.appendChild(r);
  });
  var m=el('button','pz-row meta'+(solved('meta')?' done':metaOpen()?'':' lock'));m.innerHTML='<span class="st"></span><span class="nm"></span><span class="rm"></span>';
  m.firstChild.textContent=solved('meta')?'✅':metaOpen()?'🕯️':'🔒';m.children[1].textContent='חידת-העל: המשפט של השומר';m.children[2].textContent=metaOpen()?'פתוחה':'נעולה';
  m.addEventListener('click',function(){renderJournal('meta');});jb.appendChild(m);
  var bp=BYID.jugs,b=el('button','pz-row'+(solved('jugs')?' done':''));b.innerHTML='<span class="st"></span><span class="nm"></span><span class="rm"></span>';
  b.firstChild.textContent=solved('jugs')?'✅':'🍹';b.children[1].textContent='בונוס: '+bp.t;b.children[2].textContent='מרפסת הבריכה';b.addEventListener('click',function(){renderJournal('jugs');});jb.appendChild(b);
}
function back(){var b=el('button','sm','→ חזרה לרשימה');b.addEventListener('click',function(){renderJournal(null);});b.style.marginBottom='8px';return b;}
function renderDetail(p){
  jt.textContent=(p.bonus?'⭐ ':p.n+'. ')+p.t;jb.appendChild(back());
  var rn=p.room==='exit'?ROOMN.exit:ROOMN[p.room];
  if(!unlocked(p)){
    var nm=p.need.filter(function(i){return !solved(i);}).map(function(i){return '״'+BYID[i].t+'״';}).join(' ו');
    jb.appendChild(el('p','pz-story','🔒 חידה נעולה. השומר חתם עליה בשעווה. פתרו קודם: '+nm+'.'));return;
  }
  jb.appendChild(el('p','pz-story','📍 '+rn+(p.pts?'  ·  פרס: '+p.pts+' ⭐':'')));
  jb.appendChild(el('p','pz-story',p.story));
  var keys=Object.keys(CLUES).filter(function(k){return k.indexOf(p.id+'.')===0&&seen(p.id,k.split('.')[1]);});
  if(keys.length){var bx=el('div','pz-box');bx.innerHTML='<b>מה מצאתם עד עכשיו</b>';keys.forEach(function(k){var d=el('div');d.textContent='• '+CLUES[k].note;bx.appendChild(d);});jb.appendChild(bx);}
  else{jb.appendChild(el('div','pz-box','🔎 עוד לא מצאתם את החפצים של החידה הזאת. חפשו ב'+rn.replace(/^\S+\s/,'')+' והקישו על לוחות, תמונות וחפצים.'));}
  if(solved(p.id)){var ok=el('div','pz-ok');ok.textContent=okText(p);jb.appendChild(ok);return;}
  if(!keys.length)return;
  jb.appendChild(el('p',null,p.q));
  var inp=el('input','in');inp.type='text';inp.setAttribute('autocomplete','off');inp.setAttribute('enterkeyhint','done');inp.placeholder='התשובה שלכם';
  var go=el('button','go','בדיקה'),msg=el('div','msg');
  function submit(){
    var v=inp.value;if(!nz(v))return;
    if(check(p.id,v)){doSolve(p);renderDetail2(p);}
    else{C.sfx('bad');msg.className='msg pz-bad';msg.textContent='לא מדויק. קראו שוב את הרמזים ונסו עוד פעם.';inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');}
  }
  go.addEventListener('click',submit);inp.addEventListener('keydown',function(e){if(e.key==='Enter')submit();e.stopPropagation();});inp.addEventListener('keyup',function(e){e.stopPropagation();});
  jb.appendChild(inp);jb.appendChild(go);jb.appendChild(msg);
  var hb=el('div');hb.style.marginTop='10px';jb.appendChild(hb);renderHints(p,hb);
}
function renderDetail2(p){clear(jb,0);renderDetail(p);}
function renderHints(p,box){
  clear(box,0);var lv=hintLv(p.id);
  for(var i=0;i<lv;i++){var d=el('div','pz-box');d.innerHTML='<b>רמז '+(i+1)+'</b>';d.appendChild(doc.createTextNode(p.h[i]));box.appendChild(d);}
  if(lv<p.h.length){var c=HINT_COST[lv],b=el('button','sm','💡 רמז '+(lv+1)+' (עולה '+c+' ⭐)');b.addEventListener('click',function(){
    var i=inv();i.pzh=i.pzh||{};i.pzh[p.id]=lv+1;var m=C.me;m.pts=Math.max(0,(m.pts||0)-c);save();C.sfx('pick');renderHints(p,box);});box.appendChild(b);}
}
function okText(p){
  var s='✅ נפתר! '+whyShown(p.id);
  if(p.L)s+='\n\n🔠 האות המוצפנת שלכם (מקום '+p.n+'): '+p.L;
  else s+='\n\n⭐ חידת בונוס, בלי אות. כבוד.';
  return s;
}
function doSolve(p){
  var i=inv();if(i['pz_'+p.id])return;
  i['pz_'+p.id]=1;C.me.pts=(C.me.pts||0)+p.pts;save();C.sfx('ok');C.toast('📜 חידה נפתרה: '+p.t+' +'+p.pts+' ⭐');
}
function renderMeta(){
  jt.textContent='🕯️ חידת-העל';jb.appendChild(back());
  if(!metaOpen()){jb.appendChild(el('p','pz-story','🔒 עדיין לא כל האותיות אצלכם. פתרו את כל אחד-עשר הפתקים, ואז חזרו לכאן.'));jb.appendChild(slotsBar());return;}
  jb.appendChild(el('p','pz-story','כל האותיות נאספו. השומר הצפין את המשפט האחרון בשיטה שכבר פגשתם במגילה בארכיון: אתב״ש. האותיות מסודרות לפי מספר החידה, מימין לשמאל.'));
  jb.appendChild(slotsBar());
  var t=el('table','pz-tbl'),r1=el('tr'),r2=el('tr');
  ATBASH.forEach(function(pr){var a=el('td',null,pr[0]),b=el('td',null,pr[1]);r1.appendChild(a);r2.appendChild(b);});
  t.appendChild(r1);t.appendChild(r2);
  var bx=el('div','pz-box');bx.innerHTML='<b>טבלת אתב״ש (האותיות הסופיות כמו הרגילות)</b>';bx.appendChild(t);jb.appendChild(bx);
  if(solved('meta')){var ok=el('div','pz-ok');ok.textContent=metaText();jb.appendChild(ok);return;}
  jb.appendChild(el('p',null,'פענחו את המשפט (שלוש מילים עם רווחים, או בלעדיהם) וכתבו אותו.'));
  var inp=el('input','in');inp.type='text';inp.setAttribute('autocomplete','off');inp.placeholder='המשפט המפוענח';
  var go=el('button','go','בדיקה'),msg=el('div','msg');
  function submit(){var v=inp.value;if(!nz(v))return;
    if(check('meta',v)){var i=inv();if(!i.pz_meta){i.pz_meta=1;C.me.pts=(C.me.pts||0)+META_PTS;save();C.sfx('ok');C.toast('🕯️ פך השמן נמצא! +'+META_PTS+' ⭐');}clear(jb,0);renderMeta();}
    else{C.sfx('bad');msg.className='msg pz-bad';msg.textContent='עוד לא. הטבלה לפניכם, אות אחר אות.';inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');}}
  go.addEventListener('click',submit);inp.addEventListener('keydown',function(e){if(e.key==='Enter')submit();e.stopPropagation();});inp.addEventListener('keyup',function(e){e.stopPropagation();});
  jb.appendChild(inp);jb.appendChild(go);jb.appendChild(msg);
}
function metaText(){
  var nm=(C.me&&C.me.name)?('־'+C.me.name):'כם';
  return '🕯️ פך השמן האחרון נמצא!\n\nהשומר הזקן יוצא מהצללים, מסיר את הכובע ואומר: ״שנים חיכיתי למי שיקרא את כל הפתקים. ועוד הספקתם להתווכח על כמה סופגניות יש בציור.״\n\n'+whyShown('meta')+'\n\n🏅 תעודת מגלי הפך מוענקת ל'+nm+'. פרס: '+META_PTS+' ⭐ (וסופגנייה וירטואלית עם ריבה).';
}

/* ===== כפתור HUD ===== */
(function(){
  var map=$('bMap');if(!map||$('bQuest'))return;
  var b=el('button','ib','📜 חידות');b.id='bQuest';b.addEventListener('click',function(){openJournal(null);});
  map.parentNode.insertBefore(b,map.nextSibling);updBtn();
})();
setInterval(updBtn,2000);
window.__pzOpen=openJournal;

/* ===== מיני-משחקים ייחודיים בקומת הקרקע (מחוץ לפנקס): זיכרון נרות, לוח אורות, פאזל מגש ===== */
(function(){
var MGS=null;
function mgCss(){if($('mgCss'))return;var st=el('style');st.id='mgCss';st.textContent=
'#mgOv{position:fixed;inset:0;z-index:99990;background:rgba(5,8,18,.88);display:none;align-items:center;justify-content:center;direction:rtl;font-family:Arial,sans-serif}'+
'#mgOv.open{display:flex}#mgBox{background:#111a30;border:2px solid #c9a24a;border-radius:16px;padding:14px;width:min(92vw,360px);color:#ffe9b0;text-align:center}'+
'#mgBox h3{margin:0 0 4px;font-size:19px}#mgBox p{margin:4px 0 10px;font-size:13px;opacity:.85}'+
'.mgG{display:grid;gap:8px;margin:8px auto;justify-content:center}.mgB{border:2px solid #c9a24a;border-radius:12px;background:#243456;color:#ffe9b0;font-size:26px;font-weight:bold;min-height:64px;min-width:64px;cursor:pointer;transition:filter .12s,background .12s}'+
'.mgB.on{background:#ffd23a;color:#3a2a00;filter:brightness(1.15)}.mgB.dim{opacity:.35}'+
'.mgX{margin-top:8px;padding:8px 18px;border-radius:10px;border:1px solid #c9a24a;background:#2a1a08;color:#ffe9b0;font-size:15px;cursor:pointer}';
doc.head.appendChild(st);}
function mgOpen(title,sub,build){
  mgCss();var ov=$('mgOv');if(!ov){ov=el('div');ov.id='mgOv';var bx=el('div');bx.id='mgBox';ov.appendChild(bx);doc.body.appendChild(ov);}
  var bx=$('mgBox');if(bx._stop){try{bx._stop();}catch(e){}bx._stop=null;}bx.innerHTML='';bx.appendChild(el('h3',null,title));bx.appendChild(el('p',null,sub));
  var area=el('div');bx.appendChild(area);var msg=el('p');bx.appendChild(msg);
  var cl=el('button','mgX','סגרו');cl.addEventListener('click',function(){ov.classList.remove('open');if(bx._stop)bx._stop();});bx.appendChild(cl);
  bx._stop=null;ov.classList.add('open');
  build(area,msg,function(fn){bx._stop=fn;});
}
function reward(key,pts,say){var i=inv();if(i[key]){C.toast('✔ כבר פתרתם את זה, בכל זאת כל הכבוד');return;}
  i[key]=1;C.me.pts=(C.me.pts||0)+pts;try{C.saveMe();C.refreshAll();}catch(e){}C.sfx('ok');C.toast(say+' +'+pts+' נקודות');}
C.items.mgPlay=function(h){var k=h.userData.mg;if(MGS[k])MGS[k]();};
/* --- 1. זיכרון נרות (סימון) --- */
function simon(){
  var cols=['#e5484d','#3b82f6','#ffd23a','#4ac86a'],fr=[262,330,392,523],names=['אדום','כחול','צהוב','ירוק'];
  mgOpen('🕯️ זיכרון הנרות','הנרות נדלקים בסדר מסוים. חזרו עליו בדיוק. צריך 6 סיבובים.',function(area,msg,onStop){
    var grid=el('div','mgG');grid.style.gridTemplateColumns='repeat(2,110px)';area.appendChild(grid);
    var bs=cols.map(function(c,i){var b=el('button','mgB','🕯️');b.style.borderColor=c;b.style.minHeight='90px';b.dataset.i=i;grid.appendChild(b);return b;});
    var seq=[],pos=0,busy=true,dead=false,tm=[];onStop(function(){dead=true;tm.forEach(clearTimeout);});
    function fl(i,d){var b=bs[i];b.style.background=cols[i];beep(fr[i]);tm.push(setTimeout(function(){b.style.background='';},d||320));}
    function play(){busy=true;msg.textContent='שימו לב... סיבוב '+seq.length+' מתוך 6';var k=0;
      (function step(){if(dead)return;if(k>=seq.length){busy=false;pos=0;msg.textContent='תורכם!';return;}fl(seq[k],380);k++;tm.push(setTimeout(step,640));})();}
    function next(){seq.push(Math.floor(Math.random()*4));tm.push(setTimeout(play,500));}
    bs.forEach(function(b,i){b.addEventListener('click',function(){if(busy||dead)return;fl(i,200);
      if(seq[pos]!==i){C.sfx('bad');msg.textContent='טעות ('+names[i]+'). מתחילים מחדש.';seq=[];busy=true;tm.push(setTimeout(next,1100));return;}
      pos++;if(pos===seq.length){if(seq.length>=6){busy=true;msg.textContent='🎉 זיכרון של פיל! כל הנרות דולקים.';reward('mg_simon',25,'🕯️ זיכרון הנרות');}else{busy=true;tm.push(setTimeout(next,700));}}});});
    next();
  });
}
/* --- 2. לוח אורות 3x3 (הצלה של כל הנרות) --- */
function lights(){
  mgOpen('💡 לוח התאורה','לחיצה על נר הופכת אותו ואת שכניו. כבו את כל הנרות כדי לסיים.',function(area,msg){
    var st=[0,0,0,0,0,0,0,0,0],grid=el('div','mgG'),bs=[],moves=0;grid.style.gridTemplateColumns='repeat(3,76px)';area.appendChild(grid);
    function tg(i){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)st[rr*3+cc]^=1;});}
    for(var k=0;k<9;k++)bs.push(function(i){var b=el('button','mgB');b.addEventListener('click',function(){tg(i);moves++;draw(true);});grid.appendChild(b);return b;}(k));
    do{st=[0,0,0,0,0,0,0,0,0];for(var j=0;j<8;j++)tg(Math.floor(Math.random()*9));}while(st.every(function(v){return !v;}));
    function draw(chk){bs.forEach(function(b,i){b.className='mgB'+(st[i]?' on':'');b.textContent=st[i]?'🔥':'';});
      if(chk&&st.every(function(v){return !v;})){msg.textContent='🌙 הכול כבוי ב-'+moves+' מהלכים.';reward('mg_lights',30,'💡 לוח התאורה');}else msg.textContent='מהלכים: '+moves;}
    draw(false);
  });
}
/* --- 3. פאזל מגש הסופגניות (8 אריחים) --- */
function slide(){
  mgOpen('🧩 מגש הסופגניות','סדרו את האותיות לפי סדר האלף-בית. החלקו אריח אל החלל הריק.',function(area,msg){
    var L=['א','ב','ג','ד','ה','ו','ז','ח'],t=[0,1,2,3,4,5,6,7,-1],grid=el('div','mgG'),bs=[],moves=0,done=false;grid.style.gridTemplateColumns='repeat(3,76px)';area.appendChild(grid);
    function nb(e){var r=Math.floor(e/3),c=e%3,o=[];if(r>0)o.push(e-3);if(r<2)o.push(e+3);if(c>0)o.push(e-1);if(c<2)o.push(e+1);return o;}
    var e=8,last=-1;for(var m=0;m<80;m++){var o=nb(e).filter(function(x){return x!==last;});var n=o[Math.floor(Math.random()*o.length)];t[e]=t[n];t[n]=-1;last=e;e=n;}
    if(t.every(function(v,i){return v===(i===8?-1:i);})){t[7]=t[8];t[8]=-1;}
    for(var k=0;k<9;k++)bs.push(function(i){var b=el('button','mgB');b.addEventListener('click',function(){if(done)return;var em=t.indexOf(-1);if(nb(em).indexOf(i)<0)return;t[em]=t[i];t[i]=-1;moves++;draw();beep(300+moves%5*40);});grid.appendChild(b);return b;}(k));
    function draw(){bs.forEach(function(b,i){var v=t[i];b.textContent=v<0?'':L[v];b.className='mgB'+(v<0?' dim':'');});
      if(t.every(function(v,i){return v===(i===8?-1:i);})){done=true;msg.textContent='🍩 מגש מסודר ב-'+moves+' מהלכים!';reward('mg_slide',35,'🧩 מגש הסופגניות');}else msg.textContent='מהלכים: '+moves;}
    draw();
  });
}
/* --- 4. קלפי זיכרון (התאמת זוגות חנוכה) --- */
function match(){
  mgOpen('🃏 קלפי החג','מצאו את כל 6 הזוגות. הפכו שני קלפים: אם הם זהים הם נשארים גלויים.',function(area,msg,onStop){
    var S=['🕎','🍩','🕯️','🪀','🛢️','🪙'],t=[],grid=el('div','mgG'),bs=[],open=[],found=0,tries=0,lock=false,tm=null;
    S.forEach(function(x){t.push(x,x);});
    for(var i=t.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),q=t[i];t[i]=t[j];t[j]=q;}
    grid.style.gridTemplateColumns='repeat(4,64px)';area.appendChild(grid);
    onStop(function(){if(tm)clearTimeout(tm);});
    t.forEach(function(sym,i){var b=el('button','mgB','?');b.dataset.sym=sym;b.dataset.i=i;
      b.addEventListener('click',function(){if(lock||b.classList.contains('on')||open.indexOf(i)>=0)return;
        b.textContent=sym;b.classList.add('on');open.push(i);beep(380+open.length*60);
        if(open.length<2)return;tries++;var a=open[0],c=open[1];open=[];
        if(t[a]===t[c]){found++;beep(660);msg.textContent='זוגות: '+found+'/6 · ניסיונות: '+tries;
          if(found===6){msg.textContent='🃏 כל הזוגות נמצאו ב-'+tries+' ניסיונות!';reward('mg_match',40,'🃏 קלפי החג');}}
        else{lock=true;msg.textContent='לא זהים. זוגות: '+found+'/6';tm=setTimeout(function(){[a,c].forEach(function(k){bs[k].textContent='?';bs[k].classList.remove('on');});lock=false;},700);}});
      bs.push(b);grid.appendChild(b);});
    msg.textContent='זוגות: 0/6';
  });
}
MGS={simon:simon,lights:lights,slide:slide,match:match};
/* --- אביזרים פיזיים --- */
var T=THREE,sc=C.scene;
function mat(h,r,e){return new T.MeshStandardMaterial({color:h,roughness:r==null?.6:r,emissive:e||0x000000,emissiveIntensity:e?1:0});}
function mb(g,w,h,d,m,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;}
function lab(txt,w,h,bg,fg){return new T.CanvasTexture((function(){var c=doc.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=6;g.strokeRect(4,4,w-8,h-8);g.fillStyle=fg;g.font='bold '+(h*.4)+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2);return c;})());}
function tag(g,txt,x,y,z,ry,w){var p=new T.Mesh(new T.PlaneGeometry(w||.6,.18),new T.MeshBasicMaterial({map:lab(txt,256,80,'#14203a','#ffe9b0')}));p.position.set(x,y,z);p.rotation.y=ry||0;g.add(p);}
/* סלון: עמוד נרות צבעוניים */
(function(){var g=new T.Group();g.position.set(-3.35,0,3.3);sc.add(g);
  var cyl=function(r,h,m,x,y,z){var o=new T.Mesh(new T.CylinderGeometry(r,r,h,12),m);o.position.set(x,y,z);g.add(o);};
  cyl(.2,.9,mat(0x3a2a1a),0,.45,0);cyl(.26,.05,mat(0xc9a24a,.3),0,.92,0);
  [0xe5484d,0x3b82f6,0xffd23a,0x4ac86a].forEach(function(c,i){var a=i*Math.PI/2+.4;cyl(.03,.18,mat(c,.5,c),Math.cos(a)*.14,1.03,Math.sin(a)*.14);});
  tag(g,'זיכרון הנרות',0,1.35,0,.8);
  var h=C.mkHit('mgPlay',-3.35,1.1,3.3,.6);h.userData.mg='simon';})();
/* סטודיו: לוח תאורה על הקיר הדרומי */
(function(){var r=C.ridx('studio'),g=new T.Group();g.position.set(r.cx-1.7,1.5,r.cz+2.9);sc.add(g);
  mb(g,.7,.7,.06,mat(0x15171c,.5),0,0,0);
  for(var i=0;i<9;i++){mb(g,.14,.14,.02,mat(i%2?0x7a4a10:0xffd23a,.4,i%2?0:0x6a4a00),-.2+(i%3)*.2,.2-Math.floor(i/3)*.2,-.04);}
  tag(g,'לוח תאורה',0,.5,-.04,Math.PI,.6);
  var h=C.mkHit('mgPlay',r.cx-1.7,1.5,r.cz+2.6,.6);h.userData.mg='lights';})();
/* מוסך: לוח פאזל על הקיר הדרומי */
(function(){var r=C.ridx('garage'),g=new T.Group();g.position.set(r.cx+2.6,1.4,r.cz+2.9);sc.add(g);
  mb(g,.8,.8,.06,mat(0x4a2e18,.7),0,0,0);
  for(var i=0;i<9;i++){if(i===8)continue;mb(g,.2,.2,.02,mat(0xd8a050,.5),-.22+(i%3)*.22,.22-Math.floor(i/3)*.22,-.04);}
  tag(g,'מגש הסופגניות',0,.55,-.04,Math.PI,.7);
  var h=C.mkHit('mgPlay',r.cx+2.6,1.4,r.cz+2.6,.65);h.userData.mg='slide';})();

/* ===== סבב קרקע: שני מיני-משחקים חדשים + תיבת נגינה ===== */
/* --- 4. ארכיון: זוגות זיכרון (קלפי חנוכה) --- */
function pairs(){
  mgOpen('🃏 זוגות בארכיון','מצאו את כל 6 הזוגות. לחצו על קלף להפוך אותו.',function(area,msg,onStop){
    var E=['🕎','🍩','🎲','🕯️','🪙','⭐'],cards=E.concat(E),grid=el('div','mgG'),bs=[],open=[],found=0,moves=0,lock=false,tm=[];
    onStop(function(){tm.forEach(clearTimeout);});
    for(var i=cards.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=cards[i];cards[i]=cards[j];cards[j]=t;}
    grid.style.gridTemplateColumns='repeat(4,66px)';area.appendChild(grid);
    cards.forEach(function(c,i){var b=el('button','mgB','❓');b.style.minWidth='60px';b.addEventListener('click',function(){
      if(lock||b.dataset.d||open.indexOf(i)>=0)return;b.textContent=c;b.classList.add('on');open.push(i);beep(380+i*25);
      if(open.length===2){moves++;var a=open[0],d=open[1];
        if(cards[a]===cards[d]){bs[a].dataset.d=1;bs[d].dataset.d=1;open=[];found++;
          if(found===6){msg.textContent='🎉 כל הזוגות ב-'+moves+' ניסיונות!';reward('mg_pairs',30,'🃏 זוגות בארכיון');}else msg.textContent='זוג! נמצאו '+found+' מתוך 6';}
        else{lock=true;msg.textContent='לא זוג...';tm.push(setTimeout(function(){[a,d].forEach(function(k){bs[k].textContent='❓';bs[k].classList.remove('on');});open=[];lock=false;msg.textContent='ניסיונות: '+moves;},750));}}
    });grid.appendChild(b);bs.push(b);});
    msg.textContent='ניסיונות: 0';
  });
}
/* --- 5. מבוא המגדל: תפסו את הסביבון (משחק תגובה) --- */
function whack(){
  mgOpen('🎲 תפסו את הסביבון','סביבון קופץ בין 9 חורים. לחצו עליו מהר! צריך 10 פגיעות תוך 25 שניות.',function(area,msg,onStop){
    var grid=el('div','mgG'),bs=[],hit=0,left=25,cur=-1,dead=false,iv=null,tk=null;grid.style.gridTemplateColumns='repeat(3,76px)';area.appendChild(grid);
    onStop(function(){dead=true;clearInterval(iv);clearInterval(tk);});
    for(var k=0;k<9;k++)bs.push(function(i){var b=el('button','mgB','');b.addEventListener('click',function(){if(dead)return;
      if(i===cur){hit++;cur=-1;b.textContent='';beep(520+hit*30);msg.textContent='פגיעות: '+hit+'/10 · '+left+' שנ׳';
        if(hit>=10){dead=true;clearInterval(iv);clearInterval(tk);msg.textContent='🏆 10 פגיעות! עיניים של נץ.';reward('mg_whack',30,'🎲 תפסו את הסביבון');}}
      else{C.sfx('bad');}});grid.appendChild(b);return b;}(k));
    function jump(){bs.forEach(function(b){b.textContent='';b.classList.remove('on');});var n;do{n=Math.floor(Math.random()*9);}while(n===cur);cur=n;bs[n].textContent='🎲';bs[n].classList.add('on');}
    msg.textContent='התחילו!';jump();iv=setInterval(function(){if(!dead)jump();},780);
    tk=setInterval(function(){if(dead)return;left--;msg.textContent='פגיעות: '+hit+'/10 · '+left+' שנ׳';
      if(left<=0){dead=true;clearInterval(iv);clearInterval(tk);bs.forEach(function(b){b.textContent='';b.classList.remove('on');});msg.textContent='נגמר הזמן ('+hit+'/10). סגרו ופתחו שוב לנסות.';C.sfx('bad');}},1000);
  });
}
/* --- 6. סלון: תיבת נגינה שמנגנת את "מעוז צור" (צליל + אפקט) --- */
var BOXN=[[659,1],[659,1],[587,1],[523,1],[587,1],[659,2],[784,2],[659,1],[587,1],[523,2]];
function musicBox(){
  var T=THREE,sc=C.scene,g=new T.Group();g.position.set(-3.62,.9,-2.6);g.rotation.y=Math.PI/2;sc.add(g);
  mb(g,.3,.16,.22,mat(0x6a4020,.5),0,.08,0);mb(g,.32,.03,.24,mat(0xc9a24a,.3),0,.175,0);
  var ball=new T.Mesh(new T.SphereGeometry(.035,8,6),mat(0xffd23a,.3,0xaa8000));ball.position.set(0,.26,0);g.add(ball);
  var star=new T.Mesh(new T.OctahedronGeometry(.05),mat(0xffe9b0,.3,0x8a7020));star.position.set(0,.25,0);g.add(star);
  tag(g,'תיבת נגינה',0,.48,0,0,.5);
  var playing=0;C.winAnim.push(function(t){if(playing>0){star.rotation.y=t*4;star.position.y=.27+Math.sin(t*6)*.025;}});
  var h=C.mkHit('puzMusicBox',-3.62,1.05,-2.6,.5);
  C.items.puzMusicBox=function(){if(playing>0){C.toast('🎵 התיבה עוד מנגנת...');return;}
    var t0=0;playing=1;C.toast('🎵 תיבת הנגינה מנגנת: "מעוז צור ישועתי"');
    BOXN.forEach(function(n){setTimeout(function(){beep(n[0]);},t0);t0+=n[1]*330;});
    setTimeout(function(){playing=0;},t0+200);
    var i=inv();if(!i.puz_musicbox){i.puz_musicbox=1;C.me.pts=(C.me.pts||0)+3;try{C.saveMe();C.refreshAll();}catch(e){}}};
  C.feat=C.feat||{};C.feat.ground_musicbox='hall';
}
try{musicBox();}catch(e){console.error('musicBox',e);}
/* --- 7. חדרי יציאה: משחק המטבעות (ניים, 15 מטבעות, לוקחים 1-3) --- */
function nim(){
  mgOpen('🪙 משחק המטבעות','יש 15 מטבעות. כל תור לוקחים 1, 2 או 3. מי שלוקח את המטבע האחרון מנצח. אתם פותחים.',function(area,msg,onStop){
    var n=15,busy=false,tm=[],cn=el('div'),row=el('div','mgG');cn.style.cssText='font-size:22px;line-height:1.5;min-height:70px;word-break:break-all';
    onStop(function(){tm.forEach(clearTimeout);busy=true;});
    area.appendChild(cn);row.style.gridTemplateColumns='repeat(3,76px)';area.appendChild(row);
    function draw(){cn.textContent=n>0?new Array(n+1).join('🪙'):'—';}
    function reset(){n=15;busy=false;draw();msg.textContent='תורכם: קחו 1 עד 3 ('+n+' נשארו)';}
    [1,2,3].forEach(function(k){var b=el('button','mgB',String(k));b.addEventListener('click',function(){
      if(busy||k>n)return;n-=k;draw();beep(300+k*60);
      if(n===0){busy=true;msg.textContent='🏆 לקחתם את האחרון! ניצחתם את השומר.';reward('mg_nim',25,'🪙 משחק המטבעות');return;}
      busy=true;msg.textContent='השומר חושב...';
      tm.push(setTimeout(function(){var t=n%4;if(t===0||Math.random()<.2)t=1+Math.floor(Math.random()*Math.min(3,n));if(t>n)t=n;n-=t;draw();beep(220);
        if(n===0){msg.textContent='השומר לקח את האחרון. נסו שוב!';C.sfx('bad');tm.push(setTimeout(reset,1400));}
        else{busy=false;msg.textContent='תורכם: קחו 1 עד 3 ('+n+' נשארו)';}},800));
    });row.appendChild(b);});
    reset();
  });
}
/* --- 8. מרפסות הבריכה: קפיצה מדויקת (עצרו את הסמן באזור הירוק 3 פעמים ברצף) --- */
function dive(){
  mgOpen('🏊 קפיצה לבריכה','לחצו "קפצו!" כשהסמן באזור הירוק. צריך 3 קפיצות מושלמות ברצף.',function(area,msg,onStop){
    var W=280,tr=el('div'),zn=el('div'),mk=el('div'),go=el('button','mgX','קפצו! 🏊'),ok=0,x=0,dir=1,sp=3.2,iv=null,dead=false,zx=0;
    tr.style.cssText='position:relative;width:'+W+'px;height:34px;margin:12px auto;background:#1c4a7a;border:2px solid #c9a24a;border-radius:10px;overflow:hidden';
    zn.style.cssText='position:absolute;top:0;height:100%;width:56px;background:#4ac86a;opacity:.85';
    mk.style.cssText='position:absolute;top:0;height:100%;width:8px;background:#ffd23a';
    tr.appendChild(zn);tr.appendChild(mk);area.appendChild(tr);area.appendChild(go);
    onStop(function(){dead=true;clearInterval(iv);});
    function zone(){zx=20+Math.floor(Math.random()*(W-56-40));zn.style.left=zx+'px';}
    zone();msg.textContent='קפיצות מושלמות: 0/3';
    iv=setInterval(function(){if(dead)return;x+=dir*sp;if(x<=0){x=0;dir=1;}if(x>=W-12){x=W-12;dir=-1;}mk.style.left=x+'px';},16);
    go.addEventListener('click',function(){if(dead)return;
      if(x+4>=zx&&x+4<=zx+56){ok++;beep(500+ok*120);sp+=1.2;zone();msg.textContent='💦 צלילה יפה! '+ok+'/3';
        if(ok>=3){dead=true;clearInterval(iv);msg.textContent='🏆 שלוש קפיצות מושלמות! המציל מוחא כפיים.';reward('mg_dive',25,'🏊 קפיצה לבריכה');}}
      else{ok=0;sp=3.2;C.sfx('bad');msg.textContent='בטן! מתחילים מחדש (0/3)';zone();}});
  });
}
MGS.pairs=pairs;MGS.whack=whack;
MGS.nim=nim;MGS.dive=dive;
/* ארכיון: לוח קלפים על הקיר הדרומי */
(function(){var r=C.ridx('archive'),g=new T.Group();g.position.set(r.cx-2.6,1.5,r.cz+2.9);sc.add(g);
  mb(g,.8,.7,.06,mat(0x2a3a22,.7),0,0,0);
  for(var i=0;i<6;i++){mb(g,.17,.22,.02,mat(i%2?0xf2e8c8:0xc9a24a,.5),-.27+(i%3)*.27,.14-Math.floor(i/3)*.3,-.04);}
  tag(g,'זוגות בארכיון',0,.5,-.04,Math.PI,.7);
  C.mkHit('mgPlay',r.cx-2.6,1.5,r.cz+2.6,.65).userData.mg='pairs';C.feat=C.feat||{};C.feat.ground_pairs='archive';})();
/* מבוא המגדל: לוח סביבונים על הקיר המערבי */
(function(){var r=C.ridx('tower'),g=new T.Group();g.position.set(r.cx-3.45,1.5,r.cz-1.3);g.rotation.y=Math.PI/2;sc.add(g);
  mb(g,.8,.7,.06,mat(0x14203a,.6),0,0,0);
  for(var i=0;i<9;i++){mb(g,.12,.12,.02,mat(0xffd23a,.4,i==4?0x6a4a00:0),-.2+(i%3)*.2,.2-Math.floor(i/3)*.2,.04);}
  tag(g,'תפסו את הסביבון',0,.5,.04,0,.7);
  C.mkHit('mgPlay',r.cx-3.2,1.5,r.cz-1.3,.65).userData.mg='whack';C.feat=C.feat||{};C.feat.ground_whack='tower';})();
/* חדרי יציאה: לוח מטבעות על הקיר החיצוני */
['exit_r','exit_b'].forEach(function(id,k){var r=C.ridx(id),sgn=k?1:-1,g=new T.Group();g.position.set(sgn*5.0,1.7,3.0);g.rotation.y=Math.PI;g.scale.set(.75,.75,.75);sc.add(g);
  mb(g,.8,.7,.06,mat(0x3a2414,.7),0,0,0);
  for(var i=0;i<5;i++){mb(g,.1,.1,.02,mat(0xd9b13a,.3,i%2?0:0x4a3a00),-.24+i*.12,.1,.04);}
  mb(g,.5,.04,.02,mat(0xd9b13a,.3),0,-.08,.04);
  tag(g,'משחק המטבעות',0,.5,.04,0,.7);
  C.mkHit('mgPlay',sgn*5.0,1.7,2.55,.65).userData.mg='nim';C.feat=C.feat||{};C.feat.ground_nim=id;});
/* מרפסות הבריכה: לוח קפיצה על הקיר הדרומי */
['pool_r','pool_b'].forEach(function(id,k){var r=C.ridx(id),g=new T.Group();g.position.set(r.cx+(k?-1.6:1.6),1.6,-4.3);g.rotation.y=Math.PI;sc.add(g);
  mb(g,.8,.7,.06,mat(0x16507a,.6),0,0,0);
  mb(g,.6,.05,.02,mat(0xffffff,.5),0,.12,.04);mb(g,.12,.12,.02,mat(0x4ac86a,.5),.1,.12,.05);mb(g,.04,.2,.02,mat(0xffd23a,.4),-.12,.12,.05);
  tag(g,'קפיצה לבריכה',0,.5,.04,0,.7);
  C.mkHit('mgPlay',r.cx+(k?-1.6:1.6),1.6,-4.8,.65).userData.mg='dive';C.feat=C.feat||{};C.feat.ground_dive=id;});
/* ארכיון: לוח קלפי זיכרון על הקיר המזרחי */
(function(){var g=new T.Group();g.position.set(-4.72,1.1,5.7);g.rotation.y=-Math.PI/2;sc.add(g);
  mb(g,.8,.6,.05,mat(0x1e3a2a,.8),0,0,0);
  [0xffd23a,0xe5484d,0x3b82f6,0xffd23a,0x4ac86a,0xe5484d].forEach(function(c,i){mb(g,.16,.2,.02,mat(c,.5),-.28+(i%3)*.28*1+0,.12-Math.floor(i/3)*.26,.035);});
  tag(g,'קלפי החג',0,.42,.04,0,.6);
  (C.feats=C.feats||[]).push('puzzles:mg_match');
  var h=C.mkHit('mgPlay',-4.9,1.1,5.7,.65);h.userData.mg='match';})();
})();
});
