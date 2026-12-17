/* =========================================================
   Childline Hub — เกมเล่าเรื่องแบบเลือกทางได้
   เส้นทาง: ตาม storyboard ใน Figma (Main_Childline_Project)
   บทพูด:   ตามชีต "บทพูดเกม" (รหัสฉาก S01–S50, E01–E05)

   แก้ไขเนื้อเรื่องได้ที่ SCENES ด้านล่าง
   type: "login" | "warning" | "story" | "choice" | "end"
   - story:  lines = ข้อความทีละหน้า (ขึ้นต้นด้วย "ชื่อ: " = บทพูดของตัวละคร), next = ฉากถัดไป
   - choice: options[].go = ฉากที่จะไป, timer = วินาที + timeout = ฉากเมื่อหมดเวลา
   - end:    title + text ของฉากจบ
   ========================================================= */

/* ---------- ภาพจาก Figma หน้า storyboard ----------
   ART[ชื่อ] = { src, big?, fx?, layers? }
   - big: ขยายภาพใหญ่ (ใช้กับหน้าแรก)
   - layers: ตัดภาพเป็นชิ้น [x, y, กว้าง, สูง] เป็นสัดส่วน 0–1 ของภาพเต็ม
     ชิ้นที่ role: "be" คือตัวเบ้ (ใช้ทำให้เบ้เดินข้ามฉาก)
     ไม่ใส่ layers = ใช้ภาพเต็ม */
const pic = name => `images/storyboard/${name}.jpg`;

const ART = {
  start:      { src: pic("start"), big: true },
  school:     { src: pic("school-bullied"), layers: [
                  { role: "be", crop: [0.06, 0.42, 0.24, 0.37] },
                  { crop: [0.65, 0.22, 0.35, 0.51] } ] },
  home:       { src: pic("home-parents"), layers: [
                  { role: "be", crop: [0.09, 0.44, 0.19, 0.50] },
                  { crop: [0.52, 0.15, 0.48, 0.80] } ] },
  frontHouse: { src: pic("front-house") },
  walking:    { src: pic("walking"), layers: [{ role: "be", crop: [0, 0, 0.34, 1] }] },
  hualamphong:{ src: pic("hualamphong") },
  kids:       { src: pic("kids-group") },
  sitting:    { src: pic("sitting") },
  garland:    { src: pic("garland") },
  garlandRain:{ src: pic("garland"), fx: "rain" },
  owner:      { src: pic("garland-owner") },
  hub:        { src: pic("hub-sign") },
  friend:     { src: pic("friend-station") },
  police:     { src: pic("police-station") },
  wallPolice: { src: pic("wall-police") },
  dealer:     { src: pic("wall-dealer") },
  restaurant: { src: pic("restaurant") },
  night:      { src: pic("night-walk") },
  phone:      { src: pic("phone-booth") },
  policeBox:  { src: pic("police-box") },
  truck:      { src: pic("childline-truck") },
  endBad:     { src: pic("end") },
  endGood:    { src: pic("end") },
};

/* ภาพของแต่ละฉาก (หน้าเลือกคำตอบใช้ภาพของฉากก่อนหน้า) */
const SCENE_ART = {
  S01: "start", S02: "start",
  S03: "school", S04: "home", S05: "frontHouse", S06: "walking", S07: "hualamphong",
  S08: "kids", S09: "sitting", S10: "kids", S11: "kids", S30: "kids",
  S12: "garland", S13: "garlandRain", S14: "owner", S15: "garland", S16: "hub",
  S17: "friend", S18: "wallPolice", S19a: "police", S19b: "police", S20: "police",
  S21: "friend", S22: "dealer", S23: "dealer", S24: "dealer",
  S25: "friend", S26: "friend", S27: "friend", S28: "friend", S29: "police",
  S31: "night", S32: "night", S33: "restaurant", S34: "restaurant", S35: "restaurant",
  S41: "restaurant", S41b: "restaurant", S36: "night", S37: "frontHouse",
  S38: "hub", S39: "hub", S40: "hub", S42: "phone", S43: "policeBox", S44: "policeBox",
  S45: "night", S46: "sitting", S47: "truck", S48: "hub", S49: "hub", S50: "hualamphong",
  E01: "endBad", E02: "endBad", E03: "endBad", E04: "endBad", E05: "endGood",
};

/* ฉากที่จบแล้วให้เบ้เดินออกขวา แล้วเดินเข้าฉากถัดไปจากซ้าย */
const WALK_AFTER = new Set(["S03"]);

