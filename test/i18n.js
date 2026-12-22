// Languages for the test version. Hebrew is the source; other languages translate the page as it is drawn.
// English: the Hebrew -> English dictionary below, plus English sentences in index.html (LG(he,en)).
// Other languages: the page is drawn in English first, then translated with lang-<code>.js
// (an English -> that language dictionary, window.LX). To add a language: add it to LANGS and write lang-<code>.js.
(function(){
const LANGS={he:'עברית',en:'English',es:'Español',fr:'Français',ru:'Русский'};
let lg=null;const q=new URLSearchParams(location.search).get('lang');
try{lg=q||localStorage.surfLang}catch(e){}
if(!LANGS[lg]){const n=(navigator.language||'he').slice(0,2).toLowerCase();lg=n==='iw'?'he':LANGS[n]?n:'en'}
try{if(q)localStorage.surfLang=lg}catch(e){}
const RTL=lg==='he',de=document.documentElement;de.lang=lg;de.dir=RTL?'rtl':'ltr';
window.LANG=lg;window.LANGS=LANGS;window.RTL=RTL;
window.LG=(he,en)=>RTL?he:en;
// load the English -> other language dictionary before the page is drawn
if(lg!=='he'&&lg!=='en')document.write('<script src="lang-'+lg+'.js"><\/script>');
window.setLang=l=>{try{localStorage.surfLang=l}catch(e){}location.replace(location.pathname+'?v='+Date.now())};

const en={
// app, header, sections
'גלישה טסט':'Surf test','תחזית גלישה · טסט':'Surf forecast · test',
'תחזית גלישה ומצלמות חוף לתל אביב, בת ים, הרצליה וחיפה':'Surf forecast and beach cams for Tel Aviv, Bat Yam, Herzliya and Haifa',
'🧪 גרסת טסט · כאן בודקים פיצ\'רים חדשים לפני שהם עולים לאפליקציה הרגילה ·':'🧪 Test version · new features are tried here before they reach the regular app ·',
'לאפליקציה הרגילה':'Regular app',
'איפה היו גלים ב־30 הימים האחרונים':'Where the waves were in the last 30 days','טוען…':'Loading…',
'הים עכשיו':'The sea now','איור של גל צינור':'Illustration of a barrel wave','מצפן רוח וסוול עם טבעת שעות':'Wind and swell compass with an hour ring',
'השעה הקודמת':'Previous hour','השעה הבאה':'Next hour','הפעלה':'Play','עצירה':'Pause','זמן':'Time',
'חיצי רוח: ירוק מהיבשה · צהוב מהצד · אדום מהים':'Wind arrows: green offshore · yellow cross-shore · red onshore',
'קווי סוול':'Swell lines','טבעת השעות והפס: מחלש למעולה':'Hour ring and bar: from poor to epic','חושך':'Dark',
'מתי כדאי לגלוש':'When to surf','איך מחושב הדירוג?':'How is the rating calculated?','השבוע בים':'The week at sea',
'· גוללים שמאלה לעוד ימים':'· scroll for more days','גוללים שמאלה לעוד ימים':'scroll for more days','פירוט היום':'Day details',
'לחוף ואחרי הגלישה':'Getting there and after the surf','מצלמות באזור':'Cams in the area',
'הניווט נפתח ב־Waze או ב־Google Maps. ״אוכל בסביבה״ מחפש מסעדות ובתי קפה ליד החוף ב־Google Maps.':'Navigation opens in Waze or Google Maps. “Food nearby” searches Google Maps for restaurants and cafes near the beach.',
// cities, beaches, cams
'תל אביב':'Tel Aviv','בת ים':'Bat Yam','הרצליה':'Herzliya','חיפה':'Haifa','נתניה':'Netanya','אשדוד':'Ashdod','אשקלון':'Ashkelon',
'חוף סירונית, נתניה':'Sironit beach, Netanya','חוף פולג, נתניה':'Poleg beach, Netanya','חוף הקשתות, אשדוד':'HaKeshatot beach, Ashdod','חוף דלילה, אשקלון':'Delilah beach, Ashkelon',
'חוף אולגה':'Olga beach','חדרה':'Hadera','חוף הקשתות':'HaKeshatot beach',
'תחזית גלישה ומצלמות חוף לחיפה, נתניה, הרצליה, תל אביב, בת ים, אשדוד ואשקלון':'Surf forecast and beach cams for Haifa, Netanya, Herzliya, Tel Aviv, Bat Yam, Ashdod and Ashkelon',
'יפו – המערבי':'Jaffa – HaMaaravi','הילטון':'Hilton','מצלמה א׳':'cam A','מצלמה ב׳':'cam B','הילטון ימית':'Hilton Yamit',
'חוף אביב (דולפינריום)':'Aviv beach (Dolphinarium)','חוף גורדון':'Gordon beach',
'יפו – המערבי (הקרובה מצפון)':'Jaffa – HaMaaravi (nearest to the north)','ראשון לציון (הקרובה מדרום)':'Rishon LeZion (nearest to the south)',
'הדרומי':'HaDromi','מרינה – ארנה פוינט':'Marina – Arena Point','זבולון – צופי הים':'Zevulun – Tzofei HaYam','וידאו':'video',
'בת גלים':'Bat Galim','קזינו בת גלים':'Bat Galim Casino','בקדור':'Backdoor','חיפה סרף קלאב':'Haifa Surf Club','מרידיאן':'Meridian','נירוונה':'Nirvana','חוף הכרמל':'Carmel beach','הקריות':'the Krayot',
'חוף הילטון, תל אביב':'Hilton beach, Tel Aviv','חוף גורדון, תל אביב':'Gordon beach, Tel Aviv','חוף בת ים':'Bat Yam beach',
'החוף הדרומי, הרצליה':'HaDromi beach, Herzliya','מרינה הרצליה':'Herzliya Marina','חוף בת גלים, חיפה':'Bat Galim beach, Haifa',
'🧭 ניווט לחוף':'🧭 Navigate to the beach','🍽️ איפה לאכול':'🍽️ Where to eat','🍽️ אוכל בסביבה':'🍽️ Food nearby',
// surf clubs
'מועדוני גלישה באזור':'Surf clubs in the area',
'הפרטים נאספו מאתרי המועדונים בדצמבר 2026 ויכולים להשתנות. כדאי להתקשר לפני שמגיעים.':'Details were collected from the clubs’ websites in December 2026 and may change. Call before you go.',
'שיעורי גלישה':'Surf lessons',
'השכרת גלשנים':'Board rental',
'סאפ':'SUP',
'לאתר':'Website',
'מפה':'Map',
'חוף דדו':'Dado beach',
'חוף סירונית':'Sironit beach',
'חוף פולג':'Poleg beach',
'חוף המרינה':'Marina beach',
'חוף דן אכדיה':'Dan Accadia beach',
'חוף הילטון':'Hilton beach',
'הירקון 155':'155 HaYarkon St',
'חוף הריביירה':'Riviera beach',
'חוף תאיו':'Tayo beach',
'חוף דלילה':'Delilah beach',
// beaches inside Tel Aviv
'כל העיר':'Whole city',
'בחירת חוף':'Choose a beach',
'החוף המערבי':'HaMaaravi beach',
'החוף המערבי, תל אביב':'HaMaaravi beach, Tel Aviv',
'הגל הגבוה באור יום':'Highest wave in daylight',
// UV
'נמוך':'low','בינוני':'moderate','גבוה':'high','גבוה מאוד':'very high','קיצוני':'extreme',
'אין צורך בהגנה מיוחדת':'no special protection needed','מומלץ קרם הגנה':'sunscreen recommended','קרם הגנה, לייקרה וכובע':'sunscreen, rash guard and a hat',
'קרם הגנה ולייקרה, עדיף לא בצהריים':'sunscreen and rash guard, avoid midday','קרינת UV':'UV index','UV עד':'UV up to',
// directions (wind / swell come from)
'צפונית':'N','צפון־מזרחית':'NE','מזרחית':'E','דרום־מזרחית':'SE','דרומית':'S','דרום־מערבית':'SW','מערבית':'W','צפון־מערבית':'NW',
'צ':'N','מז':'E','ד':'S','מע':'W',
// days and months
'יום ראשון':'Sunday','יום שני':'Monday','יום שלישי':'Tuesday','יום רביעי':'Wednesday','יום חמישי':'Thursday','יום שישי':'Friday','שבת':'Saturday',
'ראשון':'Sun','שני':'Mon','שלישי':'Tue','רביעי':'Wed','חמישי':'Thu','שישי':'Fri',
'היום':'Today','מחר':'Tomorrow','אתמול':'Yesterday',
'בינואר':'January','בפברואר':'February','במרץ':'March','באפריל':'April','במאי':'May','ביוני':'June','ביולי':'July','באוגוסט':'August','בספטמבר':'September','באוקטובר':'October','בנובמבר':'November','בדצמבר':'December',
// ratings and safety
'לא גליש':'Too small','ים נמוך':'Small','סביר':'Fair','טוב':'Good','טוב מאוד':'Very good','מעולה':'Epic',
'לא גליש לגלישה':'Too small','ים נמוך לגלישה':'Small','סביר לגלישה':'Fair for surfing','טוב לגלישה':'Good for surfing','טוב מאוד לגלישה':'Very good for surfing','מעולה לגלישה':'Epic for surfing',
'בזהירות':'take care','חושך · לא לגלישה':'Dark · no surfing','קרוב לשקיעה · לא לגלישה':'Near sunset · no surfing','לא לגלישה':'no surfing','קרוב לשקיעה':'Near sunset','לא מומלץ':'Not recommended',
'מהיבשה':'offshore','מהצד':'cross-shore','מהים':'onshore','רוח מהיבשה':'Offshore wind','רוח מהצד':'Cross-shore wind','רוח מהים':'Onshore wind',
'דגל שחור':'black flag','דגל אדום':'red flag','גלים גבוהים למתחילים':'waves too high for beginners','גלים גבוהים יחסית למתחילים':'fairly high waves for beginners',
'רוח חזקה':'strong wind','רוח סוערת מהים':'stormy onshore wind','דגל שחור, למנוסים בלבד':'black flag, experienced surfers only','גלים ענקיים':'huge waves',
'דגל שחור ורוח חזקה מהים':'black flag and strong onshore wind','דגל אדום ורוח חזקה':'red flag and strong wind','גלים גבוהים מאוד':'very high waves','רוח חזקה מאוד':'very strong wind',
'לילה טוב':'Good night','בוקר טוב':'Good morning','צהריים טובים':'Good afternoon','ערב טוב':'Good evening',
// body heights, wave labels, wetsuits
'קרסול':'ankle high','ברך':'knee high','ירך':'thigh high','מותן':'waist high','חזה':'chest high','כתף':'shoulder high','ראש':'head high','מעל הראש':'overhead','בגובה':'',
'פלטה':'flat',
'לייקרה או בגד ים':'rash guard or swimsuit','שורטי 2 מ״מ':'2 mm shorty','חליפה 3/2 מ״מ':'3/2 mm wetsuit','חליפה 4/3 מ״מ':'4/3 mm wetsuit','חליפה 5/4 מ״מ':'5/4 mm wetsuit',
// day card
'בוקר':'Morning','צהריים':'Midday','אחר הצהריים':'Afternoon','לא נשארו היום שעות אור לגלישה.':'No daylight left for surfing today.',
'כדאי לגלוש':'Go surf','הכי טוב ב־':'best at','אפשר לגלוש, לא מעבר לזה':'Surfable, nothing more','לא כדאי לגלוש':'Not worth surfing',
'גלים עד':'waves up to','תנאים חלשים':'weak conditions','אור יום':'Daylight','סגירת הפירוט':'Close details','סגירה':'Close',
'אוויר בין':'Air','ל־':'to ','כבר עבר':'already over','לתחזית המלאה ↑':'Full forecast ↑','גובה הגל לפי':'Wave height from','ו־':'and',
// units and short words
'ס״מ':'cm','מ׳':'m','קמ״ש':'km/h','שנ׳':'s','רוח':'Wind','מחזור':'Period','סוול':'Swell','גל':'Wave','עכשיו':'now','יום':'day',
'השירות המטאורולוגי':'the Israel Meteorological Service',
// now panel and stats
'גובה הגל':'Wave height','טווח גובה הגל':'Wave height range','חזרה לעכשיו':'Back to now','למצלמה החיה':'Live cam',
'גובה גל':'Wave height','גל מרבי':'Max wave','בשעה זו':'at this hour',
'מים':'Water','אנרגיית גל':'Wave energy','חלשה':'weak','בינונית':'moderate','חזקה':'strong','חזקה מאוד':'very strong','מחושב מהסוול והמחזור':'from swell and period',
'זריחה':'Sunrise','שקיעה':'Sunset','אוויר':'Air','עכשיו, לפי GoSurf':'now, from GoSurf',
'נפתח באתר חיצוני':'opens an external site',
// best windows
'השעות הכי טובות':'Best hours','טוב לאורך':'Good through',
'עברית':'עברית','גובה הגל לפי השירות המטאורולוגי':'Wave height from the Israel Meteorological Service','גובה הגל לפי GoSurf':'Wave height from GoSurf',
'הקרובה מצפון':'nearest to the north','הקרובה מדרום':'nearest to the south','חוף אביב':'Aviv beach','דולפינריום':'Dolphinarium','ראשון לציון':'Rishon LeZion',
// one rating, daylight heights, flag and plain-language explanations
"המספר בכל יום הוא הגל הגבוה ביותר בשעות האור, ומתחתיו הגובה ביחס לגוף והדירוג · לוחצים על יום לפירוט":"The number on each day is its highest wave in daylight, with the height compared to your body and the rating below · tap a day for details",
"גלים נמוכים":"small waves",
"מקסימום באור יום":"daylight max",
"דגל משוער":"Estimated flag",
"לבן":"White",
"אדום":"Red",
"שחור":"Black",
"בחוף פועלים לפי המציל":"at the beach follow the lifeguard",
"שניות בין גל לגל":"seconds between waves",
"הגובה בים הפתוח":"height in the open sea",
"מה המספרים אומרים?":"What do the numbers mean?",
"כיוון הרוח":"Wind direction",
"כמה שניות עוברות בין גל לגל. ככל שהמחזור ארוך יותר, הגל חזק ומסודר יותר. מ־7 שניות ומעלה זה טוב.":"How many seconds pass between waves. The longer the period, the stronger and cleaner the wave. 7 seconds or more is good.",
"גלים שנוצרו רחוק בים והגיעו עד אלינו. הגובה נמדד בים הפתוח, ולכן הוא שונה מגובה הגל בחוף.":"Waves that formed far out at sea and travelled to us. The height is for the open sea, so it differs from the wave height at the beach.",
"כמה כוח יש בגל, לפי הגובה והמחזור יחד. מתחת ל־100 חלשה, מעל 500 חזקה.":"How much power a wave has, from its height and period together. Under 100 is weak, over 500 is strong.",
"רוח מהיבשה מחליקה את הגלים וטובה לגלישה. רוח מהים שוברת אותם ועושה ים מבולגן.":"Offshore wind smooths the waves and is good for surfing. Onshore wind breaks them up and makes the sea messy.",
};
for(const[h,e]of[['צפונית','N'],['צפון־מזרחית','NE'],['מזרחית','E'],['דרום־מזרחית','SE'],['דרומית','S'],['דרום־מערבית','SW'],['מערבית','W'],['צפון־מערבית','NW']])en['סוול '+h]='Swell from '+e;
const DICT={en};
const D=en,HEB=/[\u0590-\u05FF]/,LAT=/[A-Za-z]/,miss=window.__miss=new Set();
let X=null; // English -> current language, filled in by lang-<code>.js (window.LX)
const getX=()=>X||(X=lg!=='en'&&lg!=='he'&&window.LX?window.LX:null);
// try the whole text first, then smaller and smaller pieces
const SPLITS=[/(\s*(?:↗|↑|📍|🧭|🍽️|·)\s*)/u,/(\s*[,:;()→!?]\s*|\.(?=\s|$)\s*)/,/(\s*[0-9][0-9.:–\-°%]*\s*|\s+[–—]\s+)/];
function one(s,d){const k=s.trim();if(!k)return s;let v=d[k];
  if(v===undefined&&d===X&&X.__re)for(const[re,f]of X.__re){const m=k.match(re);if(m){v=f(...m.slice(1));break}}
  if(v===undefined)return null;const i=s.indexOf(k);return s.slice(0,i)+v+s.slice(i+k.length)}
// d: dictionary, has: which pieces need it (Hebrew for he->en, Latin letters for en->other)
function deep(s,l,d,has){const v=one(s,d);if(v!==null)return v;if(l>=SPLITS.length){miss.add(s.trim());return s}
  const ps=s.split(SPLITS[l]);if(ps.length<2)return deep(s,l+1,d,has);return ps.map(p=>has.test(p)?deep(p,l+1,d,has):p).join('')}
const NEED=s=>HEB.test(s)||(getX()&&LAT.test(s));
window.trEn=s=>RTL||!s||!HEB.test(s)?s:deep(s,0,D,HEB); // Hebrew -> English only, for English sentences that are translated later as a whole
const tr=window.tr=s=>{if(RTL||!s)return s;if(HEB.test(s))s=deep(s,0,D,HEB);if(getX()&&LAT.test(s))s=deep(s,0,X,LAT);return s};
if(RTL)return;
const ATTR=['aria-label','title','alt'],SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1};
// text already translated is remembered, so the translation is never translated again
const done=new WeakMap(),keep=e=>e&&e.closest&&e.closest('[translate=no]');
function fixEl(e){if(keep(e))return;for(const a of ATTR){const v=e.getAttribute&&e.getAttribute(a);if(v&&NEED(v)&&e['__t'+a]!==v){const t=tr(v);e['__t'+a]=t;if(t!==v)e.setAttribute(a,t)}}}
function fixT(x){const p=x.parentNode;if(!p||SKIP[p.nodeName]||done.get(x)===x.data||!NEED(x.data)||keep(p))return;const v=tr(x.data);done.set(x,v);if(v!==x.data)x.data=v}
function fix(n){if(n.nodeType===3)return fixT(n);if(n.nodeType!==1||SKIP[n.nodeName])return;fixEl(n);
  const w=document.createTreeWalker(n,5,{acceptNode:x=>x.nodeType===1&&SKIP[x.nodeName]?2:1});let x;while(x=w.nextNode()){if(x.nodeType===1)fixEl(x);else fixT(x)}}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(fix);else if(m.type==='characterData')fix(m.target);else fixEl(m.target)}})
  .observe(de,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
const m=document.querySelector('meta[name="description"]');if(m)m.content=tr(m.content);
document.title=tr(document.title);addEventListener('DOMContentLoaded',()=>fix(document.body));
})();
