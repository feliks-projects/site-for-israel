export const services = [
 ['S01','wash','שטיפה פנימי חיצוני - פרייבט','Interior & Exterior Wash — Passenger Car',30,90],
 ['S02','wash',"שטיפה פנימי חיצוני - ג'יפ",'Interior & Exterior Wash — SUV',35,100],
 ['S03','wash','שטיפה פנימי חיצוני - 7 מקומות','Interior & Exterior Wash — 7-Seater',40,120],
 ['S04','exterior','חידוש פנסים','Headlight Restoration',40,120],
 ['S05','interior','ניקיון כללי - הכנה למכירה','General Cleaning — Pre-Sale Preparation',240,800],
 ['S06','interior','ניקוי ריפודי בד ועור','Fabric & Leather Upholstery Cleaning',120,400],
 ['S07','exterior','פוליש ווקס + פלסטלינה','Polish, Wax & Clay Bar Treatment',240,800],
 ['S08','exterior','ציפוי ננו קרמי + פוליש ווקס','Nano Ceramic Coating + Polish & Wax',360,1500],
 ['S09','wash','שטיפת קטנוע /אופנוע','Scooter / Motorcycle Wash',20,50,true],
 ['S10','exterior','פוליש ווקס + פלסטלינה','Polish, Wax & Clay Bar Treatment',180,600]
].map(([id,category,he,en,minutes,price,from=false])=>({id,category,name:{he,en},minutes,price,from}));
export const priceText=(s,l)=>`${s.from?(l==='he'?'החל מ־':'From '):''}₪${s.price.toLocaleString('en-US')}`;
export const durationText=(s,l)=>s.minutes<60?`${s.minutes} ${l==='he'?'דק׳':'min'}`:`${s.minutes/60} ${l==='he'?'שעות':'hours'}`;