const SCENES = {
  S01: { type: "login", next: "S02" },
  S02: { type: "warning", next: "S03" },

  /* ---------- บทนำ (S03–S08) ---------- */
  S03: { type: "story", tag: "โรงเรียน", next: "S04", lines: [
    "เสียงออดเลิกเรียนดังขึ้น ทุกคนรีบเก็บกระเป๋าเตรียมกลับบ้าน",
    "แต่ยังไม่ทันได้ออกจากห้อง กลุ่มเพื่อนก็เดินมาล้อมไว้อีกแล้ว",
    "แรงผลักกระแทกจนล้มลงกับพื้น…\nเจ็บ แต่ไม่มีใครเข้ามาช่วยเลยสักคน",
  ]},
  S04: { type: "story", tag: "ในบ้าน", next: "S05", lines: [
    "พอกลับถึงบ้าน เสียงตะโกนของพ่อกับแม่ก็ดังลอดออกมาตั้งแต่หน้าประตู",
    "ข้าวของถูกขว้างลงพื้น ไม่มีใครหันมามองเลยว่าเรากลับมาแล้ว",
    "“ไปให้พ้น! อย่ามาเกะกะ!”\nคำพูดนั้นเจ็บยิ่งกว่าแผลที่โรงเรียนเสียอีก",
  ]},
  S05: { type: "story", tag: "หน้าบ้าน", next: "S06", lines: [
    "ยืนอยู่หน้าบ้านอยู่นาน อยากเล่าเรื่องที่โรงเรียนให้ใครสักคนฟัง",
    "แต่คำพูดกลับติดอยู่ที่คอ…\nและก็ไม่มีใครถามเลยว่า “วันนี้เป็นยังไงบ้าง”",
  ]},
  S06: { type: "story", tag: "ระหว่างทาง", next: "S07", lines: [
    "ไม่รู้ตัวเลยว่าเท้าพาเดินออกมาไกลแค่ไหน",
    "ถนนเส้นแล้วเส้นเล่า ไฟถนนเริ่มสว่างขึ้นทีละดวง",
  ]},
  S07: { type: "story", tag: "หัวลำโพง", next: "S08", lines: [
    "จนมาหยุดอยู่ที่สถานีหัวลำโพง ผู้คนมากมายเดินผ่านไปมาไม่ขาดสาย",
    "ที่นี่ไม่มีใครตะโกนใส่ ไม่มีใครผลักให้ล้ม…\nบางทีที่นี่อาจจะดีกว่าบ้านก็ได้",
  ]},
  S08: { type: "story", tag: "หัวลำโพง", next: "C08", lines: [
    "มุมหนึ่งของสถานี มีกลุ่มเด็กวัยไล่เลี่ยกันนั่งจับกลุ่มอยู่",
    "พวกเขาดูเหมือนอยู่ที่นี่มานานแล้ว",
  ]},
  C08: { type: "choice", question: "จะทำยังไงดี?", options: [
    { text: "เดินเงียบๆ ไปนั่งพัก", color: "red",    go: "S09" },
    { text: "เข้าไปทักทำความรู้จัก", color: "yellow", go: "S30" },
    { text: "ตัดสินใจไปที่อื่น",     color: "green",  go: "S31" },
  ]},

  /* ---------- กลุ่มเด็กหัวลำโพง (S09–S11, S30) ---------- */
  S09: { type: "story", tag: "หัวลำโพง", next: "S10", lines: [
    "เลือกมุมเงียบๆ ห่างจากกลุ่มเด็กออกมานิดหน่อย แล้วนั่งลง",
    "ความเหนื่อยทั้งวันถาโถมเข้ามา จนเผลอหลับไปบนพื้นเย็นๆ",
  ]},
  S10: { type: "story", tag: "เพื่อนใหม่", next: "S11", lines: [
    "“เฮ้ ตื่นๆ เป็นเด็กใหม่เหรอ”\nเสียงหนึ่งปลุกให้ลืมตาขึ้น",
    "เด็กคนหนึ่งจากกลุ่มนั้นนั่งลงข้างๆ\n“ไม่ต้องกลัวนะ พวกเราก็หนีออกมาเหมือนกัน”",
  ]},
  S30: { type: "story", tag: "หัวลำโพง", next: "C30", lines: [
    "เบ้: เอ่อ... ขอโทษนะ พวกนายอยู่ที่นี่กันเหรอ... คือเรายังไม่รู้ว่าจะไปไหนดี",
    "เพื่อน: เด็กใหม่เหรอ? หนีออกจากบ้านมาล่ะสิ ถ้าอยากอยู่ด้วยกันก็มานั่งนี่ แต่ที่นี่ไม่มีอะไรฟรีนะบอกไว้ก่อน",
  ]},
  C30: { type: "choice", question: "จะไปนั่งกับกลุ่มไหน?", options: [
    { text: "แก๊งทางซ้าย", color: "red",  go: "S11" },
    { text: "แก๊งทางขวา",  color: "blue", go: "S11" },
  ]},
  S11: { type: "story", tag: "วันต่อมา", next: "C11", lines: [
    "ท้องร้องโครกคราก แต่ในกระเป๋าไม่มีเงินเลยสักบาท",
    "ไม่มีข้าวกิน ไม่มีที่อาบน้ำ ไม่มีที่นอนดีๆ",
    "“ถ้าอยากได้เงินก็ต้องหาเอง” เพื่อนใหม่บอก\n“จะไปขายพวงมาลัยกับพวกเรา หรือจะไปขายยา ได้เงินเยอะกว่านะ”",
  ]},
  C11: { type: "choice", question: "จะหาเงินด้วยวิธีไหน?", options: [
    { text: "ไปขายพวงมาลัย", color: "red",    go: "S12" },
    { text: "ไปขายยา",       color: "yellow", go: "S17" },
    { text: "ไม่ขายยา",      color: "green",  go: "S25" },
  ]},

  /* ---------- ขายพวงมาลัย (S12–S16 → END5) ---------- */
  S12: { type: "story", tag: "สี่แยกหัวลำโพง", next: "S13", lines: [
    "สี่แยกหัวลำโพงรถติดยาวเหยียด\nเดินถือพวงมาลัยไปเคาะกระจกรถทีละคัน",
    "บางคนซื้อ บางคนโบกมือไล่ แดดร้อนจนแสบผิว",
  ]},
  S13: { type: "story", tag: "ฝนตก", next: "S14", lines: [
    "บ่ายวันนั้นฝนกระหน่ำลงมา ไม่มีใครเปิดกระจกรถเลยสักคัน",
    "พวงมาลัยเปียกปอน ขายไม่ได้แม้แต่พวงเดียว",
  ]},
  S14: { type: "story", tag: "เจ้าของพวงมาลัย", next: "C14", lines: [
    "พอกลับไปส่งของ เจ้าของพวงมาลัยโกรธมาก",
    "“ขายไม่ได้แล้วกลับมาทำไม!”\nเสียงด่าพร้อมฝ่ามือที่ฟาดลงมา… ไม่ต่างจากที่บ้านเลย",
    "เพื่อนกระซิบข้างหู\n“ไปขายยาเถอะ ได้เงินเร็วกว่า ไม่ต้องโดนแบบนี้”",
  ]},
  C14: { type: "choice", question: "จะเอายังไงต่อ?", options: [
    { text: "ขายพวงมาลัยต่อ", color: "red",    go: "S15" },
    { text: "กลับไปขายยา",   color: "yellow", go: "S17" },
    { text: "ไม่ขายยา",      color: "green",  go: "S25" },
  ]},
  S15: { type: "story", tag: "หลายวันต่อมา", next: "C15", lines: [
    "อดทนขายพวงมาลัยต่อหลายวัน",
    "แต่เงินที่ได้ก็ไม่เคยพอ ทั้งค่ากิน ทั้งเงินที่ต้องส่ง…\nและก็ยังโดนทำร้ายอยู่ดี",
    "แล้วข้อเสนอเรื่องขายยาก็วนกลับมาอีกครั้ง",
  ]},
  C15: { type: "choice", question: "ครั้งนี้จะเลือกทางไหน?", options: [
    { text: "ขายพวงมาลัยต่อ", color: "red",    go: "S16" },
    { text: "กลับไปขายยา",   color: "yellow", go: "S17" },
    { text: "ไม่ขายยา",      color: "green",  go: "S25" },
  ]},
  S16: { type: "story", tag: "Childline Hub", next: "E05", lines: [
    "คืนนั้นนั่งกอดเข่าอยู่ใต้ไฟถนน รู้สึกเหมือนชีวิตไม่เหลือทางเลือกอีกแล้ว",
    "เงยหน้าขึ้นมา สายตาก็ไปสะดุดกับป้ายหนึ่ง…\n“Childline Hub สายเด็ก — ที่นี่มีคนพร้อมรับฟัง”",
    "ลังเลอยู่นาน ก่อนจะตัดสินใจเดินเข้าไป",
    "พี่ๆ ที่นั่นยิ้มต้อนรับ มีข้าวอุ่นๆ มีที่อาบน้ำ มีที่นอน\nและมีคนที่ฟังเราจนจบ โดยไม่ตะโกนใส่เลยสักครั้ง",
  ]},

  /* ---------- ขายยา (S17–S24 → END1 / END2) ---------- */
  S17: { type: "story", tag: "ขายยา", next: "S18", lines: [
    "เพื่อน: เอาจริงเหรอ เบ้? เดินเอาของไปส่งตรงมุมเสานู้นนะ เดี๋ยวก็ได้เงินกินข้าวแล้ว",
    "เบ้: อือ... เราไม่เคยทำอะไรแบบนี้มาก่อนเลยนะ แต่ตอนนี้ไม่มีทางเลือกแล้วนี่นา",
    "เพื่อน: ไม่ยากหรอก ทำตามที่บอกก็พอ แค่ระวังอย่าให้ใครเห็นพอ",
  ]},
  S18: { type: "story", tag: "ตำรวจมา", next: "C18", lines: [
    "เพื่อน: (กระซิบ) เฮ้ย! ตำรวจเดินมาทางนี้แล้ว",
    "เบ้: ฮะ?! แล้วต้องทำไงต่ออะ!",
    "เพื่อน: ใจเย็นๆ อย่าเพิ่งแตกตื่น รอดูจังหวะก่อน",
  ]},
  C18: { type: "choice", question: "จะทำยังไงดี?", options: [
    { text: "วิ่งหนี",     color: "red",  go: "S19a" },
    { text: "หาที่ซ่อน",  color: "blue", go: "S19b" },
  ]},
  S19a: { type: "story", tag: "ตำรวจตามหา", next: "S20", lines: [
    "เพื่อน: วิ่งเลย! แยกกันหนี เดี๋ยวค่อยไปเจอกันที่เดิม",
    "เบ้: เฮ้ย! เพื่อนรอด้วย เรายังไม่รู้ทางแถวนี้เลย",
  ]},
  S19b: { type: "story", tag: "ตำรวจตามหา", next: "S21", lines: [
    "เพื่อน: หลบตรงนี้ก่อน! เดี๋ยวค่อยไปเจอกันที่เดิม",
    "เบ้: เฮ้ย! เพื่อนรอด้วย เรายังไม่รู้ทางแถวนี้เลย",
  ]},
  S20: { type: "story", tag: "โดนจับ", next: "E01", lines: [
    "ตำรวจ: ไอ้หนูหยุด! อย่าวิ่ง!",
    "เบ้: ปล่อยผม! ผมไม่ได้ตั้งใจ",
    "เพื่อน: (ตะโกนจากไกลๆ) ซวยแล้ว... ขอโทษนะ เบ้!",
  ]},
  S21: { type: "story", tag: "รอดไปที", next: "S22", lines: [
    "เพื่อน: (ถอนหายใจ) เฮ้อ... รอดไปที ตำรวจเดินไปละ",
    "เบ้: เกือบไป... เราพอแค่นี้ได้ไหม ไม่ค่อยอยากทำต่อแล้ว",
  ]},
  S22: { type: "story", tag: "คนคุม", next: "S23", lines: [
    "เพื่อน: เลิกไม่ได้หรอก ดูตรงนั้นสิ คนคุมมันยืนมองอยู่ ถ้าเราถอนตัวตอนนี้ มันไม่ยอมปล่อยไว้แน่",
    "เบ้: อ่าว... แล้วแบบนี้เราจะเลิกยังไงอะ",
    "เพื่อน: ก็ต้องทำต่อไปจนกว่ามันจะไว้ใจนั่นแหละ",
  ]},
  S23: { type: "story", tag: "ขายยาต่อไป", next: "S24", lines: [
    "เพื่อน: อะ ลองกินนี่ดูสักหน่อย จะได้ไม่เครียด มีแรงเดินทั้งคืน",
    "เบ้: มันจะดีเหรอเพื่อน... แต่ช่วงนี้ก็คิดอะไรไม่ออกเหมือนกัน ขอลองหน่อยแล้วกัน",
    "เพื่อน: เดี๋ยวก็ชินเอง ช่วยๆ กันขายไปก่อน แล้วค่อยชวนคนอื่นมาด้วย",
  ]},
  S24: { type: "story", tag: "ติดยาหนัก", next: "E02", lines: [
    "เบ้: เฮ้ย... เหมือนมีคนเดินตามเราอยู่ข้างหลังตลอดเลยอะ",
    "เพื่อน: ไม่มีใครทั้งนั้นแหละ เบ้อย่าหลอนดิ!",
    "เบ้: ไม่ใช่! มันตามมาจริงๆ เอาของมาเพิ่มหน่อย ไม่งั้นเราอยู่ไม่ไหว",
  ]},

  /* ---------- ไม่ขายยา (S25–S29 → END1) ---------- */
  S25: { type: "story", tag: "หาเงินทางอื่น", next: "S26", lines: [
    "เบ้: ไม่เอาอะ เรื่องแบบนั้นเราไม่กล้าทำหรอก เสี่ยงเกินไป",
    "เพื่อน: เออๆ ตามใจ แต่คืนนี้เราต้องหาเงินซื้อข้าวนะ ขึ้นไปเดินดูบนชานชาลากัน เผื่อมีทางอื่น",
    "เบ้: ขึ้นไปทำอะไรบนนั้นเหรอ?",
    "เพื่อน: ตามมาเถอะน่า เดี๋ยวก็เห็นเอง",
  ]},
  S26: { type: "story", tag: "ชานชาลา", next: "S27", lines: [
    "เพื่อน: คนเยอะดีนะ เดินเนียนๆ ไปตรงเก้าอี้แถวนั้นกัน",
    "เบ้: เดินเข้าไปตรงนี้ได้เหรอ ปกติไม่เคยเข้ามาเลย เดี๋ยวเจ้าหน้าที่จะดุเอานะ",
  ]},
  S27: { type: "story", tag: "ชานชาลา", next: "C27", lines: [
    "เพื่อน: (สะกิด) นี่ๆ ดูลุงคนนั้นสิ หลับไปแล้ว โทรศัพท์วางอยู่ข้างตัวด้วย",
    "เบ้: เฮ้ย... เอาจริงดิ ถ้าเขาตื่นขึ้นมาจะทำไงอะ",
    "เพื่อน: ถ้าเอาไปขายก็ได้ค่าข้าวหลายวันเลยนะ ลองคิดดูสิ",
  ]},
  C27: { type: "choice", question: "จะหยิบโทรศัพท์ไหม?", options: [
    { text: "หยิบ",     color: "red",   go: "S28" },
    { text: "ไม่หยิบ", color: "green", go: "S28" },
  ]},
  S28: { type: "story", tag: "ชานชาลา", next: "S29", lines: [
    "เพื่อน: ลังเลอยู่ได้เบ้! เราหยิบเอง",
  ]},
  S29: { type: "story", tag: "ตำรวจจับทั้งกลุ่ม", next: "E01", lines: [
    "ผู้โดยสาร: เฮ้ย! ขโมย! ช่วยด้วย เด็กพวกนี้ขโมยโทรศัพท์!",
    "เบ้: ซวยละ! วิ่งดิเพื่อน",
    "ตำรวจ: หยุดเดี๋ยวนี้! มากับลุงทั้งคู่เลย!",
    "เพื่อน: ลุง ผมไม่ได้ทำคนเดียวนะ เขาก็อยู่ด้วย!",
  ]},

  /* ---------- ไปที่อื่น (S31–S33) ---------- */
  S31: { type: "story", tag: "ถนนกลางคืน", next: "S32", lines: [
    "สุดท้ายเราก็เดินออกมาคนเดียว ถนนตอนกลางคืนกว้างและเงียบกว่าที่คิด",
    "ทุกครั้งที่มีคนเดินสวนมา หัวใจก็เต้นแรงจนแทบหลุดออกมา",
    "ขาทั้งสองข้างเริ่มหนักอึ้ง... ไม่รู้เลยว่าควรเดินไปทางไหนต่อ",
  ]},
  S32: { type: "story", tag: "หิว", next: "S33", lines: [
    "ท้องร้องดังขึ้นท่ามกลางความเงียบ ตั้งแต่เลิกเรียนมายังไม่มีอะไรตกถึงท้องเลยสักคำ",
    "ลองล้วงกระเป๋ากางเกงดูอีกครั้ง...\nก็เจอแต่ความว่างเปล่ากับเหรียญไม่กี่บาทที่ซื้ออะไรแทบไม่ได้",
  ]},
  S33: { type: "story", tag: "ร้านอาหาร", next: "C33", lines: [
    "กลิ่นข้าวผัดกับน้ำซุปร้อนๆ ลอยมาเตะจมูกจนแทบยืนไม่ไหว",
    "เจ้าของร้านกำลังกวาดพื้นอยู่หน้าร้าน... เราควรทำยังไงดี?",
  ]},
  // จับเวลา 13 วิ — ถ้าไม่เลือก ไปเส้นทางสีเขียวใน storyboard (S46)
  C33: { type: "choice", question: "เราควรทำยังไงดี?", timer: 13, timeout: "S46",
    timerNote: "ถ้าไม่เลือก… จะยืนลังเลอยู่หน้าร้าน", options: [
    { text: "สั่งอาหารมาก่อน", color: "red",  go: "C34" },
    { text: "ขอข้าวตรงๆ",     color: "blue", go: "S35" },
  ]},

  /* ---------- สั่งอาหารมาก่อน (S34, S36–S40 → END3) ---------- */
  C34: { type: "choice", question: "กินอิ่มแล้ว… แต่ไม่มีเงินจ่าย จะทำยังไง?", options: [
    { text: "ขอล้างจานแทนค่าข้าว",   color: "yellow", go: "S34" },
    { text: "บอกตรงๆ ว่าไม่มีเงิน", color: "green",  go: "S34" },
    { text: "วิ่งหนี",               color: "red",    go: "S36" },
  ]},
  S34: { type: "story", tag: "ร้านอาหาร", next: "S36", lines: [
    "เจ้าของร้านอาหาร: อะ กินซะไอ้หนู ไม่ต้องล้างจานหรอก แต่กินเสร็จแล้วก็รีบกลับบ้านนะ ดึกแล้วพ่อแม่จะเป็นห่วง",
    "เบ้: (ในใจ) ข้าวร้อนๆ คำแรกทำให้ขอบตาร้อนผ่าวขึ้นมาดื้อๆ... อร่อยมาก แต่คำว่า “กลับบ้าน” กลับทำให้เรากลืนแทบไม่ลง",
    "เบ้: ขอบคุณมากๆ เลยครับ",
  ]},
  S36: { type: "story", tag: "ทางเดินเปลี่ยว", next: "S37", lines: [
    "ยิ่งเดินท่ามกลางความมืด เสียงในหัวก็ยิ่งดังขึ้นเรื่อยๆ...",
    "ภาพตอนโดนเพื่อนผลักล้มกลางห้องเรียน ภาพข้าวของแตกกระจายบนพื้นบ้าน\nและเสียงตะโกนไล่ของพ่อกับแม่วนซ้ำไปมาไม่ยอมหยุด",
    "เบ้: ทำไมไม่มีที่ไหนที่อยากให้เราอยู่เลย...",
  ]},
  S37: { type: "story", tag: "ไม่อยากกลับบ้าน", next: "S38", lines: [
    "(ใจหนึ่งก็อยากมีเตียงอุ่นๆ นอนเหมือนคนอื่น แต่อีกใจแค่คิดว่าจะต้องเปิดประตูบ้านเข้าไปเจอเสียงตะโกนเดิมๆ มือก็สั่นขึ้นมาแล้ว...)",
    "(บ้านหลังนั้นไม่ได้รู้สึกเหมือน “บ้าน” อีกต่อไป ต่อให้ข้างนอกจะน่ากลัวแค่ไหน เราก็ยังไม่อยากกลับไปอยู่ดี)",
  ]},
  S38: { type: "story", tag: "ป้าย The Hub", next: "C38", lines: [
    "“The Hub สายเด็ก พื้นที่ปลอดภัยสำหรับเด็กและเยาวชน โทร 1387”",
    "ดูเงียบสงบและอบอุ่น... แต่ในใจกลับมีคำถามผุดขึ้นมาเต็มไปหมด",
  ]},
  C38: { type: "choice", question: "จะทำยังไงกับป้ายนี้?", options: [
    { text: "เดินผ่านไป",  color: "red",    go: "S39" },
    { text: "แวะอ่าน",     color: "yellow", go: "S39" },
  ]},
  S39: { type: "story", tag: "ป้าย The Hub", next: "S40", lines: [
    "เบ้: “พื้นที่ปลอดภัยเหรอ... จะจริงสักแค่ไหนกัน”",
    "(ที่ผ่านมาผู้ใหญ่ก็มีแต่ดุ มีแต่สั่ง หรือไม่ก็จับส่งกลับบ้านทั้งที่ไม่ได้ฟังเลยว่าเราเจออะไรมา)",
    "(ถ้าเดินเข้าไปแล้วเขาโทรตามพ่อแม่มารับล่ะ? สุดท้ายก็คงเหมือนกันหมดแหละ...)",
  ]},
  S40: { type: "story", tag: "ป้าย The Hub", next: "E03", lines: [
    "พี่สายเด็ก: “น้องคะ ดึกแล้วนะ หิวไหม? เข้ามานั่งพักข้างในก่อนได้นะ”",
    "เบ้: (ถอยหลังหนึ่งก้าว ส่ายหน้าเร็วๆ) “มะ... ไม่เป็นไรครับ ผมแค่เดินผ่านมาเฉยๆ!”",
    "พูดจบเราก็รีบหันหลังวิ่งหนีหายเข้าไปในซอยมืด โดยไม่ยอมให้ใครเข้าถึงตัวอีก",
  ]},

  /* ---------- ขอข้าวตรงๆ (S35, S41–S45 → END4) ---------- */
  S35: { type: "story", tag: "ร้านอาหาร", next: "S41", lines: [
    "เบ้: พี่ครับ... พอจะมีข้าวเหลือไหมครับ ผมช่วยล้างจานแลกก็ได้",
    "เจ้าของร้านอาหาร: ไม่เอาๆ ร้านจะปิดแล้ว ไปไกลๆ เลย เดี๋ยวลูกค้าหนีหมด มาเกาะแกะหน้าร้านอยู่ได้!",
  ]},
  S41: { type: "story", tag: "ร้านอาหาร", next: "C41", lines: [
    "เจ้าของร้านอาหาร: เฮ้ย! เด็กคนนี้นี่ยังไง ไล่แล้วยังไม่ไปอีก! จะมาขโมยของหรือไง ไปให้พ้นเดี๋ยวนี้เลยนะ ไม่งั้นจะแจ้งตำรวจ!",
  ]},
  C41: { type: "choice", question: "จะทำยังไง?", options: [
    { text: "ด่ากลับ",              color: "red",  go: "S41b" },
    { text: "เดินออกไปเฉยๆ",       color: "blue", go: "S41b" },
  ]},
  S41b: { type: "story", tag: "ร้านอาหาร", next: "S42", lines: [
    "เบ้: ผมไม่ได้จะขโมยนะ... ขอโทษครับ!",
    "รีบวิ่งหนีออกมาทั้งที่ยังหิว",
  ]},
  S42: { type: "story", tag: "ตู้โทรศัพท์", next: "S43", lines: [
    "มองแป้นกดตัวเลขอยู่นาน... จะโทรกลับไปหาแม่ดีไหม? หรือโทรหาเพื่อนที่โรงเรียน?",
    "แต่ไม่ว่านึกถึงหน้าใคร ก็ไม่รู้เลยว่าจะมีใครอยากรับสายเราจริงๆ สักคนไหม...",
    "เหลือบไปเห็นสติกเกอร์เบอร์เล็กๆ แปะอยู่ข้างตู้\n“สายเด็ก 1387 โทรฟรี”",
  ]},
  S43: { type: "story", tag: "หน้า สน.", next: "S44", lines: [
    "ตำรวจ: อ้าวไอ้หนู ทำไมยังเดินอยู่ข้างนอกดึกดื่นขนาดนี้ หนีออกจากบ้านมาเหรอ?",
    "เบ้: คือ... ที่บ้านพ่อแม่ทะเลาะกันทุกวันเลยครับ ที่โรงเรียนผมก็โดนแกล้ง...",
    "ตำรวจ: โธ่เอ๊ย เรื่องในครอบครัวเดี๋ยวเขาก็ดีกันเองแหละลูก มา เดี๋ยวลุงโทรตามพ่อแม่มารับ กลับบ้านไปขอโทษท่านซะนะ ออกมาแบบนี้มันอันตราย",
  ]},
  S44: { type: "story", tag: "หน้า สน.", next: "S45", lines: [
    "เบ้: “ไม่ครับ! ผมไม่กลับ! กลับไปก็โดนด่าโดนตีเหมือนเดิม!”",
  ]},
  S45: { type: "story", tag: "เกือบเที่ยงคืน", next: "C45", lines: [
    "นาฬิกาที่ป้ายร้านค้าบอกเวลาเกือบเที่ยงคืนแล้ว ร้านรวงทยอยปิดไฟจนถนนแทบมืดสนิท",
    "ลมกลางคืนเริ่มพัดเย็นจนต้องกอดตัวเองไว้แน่น...",
    "คืนนี้เราจะนอนที่ไหนดีนะ",
  ]},
  C45: { type: "choice", question: "คืนนี้จะนอนที่ไหน?", options: [
    { text: "บนสะพานลอย", color: "red",    go: "E04" },
    { text: "ใต้สะพาน",   color: "yellow", go: "E04" },
    { text: "ข้างถนน",    color: "blue",   go: "E04" },
  ]},

  /* ---------- ลังเลหน้าร้าน (S46–S50 → END5) ---------- */
  S46: { type: "story", tag: "ป้ายรถเมล์", next: "S47", lines: [
    "สุดท้ายก็ลากขามานั่งกอดเข่าอยู่บนปูนเย็นๆ ตรงป้ายรถเมล์ที่ไม่มีคนแล้ว",
    "วางกระเป๋านักเรียนไว้ข้างตัว เปลือกตาหนักอึ้งจนแทบลืมไม่ขึ้น\nแต่ก็กลัวเกินกว่าจะหลับสนิท... คืนนี้มันยาวนานเหลือเกิน",
  ]},
  S47: { type: "story", tag: "รถกระบะสายเด็ก", next: "S48", lines: [
    "พี่สายเด็ก: สวัสดีครับน้อง ดึกมากแล้วนะ มานั่งคนเดียวตรงนี้หนาวไหม? พี่มาจากมูลนิธิสายเด็กนะ ไม่ใช่ตำรวจ และไม่ได้จะบังคับส่งกลับบ้าน",
    "เบ้: (เงยหน้ามองอย่างลังเล) ...พี่จะไม่โทรฟ้องพ่อแม่ผมใช่ไหมครับ?",
    "พี่สายเด็ก: ไม่ทำอะไรที่น้องยังไม่พร้อมแน่นอนครับ คืนนี้ไปพักที่ศูนย์ของพี่ก่อนไหม มีข้าวอุ่นๆ มีที่นอนปลอดภัย แล้วพรุ่งนี้ค่อยคุยกันนะ",
  ]},
  S48: { type: "story", tag: "Childline Hub", next: "S49", lines: [
    "พี่สายเด็ก: “พักให้เต็มที่นะเบ้ คืนนี้น้องปลอดภัยแล้ว”",
    "เป็นคืนแรกในรอบหลายวันที่เราหลับตาลงได้... โดยไม่ต้องคอยระแวงอะไรอีก",
  ]},
  S49: { type: "story", tag: "การเยียวยา", next: "S50", lines: [
    "พี่สายเด็ก: “สิ่งที่เบ้เจอมันหนักมากสำหรับเด็กคนหนึ่งนะ เก่งมากแล้วที่ผ่านมันมาได้",
    "หลังจากนี้เราจะค่อยๆ วางแผนด้วยกันนะ ว่าชีวิตของเบ้ควรไปต่อยังไงให้ปลอดภัยที่สุด”",
    "เบ้: (เป็นครั้งแรกที่เรารู้สึกว่าเสียงของเรา... มีความหมายจริงๆ)",
  ]},
  S50: { type: "story", tag: "หน้าโรงเรียน", next: "E05", lines: [
    "เบ้: (สูดหายใจลึกๆ ยิ้มบางๆ หน้าประตูโรงเรียน) “ขอบคุณนะครับพี่... วันนี้ผมพร้อมเริ่มต้นใหม่แล้ว”",
    "แม้รอยแผลในอดีตจะไม่ได้หายไปในวันเดียว แต่วันนี้เรารู้แล้วว่า...\nเราไม่ได้ต้องเดินผ่านมันไปเพียงลำพังอีกต่อไป",
  ]},

  /* ---------- ฉากจบ (E01–E05) ---------- */
  E01: { type: "end", title: "END 1", subtitle: "เด็กที่อยู่ภายใต้กระบวนการทางกฎหมาย", good: false,
    text: "จากเด็กคนหนึ่งที่แค่อยากหนีจากความเจ็บปวดและหาข้าวประทังชีวิต ความจำเป็นที่ไร้ทางเลือกกลับผลักให้เบ้ต้องเข้าไปพัวพันกับคดีอาญาและถูกส่งตัวเข้าสู่กระบวนการยุติธรรมเด็กและเยาวชน อนาคตที่ควรจะได้เรียนรู้กลับต้องหยุดชะงักลงหลังประตูสถานพินิจ\n\nเด็กทุกคนควรได้รับโอกาสและการคุ้มครองก่อนจะสายเกินไป" },
  E02: { type: "end", title: "END 2", subtitle: "มีปัญหาสุขภาพจิตจากการใช้สารเสพติด", good: false,
    text: "สารเสพติดที่เคยถูกหยิบยื่นให้เพื่อ “ลืมความเครียด” กลับค่อยๆ กัดกินทั้งร่างกายและจิตใจของเบ้ ความหวาดระแวงและอาการหลอนทำให้เบ้แยกความจริงกับความกลัวไม่ออก กลายเป็นวงจรที่ยิ่งดิ้นก็ยิ่งจมลึกโดยไม่มีใครดึงมือขึ้นมา\n\nไม่มีปัญหาไหนต้องแก้ด้วยการทำร้ายตัวเอง" },
  E03: { type: "end", title: "END 3", subtitle: "เสี่ยงเร่ร่อน หลุดออกจากระบบ ติดต่อไม่ได้", good: false,
    text: "เพราะเคยผิดหวังและถูกทำร้ายจากคนรอบตัวซ้ำแล้วซ้ำเล่า เบ้จึงเลือกปฏิเสธมือที่ยื่นเข้ามาช่วย และเดินหายไปในเมืองใหญ่ ไม่มีชื่อในโรงเรียน ไม่มีใครรู้ว่าคืนนี้เบ้นอนที่ไหน หรือยังมีชีวิตอยู่อย่างปลอดภัยหรือเปล่า... เบ้กลายเป็นเด็กอีกหนึ่งคนที่หลุดหายไปจากระบบอย่างเงียบงัน\n\nการขอความช่วยเหลือไม่ใช่เรื่องน่าอาย และยังมีคนที่พร้อมรับฟังโดยไม่ตัดสิน" },
  E04: { type: "end", title: "END 4", subtitle: "เร่ร่อน 100%", good: false,
    text: "วันกลายเป็นสัปดาห์ สัปดาห์กลายเป็นเดือน ถนน ป้ายรถเมล์ และซอกตึกค่อยๆ กลายเป็นที่พักประจำของเบ้ ความฝันเรื่องโรงเรียนหรือบ้านที่อบอุ่นเลือนหายไป เหลือเพียงการเอาตัวรอดให้ผ่านไปได้วันต่อวันในฐานะเด็กเร่ร่อนเต็มตัว\n\nไม่มีเด็กคนไหนควรเติบโตบนท้องถนนเพียงลำพัง หากพบเห็นเด็กที่ต้องการความช่วยเหลือ หรือตัวคุณเองกำลังลำบาก ติดต่อได้เลย" },
  E05: { type: "end", title: "END 5", subtitle: "จบดี", good: true,
    text: "ในที่สุดก็ได้เจอคนที่พร้อมช่วยเหลือ ได้กลับไปมีที่ปลอดภัยอีกครั้ง ไม่มีใครควรต้องเจอเรื่องแบบนี้คนเดียว\n\nถ้าคุณหรือคนที่รู้จักกำลังลำบาก ขอความช่วยเหลือได้เสมอ" },
};

