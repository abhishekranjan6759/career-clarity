"use strict";
/* Career Clarity questionnaire (Hindi). Plain HTML/CSS/JS, no server: answers stay in the browser.
   Scoring: every option adds points to 5 directions (S, B, C, A, K) and may set "facts" (budget, years, home...).
   Direction % = points / highest possible points. Facts filter the course list and pick the advice lines.
   Edit questions in Q, courses in COURSES, advice in tips(). Test: index.html?demo=1 (sample answers), ?demo=card. */

const T = {
  S: { n: "विज्ञान-गणित और टेक्नोलॉजी", c: "#3A5BFF" },
  B: { n: "जीवविज्ञान, स्वास्थ्य और कृषि", c: "#2ED3A0" },
  C: { n: "कॉमर्स, बैंक और बिज़नेस", c: "#F2B400" },
  A: { n: "कला (आर्ट्स), समाज और सरकारी सेवा", c: "#FF6FA5" },
  K: { n: "हुनर (स्किल) और जल्दी कमाई", c: "#141A3A" }
};

// [option text, points, facts]
const Q = [
  // 1. पढ़ाई की पृष्ठभूमि
  { s: "पढ़ाई की पृष्ठभूमि", q: "12वीं में आपकी स्ट्रीम (विषय) क्या है?", o: [
    ["विज्ञान: गणित के साथ (PCM)", { S: 3, K: 1 }, { stream: "PCM" }],
    ["विज्ञान: जीवविज्ञान के साथ (PCB)", { B: 3 }, { stream: "PCB" }],
    ["कॉमर्स (वाणिज्य)", { C: 3 }, { stream: "COM" }],
    ["कला (आर्ट्स)", { A: 3 }, { stream: "ARTS" }],
    ["ITI / डिप्लोमा / अभी 12वीं नहीं की", { K: 3 }, { stream: "OTHER" }]] },
  { s: "पढ़ाई की पृष्ठभूमि", q: "पिछली बड़ी परीक्षा (12वीं या 10वीं) में आपके अंक?", o: [
    ["75% या ज़्यादा", {}, { marks: 4 }],
    ["60% से 75%", {}, { marks: 3 }],
    ["45% से 60%", {}, { marks: 2 }],
    ["45% से कम", {}, { marks: 1 }]] },
  { s: "पढ़ाई की पृष्ठभूमि", q: "कौन-सा विषय आपको सबसे आसान लगता है?", o: [
    ["गणित", { S: 3 }],
    ["जीवविज्ञान / रसायन", { B: 3 }],
    ["हिसाब-किताब, अर्थशास्त्र", { C: 3 }],
    ["इतिहास, राजनीति, भूगोल, हिंदी", { A: 3 }],
    ["किताब से ज़्यादा हाथ का काम (मशीन, बिजली, कंप्यूटर)", { K: 3 }]] },
  { s: "पढ़ाई की पृष्ठभूमि", q: "किस भाषा में पढ़ना आपको आसान लगता है?", o: [
    ["सिर्फ़ हिंदी में", {}, { lang: "hi" }],
    ["हिंदी, और थोड़ी अंग्रेज़ी", {}, { lang: "mix" }],
    ["अंग्रेज़ी में भी आराम से", { S: 1, C: 1 }, { lang: "en" }]] },

  // 2. सोचने का तरीका
  { s: "सोचने का तरीका", q: "आपको कोई नई मशीन या मोबाइल मिले, तो आप सबसे पहले क्या करेंगे?", o: [
    ["समझूँगा कि यह अंदर से कैसे काम करता है", { S: 2, K: 1 }, { st: "L" }],
    ["दोस्तों को इसके बारे में बताऊँगा, समझाऊँगा", { A: 2 }, { st: "P" }],
    ["सोचूँगा इससे कमाई या फ़ायदा कैसे हो", { C: 2 }, { st: "L" }],
    ["इसे अपने हिसाब से सजाऊँगा, नया बनाऊँगा", { A: 1, K: 1 }, { st: "P" }],
    ["तुरंत चलाकर देखूँगा, ग़लती से सीखूँगा", { K: 2 }, { st: "H" }]] },
  { s: "सोचने का तरीका", q: "खाली समय में आपको क्या करना अच्छा लगता है?", o: [
    ["पहेली, गणित के सवाल, मोबाइल/कंप्यूटर की नई चीज़ें", { S: 2 }, { st: "L" }],
    ["पेड़-पौधे, जानवर, शरीर के बारे में जानना", { B: 2 }, { st: "L" }],
    ["ख़बरें, इतिहास, कहानियाँ पढ़ना", { A: 2 }, { st: "P" }],
    ["दुकान, पैसे का हिसाब, ख़रीद-बिक्री", { C: 2 }, { st: "L" }],
    ["चित्र बनाना, गाना, लिखना, कुछ बनाना", { A: 1, K: 1 }, { st: "H" }]] },
  { s: "सोचने का तरीका", q: "कोई मुश्किल सवाल या समस्या आए, तो आप क्या करते हैं?", o: [
    ["स्टेप-बाय-स्टेप, नियम से हल करता हूँ", { S: 1, C: 1 }, { st: "L" }],
    ["कोई नया तरीका सोचता हूँ", { A: 1, S: 1 }, { st: "P" }],
    ["लोगों से बात करके हल निकालता हूँ", { A: 1, C: 1 }, { st: "P" }],
    ["हाथ से करके, आज़माकर देखता हूँ", { K: 2 }, { st: "H" }]] },
  { s: "सोचने का तरीका", q: "आगे चलकर किसके साथ काम करना अच्छा लगेगा?", o: [
    ["मशीन, कंप्यूटर, औज़ार", { S: 1, K: 2 }, { st: "H" }],
    ["लोग: मदद करना, सिखाना, सेवा", { A: 1, B: 1 }, { st: "P" }],
    ["पैसा, हिसाब, व्यापार", { C: 2 }, { st: "L" }],
    ["किताबें, लिखाई, जानकारी", { A: 2 }, { st: "P" }],
    ["पौधे, खेत, जानवर, मरीज़", { B: 2 }, { st: "H" }]] },

  // 3. रुचि
  { s: "आपकी रुचि", q: "अख़बार या मोबाइल पर आप सबसे पहले क्या पढ़ते/देखते हैं?", o: [
    ["विज्ञान, टेक्नोलॉजी, नए गैजेट", { S: 2 }],
    ["सेहत, खेती, मौसम", { B: 2 }],
    ["बाज़ार, बिज़नेस, पैसा", { C: 2 }],
    ["राजनीति, समाज, देश-दुनिया", { A: 2 }],
    ["नौकरी की ख़बरें और भर्ती", { K: 1, A: 1 }]] },
  { s: "आपकी रुचि", q: "इनमें से कौन-सा काम करना आपको सबसे अच्छा लगेगा?", o: [
    ["लैब में प्रयोग या कंप्यूटर पर काम", { S: 2 }],
    ["मरीज़ों की देखभाल या खेती में नई तकनीक", { B: 2 }],
    ["दुकान, बैंक या ऑफ़िस में हिसाब", { C: 2 }],
    ["पढ़ाना, बोलना, लिखना", { A: 2 }],
    ["चीज़ें बनाना या ठीक करना (रिपेयर)", { K: 2 }]] },

  // 4. लक्ष्य
  { s: "आपका लक्ष्य", q: "पढ़ाई पूरी होने के बाद आप ख़ुद को कहाँ देखते हैं?", o: [
    ["सरकारी नौकरी (BPSC, SSC, रेलवे, पुलिस)", { A: 2, C: 1 }, { goal: "govt" }],
    ["इंजीनियर या कंप्यूटर/IT में", { S: 3 }, { goal: "tech" }],
    ["डॉक्टर, नर्स, फार्मासिस्ट या कृषि अधिकारी", { B: 3 }, { goal: "health" }],
    ["बैंक, अकाउंटेंट या अपना बिज़नेस", { C: 3 }, { goal: "biz" }],
    ["शिक्षक (टीचर)", { A: 2 }, { goal: "teach" }],
    ["अपना काम या दुकान (हुनर से)", { K: 2, C: 1 }, { goal: "own" }]] },
  { s: "आपका लक्ष्य", q: "5 साल बाद आपके लिए सबसे ज़रूरी क्या होगा?", o: [
    ["पक्की नौकरी", {}, { want: "stable" }],
    ["ज़्यादा कमाई", { C: 1, S: 1 }, { want: "money" }],
    ["गाँव / परिवार के पास रहना", {}, { want: "home" }],
    ["इज़्ज़त और समाज की सेवा", { A: 1, B: 1 }, { want: "respect" }]] },

  // 5. पढ़ाई का समय
  { s: "पढ़ाई का समय", q: "कमाई शुरू करने से पहले आप कितने साल और पढ़ सकते हैं?", hint: "BA/B.Sc/B.Com में 3–4 साल, इंजीनियरिंग में 4 साल, डॉक्टर बनने में 5½ साल लगते हैं।", o: [
    ["1–2 साल, जल्दी कमाना है", { K: 3 }, { dur: 1 }],
    ["3 साल", {}, { dur: 2 }],
    ["4–5 साल या ज़्यादा भी", { S: 1, B: 1 }, { dur: 3 }]] },
  { s: "पढ़ाई का समय", q: "क्या पढ़ाई के साथ-साथ कमाना ज़रूरी है?", o: [
    ["हाँ, ज़रूरी है", { K: 1 }, { earn: 2 }],
    ["थोड़ा-बहुत हो जाए तो अच्छा", {}, { earn: 1 }],
    ["नहीं, अभी सिर्फ़ पढ़ाई", {}, { earn: 0 }]] },

  // 6. परिवार
  { s: "परिवार और भावना", q: "क्या आप पढ़ाई के लिए घर से दूर (पटना या दूसरे शहर) रह सकते हैं?", o: [
    ["हाँ, आराम से", {}, { away: 2 }],
    ["पास के शहर तक ठीक है", {}, { away: 1 }],
    ["नहीं, घर के पास ही रहना है", {}, { away: 0 }]] },
  { s: "परिवार और भावना", q: "आपका परिवार आपके कोर्स के बारे में क्या कहता है?", o: [
    ["मेरी पसंद पर छोड़ते हैं", {}, { fam: "free" }],
    ["डॉक्टर या इंजीनियर बनो", {}, { fam: "docEng" }],
    ["सरकारी नौकरी की तैयारी करो", { A: 1 }, { fam: "govt" }],
    ["जल्दी नौकरी या कमाई वाला कोर्स करो", { K: 1 }, { fam: "job" }],
    ["अभी इस बारे में बात नहीं हुई", {}, { fam: "none" }]] },
  { s: "परिवार और भावना", q: "घर में सबसे ज़्यादा पढ़ाई किसने और कितनी की है?", o: [
    ["किसी ने स्नातक (ग्रेजुएशन) या उससे ज़्यादा", {}, { edu: 3 }],
    ["12वीं तक", {}, { edu: 2 }],
    ["10वीं या उससे कम", {}, { edu: 1 }]] },

  // 7. पैसा
  { s: "पैसे की स्थिति", q: "परिवार एक साल में पढ़ाई पर लगभग कितना ख़र्च कर सकता है?", hint: "फ़ीस, किताबें, रहना-खाना मिलाकर।", o: [
    ["₹10,000 से कम", {}, { bud: 1 }],
    ["₹10,000 से ₹50,000", {}, { bud: 2 }],
    ["₹50,000 से ₹1 लाख", {}, { bud: 3 }],
    ["₹1 लाख से ज़्यादा", {}, { bud: 4 }]] },
  { s: "पैसे की स्थिति", q: "क्या आप पढ़ाई के लिए छात्रवृत्ति या एजुकेशन लोन लेने को तैयार हैं?", o: [
    ["हाँ", {}, { loan: "yes" }],
    ["इसके बारे में पता नहीं", {}, { loan: "unknown" }],
    ["नहीं", {}, { loan: "no" }]] },
  { s: "पैसे की स्थिति", q: "मोबाइल और कंप्यूटर कितना चला लेते हैं?", o: [
    ["अच्छे से (टाइपिंग, इंटरनेट, फ़ॉर्म भरना)", { S: 1, C: 1 }, { dig: 2 }],
    ["थोड़ा-बहुत", {}, { dig: 1 }],
    ["बहुत कम", {}, { dig: 0 }]] }
];

