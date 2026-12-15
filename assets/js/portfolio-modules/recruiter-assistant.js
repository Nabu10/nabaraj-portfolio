/* Recruiter-facing prompts and navigation for the portfolio-grounded assistant. */
(function () {
  "use strict";

  function init() {
    var section = document.getElementById("ai");
    if (!section || section.dataset.recruiterEnhanced === "true") return;
    section.dataset.recruiterEnhanced = "true";

    var style = document.createElement("style");
    style.textContent = `
      #ai .recruiter-assistant-proof{display:flex;align-items:center;gap:9px;margin:0 0 14px;color:#9bb5d5;font-size:11px}
      #ai .recruiter-assistant-proof:before{content:"";width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 0 4px rgba(52,211,153,.1)}
      #ai .recruiter-quick-label{margin:20px 0 9px;color:#8398b8;font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase}
      #ai .recruiter-links{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
      #ai .recruiter-links a{display:inline-flex;align-items:center;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px;color:#b9cce8;text-decoration:none;font-size:11px;transition:border-color .18s ease,background .18s ease}
      #ai .recruiter-links a:hover{border-color:rgba(96,165,250,.55);background:rgba(37,99,235,.09)}
      #ai .recruiter-assistant-note{margin:12px 0 0;color:#778aa7;font-size:10px;line-height:1.6}
      #chat-status[data-assistant-mode="grounded"]{color:#72d7b4}
      @media(max-width:700px){#ai .recruiter-links{gap:6px}}
    `;
    document.head.appendChild(style);

    var copy = section.querySelector(".ai-showcase-copy");
    var prompts = section.querySelector(".ai-questions");
    if (!copy || !prompts) return;

    var proof = document.createElement("p");
    proof.className = "recruiter-assistant-proof";
    proof.textContent = "Portfolio-grounded answers · experience, case studies, and projects";
    copy.insertBefore(proof, copy.querySelector("h2") || copy.firstChild);

    var quickLabel = document.createElement("p");
    quickLabel.className = "recruiter-quick-label";
    quickLabel.textContent = "Recruiter quick questions";
    prompts.before(quickLabel);

    var questions = [
      ["Summarize Nabaraj's experience for a Senior Java role","Give me a concise recruiter summary of Nabaraj's Senior Java and backend engineering experience. Use only the portfolio facts."],
      ["What did he deliver at Wells Fargo?","Summarize Nabaraj's documented Wells Fargo responsibilities, scale context, Kafka work, release tools, and testing."],
      ["Explain his Visa and CE 3.0 experience","Explain Nabaraj's Visa Verifi and Compelling Evidence 3.0 experience, Java modernization, and service integration."],
      ["How does he approach Kafka reliability?","Explain Nabaraj's Kafka publishing experience and the reliability trade-offs he considers. Separate documented experience from general design considerations."],
      ["Walk me through TradingWise","Walk me through TradingWise's actual architecture, product capabilities, Java calculation approach, AI guardrails, and testing."],
      ["What are his system-design strengths?","Based on the documented experience, summarize Nabaraj's system-design strengths and distinguish proven experience from topics that are not verified."]
    ];

    questions.forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ai-question recruiter-question";
      button.textContent = item[0];
      button.dataset.question = item[1];
      prompts.appendChild(button);
    });

    prompts.querySelectorAll(".recruiter-question").forEach(function (button) {
      button.addEventListener("click", function () {
        var input = document.getElementById("user-input");
        var chat = document.getElementById("chat-container");
        if (input) input.value = button.dataset.question || "";
        if (chat) chat.style.display = "flex";
        if (input) input.focus({ preventScroll: true });
      });
    });

    var links = document.createElement("nav");
    links.className = "recruiter-links";
    links.setAttribute("aria-label", "Explore portfolio evidence");
    links.innerHTML = [
      '<a href="#experience">Experience</a>',
      '<a href="#architecture">Wells Fargo &amp; Visa</a>',
      '<a href="#production-stories">Engineering stories</a>',
      '<a href="#projects">Projects</a>',
      '<a href="#resume">Resume</a>',
      '<a href="#contact">Contact</a>'
    ].join("");
    prompts.after(links);

    var note = document.createElement("p");
    note.className = "recruiter-assistant-note";
    note.textContent = "Answers are limited to approved portfolio facts. For exact dates, scope, and credentials, use the downloadable resume. Missing details are not guessed.";
    links.after(note);

    var status = document.getElementById("chat-status");
    if (status) status.dataset.assistantMode = "grounded";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
