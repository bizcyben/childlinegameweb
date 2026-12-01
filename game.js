/* =========================================================
   Childline Hub — เดโมเส้นทางที่ 1 (END5: จบดี)
   แก้ไขเนื้อเรื่องได้ที่ SCENES ด้านล่าง
   type: "login" | "warning" | "story" | "choice" | "end"
   ========================================================= */

const IMG = {
  login:  "images/1.png",
  story:  "images/2_Start.JPG",
  choice: "images/3_EventTreeChoices.JPG",
  end:    "images/1.png",
};

const SCENES = [
  { type: "login", bg: IMG.login },

  { type: "warning", bg: IMG.story },

  { type: "story", bg: IMG.story, tag: "โรงเรียน", lines: [
    "เสียงออดเลิกเรียนดังขึ้น ทุกคนรีบเก็บกระเป๋าเตรียมกลับบ้าน",
    "แต่ยังไม่ทันได้ออกจากห้อง กลุ่มเพื่อนก็เดินมาล้อมไว้อีกแล้ว",
    "แรงผลักกระแทกจนล้มลงกับพื้น…\nเจ็บ แต่ไม่มีใครเข้ามาช่วยเลยสักคน",
  ]},

  { type: "story", bg: IMG.story, tag: "บ้าน", lines: [
    "พอกลับถึงบ้าน เสียงตะโกนของพ่อกับแม่ก็ดังลอดออกมาตั้งแต่หน้าประตู",
    "ข้าวของถูกขว้างลงพื้น ไม่มีใครหันมามองเลยว่าเรากลับมาแล้ว",
    "“ไปให้พ้น! อย่ามาเกะกะ!”\nคำพูดนั้นเจ็บยิ่งกว่าแผลที่โรงเรียนเสียอีก",
  ]},

  { type: "story", bg: IMG.story, tag: "หน้าบ้าน", lines: [
    "ยืนอยู่หน้าบ้านอยู่นาน อยากเล่าเรื่องที่โรงเรียนให้ใครสักคนฟัง",
    "แต่คำพูดกลับติดอยู่ที่คอ…\nและก็ไม่มีใครถามเลยว่า “วันนี้เป็นยังไงบ้าง”",
  ]},

  { type: "story", bg: IMG.story, tag: "ระหว่างทาง", lines: [
    "ไม่รู้ตัวเลยว่าเท้าพาเดินออกมาไกลแค่ไหน",
    "ถนนเส้นแล้วเส้นเล่า ไฟถนนเริ่มสว่างขึ้นทีละดวง",
  ]},

  { type: "story", bg: IMG.story, tag: "หัวลำโพง", lines: [
    "จนมาหยุดอยู่ที่สถานีหัวลำโพง ผู้คนมากมายเดินผ่านไปมาไม่ขาดสาย",
    "ที่นี่ไม่มีใครตะโกนใส่ ไม่มีใครผลักให้ล้ม…\nบางทีที่นี่อาจจะดีกว่าบ้านก็ได้",
  ]},

  { type: "story", bg: IMG.story, tag: "หัวลำโพง", lines: [
    "มุมหนึ่งของสถานี มีกลุ่มเด็กวัยไล่เลี่ยกันนั่งจับกลุ่มอยู่",
    "พวกเขาดูเหมือนอยู่ที่นี่มานานแล้ว",
  ]},

  { type: "choice", bg: IMG.choice, tag: "ตัดสินใจ",
    question: "จะทำยังไงดี?",
    options: [
      { text: "เดินเงียบๆ ไปนั่งพัก", color: "red", go: true },
      { text: "เข้าไปทักทำความรู้จัก", color: "yellow" },
      { text: "ตัดสินใจไปที่อื่น", color: "green" },
    ]},

  { type: "story", bg: IMG.story, tag: "หัวลำโพง", lines: [
    "เลือกมุมเงียบๆ ห่างจากกลุ่มเด็กออกมานิดหน่อย แล้วนั่งลง",
    "ความเหนื่อยทั้งวันถาโถมเข้ามา จนเผลอหลับไปบนพื้นเย็นๆ",
  ]},

  { type: "story", bg: IMG.story, tag: "เพื่อนใหม่", lines: [
    "“เฮ้ ตื่นๆ เป็นเด็กใหม่เหรอ”\nเสียงหนึ่งปลุกให้ลืมตาขึ้น",
    "เด็กคนหนึ่งจากกลุ่มนั้นนั่งลงข้างๆ\n“ไม่ต้องกลัวนะ พวกเราก็หนีออกมาเหมือนกัน”",
  ]},

  { type: "story", bg: IMG.story, tag: "วันต่อมา", lines: [
    "ท้องร้องโครกคราก แต่ในกระเป๋าไม่มีเงินเลยสักบาท",
    "ไม่มีข้าวกิน ไม่มีที่อาบน้ำ ไม่มีที่นอนดีๆ",
    "“ถ้าอยากได้เงินก็ต้องหาเอง” เพื่อนใหม่บอก\n“จะไปขายพวงมาลัยกับพวกเรา หรือจะไปขายยา ได้เงินเยอะกว่านะ”",
  ]},

  { type: "choice", bg: IMG.choice, tag: "ตัดสินใจ",
    question: "จะหาเงินด้วยวิธีไหน?",
    options: [
      { text: "ไปขายพวงมาลัย", color: "red", go: true },
      { text: "ไปขายยา", color: "yellow" },
      { text: "ไม่ขายยา", color: "green" },
    ]},

  { type: "story", bg: IMG.story, tag: "สี่แยกหัวลำโพง", lines: [
    "สี่แยกหัวลำโพงรถติดยาวเหยียด\nเดินถือพวงมาลัยไปเคาะกระจกรถทีละคัน",
    "บางคนซื้อ บางคนโบกมือไล่ แดดร้อนจนแสบผิว",
  ]},

  { type: "story", bg: IMG.story, tag: "ฝนตก", lines: [
    "บ่ายวันนั้นฝนกระหน่ำลงมา ไม่มีใครเปิดกระจกรถเลยสักคัน",
    "พวงมาลัยเปียกปอน ขายไม่ได้แม้แต่พวงเดียว",
  ]},

  { type: "story", bg: IMG.story, tag: "เจ้าของพวงมาลัย", lines: [
    "พอกลับไปส่งของ เจ้าของพวงมาลัยโกรธมาก",
    "“ขายไม่ได้แล้วกลับมาทำไม!”\nเสียงด่าพร้อมฝ่ามือที่ฟาดลงมา… ไม่ต่างจากที่บ้านเลย",
    "เพื่อนกระซิบข้างหู\n“ไปขายยาเถอะ ได้เงินเร็วกว่า ไม่ต้องโดนแบบนี้”",
  ]},

  { type: "choice", bg: IMG.choice, tag: "ตัดสินใจ",
    question: "จะเอายังไงต่อ?",
    options: [
      { text: "ขายพวงมาลัยต่อ", color: "red", go: true },
      { text: "ไปขายยา", color: "yellow" },
      { text: "ไม่ขายยา", color: "green" },
    ]},

  { type: "story", bg: IMG.story, tag: "หลายวันต่อมา", lines: [
    "อดทนขายพวงมาลัยต่อไปอีกหลายวัน",
    "แต่เงินที่ได้ก็ไม่เคยพอ ทั้งค่ากิน ทั้งเงินที่ต้องส่ง…\nและก็ยังโดนทำร้ายอยู่ดี",
    "แล้วข้อเสนอเรื่องขายยาก็วนกลับมาอีกครั้ง",
  ]},

  { type: "choice", bg: IMG.choice, tag: "ตัดสินใจ",
    question: "ครั้งนี้จะเลือกทางไหน?",
    options: [
      { text: "ขายพวงมาลัยต่อ", color: "red", go: true },
      { text: "กลับไปขายยา", color: "yellow" },
      { text: "ไม่ขายยา", color: "green" },
    ]},

  { type: "story", bg: IMG.story, tag: "Childline Hub", lines: [
    "คืนนั้นนั่งกอดเข่าอยู่ใต้ไฟถนน รู้สึกเหมือนชีวิตไม่เหลือทางเลือกอีกแล้ว",
    "เงยหน้าขึ้นมา สายตาก็ไปสะดุดกับป้ายหนึ่ง…\n“Childline Hub สายเด็ก — ที่นี่มีคนพร้อมรับฟัง”",
    "ลังเลอยู่นาน ก่อนจะตัดสินใจเดินเข้าไป",
    "พี่ๆ ที่นั่นยิ้มต้อนรับ มีข้าวอุ่นๆ มีที่อาบน้ำ มีที่นอน\nและมีคนที่ฟังเราจนจบ โดยไม่ตะโกนใส่เลยสักครั้ง",
  ]},

  { type: "end", bg: IMG.end },
];