// cost: 1 = ₹10k/yr se kam ho sakta hai (sarkari) ... 4 = ₹1 lakh+/yr. y = minimum years.
const COURSES = {
  S: [
    { n: "B.Sc (गणित / फ़िज़िक्स / कंप्यूटर साइंस)", d: "3–4 साल", y: 3, cost: 1, note: "सरकारी कॉलेज में फ़ीस कम। आगे M.Sc, शिक्षक, सरकारी परीक्षा।", st: ["PCM"] },
    { n: "BCA (कंप्यूटर एप्लीकेशन)", d: "3–4 साल", y: 3, cost: 2, note: "कंप्यूटर/IT की नौकरी। अंग्रेज़ी और रोज़ प्रैक्टिस ज़रूरी।" },
    { n: "पॉलिटेक्निक डिप्लोमा (इंजीनियरिंग)", d: "3 साल", y: 3, cost: 1, note: "बाद में B.Tech के दूसरे साल में सीधा प्रवेश (लेटरल एंट्री) मिल सकता है।" },
    { n: "B.Tech / इंजीनियरिंग", d: "4 साल", y: 4, cost: 3, note: "प्रवेश परीक्षा: JEE Main या बिहार की BCECE। सरकारी कॉलेज सस्ता पड़ता है।", st: ["PCM"] }
  ],
  B: [
    { n: "B.Sc (Zoology / Botany / Chemistry)", d: "3–4 साल", y: 3, cost: 1, note: "सरकारी कॉलेज में फ़ीस कम। आगे शिक्षक, लैब, सरकारी परीक्षा।", st: ["PCB", "PCM"] },
    { n: "फार्मेसी: D.Pharm / B.Pharm", d: "2 साल (D.Pharm) / 4 साल (B.Pharm)", y: 2, cost: 2, note: "दवा दुकान, अस्पताल, दवा कंपनी। गाँव-कस्बे में भी काम।", st: ["PCB", "PCM"] },
    { n: "नर्सिंग: GNM / B.Sc Nursing", d: "3 साल (GNM) / 4 साल (B.Sc)", y: 3, cost: 2, note: "अस्पतालों में अच्छी माँग। सेवा वाला काम।", st: ["PCB"] },
    { n: "B.Sc Agriculture (कृषि)", d: "4 साल", y: 4, cost: 2, note: "खेती, कृषि विभाग, बैंक, अपना काम। गाँव से जुड़ा रास्ता।", st: ["PCB", "PCM"] },
    { n: "MBBS / BDS (डॉक्टर)", d: "5½ साल", y: 5, cost: 4, note: "प्रवेश: NEET। सरकारी सीट की फ़ीस कम है, पर मुक़ाबला बहुत कड़ा है।", st: ["PCB"] }
  ],
  C: [
    { n: "B.Com", d: "3–4 साल", y: 3, cost: 1, note: "बैंक, अकाउंट, टैक्स। साथ में Tally और GST सीखें।" },
    { n: "BBA (बिज़नेस मैनेजमेंट)", d: "3 साल", y: 3, cost: 2, note: "बिज़नेस, मार्केटिंग, सेल्स। आगे MBA।" },
    { n: "कोई भी डिग्री + बैंक परीक्षा (IBPS, SBI) की तैयारी", d: "3 साल + तैयारी", y: 3, cost: 1, note: "बैंक की नौकरी के लिए स्नातक होना चाहिए।" },
    { n: "B.Com + CA / CMA", d: "4–5 साल", y: 5, cost: 2, note: "मेहनत ज़्यादा, पढ़ाई लंबी, पर हुनर पक्का।" }
  ],
  A: [
    { n: "BA (इतिहास, राजनीति शास्त्र, भूगोल, अर्थशास्त्र, हिंदी)", d: "3–4 साल", y: 3, cost: 1, note: "BPSC, SSC, UPSC की तैयारी का अच्छा आधार। हिंदी माध्यम में आसानी से।" },
    { n: "BA + फिर B.Ed (शिक्षक बनना)", d: "3–4 + 2 साल", y: 5, cost: 1, note: "स्कूल में शिक्षक बनने के लिए TET/STET भी पास करना होता है।" },
    { n: "BSW (समाज कार्य) / पत्रकारिता", d: "3 साल", y: 3, cost: 2, note: "NGO, सरकारी योजनाएँ, मीडिया।" },
    { n: "BA LLB (वकालत)", d: "5 साल", y: 5, cost: 3, note: "प्रवेश: CLAT या कॉलेज की अपनी परीक्षा।" }
  ],
  K: [
    { n: "ITI (इलेक्ट्रीशियन, फ़िटर, मैकेनिक, वेल्डर आदि)", d: "1–2 साल", y: 1, cost: 1, note: "जल्दी काम। सरकारी ITI में फ़ीस बहुत कम।" },
    { n: "कंप्यूटर कोर्स (DCA, Tally, टाइपिंग) + दूरस्थ डिग्री", d: "6 महीने–1 साल", y: 1, cost: 1, note: "साथ में IGNOU या नालंदा मुक्त विश्वविद्यालय से BA/B.Com कर सकते हैं।" },
    { n: "कौशल ट्रेनिंग (मोबाइल रिपेयर, सिलाई, ब्यूटी, ड्राइविंग आदि)", d: "3–12 महीने", y: 1, cost: 1, note: "सरकारी कौशल योजनाओं (जैसे PMKVY) में कम या बिना फ़ीस।" },
    { n: "पॉलिटेक्निक डिप्लोमा", d: "3 साल", y: 3, cost: 1, note: "10वीं के बाद भी। सरकारी पॉलिटेक्निक सस्ता।" }
  ]
};