const START = "S01";

/* ---------------- settings ---------------- */

const SIZES  = [["small", "เล็ก"], ["medium", "กลาง"], ["large", "ใหญ่"]];
const SPEEDS = [["slow", "ช้า"], ["normal", "ปกติ"], ["fast", "เร็ว"]];
const SPEED_MS = { slow: 60, normal: 32, fast: 12 };
const STORE_KEY = "childline-settings";

const settings = Object.assign({ size: "medium", speed: "normal" },
  (() => { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } })());

function applySettings() {
  document.getElementById("stage").dataset.size = settings.size;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch {}
}

/* ---------------- engine ---------------- */

const ui = document.getElementById("ui");
const toastEl = document.getElementById("toast");
const settingsEl = document.getElementById("settings");
const gearBtn = document.getElementById("gear");
const artEl = document.getElementById("art");
let keyHandler = null;
let paused = false;          // true ขณะเปิดหน้าตั้งค่า (หยุดตัวจับเวลา)
let cleanup = null;          // หยุด timer ของฉากก่อนหน้า
let currentId = null, currentArt = null, frameEl = null;

[...new Set(Object.values(ART).map(a => a.src))].forEach(src => { const i = new Image(); i.src = src; });

const wait = ms => new Promise(r => setTimeout(r, ms));

