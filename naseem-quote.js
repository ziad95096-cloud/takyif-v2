// كل زرار واتساب بيبني الرسالة من data-wa، عشان العميل ميفضلش يكتب
// من الأول وهو مش عارف يبدأ بإيه. الرقم في مكان واحد هنا.
(function () {
  var PHONE = "201274550004";

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var message = link.getAttribute("data-wa") || "";
    link.href = "https://wa.me/" + PHONE + (message ? "?text=" + encodeURIComponent(message) : "");
    link.target = "_blank";
    link.rel = "noopener";
  });

  // TODO: لما الصفحة تبقى عليها حملات، نضيف باراميتر مصدر لكل زرار
  // عشان نعرف أي قسم هو اللي بيجيب طلبات فعلية.
})();
