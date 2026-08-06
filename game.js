document.getElementById("submitBtn").addEventListener("click", function () {
  let score = 0;
  let total = 5;
  let allAnswered = true;

  for (let i = 1; i <= total; i++) {
    const answer = document.querySelector('input[name="q' + i + '"]:checked');
    if (!answer) {
      allAnswered = false;
      break;
    }
    if (answer.value === "1") {
      score++;
    }
  }

  // მიმდინარე ენის მიხედვით ვირჩევთ სწორ ტექსტს (lang.js-იდან)
  // Pick the correct text for the currently active language (from lang.js)
  const lang = typeof window.getSiteLang === "function" ? window.getSiteLang() : "ka";
  const t = (window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS.game) || {};
  const pick = function (entry, fallback) {
    if (!entry) return fallback;
    return lang === "en" ? entry.en : entry.ka;
  };

  if (!allAnswered) {
    document.getElementById("result").innerText = pick(t.needAllAnswers, "გთხოვთ უპასუხეთ ყველა კითხვას.");
    document.getElementById("scoreBar").style.width = "0%";
    return;
  }

  let resultText = "";
  if (score === 5) {
    resultText = pick(t.resultPerfect, "შენ ნამდვილი რევოლუციის მცოდნე ხარ! 🔥");
  } else if (score >= 3) {
    resultText = pick(t.resultGood, "კარგი შედეგია! 💡 ცოტაც და სრულყოფილად გეცოდინება.");
  } else {
    resultText = pick(t.resultLow, "დაიწყე თავიდან — ჯერ კიდევ ბევრია სასწავლი! 📚");
  }

  const scoreLabel = pick(t.scorePrefix, "შენი ქულა");
  document.getElementById("result").innerText = `${scoreLabel}: ${score}/5\n${resultText}`;
  document.getElementById("scoreBar").style.width = `${(score / total) * 100}%`;
});