/* สร้างชิ้นภาพจาก crop [x, y, w, h] (สัดส่วนของภาพเต็ม 16:9) */
function makeLayer(src, l) {
  const [x, y, w, h] = l.crop || [0, 0, 1, 1];
  const d = el("div", "layer" + (l.role ? " " + l.role : ""));
  Object.assign(d.style, {
    left: x * 100 + "%", top: y * 100 + "%", width: w * 100 + "%", height: h * 100 + "%",
    backgroundImage: `url("${src}")`,
    backgroundSize: `${100 / w}% ${100 / h}%`,
    backgroundPosition: `${w < 1 ? (x / (1 - w)) * 100 : 0}% ${h < 1 ? (y / (1 - h)) * 100 : 0}%`,
  });
  return d;
}

/* เปลี่ยนภาพฉาก: ภาพเก่าจางออก ภาพใหม่จางเข้า (walkIn = เบ้เดินเข้าจากซ้าย) */
async function setArt(name, walkIn) {
  if (!name || name === currentArt) return;
  currentArt = name;
  const a = ART[name];

  const old = frameEl;
  if (old) {
    old.querySelectorAll(".layer").forEach(l => l.classList.add("out"));
    setTimeout(() => old.remove(), 550);
  }
  frameEl = el("div", "frame" + (a.big ? " big" : ""));
  const layers = (a.layers || [{}]).map(l => makeLayer(a.src, l));
  layers.forEach(l => {
    if (walkIn && l.classList.contains("be")) l.classList.add("enter-left", "walking");
    else l.classList.add("out");
    frameEl.append(l);
  });
  if (a.fx === "rain") frameEl.append(el("div", "rain"));
  artEl.append(frameEl);

  void frameEl.offsetWidth;   // ให้เบราว์เซอร์จำตำแหน่งเริ่มก่อน แล้วค่อยเริ่ม transition
  layers.forEach(l => l.classList.remove("out", "enter-left"));
  if (walkIn) {
    await wait(reduceMotion ? 0 : 1500);
    layers.forEach(l => l.classList.remove("walking"));
  }
}

