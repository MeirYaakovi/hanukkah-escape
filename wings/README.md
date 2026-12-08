# אגפי הטירה (wings)

כל אגף הוא קובץ JS עצמאי תחת `wings/` שנטען אחרי המשחק ומרחיב אותו דרך `CASTLE`.
**כל סוכן עורך רק את הקובץ שלו.** לא נוגעים ב-`index.html` (ההנדסה שם שייכת למשלב הראשי).
אם חסר API, כותבים בקובץ `wings/NEEDS_<שם>.md` מה חסר, והמשלב יוסיף.

## מבנה קובץ
```js
addWing('basement', function(C){
  // C = window.CASTLE
});
```
שגיאה בקובץ לא מפילה את המשחק (נתפסת ונרשמת לקונסול), אבל הסוכן חייב לוודא שאין שגיאות.

## API (C.*)
- THREE, scene, mat(hex,rough,metal), gold, dark, wood, wall (חומרים משותפים)
- box(w,h,d,material,x,y,z) · plane(w,h,material,x,y,z,rx,ry) · lm(group,w,h,d,hex,x,y,z) · lc(group,rTop,rBot,h,hex,x,y,z) · ell(group,rx,ry,rz,hex,x,y,z,rough) · cone(group,r,h,hex,x,y,z,rx)
- canvasTex(w,h,function(ctx,w,h){...}) → THREE.CanvasTexture (שלטים, ציורים, ספרים)
- person(coat,pants,skin,hair,extraFn) · animal('cat'|'dog'|'mouse'|'owl') · putAnimal(kind,x,z,ry,scale) · plant(x,z,scale) · nightWindow(x,y,z,ry,w,h)
- mkRoom(room,w,d,tintHex,lightHex,gaps) — רצפה, תקרה, קירות עם פתחים ({side:'N'|'S'|'W'|'E',at:קואורדינטה}), אור
- doorway(x,z,ry,{front,back,frontRoom,backRoom,leafFor,col}) — משקוף, שלט, מזוזה אחת, קישור טלפורט בלחיצה
- C.atY(y, fn) — מריץ fn כך שכל מה שמתווסף לסצנה מוזז ב-y. **כך בונים קומה/מרתף/גג**: `C.atY(3.6,function(){ ...בונים כרגיל עם y מקומי... })`
- C.addRoom({id,name,emoji,floor,y,b:[x0,x1,z0,z1],spawn:[x,z,yaw],cx,cz,gate}) — floor: -1 מרתף, 0 קרקע, 1 אגפי יציאה/חוץ, 2 קומה שנייה, 3 גג. `y` הוא גובה הרצפה בפועל. gate אופציונלי: `function(){return {ok:true/false,why:'טקסט'}}`
- C.addConn({room:'id',rect:[x0,x1,z0,z1]}) — פתח הליכה בין חדרים (חייב לחפוף לשני החדרים בשוליים)
- C.addStairs(x0,x1,z0,z1,axis,yFrom,yTo,roomId) — מדרגות פיזיות + רמפת הליכה (axis='z' עולה לכיוון z1)
- C.mkHit(item,x,y,z,r) — אזור לחיץ (בתוך C.atY מוזז אוטומטית). item='decoy' + C.DECOYS להודעות. פריט מותאם: `C.items['myItem']=function(hit){...}` ואז `C.mkHit('myItem',...)`
- C.DECOYS.push({p:[0,0,0],m:['הודעה 1','הודעה 2']}) ואז `hit.userData.di=C.DECOYS.length-1` ל-mkHit('decoy',...)
- C.me (inv: אובייקט שמירה מוצפן לשחקן: `C.me.inv.myFlag=1; C.saveMe(); C.refreshAll();`) · C.me.pts (נקודות) · C.toast(טקסט) · C.sfx('ok'|'bad'|'pick')
- C.winAnim.push(function(t){...}) — אנימציה בכל פריים (t שניות)
- C.rebuildLocks() אחרי שינוי מצב שמשפיע על מנעולים

## מערכת קואורדינטות
x: מערב(−)–מזרח(+) · z: צפון(−)–דרום(+) · y: למעלה. yaw=0 מביט צפונה. עין השחקן ב-y=1.55 מעל הרצפה. תקרה ב-3.2 מעל הרצפה של כל חדר.

## אזורי בנייה שמורים ופתחים שכבר קיימים בקירות (index.html חתך אותם; האגף שלך חייב לחבר אליהם)
| אגף | אזור (x, z) | הפתח הקיים אליו מתחברים |
|---|---|---|
| כבר קיימים | סלון x[-4,4] z[-4,4]; הפקה x[-3.6,3.6] z[4.6,10.6]; מוסך x[4.6,12.6] z[4.6,10.6]; ארכיון x[-12.6,-4.6] z[4.6,10.6]; יציאה אדום x[-10.7,-4.5] z[-3.1,3.1], כחול x[4.5,10.7]; מרפסות בריכה x∈±[3.9,11.3] z[-14.4,-4.2]; מבוא המגדל x[-3.6,3.6] z[-14.4,-4.9] | אסור לבנות על השטחים האלה |
| **קומה שנייה** (floor 2, y=3.6) | x[-12,12] z[-34,-16] | פתח צפוני במבוא המגדל: קיר z=-14.4 ברוחב x∈[-0.65,0.65]. בונים מדרגות בתוך המבוא: `C.addStairs(-1,1,-14.0,-5.6,'z',3.6,0,'tower')` (ה-from/to: לכיוון עולה צפונה, כלומר yFrom=0 ב-z=-5.6 ו-3.6 ב-z=-14.0; שימו לב לסדר z0<z1 וה-ramp a/b לפי הקואורדינטה) ואז מעבר מקורה z[-16,-14.3] אל החדר הראשון |
| **עליית גג** (floor 3, y=7.2) | x[-12,12] z[-52,-36] | מדרגות מהקומה השנייה (z[-36,-34] ומעלה) |
| **מרתף** (floor -1, y=-3.6) | x[-14,14] z[18,38] | פתח דרומי בארכיון: קיר z=10.6 ב-x∈[-9.25,-7.95]; פתח דרומי במוסך: קיר z=10.6 ב-x∈[7.95,9.25]. מדרגות יורדות דרומה: `C.addStairs(-9.2,-8.0,10.7,17.5,'z',0,-3.6,'basement_hall')` (ובאופן דומה מהמוסך) |
| **גן וחצר** (floor 1, y=0 ומעלה) | x[14,45] z[-10,35] | פתח מזרחי במוסך: קיר x=12.6 ב-z∈[6.95,8.25]. אפשר גם חצר פנימית וגג בתי |

הערה על `addStairs`: הפרמטרים (x0,x1,z0,z1,axis,yA,yB): yA הוא הגובה בקצה z0 (או x0) ו-yB בקצה z1 (או x1). לעלייה צפונה (z קטן יותר = למעלה) תנו yA גבוה וב-yB נמוך.
