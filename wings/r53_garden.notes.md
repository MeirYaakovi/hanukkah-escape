# ריצה 53 - הגן (wings/wing_r53_garden.js)

1. משחק חדר: "חניון העגלות" - הזזת עגלות במגרש 6x6 כדי להוציא את העגלה הזהובה דרך השער (g_court)
2. משחק חדר: "צפרדעים ולוטוסים" - מילוי לוח 6x6, שלוש מכל סוג בכל שורה ועמודה ובלי שלושה זהים ברצף (g_pond)
3. חמור עם אוזניים נעות וזנב מתנדנד, לחיצה: צהלת "היה-הוו" (g_stable, g53_donkey)
4. חגב ירוק על עלה גדול, לחיצה: קפיצה בקשת (g_veg, g53_hopper)
5. סביון עם כדור זרעים, לחיצה: הזרעים מתפזרים ברוח וצומחים מחדש (g_green, g53_dandelion)
6. אבקנים זהובים שמרחפים באוויר מעל הערוגות, אפקט בלבד (g_rose)

משחקים (50/50 מול הקיים, CASTLE.r53force=true כופה, CASTLE.r53games[id], solveForTest נבדק ומנצח):
- g_court: feat garden_r53_game_cart-park
- g_pond: feat garden_r53_game_frog-lotus

feats נוספים: garden_r53_donkey, garden_r53_hopper, garden_r53_dandelion, garden_r53_pollen
פריטים לחיצים: g53_donkey, g53_hopper, g53_dandelion
הערה: הסביון ממוקם ב-(15.0, 16.7) בקצה הצפוני של g_green. עלות: כ-78 מש'ים נוספים, בלי אורות חדשים, אנימציה רק בתוך הגן.