/* เบ้เดินออกทางขวา ส่วนอื่นของภาพจางหายไป */
async function walkOut() {
  if (!frameEl || reduceMotion) return;
  const be = frameEl.querySelector(".layer.be");
  if (!be) return;
  frameEl.querySelectorAll(".layer:not(.be)").forEach(l => l.classList.add("out"));
  be.classList.add("walking", "exit-right");
  await wait(1500);
}

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  toastEl.style.animation = "none"; void toastEl.offsetWidth; toastEl.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), 1800);
}

let going = false;
async function go(id) {
  const s = SCENES[id];
  if (!s) { console.error("ไม่พบฉาก", id); return; }
  if (going) return;
  going = true;
  if (cleanup) { cleanup(); cleanup = null; }
  ui.innerHTML = "";
  keyHandler = null;

  const walk = WALK_AFTER.has(currentId) && SCENE_ART[id];
  if (walk) await walkOut();
  const artDone = setArt(SCENE_ART[id], walk);
  if (walk) await artDone;

  currentId = id;
  going = false;
  gearBtn.hidden = s.type === "login";
  ({ login, warning, story, choice, end })[s.type](s);
}

/* --- หน้า 1: ป้าย START — ปุ่มอยู่บนแผ่นป้ายในภาพ, กด START แล้วป๊อปอัปให้ใส่ชื่อ --- */
// ตำแหน่งแผ่นป้ายในภาพ start.jpg [x, y, กว้าง, สูง] เป็นสัดส่วนของภาพ
const PLANKS = {
  start:    [0.225, 0.230, 0.190, 0.115],
  settings: [0.243, 0.425, 0.168, 0.120],
  call:     [0.243, 0.610, 0.168, 0.110],
};

