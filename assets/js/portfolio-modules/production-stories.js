/* Production engineering stories — experience-based, employer-safe examples. */
(function () {
  "use strict";

  function init() {
    if (document.getElementById("production-stories")) return;
    var architecture = document.getElementById("architecture");
    if (!architecture) return;

    if (!document.getElementById("production-stories-style")) {
      var style = document.createElement("style");
      style.id = "production-stories-style";
      style.textContent = `
    #production-stories .production-heading{max-width:850px}
    #production-stories .production-heading h2{font-size:clamp(29px,4vw,42px);letter-spacing:-1px;line-height:1.14}
    #production-stories .production-lead{max-width:760px;color:var(--muted,#aebbd2);line-height:1.8}
    #production-stories .production-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:24px 0}
    #production-stories .production-metrics>div{display:flex;flex-direction:column;gap:5px;padding:18px 20px;border:1px solid rgba(255,255,255,.11);border-radius:14px;background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018))}
    #production-stories .production-metrics strong{font-size:clamp(25px,3vw,34px);letter-spacing:-.8px;color:#edf4ff}
    #production-stories .production-metrics span{font-size:11px;color:#92a3bd;letter-spacing:.3px}
    #production-stories .production-stories-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    #production-stories .production-story{min-width:0;padding:22px;border:1px solid rgba(255,255,255,.11);border-radius:17px;background:linear-gradient(150deg,rgba(255,255,255,.045),rgba(255,255,255,.015))}
    #production-stories .production-story-blue{border-top:2px solid rgba(96,165,250,.7)}
    #production-stories .production-story-violet{border-top:2px solid rgba(167,139,250,.7)}
    #production-stories .production-story-green{border-top:2px solid rgba(52,211,153,.7)}
    #production-stories .production-story-amber{border-top:2px solid rgba(251,191,36,.7)}
    #production-stories .production-story-top{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;color:#8ca3c5;font-size:9px;font-weight:700;letter-spacing:1.15px}
    #production-stories .production-chip{padding:5px 8px;border:1px solid rgba(255,255,255,.12);border-radius:999px;color:#c4d3e9;font-size:10px;letter-spacing:.2px;font-weight:500}
    #production-stories .production-story h3{margin:17px 0 9px;color:#edf4ff;font-size:19px;line-height:1.3;letter-spacing:-.3px}
    #production-stories .production-summary{min-height:68px;color:#aebed5;font-size:12px;line-height:1.7}
    #production-stories .production-proof{display:flex;flex-direction:column;gap:5px;margin:15px 0;padding:13px;border-radius:11px;background:rgba(3,10,22,.42);border:1px solid rgba(255,255,255,.07)}
    #production-stories .production-proof span{color:#8295b3;font-size:9px;text-transform:uppercase;letter-spacing:1.2px}
    #production-stories .production-proof strong{color:#dfeaff;font-size:13px}
    #production-stories .production-story details{border-top:1px solid rgba(255,255,255,.09);margin-top:14px;padding-top:13px}
    #production-stories .production-story summary{color:#bcd1f3;font-size:12px;font-weight:600;cursor:pointer;list-style:none}
    #production-stories .production-story summary::-webkit-details-marker{display:none}
    #production-stories .production-story summary:after{content:"＋";float:right;color:#8db8f5;font-size:15px}
    #production-stories .production-story details[open] summary:after{content:"−"}
    #production-stories .production-detail{padding-top:8px}
    #production-stories .production-detail p{margin:9px 0;color:#a9bad2;font-size:11px;line-height:1.7}
    #production-stories .production-detail p strong{color:#e2ebfb}
    #production-stories .production-detail .production-boundary{padding:10px;border-left:2px solid rgba(96,165,250,.45);background:rgba(59,130,246,.06);color:#899bb7;font-size:10px}
    #production-stories .production-footnote{margin:14px 0 0;color:#7486a3;font-size:10px;line-height:1.6;text-align:right}
    #production-stories summary:focus-visible{outline:2px solid #8bb7ff;outline-offset:4px;border-radius:3px}
    @media(max-width:760px){#production-stories .production-stories-grid{grid-template-columns:1fr}#production-stories .production-metrics{grid-template-columns:1fr}#production-stories .production-summary{min-height:0}}
`;
      document.head.appendChild(style);
    }

    var section = document.createElement("section");
    section.id = "production-stories";
    section.className = "section reveal";
    section.innerHTML = `
      <div class="production-heading">
        <p class="section-kicker">PRODUCTION ENGINEERING</p>
        <h2>How I work through real engineering challenges.</h2>
        <p class="production-lead">Experience from large-scale financial-services environments, translated into the engineering decisions behind reliable systems. Employer-specific architecture and data remain generalized.</p>
      </div>
      <div class="production-metrics" aria-label="Experience highlights">
        <div><strong>150M+</strong><span>entity-scale platform context</span></div>
        <div><strong>600+ KB/s</strong><span>reported Kafka publishing throughput</span></div>
        <div><strong>80%+</strong><span>automated test coverage</span></div>
      </div>
      <div class="production-stories-grid">
        <article class="production-story production-story-blue">
          <div class="production-story-top"><span>01 / DISTRIBUTED SYSTEMS</span><span class="production-chip">Wells Fargo</span></div>
          <h3>Kafka publishing in entity-risk workflows</h3>
          <p class="production-summary">Worked across real-time API paths, Kafka publishing, and batch processing in an enterprise entity-risk platform with a 150M+ entity context.</p>
          <div class="production-proof"><span>Experience context</span><strong>600+ KB/s reported publishing throughput</strong></div>
          <details><summary>How I think about the engineering trade-offs</summary><div class="production-detail">
            <p><strong>Delivery guarantees:</strong> distinguish at-most-once, at-least-once, and effectively-once business behavior. Make downstream handlers safe against duplicate delivery when the workflow requires it.</p>
            <p><strong>Throughput vs. ordering:</strong> choose partition keys around the business entity whose events must remain ordered; tune batching and concurrency without losing that contract.</p>
            <p><strong>Failure handling:</strong> make retry behavior bounded and observable, separate poison messages from transient failures, and track lag and processing latency.</p>
            <p class="production-boundary">These are the design considerations I use to reason about Kafka reliability; they are not a claim that every pattern was implemented in this specific employer system.</p>
          </div></details>
        </article>
        <article class="production-story production-story-violet">
          <div class="production-story-top"><span>02 / PLATFORM MODERNIZATION</span><span class="production-chip">Visa</span></div>
          <h3>Modernizing Java and server platforms</h3>
          <p class="production-summary">Contributed to a Java 11-to-17 modernization and RHEL 8 server upgrade while supporting payment-dispute services.</p>
          <div class="production-proof"><span>Technology evolution</span><strong>Java 11 → 17 · RHEL 8</strong></div>
          <details><summary>How I approach a safe modernization</summary><div class="production-detail">
            <p><strong>Compatibility first:</strong> inventory frameworks, dependencies, build plugins, JVM flags, runtime libraries, and OS-level packages before changing the runtime.</p>
            <p><strong>Prove behavior:</strong> run unit, integration, and regression tests around API contracts, serialization, database access, and messaging clients.</p>
            <p><strong>Release deliberately:</strong> deploy through controlled environments, compare logs and runtime metrics, and keep a rollback path for unexpected behavior.</p>
            <p class="production-boundary">The migration and server-upgrade experience are based on my Visa work. The checklist describes a generalized modernization approach, not a verbatim project runbook.</p>
          </div></details>
        </article>
        <article class="production-story production-story-green">
          <div class="production-story-top"><span>03 / QUALITY &amp; DELIVERY</span><span class="production-chip">Wells Fargo</span></div>
          <h3>Release confidence through automated checks</h3>
          <p class="production-summary">Worked with Harness, Liquibase, and Autosys release workflows, with automated test coverage above 80%.</p>
          <div class="production-proof"><span>Quality signal</span><strong>80%+ automated test coverage</strong></div>
          <details><summary>What I look for before a production release</summary><div class="production-detail">
            <p><strong>Code confidence:</strong> meaningful unit and integration coverage around business rules, API behavior, and failure paths—not just a coverage percentage.</p>
            <p><strong>Database safety:</strong> review Liquibase changes for forward compatibility, ordering, and recovery strategy, especially when application versions overlap during rollout.</p>
            <p><strong>Operational readiness:</strong> validate schedules and dependencies, confirm logs and alerts are actionable, and define post-deployment smoke checks.</p>
            <p class="production-boundary">The named tools and coverage figure reflect my experience context. The release checklist is a generalized engineering practice.</p>
          </div></details>
        </article>
        <article class="production-story production-story-amber">
          <div class="production-story-top"><span>04 / PERFORMANCE &amp; RELIABILITY</span><span class="production-chip">Engineering approach</span></div>
          <h3>Find the bottleneck before scaling</h3>
          <p class="production-summary">My performance work and technical focus span JVM behavior, thread pools, SQL access patterns, caching, and production observability.</p>
          <div class="production-proof"><span>Investigation sequence</span><strong>Measure → isolate → verify</strong></div>
          <details><summary>How I investigate a slow service</summary><div class="production-detail">
            <p><strong>Start with evidence:</strong> compare latency percentiles, throughput, error rates, saturation, and recent deployment changes.</p>
            <p><strong>Trace the path:</strong> inspect request spans, thread-pool queueing, downstream calls, database query plans, connection pools, and cache hit rates.</p>
            <p><strong>Validate the fix:</strong> load-test the suspected bottleneck, verify resource behavior under concurrency, and monitor the same indicators after release.</p>
            <p class="production-boundary">This card describes my engineering focus and problem-solving approach; it does not claim a specific percentage performance improvement.</p>
          </div></details>
        </article>
      </div>
      <p class="production-footnote">All examples are generalized for public display. Metrics describe experience context and should be interpreted with the scope stated above.</p>
    `;

    architecture.after(section);
    requestAnimationFrame(function () {
      if (section.getBoundingClientRect().top < window.innerHeight - 120) section.classList.add("active");
    });

    var nav = document.querySelector(".nav-links");
    if (nav && !nav.querySelector('a[href="#production-stories"]')) {
      var item = document.createElement("li");
      item.innerHTML = '<a href="#production-stories">Engineering</a>';
      var projects = nav.querySelector('a[href="#projects"]');
      if (projects && projects.parentElement) projects.parentElement.after(item);
      else nav.appendChild(item);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