const STYLE = {
  L: "तर्क और हिसाब से सोचने वाले: नियम, गणना और योजना में मज़बूत",
  P: "लोगों और नए विचारों वाले: समझाने, लिखने और जोड़ने में मज़बूत",
  H: "हाथ से करके सीखने वाले: प्रैक्टिकल काम में मज़बूत"
};

/* ---------- state ---------- */
const $ = id => document.getElementById(id);
let ans = new Array(Q.length).fill(null);
let cur = 0;
let name = "";
const KEY = "sla_career_quiz_v1";
function save() { try { localStorage.setItem(KEY, JSON.stringify({ ans, cur, name })); } catch (e) { /* storage blocked: fine */ } }
function load() { try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && d.ans && d.ans.length === Q.length) { ans = d.ans; cur = d.cur || 0; name = d.name || ""; } } catch (e) { /* ignore */ } }

function show(id) { ["start", "quiz", "result"].forEach(s => { $(s).hidden = s !== id; }); window.scrollTo(0, 0); }

/* ---------- quiz ---------- */
function renderQ() {
  const q = Q[cur];
  $("bar").style.width = Math.round((cur / Q.length) * 100) + "%";
  $("secName").textContent = q.s;
  $("count").textContent = "सवाल " + (cur + 1) + " / " + Q.length;
  $("qText").textContent = q.q;
  $("qHint").textContent = q.hint || "";
  const box = $("opts");
  box.innerHTML = "";
  q.o.forEach((o, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt" + (ans[cur] === i ? " on" : "");
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", ans[cur] === i ? "true" : "false");
    b.innerHTML = '<span class="k">' + "कखगघङच"[i] + "</span><span></span>";
    b.lastChild.textContent = o[0];
    b.onclick = () => { ans[cur] = i; save(); renderQ(); setTimeout(next, 260); };
    box.appendChild(b);
  });
  $("backBtn").style.visibility = cur === 0 ? "hidden" : "visible";
  $("nextBtn").disabled = ans[cur] === null;
  $("nextBtn").textContent = cur === Q.length - 1 ? "रिपोर्ट देखें →" : "आगे →";
}
function next() {
  if (ans[cur] === null) return;
  if (cur < Q.length - 1) { cur++; save(); renderQ(); }
  else { save(); showResult(); }
}