function login(s) {
  const sc = el("div", "screen home");
  const spots = el("div", "hotspots");
  const plank = (key, cls, html, label) => {
    const [x, y, w, h] = PLANKS[key];
    const b = el(cls === "call" ? "a" : "button", "plank " + cls, html);
    if (b.tagName === "BUTTON") b.type = "button";
    Object.assign(b.style, { left: x * 100 + "%", top: y * 100 + "%", width: w * 100 + "%", height: h * 100 + "%" });
    b.style.display = "flex"; b.style.alignItems = "center"; b.style.justifyContent = "center"; b.style.textDecoration = "none";
    if (label) b.setAttribute("aria-label", label);
    spots.append(b);
    return b;
  };
  const startBtn = plank("start", "start", '<span class="sr">เริ่มเกม</span>', "เริ่มเกม (START)");
  plank("settings", "settings", "ตั้งค่า").addEventListener("click", openSettings);
  const call = plank("call", "call", "โทร 1387", "โทรสายเด็ก 1387 ฟรี 24 ชั่วโมง");
  call.href = "tel:1387";

  const hint = el("p", "home-hint", "แตะป้าย START เพื่อเริ่มเกม");

  const pop = el("div", "popup");
  pop.hidden = true;
  pop.innerHTML = `
    <form class="card" role="dialog" aria-modal="true" aria-labelledby="name-label">
      <label id="name-label" for="name">ชื่อของคุณคือ?</label>
      <input id="name" type="text" maxlength="20" placeholder="พิมพ์ชื่อตรงนี้" autocomplete="off">
      <button class="btn" type="submit">เริ่มเกม</button>
      <button class="cancel" type="button">ย้อนกลับ</button>
    </form>`;
  const form = pop.querySelector("form");
  const close = () => { pop.hidden = true; keyHandler = null; startBtn.focus(); };
  startBtn.addEventListener("click", () => {
    pop.hidden = false;
    pop.querySelector("input").focus();
  });
  pop.querySelector(".cancel").addEventListener("click", close);
  pop.addEventListener("click", e => { if (e.target === pop) close(); });
  pop.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  form.addEventListener("submit", e => { e.preventDefault(); document.activeElement.blur(); go(s.next); });

  sc.append(hint);
  ui.append(spots, sc, pop);
}

