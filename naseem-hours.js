// سطر الحالة في الهيدر. بنحسب بتوقيت القاهرة مش بتوقيت جهاز الزائر،
// لأن نص الزوار بيفتحوا الصفحة من بره مصر.
(function () {
  var OPEN_HOUR = 9;
  var CLOSE_HOUR = 19;
  var text = document.querySelector("[data-hours-text]");
  if (!text) return;

  function cairoTime() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      hour12: false
    }).formatToParts(new Date());

    var out = {};
    parts.forEach(function (part) {
      out[part.type] = part.value;
    });
    return { hour: Number(out.hour), weekday: out.weekday };
  }

  function paint() {
    var now = cairoTime();
    var isFriday = now.weekday === "Fri";
    var isOpen = !isFriday && now.hour >= OPEN_HOUR && now.hour < CLOSE_HOUR;

    document.body.dataset.open = isOpen ? "yes" : "no";

    if (isFriday) {
      text.textContent = "الجمعة طوارئ بس · ابعته على واتساب";
    } else if (isOpen) {
      text.textContent = "مفتوح دلوقتي · بنرد لحد ٧ بالليل";
    } else {
      text.textContent = "مقفول دلوقتي · بنرد ٩ الصبح";
    }
  }

  paint();
  // الحالة بتتغير كل دقيقة، مش كل ثانية
  setInterval(paint, 60000);
})();