/* ---------- scoring ---------- */
function compute() {
  const sc = { S: 0, B: 0, C: 0, A: 0, K: 0 }, mx = { S: 0, B: 0, C: 0, A: 0, K: 0 }, st = { L: 0, P: 0, H: 0 }, f = {};
  Q.forEach((q, i) => {
    Object.keys(sc).forEach(k => { mx[k] += Math.max(0, ...q.o.map(o => (o[1] || {})[k] || 0)); });
    const a = ans[i];
    if (a === null) return;
    const o = q.o[a];
    Object.entries(o[1] || {}).forEach(([k, v]) => { sc[k] += v; });
    const facts = Object.assign({}, o[2] || {});
    if (facts.st) { st[facts.st]++; delete facts.st; }
    Object.assign(f, facts);
  });
  const pct = {};
  Object.keys(sc).forEach(k => { pct[k] = mx[k] ? Math.round((sc[k] / mx[k]) * 100) : 0; });
  const rank = Object.keys(pct).sort((a, b) => pct[b] - pct[a]);
  const stRank = Object.keys(st).sort((a, b) => st[b] - st[a]);
  const styles = stRank.filter(k => st[k] > 0 && st[k] >= st[stRank[0]] - 0).slice(0, 2);
  return { pct, rank, f, styles };
}