/* ---------------- engine ---------------- */

const ui = document.getElementById("ui");
const toastEl = document.getElementById("toast");
const bgLayers = [document.getElementById("bgA"), document.getElementById("bgB")];
let bgFront = 0, currentBg = null;
let sceneIndex = 0;

// preload
Object.values(IMG).forEach(src => { const i = new Image(); i.src = src; });

function setBg(src) {
  if (src === currentBg) return;
  currentBg = src;
  const next = bgLayers[1 - bgFront];
  next.style.backgroundImage = `url("${src}")`;
  next.classList.add("show");
  bgLayers[bgFront].classList.remove("show");
  bgFront = 1 - bgFront;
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

function go(i) {
  sceneIndex = i;
  const s = SCENES[i];
  setBg(s.bg);
  ui.innerHTML = "";
  keyHandler = null;
  ({ login, warning, story, choice, end })[s.type](s);
}
const next = () => go(sceneIndex + 1);

/* --- หน้า 1: ใส่ชื่อ (กิมมิก ไม่เก็บค่า) --- */
function login() {
  const sc = el("form", "screen login");
  sc.innerHTML = `
    <label for="name">ชื่อของคุณคือ?</label>
    <input id="name" type="text" maxlength="20" placeholder="พิมพ์ชื่อตรงนี้" autocomplete="off">
    <button class="btn red" type="submit">เริ่มเกม</button>`;
  sc.addEventListener("submit", e => { e.preventDefault(); document.activeElement.blur(); next(); });
  ui.append(sc);
}

/* --- หน้า 2: วิธีเล่น + คำเตือน --- */
function warning() {
  const sc = el("div", "screen warning");
  sc.innerHTML = `
    <div class="card">
      <h1>ก่อนเริ่มเล่น</h1>
      <p>เกมนี้เป็นเรื่องสมมติของเด็กคนหนึ่ง ที่ต้องเจอกับความรุนแรงทั้งทางร่างกายและจิตใจ</p>
      <h2>วิธีเล่น</h2>
      <ul>
        <li>แตะที่หน้าจอเพื่ออ่านเรื่องต่อ</li>
        <li>เมื่อมีตัวเลือก ให้แตะคำตอบที่ต้องการ</li>
      </ul>
      <div class="alert">⚠️ เนื้อหาบางส่วนอาจทำให้รู้สึกไม่สบายใจ หยุดพักได้ทุกเมื่อนะ</div>
    </div>
    <button class="btn blue" type="button">เข้าใจแล้ว ไปกันเลย</button>`;
  sc.querySelector("button").addEventListener("click", next);
  ui.append(sc);
}

/* --- หน้าเล่าเรื่อง: แตะจอเพื่อไปต่อ --- */
const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("th", { granularity: "grapheme" }) : null;
const graphemes = str => (seg ? [...seg.segment(str)].map(x => x.segment) : [...str]);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function story(s) {
  const sc = el("div", "screen story");
  const tag = el("span", "tag", s.tag);
  const card = el("div", "card");
  const text = el("div", "text");
  const hint = el("div", "hint", 'แตะเพื่อไปต่อ <span>▼</span>');
  const dots = el("div", "dots");
  s.lines.forEach(() => dots.append(el("i")));
  card.append(text, hint, dots);
  sc.append(tag, card);
  ui.append(sc);

  let line = 0, timer = null, typing = false;

  function show() {
    const chars = graphemes(s.lines[line]);
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === line));
    hint.classList.remove("on");
    text.textContent = "";
    if (reduceMotion) return done();
    let n = 0; typing = true;
    clearInterval(timer);
    timer = setInterval(() => {
      text.textContent += chars[n++];
      if (n >= chars.length) done();
    }, 32);
  }
  function done() {
    clearInterval(timer); typing = false;
    text.textContent = s.lines[line];
    hint.classList.add("on");
  }
  function advance() {
    if (typing) return done();
    if (++line < s.lines.length) show(); else next();
  }

  sc.addEventListener("click", advance);
  keyHandler = advance;
  show();
}