/* --- หน้า 2: วิธีเล่น + คำเตือน --- */
function warning(s) {
  const sc = el("div", "screen warning");
  sc.innerHTML = `
    <div class="card">
      <h1>ก่อนเริ่มเล่น</h1>
      <p>เกมนี้เป็นเรื่องสมมติของเด็กคนหนึ่ง ที่ต้องเจอกับความรุนแรงทั้งทางร่างกายและจิตใจ</p>
      <h2>วิธีเล่น</h2>
      <ul>
        <li>แตะที่หน้าจอเพื่ออ่านเรื่องต่อ</li>
        <li>เมื่อมีตัวเลือก ให้แตะคำตอบที่ต้องการ</li>
        <li>ปรับขนาดและความเร็วตัวอักษรได้ที่ปุ่ม ⚙︎ มุมขวาบน</li>
      </ul>
      <div class="alert">⚠️ เนื้อหาบางส่วนอาจทำให้รู้สึกไม่สบายใจ หยุดพักได้ทุกเมื่อนะ</div>
    </div>
    <button class="btn blue" type="button">เข้าใจแล้ว ไปกันเลย</button>`;
  sc.querySelector("button").addEventListener("click", () => go(s.next));
  ui.append(sc);
}

/* --- หน้าเล่าเรื่อง: แตะจอเพื่อไปต่อ --- */
const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("th", { granularity: "grapheme" }) : null;
const graphemes = str => (seg ? [...seg.segment(str)].map(x => x.segment) : [...str]);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPEAKER = /^([^:：\n]{1,20}?)\s*[:：]\s*/;   // "เบ้: ..." → ผู้พูด = เบ้

function parseLine(raw) {
  const m = raw.match(SPEAKER);
  return m ? { who: m[1].trim(), text: raw.slice(m[0].length) } : { who: null, text: raw };
}