function courseFit(c, f) {
  const warns = [];
  if (c.st && f.stream && !c.st.includes(f.stream)) warns.push("आपकी 12वीं की स्ट्रीम से सीधा प्रवेश शायद न मिले: कॉलेज से नियम पूछें");
  if (f.bud && c.cost > f.bud) warns.push(f.loan === "yes" ? "ख़र्च आपके बजट से ज़्यादा: सरकारी कॉलेज, छात्रवृत्ति या लोन से संभव" : "ख़र्च आपके बजट से ज़्यादा: सरकारी कॉलेज या छात्रवृत्ति देखें");
  if (f.dur === 1 && c.y >= 3) warns.push("पढ़ाई लंबी है: आप 1–2 साल में कमाना चाहते हैं");
  else if (f.dur === 2 && c.y >= 4) warns.push("पढ़ाई 3 साल से ज़्यादा की है");
  return warns;
}
function coursesFor(k, f) {
  return COURSES[k].map(c => ({ c, w: courseFit(c, f) })).sort((a, b) => a.w.length - b.w.length);
}

function tips(r) {
  const f = r.f, top = r.rank[0], out = [];
  const topName = T[top].n;
  if (f.fam === "docEng" && top !== "S" && top !== "B") out.push("परिवार डॉक्टर/इंजीनियर चाहता है, पर आपकी रुचि \"" + topName + "\" में ज़्यादा दिखी। यह रिपोर्ट दिखाकर शांति से बात करें: जिस विषय में मन लगता है, उसी में बच्चा अच्छा करता है।");
  if (f.fam === "govt" || f.goal === "govt") out.push("सरकारी नौकरी (BPSC, SSC, रेलवे, बैंक) की ज़्यादातर परीक्षाएँ किसी भी स्नातक डिग्री के बाद दे सकते हैं। इसलिए वही विषय चुनें जो आपको पसंद है, और साथ में तैयारी शुरू करें।");
  if (f.fam === "none") out.push("इस हफ़्ते परिवार के साथ बैठकर यह रिपोर्ट दिखाएँ। फ़ैसला मिलकर लें, ताकि बाद में पढ़ाई बीच में न छूटे।");
  if (f.bud && f.bud <= 2) out.push("सरकारी कॉलेज चुनें: फ़ीस बहुत कम होती है। National Scholarship Portal (scholarships.gov.in) और बिहार सरकार की छात्रवृत्तियाँ ज़रूर देखें।");
  if (f.bud && f.bud <= 3 && f.loan !== "no") out.push("बिहार स्टूडेंट क्रेडिट कार्ड योजना में पढ़ाई के लिए कम ब्याज पर लोन मिलता है। शर्तें अपने ज़िले के DRCC (ज़िला निबंधन एवं परामर्श केंद्र) में पूछें।");
  if (f.dur === 1) out.push("जल्दी कमाना है तो पहले ITI, डिप्लोमा या कौशल कोर्स करें, फिर काम के साथ दूरस्थ शिक्षा से डिग्री पूरी करें। डिग्री छोड़ें नहीं, बस क्रम बदलें।");
  if (f.earn === 2) out.push("पढ़ाई के साथ कमाई के लिए: दिन में कॉलेज और शाम को छोटे बच्चों को ट्यूशन, या कोई छोटा हुनर। रोज़ पढ़ाई का समय पक्का रखें।");
  if (f.away === 0) out.push("घर के पास का कॉलेज या दूरस्थ शिक्षा (IGNOU, नालंदा मुक्त विश्वविद्यालय) भी अच्छा रास्ता है। अच्छी पढ़ाई घर पर रोज़ 2–3 घंटे की नियमित पढ़ाई से आती है।");
  else if (f.away === 1) out.push("पास के शहर (ज़िला मुख्यालय या पटना) का सरकारी कॉलेज अच्छा रहेगा। पहले साल घर आने-जाने और ख़र्च का हिसाब पहले से बना लें।");
  if (f.want === "home") out.push("घर/गाँव के पास काम चाहिए तो ये रास्ते देखें: शिक्षक, कृषि, नर्सिंग/फार्मेसी, बैंक मित्र, अपना हुनर वाला काम।");
  if (f.edu && f.edu <= 2) out.push("आप परिवार में कॉलेज जाने वाले पहले व्यक्ति हो सकते हैं: यह बड़ी बात है। किसी एक शिक्षक या सीनियर को अपना मार्गदर्शक बनाएँ और हर महीने उनसे बात करें।");
  if ((f.stream === "ARTS" || f.stream === "COM") && (top === "S" || top === "B")) out.push("आपकी रुचि विज्ञान में है, पर 12वीं में विज्ञान नहीं था। B.Sc में सीधा प्रवेश मुश्किल हो सकता है, पर BCA, डिप्लोमा, कृषि से जुड़े कुछ कोर्स या कौशल कोर्स देख सकते हैं।");
  out.push("कोर्स चुनने से पहले उस कोर्स को कर चुके 2 सीनियर से बात करें: पढ़ाई कैसी है, ख़र्च कितना है, बाद में काम कहाँ मिला।");
  return out.slice(0, 7);
}

