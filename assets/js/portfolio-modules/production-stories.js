/* Production engineering stories — experience-based, employer-safe examples. */
(function () {
  "use strict";

  function init() {
    if (document.getElementById("production-stories")) return;
    var architecture = document.getElementById("architecture");
    if (!architecture) return;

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
