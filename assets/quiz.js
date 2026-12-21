// Composant quiz réutilisable.
// Balisage attendu :
// <div class="q" data-answer="b" data-why-ok="..." data-why-ko="...">
//   <p class="prompt">Question</p>
//   <button data-k="a">…</button> <button data-k="b">…</button> …
//   <p class="fb" aria-live="polite"></p>
// </div>
(function () {
  document.querySelectorAll(".q").forEach(function (q) {
    var fb = q.querySelector(".fb");
    q.querySelectorAll("button[data-k]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        q.querySelectorAll("button[data-k]").forEach(function (b) { b.classList.remove("right", "wrong"); });
        var ok = btn.dataset.k === q.dataset.answer;
        btn.classList.add(ok ? "right" : "wrong");
        fb.className = "fb " + (ok ? "ok" : "ko");
        fb.textContent = ok ? q.dataset.whyOk : q.dataset.whyKo;
      });
    });
  });
})();