function strengths(r) {
  const s = [];
  s.push("सबसे ज़्यादा रुचि: " + T[r.rank[0]].n + " (" + r.pct[r.rank[0]] + "%)");
  s.push("दूसरी रुचि: " + T[r.rank[1]].n + " (" + r.pct[r.rank[1]] + "%)");
  r.styles.forEach(k => s.push(STYLE[k]));
  if (r.f.marks >= 3) s.push("पढ़ाई में अंक अच्छे हैं");
  if (r.f.dig === 2) s.push("मोबाइल/कंप्यूटर अच्छे से चला लेते हैं");
  if (r.f.lang === "en") s.push("अंग्रेज़ी में भी पढ़ लेते हैं");
  if (r.f.away === 2) s.push("बाहर जाकर पढ़ने को तैयार");
  return s;
}
function improve(r) {
  const s = [], f = r.f;
  if (f.lang === "hi" || f.lang === "mix") s.push("अंग्रेज़ी: रोज़ 15 मिनट पढ़ें और बोलें (हिंदी में पढ़ाई बिल्कुल ठीक है, पर नौकरी में अंग्रेज़ी मदद करती है)");
  if (f.dig !== undefined && f.dig < 2) s.push("कंप्यूटर: टाइपिंग, MS Office और ऑनलाइन फ़ॉर्म भरना सीखें");
  if (f.marks && f.marks <= 2) s.push("पढ़ने का तरीका: कम अंक का मतलब कम क्षमता नहीं। रोज़ थोड़ा पढ़ें और दोहराएँ");
  if (f.fam && f.fam !== "free") s.push("परिवार से बात: अपनी पसंद और यह रिपोर्ट उनके सामने रखें");
  if (f.bud && f.bud <= 2) s.push("पैसे की योजना: छात्रवृत्ति के फ़ॉर्म समय पर भरें");
  if (!s.length) s.push("जो दिशा चुनी है, उसमें रोज़ 1 घंटा अलग से पढ़ें या प्रैक्टिस करें");
  return s;
}

/* ---------- result ---------- */
let last = null;
function showResult() {
  const r = compute();
  last = r;
  const top = r.rank[0], sec = r.rank[1];
  $("rTitle").textContent = (name ? name + " की" : "आपकी") + " करियर क्लैरिटी रिपोर्ट";
  $("rDate").textContent = "तारीख़: " + new Date().toLocaleDateString("hi-IN", { day: "numeric", month: "long", year: "numeric" });
  $("topBox").innerHTML = '<p class="lbl">आपकी सबसे मज़बूत दिशा</p><p class="big"></p><p class="sub"></p>';
  $("topBox").querySelector(".big").textContent = T[top].n + " · " + r.pct[top] + "%";
  $("topBox").querySelector(".sub").textContent = "दूसरी दिशा: " + T[sec].n + " · " + r.pct[sec] + "%";

  const bars = $("bars");
  bars.innerHTML = "";
  r.rank.forEach(k => {
    const d = document.createElement("div");
    d.className = "bar-row";
    d.innerHTML = '<div class="lbl"><span></span><b></b></div><div class="track"><div class="fill"></div></div>';
    d.querySelector("span").textContent = T[k].n;
    d.querySelector("b").textContent = r.pct[k] + "%";
    const fl = d.querySelector(".fill");
    fl.style.width = r.pct[k] + "%";
    fl.style.background = T[k].c;
    bars.appendChild(d);
  });
  $("styleLine").textContent = "आपके सोचने का तरीका: " + r.styles.map(k => STYLE[k]).join("; और ");

  const cbox = $("courses");
  cbox.innerHTML = "";
  [top, sec].forEach(k => {
    const g = document.createElement("div");
    g.className = "course-group";
    g.innerHTML = '<h3><span class="sw"></span><span></span></h3>';
    g.querySelector(".sw").style.background = T[k].c;
    g.querySelector("h3 span:last-child").textContent = T[k].n;
    coursesFor(k, r.f).forEach(({ c, w }) => {
      const el = document.createElement("div");
      el.className = "course" + (w.length ? "" : " fit");
      el.innerHTML = '<div class="name"></div><div class="info"></div>';
      el.querySelector(".name").textContent = (w.length ? "" : "✅ ") + c.n;
      el.querySelector(".info").textContent = c.d + " · " + c.note;
      w.forEach(x => { const p = document.createElement("div"); p.className = "warn"; p.textContent = "⚠️ " + x; el.appendChild(p); });
      g.appendChild(el);
    });
    cbox.appendChild(g);
  });

  fillList($("strengths"), strengths(r));
  fillList($("improve"), improve(r));
  fillList($("tips"), tips(r));
  show("result");
}
function fillList(el, items) { el.innerHTML = ""; items.forEach(t => { const li = document.createElement("li"); li.textContent = t; el.appendChild(li); }); }