/* --- หน้าเลือกคำตอบ: 3 ปุ่ม (เดโมใช้ได้ปุ่มเดียว) --- */
function choice(s) {
  const sc = el("div", "screen choice");
  const wrap = el("div");
  wrap.style.display = "flex"; wrap.style.flexDirection = "column";
  const card = el("div", "card");
  card.append(el("p", "q", s.question));
  wrap.append(el("span", "tag", s.tag), card);
  const opts = el("div", "options");
  s.options.forEach(o => {
    const b = el("button", "btn " + o.color, o.text);
    b.type = "button";
    b.addEventListener("click", () => {
      if (o.go) return next();
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      toast("เส้นทางนี้ยังไม่เปิดในเดโมนะ");
    });
    opts.append(b);
  });
  sc.append(wrap, opts);
  ui.append(sc);
}

/* --- หน้าจบ --- */
function end() {
  const sc = el("div", "screen ending");
  sc.innerHTML = `
    <div class="badge">END · จบดี</div>
    <div class="card">
      <p>ในที่สุดก็ได้เจอคนที่พร้อมช่วยเหลือ ได้กลับไปมีที่ปลอดภัยอีกครั้ง</p>
      <p>ไม่มีใครควรต้องเจอเรื่องแบบนี้คนเดียว ถ้าคุณหรือคนที่รู้จักกำลังลำบาก ขอความช่วยเหลือได้เสมอ</p>
      <div class="hotline"><b>1387</b><span>สายเด็ก โทรฟรี ตลอด 24 ชั่วโมง</span></div>
    </div>
    <button class="btn green" type="button">เล่นอีกครั้ง</button>`;
  sc.querySelector("button").addEventListener("click", () => go(0));
  ui.append(sc);
}

/* keyboard: Space / Enter เพื่อไปต่อในหน้าเล่าเรื่อง */
let keyHandler = null;
document.addEventListener("keydown", e => {
  if (keyHandler && (e.key === " " || e.key === "Enter")) { e.preventDefault(); keyHandler(); }
});

go(0);
