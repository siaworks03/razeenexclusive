// Gentle fade-up for elements as they scroll into view
(function () {
  "use strict";

  if (!("IntersectionObserver" in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("waiting");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("waiting");
    observer.observe(el);
  });
})();

// Falling petals and a ripple where a button is tapped
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var box = document.querySelector(".petals");
  for (var i = 0; i < 18; i++) {
    var p = document.createElement("span");
    var size = 6 + Math.random() * 8;
    p.style.width = p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 7 + Math.random() * 8 + "s";
    p.style.animationDelay = -Math.random() * 12 + "s";
    box.appendChild(p);
  }

  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("pointerdown", function (e) {
      var rect = card.getBoundingClientRect();
      var r = document.createElement("span");
      r.className = "ripple";
      r.style.left = e.clientX - rect.left + "px";
      r.style.top = e.clientY - rect.top + "px";
      card.appendChild(r);
      r.addEventListener("animationend", function () { r.remove(); });
    });
  });
})();