/* ---------- downloadable report card (PNG) ---------- */
const FONT = '"Poppins", "Nirmala UI", "Noto Sans Devanagari", Mangal, sans-serif';
const fnt = (w, s) => w + " " + s + "px " + FONT;
function wrap(ctx, text, x, y, maxW, lh) {
  const words = String(text).split(" ");
  let line = "";
  words.forEach(w => {
    const t = line ? line + " " + w : w;
    if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = w; }
    else line = t;
  });
  if (line) { ctx.fillText(line, x, y); y += lh; }
  return y;
}
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

function drawCard(ctx, r) {
  const W = 1080, P = 64, IW = W - 2 * P;
  const top = r.rank[0], sec = r.rank[1];
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, 99999);
  // header
  const g = ctx.createLinearGradient(0, 0, W, 240); g.addColorStop(0, "#3A5BFF"); g.addColorStop(1, "#6B7CFF");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 250);
  ctx.fillStyle = "#FFC93C"; ctx.font = fnt(600, 26); ctx.fillText("Super Learner Academy", P, 70);
  ctx.fillStyle = "#FFFFFF"; ctx.font = fnt(700, 50); ctx.fillText("करियर क्लैरिटी रिपोर्ट", P, 140);
  ctx.font = fnt(400, 28);
  const date = new Date().toLocaleDateString("hi-IN", { day: "numeric", month: "long", year: "numeric" });
  ctx.fillText((name ? "नाम: " + name + "   ·   " : "") + "तारीख़: " + date, P, 200);
  let y = 320;
  // directions
  ctx.fillStyle = "#141A3A"; ctx.font = fnt(700, 34); ctx.fillText("आपकी रुचि की दिशाएँ", P, y); y += 50;
  r.rank.forEach(k => {
    ctx.font = fnt(500, 26); ctx.fillStyle = "#141A3A"; ctx.fillText(T[k].n, P, y);
    ctx.font = fnt(700, 26); ctx.textAlign = "right"; ctx.fillText(r.pct[k] + "%", W - P, y); ctx.textAlign = "left";
    rrect(ctx, P, y + 14, IW, 22, 11); ctx.fillStyle = "#EEF1FF"; ctx.fill();
    if (r.pct[k] > 0) { rrect(ctx, P, y + 14, Math.max(22, IW * r.pct[k] / 100), 22, 11); ctx.fillStyle = T[k].c; ctx.fill(); }
    y += 84;
  });
  // thinking style
  ctx.font = fnt(600, 26); ctx.fillStyle = "#141A3A";
  y = wrap(ctx, "सोचने का तरीका: " + r.styles.map(k => STYLE[k]).join("; "), P, y + 6, IW, 38) + 24;
  // courses for top 2
  [top, sec].forEach((k, idx) => {
    const y0 = y;
    ctx.fillStyle = T[k].c; ctx.font = fnt(600, 24);
    ctx.fillText(idx === 0 ? "सबसे अच्छी दिशा" : "दूसरी दिशा", P + 28, y + 6); y += 48;
    ctx.fillStyle = "#141A3A"; ctx.font = fnt(700, 32); y = wrap(ctx, T[k].n + " (" + r.pct[k] + "%)", P + 28, y, IW - 28, 42) + 6;
    coursesFor(k, r.f).slice(0, idx === 0 ? 3 : 2).forEach(({ c, w }) => {
      ctx.font = fnt(600, 25); ctx.fillStyle = "#141A3A";
      y = wrap(ctx, (w.length ? "• " : "✓ ") + c.n + "  (" + c.d + ")", P + 28, y, IW - 28, 36);
      ctx.font = fnt(400, 22); ctx.fillStyle = w.length ? "#B5530A" : "#555B7A";
      y = wrap(ctx, w.length ? "ध्यान दें: " + w[0] : c.note, P + 52, y, IW - 52, 32) + 6;
    });
    ctx.fillStyle = T[k].c; ctx.fillRect(P, y0 - 22, 8, y - y0 + 10);
    y += 34;
  });
  // strengths + improve
  ctx.fillStyle = "#141A3A"; ctx.font = fnt(700, 32); ctx.fillText("आपकी ताक़त", P, y); y += 46;
  ctx.font = fnt(400, 24);
  strengths(r).slice(2).forEach(t => { ctx.fillStyle = "#1E9E73"; ctx.fillText("✓", P, y); ctx.fillStyle = "#141A3A"; y = wrap(ctx, t, P + 34, y, IW - 34, 34) + 4; });
  y += 18;
  ctx.font = fnt(700, 32); ctx.fillStyle = "#141A3A"; ctx.fillText("जिस पर काम करें", P, y); y += 46;
  ctx.font = fnt(400, 24);
  improve(r).forEach(t => { ctx.fillStyle = "#FF6FA5"; ctx.fillText("→", P, y); ctx.fillStyle = "#141A3A"; y = wrap(ctx, t, P + 34, y, IW - 34, 34) + 4; });
  y += 18;
  // tips
  ctx.font = fnt(700, 32); ctx.fillStyle = "#141A3A"; ctx.fillText("सलाह", P, y); y += 46;
  tips(r).forEach((t, i) => {
    ctx.font = fnt(700, 24); ctx.fillStyle = "#3A5BFF"; ctx.fillText((i + 1) + ".", P, y);
    ctx.font = fnt(400, 24); ctx.fillStyle = "#141A3A"; y = wrap(ctx, t, P + 34, y, IW - 34, 34) + 8;
  });
  // footer
  y += 16;
  const fy = y;
  ctx.font = fnt(400, 22);
  const tmpY = wrap({ measureText: s => ctx.measureText(s), fillText: () => {} }, "यह रिपोर्ट एक शुरुआती दिशा है, अंतिम फ़ैसला नहीं। इसे परिवार और किसी भरोसेमंद शिक्षक के साथ बैठकर पढ़ें।", P + 24, fy + 46, IW - 48, 32);
  rrect(ctx, P, fy, IW, tmpY - fy + 4, 16); ctx.fillStyle = "#FFF6DD"; ctx.fill();
  ctx.fillStyle = "#555B7A";
  y = wrap(ctx, "यह रिपोर्ट एक शुरुआती दिशा है, अंतिम फ़ैसला नहीं। इसे परिवार और किसी भरोसेमंद शिक्षक के साथ बैठकर पढ़ें।", P + 24, fy + 46, IW - 48, 32) + 30;
  ctx.font = fnt(600, 22); ctx.fillStyle = "#3A5BFF"; ctx.fillText("Super Learner Academy · superlearneracademy.in", P, y + 10);
  return y + 50;
}