function story(s) {
  const sc = el("div", "screen story");
  const tag = el("span", "tag", s.tag);
  const card = el("div", "card");
  const who = el("div", "who");
  const text = el("div", "text");
  const hint = el("button", "hint", 'ถัดไป <span>▶</span>');
  hint.type = "button";
  hint.setAttribute("aria-label", "ถัดไป");
  const dots = el("div", "dots");
  s.lines.forEach(() => dots.append(el("i")));
  card.append(who, text, hint, dots);
  sc.append(tag, card);
  ui.append(sc);

  let line = 0, timer = null, typing = false, current = "";

  function show() {
    const { who: name, text: body } = parseLine(s.lines[line]);
    current = body;
    who.textContent = name || "";
    who.hidden = !name;
    const chars = graphemes(body);
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === line));
    hint.classList.remove("on");
    text.textContent = "";
    if (reduceMotion) return done();
    let n = 0; typing = true;
    clearInterval(timer);
    timer = setInterval(() => {
      if (paused) return;
      text.textContent += chars[n++];
      if (n >= chars.length) done();
    }, SPEED_MS[settings.speed]);
  }
  function done() {
    clearInterval(timer); typing = false;
    text.textContent = current;
    hint.classList.add("on");
  }
  function advance() {
    if (typing) return done();
    if (++line < s.lines.length) show(); else go(s.next);
  }

  sc.addEventListener("click", advance);
  keyHandler = advance;
  cleanup = () => clearInterval(timer);
  show();
}

/* --- หน้าเลือกคำตอบ (มีตัวจับเวลาได้) --- */
function choice(s) {
  const sc = el("div", "screen choice");
  const wrap = el("div", "qwrap");
  const card = el("div", "card");
  card.append(el("p", "q", s.question));
  wrap.append(el("span", "tag", s.tag || "ตัดสินใจ"), card);

  let raf = null;
  if (s.timer) {
    const bar = el("div", "timer");
    const fill = el("i");
    const label = el("span", "timer-label");
    bar.append(fill);
    card.append(bar, label);
    if (s.timerNote) card.append(el("p", "timer-note", s.timerNote));
    const total = s.timer * 1000;
    let left = total, last = performance.now();
    const tick = now => {
      if (!paused) left -= now - last;
      last = now;
      const r = Math.max(0, left / total);
      fill.style.transform = `scaleX(${r})`;
      label.textContent = `เหลือเวลา ${Math.ceil(Math.max(0, left) / 1000)} วินาที`;
      bar.classList.toggle("low", left < 4000);
      if (left <= 0) { raf = null; return go(s.timeout); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    cleanup = () => raf && cancelAnimationFrame(raf);
  }

  const opts = el("div", "options");
  s.options.forEach(o => {
    const b = el("button", "btn " + o.color, o.text);
    b.type = "button";
    b.addEventListener("click", () => go(o.go));
    opts.append(b);
  });
  sc.append(wrap, opts);
  ui.append(sc);
}

/* --- หน้าจบ --- */
function end(s) {
  const sc = el("div", "screen ending" + (s.good ? " good" : ""));
  sc.innerHTML = `
    <div class="badge">${s.title}</div>
    <div class="card">
      <h2 class="end-sub"></h2>
      <p class="end-text"></p>
      <div class="hotline"><b>1387</b><span>สายเด็ก โทรฟรี ตลอด 24 ชั่วโมง</span></div>
    </div>
    <button class="btn green" type="button">เล่นอีกครั้ง</button>`;
  sc.querySelector(".end-sub").textContent = s.subtitle;
  sc.querySelector(".end-text").textContent = s.text;
  sc.querySelector("button").addEventListener("click", () => go("S02"));
  ui.append(sc);
}

/* --- หน้าตั้งค่า: ขนาดตัวอักษร + ความเร็วข้อความ --- */
function segmented(name, label, items) {
  const group = el("div", "set-row");
  group.append(el("div", "set-label", label));
  const row = el("div", "seg");
  row.setAttribute("role", "radiogroup");
  row.setAttribute("aria-label", label);
  items.forEach(([value, text]) => {
    const b = el("button", "seg-btn", text);
    b.type = "button";
    b.setAttribute("role", "radio");
    const sync = () => b.setAttribute("aria-checked", settings[name] === value);
    sync();
    b.addEventListener("click", () => {
      settings[name] = value;
      applySettings();
      row.querySelectorAll(".seg-btn").forEach(x => x.setAttribute("aria-checked", x === b));
      if (name === "speed") preview();
    });
    row.append(b);
  });
  group.append(row);
  return group;
}

let previewTimer = null;
function preview() {
  const p = settingsEl.querySelector(".preview-text");
  if (!p) return;
  const chars = graphemes("ตัวอย่างข้อความ: วันนี้เป็นยังไงบ้าง?");
  clearInterval(previewTimer);
  p.textContent = "";
  let n = 0;
  previewTimer = setInterval(() => {
    p.textContent += chars[n++];
    if (n >= chars.length) clearInterval(previewTimer);
  }, SPEED_MS[settings.speed]);
}

function openSettings() {
  paused = true;
  settingsEl.innerHTML = "";
  const panel = el("div", "set-panel");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "set-title");
  panel.append(el("h1", "set-title", "ตั้งค่า"));
  panel.lastChild.id = "set-title";
  panel.append(segmented("size", "ขนาดตัวอักษร", SIZES));
  panel.append(segmented("speed", "ความเร็วของข้อความ (Text Speed)", SPEEDS));
  const pv = el("div", "preview");
  pv.append(el("p", "preview-text"));
  panel.append(pv);

  if (document.fullscreenEnabled) {
    const fs = el("div", "set-row set-inline");
    fs.append(el("div", "set-label", "เต็มหน้าจอ (FULLSCREEN)"));
    const fb = el("button", "link-btn", document.fullscreenElement ? "ปิด" : "เปิด");
    fb.type = "button";
    fb.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {}
      fb.textContent = document.fullscreenElement ? "ปิด" : "เปิด";
    });
    fs.append(fb);
    panel.append(fs);
  }

  const back = el("button", "btn blue back", "← ย้อนกลับ");
  back.type = "button";
  back.addEventListener("click", closeSettings);
  panel.append(back);

  settingsEl.append(panel);
  settingsEl.hidden = false;
  gearBtn.hidden = true;
  preview();
  panel.querySelector('.seg-btn[aria-checked="true"]')?.focus();
}

function closeSettings() {
  clearInterval(previewTimer);
  settingsEl.hidden = true;
  gearBtn.hidden = SCENES[currentId]?.type === "login";
  paused = false;
  gearBtn.focus();
}

gearBtn.addEventListener("click", openSettings);
settingsEl.addEventListener("click", e => { if (e.target === settingsEl) closeSettings(); });

/* keyboard: Space / Enter เพื่อไปต่อ, Esc ปิดหน้าตั้งค่า */
document.addEventListener("keydown", e => {
  if (!settingsEl.hidden) { if (e.key === "Escape") closeSettings(); return; }
  if (keyHandler && (e.key === " " || e.key === "Enter") && !e.target.closest("button, input")) {
    e.preventDefault(); keyHandler();
  }
});

applySettings();
go(START);
