const data = {
  numbers: [
    ["zero","صفر"],["uno","واحد"],["due","اتنين"],["tre","تلاتة"],["quattro","أربعة"],
    ["cinque","خمسة"],["sei","ستة"],["sette","سبعة"],["otto","تمانية"],["nove","تسعة"],
    ["dieci","عشرة"],["undici","أحداشر"],["dodici","اتناشر"],["tredici","تلاتاشر"],
    ["quattordici","أربعتاشر"],["quindici","خمستاشر"],["sedici","ستاشر"],
    ["diciassette","سبعتاشر"],["diciotto","تمنتاشر"],["diciannove","تسعتاشر"],
    ["venti","عشرين"],["trenta","تلاتين"],["quaranta","أربعين"],["cinquanta","خمسين"],
    ["sessanta","ستين"],["settanta","سبعين"],["ottanta","تمانين"],["novanta","تسعين"],
    ["cento","مية"],["mille","ألف"]
  ],
  greetings: [
    ["ciao","أهلًا / مع السلامة"],["buongiorno","صباح الخير"],["buon pomeriggio","طاب يومك"],
    ["buonasera","مساء الخير"],["buonanotte","تصبح على خير"],["arrivederci","إلى اللقاء"],
    ["a presto","أشوفك قريب"],["come stai?","عامل إيه؟"],["sto bene","أنا كويس"],
    ["molto bene","كويس جدًا"],["così così","نص نص"],["piacere","تشرفت"],
    ["benvenuto","أهلًا بيك"],["a domani","لبكرة"],["buon viaggio","رحلة سعيدة"]
  ],
  daily: [
    ["sì","أيوه"],["no","لا"],["grazie","شكرًا"],["prego","العفو / اتفضل"],["per favore","من فضلك"],
    ["scusa","آسف"],["acqua","مية"],["pane","عيش"],["latte","لبن"],["caffè","قهوة"],
    ["casa","بيت"],["scuola","مدرسة"],["amico","صاحب"],["famiglia","عيلة"],["mamma","ماما"],
    ["papà","بابا"],["bambino","طفل"],["cane","كلب"],["gatto","قطة"],["libro","كتاب"],
    ["oggi","النهارده"],["domani","بكرة"],["ieri","إمبارح"],["bello","حلو"],["grande","كبير"],
    ["piccolo","صغير"],["amore","حب"],["mangiare","ياكل"],["bere","يشرب"],["dormire","ينام"]
  ],
  phrases: [
    ["mi chiamo Yassin","اسمي ياسين"],["come ti chiami?","اسمك إيه؟"],["parli inglese?","بتتكلم إنجليزي؟"],
    ["non capisco","مش فاهم"],["parla piano, per favore","اتكلم ببطء من فضلك"],
    ["dov'è il bagno?","فين الحمام؟"],["quanto costa?","بكام؟"],["ho fame","أنا جعان"],
    ["ho sete","أنا عطشان"],["voglio un caffè","عايز قهوة"],["il conto, per favore","الحساب من فضلك"],
    ["aiuto!","الحقوني!"],["ti voglio bene","بحبك (حب أخوي)"],["ti amo","بحبك"],
    ["buon appetito","بالهنا والشفا"],["a che ora?","الساعة كام؟"],["non lo so","معرفش"],
    ["sono egiziano","أنا مصري"],["studio italiano","أنا بدرس إيطالي"],["molto piacere","تشرفت جدًا"]
  ]
};

function speak(t) {
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "it-IT";
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function fill(id) {
  const box = document.getElementById(id);
  data[id].forEach(([it, ar]) => {
    const d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `<b>🔊 ${it}</b><span>${ar}</span>`;
    d.onclick = () => speak(it);
    box.appendChild(d);
  });
}
["numbers","greetings","daily","phrases"].forEach(fill);

function quiz() {
  const all = [].concat(...Object.values(data));
  const q = all[Math.floor(Math.random() * all.length)];
  current = q;
  const wrong = all.filter(x => x !== q).sort(() => Math.random() - 0.5).slice(0, 3);
  const opts = [q, ...wrong].sort(() => Math.random() - 0.5);
  const box = document.getElementById("quiz");
  box.innerHTML = `<h2>إيه معنى: ${q[0]} ؟</h2>`;
  speak(q[0]);
  opts.forEach(o => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = o[1];
    b.onclick = () => {
      
      b.textContent = o === q ? "✅ صح" : "❌ غلط";
      if (o === q) setTimeout(quiz, 10000);
    };
    box.appendChild(b);
  });
}

document.querySelectorAll("#menu button").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".sec").forEach(s => s.classList.remove("show"));
    document.querySelectorAll("#menu button").forEach(x => x.classList.remove("active"));
    document.getElementById(btn.dataset.sec).classList.add("show");
    btn.classList.add("active");
    if (btn.dataset.sec === "quiz") quiz();
  };
});
document.querySelector("#menu button").click();
let current = null;
const chick = document.getElementById("chick");
const bubble = document.getElementById("bubble");

function moveChick() {
  chick.style.left = Math.random() * (innerWidth - 70) + "px";
  chick.style.top = Math.random() * (innerHeight - 120) + 40 + "px";
}
setInterval(moveChick, 3980);
moveChick();

function hop() {
  chick.classList.remove("hop");
  void chick.offsetWidth;
  chick.classList.add("hop");
}
function say(
  txt) {
  bubble.textContent = txt;
  const r = chick.getBoundingClientRect();
  bubble.style.left = Math.max(5, Math.min(innerWidth - 230, r.left - 60)) + "px";
  bubble.style.top = Math.max(5, r.top - 60) + "px";
  bubble.style.display = "block";
  setTimeout(() => bubble.style.display = "none", 6000);
}
chick.onclick = () => {
  hop();
  const inQuiz = document.getElementById("quiz").classList.contains("show");
  if (inQuiz && current) say("💡 الإجابة بتبدأ بـ: " + current[1][0]);
  else say("💡 دوس على أي كلمة تسمع نطقها");
};