async function makeCard(r) {
  try {
    await Promise.all([document.fonts.load(fnt(700, 40), "हिंदी"), document.fonts.load(fnt(400, 24), "हिंदी"), document.fonts.load(fnt(600, 24), "हिंदी")]);
  } catch (e) { /* system font fallback */ }
  const probe = document.createElement("canvas"); probe.width = 1080; probe.height = 4000;
  const H = drawCard(probe.getContext("2d"), r);
  const c = document.createElement("canvas"); c.width = 1080; c.height = Math.ceil(H);
  drawCard(c.getContext("2d"), r);
  return c;
}
async function downloadPng() {
  if (!last) return;
  const btn = $("pngBtn"), old = btn.textContent;
  btn.disabled = true; btn.textContent = "बन रही है…";
  try {
    const c = await makeCard(last);
    const safe = (name || "Student").replace(/[^\wऀ-ॿ]+/g, "_");
    const a = document.createElement("a");
    a.download = "Career_Report_" + safe + ".png";
    a.href = c.toDataURL("image/png");
    document.body.appendChild(a); a.click(); a.remove();
  } finally { btn.disabled = false; btn.textContent = old; }
}

/* ---------- wiring ---------- */
$("startBtn").onclick = () => { name = $("name").value.trim(); save(); show("quiz"); renderQ(); };
$("backBtn").onclick = () => { if (cur > 0) { cur--; save(); renderQ(); } };
$("nextBtn").onclick = next;
$("pngBtn").onclick = downloadPng;
$("printBtn").onclick = () => window.print();
$("againBtn").onclick = () => { ans = new Array(Q.length).fill(null); cur = 0; save(); show("start"); };

load();
$("name").value = name;
if (ans.some(a => a !== null) && ans.every(a => a !== null)) { /* finished earlier: show the start page, the report is one click away */ }
else if (ans.some(a => a !== null)) { $("startBtn").textContent = "जहाँ छोड़ा था, वहीं से शुरू करें →"; }

// QA hooks: ?demo=1 fills sample answers and opens the report; ?demo=card shows the PNG card on the page.
(function () {
  const m = /[?&]demo=([^&]+)/.exec(location.search);
  if (!m) return;
  ans = [3, 2, 3, 0, 1, 2, 2, 3, 3, 3, 0, 0, 1, 0, 1, 2, 2, 1, 1, 1];
  name = "राहुल कुमार";
  showResult();
  if (m[1] === "card") makeCard(last).then(c => { const img = $("cardPreview"); img.src = c.toDataURL("image/png"); img.hidden = false; });
})();
