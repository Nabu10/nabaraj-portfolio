/* Engineering notebook module — links to practical, generalized technical notes. */
(function () {
  "use strict";

  function init() {
    if (document.getElementById("engineering-notebook")) return;
    var anchor = document.getElementById("production-stories")
      || document.getElementById("architecture")
      || document.getElementById("projects");
    if (!anchor) return;

    if (!document.getElementById("engineering-notebook-style")) {
      var style = document.createElement("style");
      style.id = "engineering-notebook-style";
      style.textContent = [
        "#engineering-notebook .notebook-intro{max-width:820px}",
        "#engineering-notebook .notebook-intro h2{font-size:clamp(30px,4vw,42px);letter-spacing:-1px;line-height:1.14}",
        "#engineering-notebook .notebook-intro p{max-width:740px;color:#aebbd2;line-height:1.8}",
        "#engineering-notebook .notebook-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin-top:25px}",
        "#engineering-notebook .notebook-card{display:flex;flex-direction:column;min-width:0;padding:20px;border:1px solid rgba(255,255,255,.11);border-radius:15px;background:linear-gradient(145deg,rgba(255,255,255,.045),rgba(255,255,255,.012));text-decoration:none;transition:transform .18s ease,border-color .18s ease}",
        "#engineering-notebook .notebook-card:hover{transform:translateY(-2px);border-color:rgba(145,180,235,.45)}",
        "#engineering-notebook .notebook-card:focus-visible{outline:2px solid #9bb8e8;outline-offset:3px}",
        "#engineering-notebook .notebook-card .notebook-label{font:700 9px ui-monospace,monospace;letter-spacing:1.2px;color:#8faedc}",
        "#engineering-notebook .notebook-card h3{font-size:16px;line-height:1.35;color:#edf3fc;margin:13px 0 8px}",
        "#engineering-notebook .notebook-card p{font-size:11px;line-height:1.7;color:#9eafc7;margin:0}",
        "#engineering-notebook .notebook-card span:last-child{margin-top:auto;padding-top:16px;color:#9bb8e8;font-size:11px}",
        "#engineering-notebook .notebook-note{margin-top:14px;color:#7486a3;font-size:10px;line-height:1.6}",
        "@media(max-width:850px){#engineering-notebook .notebook-grid{grid-template-columns:1fr}}"
      ].join("");
      document.head.appendChild(style);
    }

    var section = document.createElement("section");
    section.id = "engineering-notebook";
    section.className = "section reveal";
    section.innerHTML = [
      '<div class="notebook-intro">',
      '<p class="section-kicker">ENGINEERING NOTEBOOK</p>',
      '<h2>Ideas, patterns, and lessons from building software.</h2>',
      '<p>Practical notes on distributed systems, JVM modernization, and resilient service design. These articles explain general engineering patterns; examples are illustrative and do not disclose employer-specific implementation details.</p>',
      '</div>',
      '<div class="notebook-grid">',
      '<a class="notebook-card" href="engineering-notebook/kafka-consumer-reliability.html"><span class="notebook-label">DISTRIBUTED SYSTEMS · 8 MIN</span><h3>Designing reliable Kafka consumers</h3><p>Delivery semantics, idempotency, retries, ordering, and the signals that reveal consumer trouble.</p><span>Read engineering note →</span></a>',
      '<a class="notebook-card" href="engineering-notebook/java-modernization.html"><span class="notebook-label">JAVA · PLATFORM · 7 MIN</span><h3>Modernizing Java services safely</h3><p>A release-minded checklist for dependency compatibility, runtime behavior, test strategy, and operating-system changes.</p><span>Read engineering note →</span></a>',
      '<a class="notebook-card" href="engineering-notebook/saga-pattern.html"><span class="notebook-label">MICROSERVICES · 9 MIN</span><h3>Distributed transactions with the Saga pattern</h3><p>Orchestration, choreography, compensation, idempotency, and the operational cost of a long-running workflow.</p><span>Read engineering note →</span></a>',
      '</div>',
      '<p class="notebook-note">Technical notes are educational. Employer references describe broad experience only; diagrams and examples are generic.</p>'
    ].join("");

    anchor.after(section);
    if (section.getBoundingClientRect().top < window.innerHeight - 120) section.classList.add("active");

    var nav = document.querySelector(".nav-links");
    if (nav && !nav.querySelector('a[href="#engineering-notebook"]')) {
      var item = document.createElement("li");
      item.innerHTML = '<a href="#engineering-notebook">Notebook</a>';
      var experience = nav.querySelector('a[href="#experience"]');
      if (experience && experience.parentElement) experience.parentElement.after(item);
      else nav.appendChild(item);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
