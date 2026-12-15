document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement("style");
  style.textContent = `
    /* Portfolio enhancements: subtle editorial additions */
    .numbers-v2{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1)}
    .number-item{padding:28px 24px;position:relative}
    .number-item:not(:last-child){border-right:1px solid rgba(255,255,255,.1)}
    .number-value{font-size:clamp(34px,4vw,48px);font-weight:700;letter-spacing:-1.5px;color:#eef4ff;line-height:1;margin-bottom:9px}
    .number-label{font-size:12px;line-height:1.5;color:#8291ad;text-transform:uppercase;letter-spacing:1.5px}
    .number-note{margin-top:6px;font-size:12px;color:#aebbd2}

    .certificate-category{margin-top:34px}
    .certificate-category:first-child{margin-top:0}
    .certificate-category-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
    .certificate-category-title{margin:0;font-size:12px;letter-spacing:1.8px;text-transform:uppercase;color:#8fa9d4;font-weight:700}
    .certificate-category-line{height:1px;flex:1;background:rgba(255,255,255,.09)}
    .certificates-v2{display:block}
    .certificate-category-grid{display:grid;gap:16px}
    .certificate-category-grid .certificate-card{margin:0}

    .resume-view-link{display:inline-flex;align-items:center;gap:6px;color:#9fc1ff;text-decoration:none;font-size:13px;font-weight:500;margin-left:2px}
    .resume-view-link:hover{text-decoration:underline}

    .ai-showcase{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:44px;align-items:center}
    .ai-showcase-copy h2{margin-bottom:12px}
    .ai-showcase-copy p{max-width:680px;line-height:1.8;color:#aebbd2}
    .ai-label{margin:0 0 10px;color:#60a5fa;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase}
    .ai-questions{display:flex;flex-wrap:wrap;gap:9px}
    .ai-question{appearance:none;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.035);color:#cbd7ea;border-radius:999px;padding:9px 12px;font:inherit;font-size:12px;cursor:pointer;transition:border-color .2s ease,background .2s ease,transform .2s ease}
    .ai-question:hover{border-color:rgba(96,165,250,.4);background:rgba(37,99,235,.09);transform:translateY(-1px)}
    .ai-showcase-panel{border-left:1px solid rgba(255,255,255,.12);padding-left:30px}
    .ai-showcase-panel .ai-status{font-size:11px;color:#7f91b0;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:12px}
    .ai-showcase-panel blockquote{margin:0;padding:0;color:#e3ebf9;font-size:17px;line-height:1.7}
    .ai-open{margin-top:20px}

    @media(max-width:800px){
      .numbers-v2{grid-template-columns:1fr}
      .number-item:not(:last-child){border-right:0;border-bottom:1px solid rgba(255,255,255,.1)}
      .ai-showcase{grid-template-columns:1fr;gap:28px}
      .ai-showcase-panel{border-left:0;border-top:1px solid rgba(255,255,255,.12);padding:24px 0 0}
    }
  `;
  document.head.appendChild(style);

  function activateIfVisible(section) {
    if (section && section.getBoundingClientRect().top < window.innerHeight - 120) section.classList.add("active");
  }

  function insertNumbersSection() {
    if (document.getElementById("numbers")) return;
    const about = document.getElementById("about");
    if (!about) return;

    const section = document.createElement("section");
    section.id = "numbers";
    section.className = "section reveal";
    section.innerHTML = `
      <div class="section-head">
        <p class="eyebrow">AT A GLANCE</p>
        <h2>A few numbers.</h2>
        <p class="muted">Simple numbers that give a little context without turning the portfolio into a dashboard.</p>
      </div>
      <div class="numbers-v2" aria-label="Portfolio highlights">
        <div class="number-item"><div class="number-value">8+</div><div class="number-label">Years Experience</div><div class="number-note">Software engineering</div></div>
        <div class="number-item"><div class="number-value">3</div><div class="number-label">Companies</div><div class="number-note">Wells Fargo · Visa · Ondas Networks</div></div>
        <div class="number-item"><div class="number-value">25+</div><div class="number-label">Technologies</div><div class="number-note">Across backend, cloud, data, frontend, and AI</div></div>
      </div>`;
    about.parentNode.insertBefore(section, about.nextSibling);
    activateIfVisible(section);
  }

  function organizeCertificates() {
    const section = document.getElementById("certificates");
    if (!section || section.dataset.organized === "true") return;
    const grid = section.querySelector(".certificates-v2");
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll(".certificate-card"));
    if (!cards.length) return;

    // Keep this section focused on engineering credentials.
    const visibleCards = cards.filter(card =>
      !/Business Analytics with Excel|California Income Tax Course/i.test(card.textContent)
    );
    const professional = visibleCards.filter(card => card.textContent.includes("PROFESSIONAL LEARNING"));
    const achievements = visibleCards.filter(card => card.textContent.includes("PERSONAL ACHIEVEMENT"));
    const featuredOrder = [
      "Agents and Workflows", "Claude Code in Action", "Introduction to Subagents",
      "Generative AI Fundamentals", "Docker Training", "Java (Basic)",
      "Introduction to Cloud Infrastructure", "Python 101 for Data Science",
      "What Is Generative AI"
    ];
    professional.sort((a, b) => {
      const rank = card => {
        const title = card.querySelector("h3")?.textContent || "";
        const index = featuredOrder.findIndex(item => title.includes(item));
        return index === -1 ? featuredOrder.length : index;
      };
      return rank(a) - rank(b);
    });

    grid.innerHTML = "";

    const addCategory = (title, items) => {
      if (!items.length) return;
      const wrapper = document.createElement("div");
      wrapper.className = "certificate-category";
      wrapper.innerHTML = `<div class="certificate-category-head"><h3 class="certificate-category-title">${title}</h3><span class="certificate-category-line"></span></div><div class="certificate-category-grid"></div>`;
      const categoryGrid = wrapper.querySelector(".certificate-category-grid");
      items.forEach(card => categoryGrid.appendChild(card));
      grid.appendChild(wrapper);
    };

    addCategory("Featured technical credentials", professional);
    addCategory("Personal achievements", achievements);
    section.querySelectorAll(".beyond-tech .certificate-card").forEach(card => {
      if (/California Income Tax Course/i.test(card.textContent)) card.remove();
    });
    section.dataset.organized = "true";
    activateIfVisible(section);
  }

  function addResumeViewLinks() {
    document.querySelectorAll('a[href="resume.pdf"]').forEach(link => {
      if (link.dataset.resumeEnhanced === "true") return;
      link.dataset.resumeEnhanced = "true";
      if (link.textContent.trim().toLowerCase() === "resume") link.textContent = "Resume ↗";
    });

    const contact = document.getElementById("contact");
    const contactBox = contact?.querySelector(".contact-box");
    if (contactBox && !contactBox.querySelector(".resume-view-link")) {
      const link = document.createElement("a");
      link.className = "resume-view-link";
      link.href = "resume.pdf";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "View Resume ↗";
      contactBox.appendChild(link);
    }
  }

  function insertAIShowcase() {
    if (document.getElementById("ai")) return;
    const contact = document.getElementById("contact");
    if (!contact) return;

    const section = document.createElement("section");
    section.id = "ai";
    section.className = "section reveal";
    section.innerHTML = `
      <div class="ai-showcase">
        <div class="ai-showcase-copy">
          <p class="ai-label">ASK NABARAJ'S AI</p>
          <h2>A portfolio that can answer back.</h2>
          <p>Ask about my experience, technologies, projects, or the things I'm currently building. The assistant is designed to make exploring this portfolio feel more like a conversation.</p>
          <div class="ai-questions" aria-label="Suggested questions">
            <button class="ai-question" type="button" data-question="What technologies does Nabaraj specialize in?">What technologies does Nabaraj specialize in?</button>
            <button class="ai-question" type="button" data-question="Tell me about Nabaraj's Visa experience.">Tell me about the Visa experience.</button>
            <button class="ai-question" type="button" data-question="How does Nabaraj use AI in his engineering workflow?">How does Nabaraj use AI in his engineering workflow?</button>
            <button class="ai-question" type="button" data-question="What has Nabaraj built recently?">What has Nabaraj built recently?</button>
            <button class="ai-question" type="button" data-question="Does Nabaraj have Kubernetes experience?">Does Nabaraj have Kubernetes experience?</button>
            <button class="ai-question" type="button" data-question="What's TradingWise?">What's TradingWise?</button>
            <button class="ai-question" type="button" data-question="How can I contact Nabaraj?">How can I contact Nabaraj?</button>
          </div>
        </div>
        <div class="ai-showcase-panel">
          <div class="ai-status">AI assistant · online</div>
          <blockquote>“Instead of searching through the page, just ask.”</blockquote>
          <button class="btn ai-open" type="button">Open Nabaraj's AI</button>
        </div>
      </div>`;
    contact.parentNode.insertBefore(section, contact);
    activateIfVisible(section);

    const openChat = () => {
      const chatContainer = document.getElementById("chat-container");
      if (chatContainer) chatContainer.style.display = "flex";
      const input = document.getElementById("user-input");
      if (input) input.focus();
    };

    section.querySelectorAll(".ai-question").forEach(button => {
      button.addEventListener("click", () => {
        const input = document.getElementById("user-input");
        if (input) input.value = button.dataset.question || "";
        openChat();
      });
    });
    section.querySelector(".ai-open")?.addEventListener("click", openChat);

    const navLinks = document.querySelector(".nav-links");
    if (navLinks && !navLinks.querySelector('a[href="#ai"]')) {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#ai">AI</a>`;
      const contactLink = navLinks.querySelector('a[href="#contact"]')?.parentElement;
      if (contactLink) contactLink.before(li); else navLinks.appendChild(li);
    }
  }

  function insertArchitectureSection() {
    if (document.getElementById("architecture")) return;
    const projects = document.getElementById("projects");
    if (!projects) return;

    const section = document.createElement("section");
    section.id = "architecture";
    section.className = "section reveal";
    section.innerHTML = [
      '<div class="architecture-heading">',
      '<p class="section-kicker">END-TO-END ENGINEERING</p>',
      '<h2>From business problem to production-ready systems.</h2>',
      '<p class="architecture-lead">A practical view of how I contribute across user experiences, APIs, backend services, event-driven workflows, data integration, testing, and production delivery.</p>',
      '</div>',
      '<div class="architecture-tech" aria-label="Technologies across these case studies">',
      '<span>Java 17</span><span>Spring Boot</span><span>HTML · CSS · JavaScript</span><span>REST · GraphQL</span><span>Kafka · RabbitMQ</span><span>SQLite</span><span>AWS · Docker · Kubernetes</span><span>AI-assisted engineering</span>',
      '</div>',
      '<div class="case-study-shell">',
      '<div class="case-study-tabs" role="tablist" aria-label="Engineering case studies">',
      '<button class="case-study-tab is-active" id="case-tab-wells" type="button" role="tab" aria-selected="true" aria-controls="case-study-panel" data-case="wells">Wells Fargo <span>Customer Risk Platform</span></button>',
      '<button class="case-study-tab" id="case-tab-visa" type="button" role="tab" aria-selected="false" aria-controls="case-study-panel" data-case="visa" tabindex="-1">Visa <span>Payment Disputes</span></button>',
      '<button class="case-study-tab" id="case-tab-tradingwise" type="button" role="tab" aria-selected="false" aria-controls="case-study-panel" data-case="tradingwise" tabindex="-1">TradingWise <span>Independent Product</span></button>',
      '</div>',
      '<div class="case-study-layout" id="case-study-panel" role="tabpanel" aria-labelledby="case-tab-wells" tabindex="0">',
      '<div class="case-study-main" id="case-study-content"></div>',
      '<aside class="case-study-aside" id="case-study-aside"></aside>',
      '</div>',
      '</div>',
      '<div class="engineering-lifecycle">',
      '<div class="lifecycle-intro"><p class="section-kicker">ENGINEERING LIFECYCLE</p><h3>From requirements to reliable operations.</h3><p>How the work connects across the delivery lifecycle.</p></div>',
      '<div class="lifecycle-step"><span>01</span><strong>Understand</strong><small>Clarify business needs and acceptance criteria.</small></div>',
      '<div class="lifecycle-step"><span>02</span><strong>Design</strong><small>Define APIs, services, data paths, and events.</small></div>',
      '<div class="lifecycle-step"><span>03</span><strong>Build</strong><small>Implement backend and frontend capabilities.</small></div>',
      '<div class="lifecycle-step"><span>04</span><strong>Verify</strong><small>Test behavior, integrations, and quality.</small></div>',
      '<div class="lifecycle-step"><span>05</span><strong>Release &amp; observe</strong><small>Deploy, monitor, and improve reliability.</small></div>',
      '</div>',
      '<p class="architecture-disclaimer">Employer case studies are illustrative and generalized. TradingWise details describe an independent product and its public-facing capabilities.</p>'
    ].join("");

    const studies = {
      wells: {
        company: "Wells Fargo",
        title: "Customer-risk platform",
        description: "Enterprise entity-risk workflows combining a React experience, Java services, real-time APIs, Kafka publishing, and daily batch processing.",
        stack: ["Java", "Spring Boot", "React", "Kafka", "SQL", "Harness", "Liquibase", "Autosys"],
        stages: [
          { label: "01 / EXPERIENCE", title: "React workflows", detail: "Entity-risk screens", notes: ["Entity search and case workflows", "Risk-rating user experience"], tech: "React" },
          { label: "02 / SERVICES", title: "Java services", detail: "Risk-rating capability", notes: ["Actimize plugin service", "Spring Boot microservices"], tech: "Java · Spring Boot" },
          { label: "03 / INTEGRATION", title: "APIs", detail: "Real-time processing", notes: ["REST and internal APIs", "Service integrations"], tech: "REST · OAuth 2.0" },
          { label: "04 / EVENTS", title: "Kafka messaging", detail: "Event publishing", notes: ["Publish events across services", "Asynchronous workflows"], tech: "Kafka" },
          { label: "05 / DATA", title: "SQL & batch", detail: "Daily processing", notes: ["SQL/data access", "Batch and real-time paths"], tech: "SQL · Batch" },
          { label: "06 / DELIVERY", title: "Release & quality", detail: "Production workflows", notes: ["Harness, Liquibase, Autosys", "80%+ automated test coverage"], tech: "CI/CD · Testing" }
        ],
        contributions: [
          "Owned an Actimize plugin service supporting risk-rating workflows.",
          "Built Java/Spring Boot services and React features for entity-risk workflows.",
          "Worked across real-time API paths, daily batch processing, Kafka publishing, and SQL data access.",
          "Supported recurring production releases and maintained 80%+ automated test coverage."
        ],
        workflowTitle: "AI-assisted development",
        workflowTool: "Claude Code",
        workflowSteps: ["Explore", "Implement", "Test", "Review"],
        workflowNote: "Used as a development assistant for implementation, debugging, test generation, and code-review support. Engineering decisions and final validation remain human-led."
      },
      tradingwise: {
        company: "TradingWise",
        context: "INDEPENDENT PRODUCT",
        badge: "Live beta",
        title: "A full-stack product for trade planning",
        description: "An independently built application for equities and options cost-recovery planning, position sizing, scenario analysis, and saved trading plans. The live beta is available at tradingwise.dev.",
        stack: ["Java 17", "Java HTTP Server", "HTML", "CSS", "JavaScript", "SQLite", "Maven", "JUnit 5", "Docker", "GitHub Actions", "Finnhub", "OpenAI / Anthropic", "Stripe", "Resend"],
        stages: [
          { label: "01 / EXPERIENCE", title: "Web application", detail: "Interactive product UI", notes: ["Stock and options calculators", "Position, plan, and dashboard pages"], tech: "HTML · CSS · JavaScript" },
          { label: "02 / API LAYER", title: "Java HTTP server", detail: "Application endpoints", notes: ["Serves static product pages", "Handles calculator and account APIs"], tech: "Java 17 · HTTP Server" },
          { label: "03 / CALCULATION", title: "Deterministic engine", detail: "Financial calculations", notes: ["Cost-recovery and scale-out math", "Risk-based position sizing with conservative rounding"], tech: "BigDecimal · Java" },
          { label: "04 / PLANNING", title: "Scenarios & plans", detail: "Turn inputs into a plan", notes: ["Scenario tables and price checkpoints", "Structured multi-leg plans with Java validation"], tech: "Scenario & plan engine" },
          { label: "05 / PERSISTENCE", title: "Saved workspace", detail: "User-specific data", notes: ["Accounts, positions, plans, and alerts", "Persistent local database"], tech: "SQLite · JDBC" },
          { label: "06 / INTEGRATIONS", title: "Connect & deliver", detail: "Optional external services", notes: ["Market quotes and AI explanations", "Billing, email, Docker, and automated tests"], tech: "Maven · JUnit 5 · Docker · CI" }
        ],
        contributions: [
          "Designed and built the stock and options cost-recovery calculators, including contract-multiplier handling for options.",
          "Implemented risk-based position sizing; share quantities round down so calculated risk stays within the specified budget.",
          "Built saved positions, scenario tables, multi-leg trading plans, portfolio views, and configurable price/plan monitoring.",
          "Added AI scenario explanations and natural-language plan parsing while keeping calculations and validation in Java.",
          "Integrated optional quote and LLM providers, subscription billing, and email services through server-side configuration."
        ],
        workflowTitle: "Java computes; AI explains",
        workflowTool: "Engineering principle",
        workflowSteps: ["Input", "Compute", "Explain", "Validate"],
        workflowNote: "Java calculates scenario values first. Optional OpenAI or Anthropic models explain those facts in plain language; NumberGuard checks generated numbers against the computed fact set. Natural-language plans are parsed into structured intent, validated by Java, and shown for user review before saving."
      },
      visa: {
        company: "Visa",
        title: "Payment-dispute workflows",
        description: "Payment-dispute capabilities, including Compelling Evidence 3.0, delivered through Spring Boot services, frontend integration, and event-driven communication.",
        stack: ["Java 17", "Spring Boot", "React", "REST", "GraphQL", "Kafka", "RabbitMQ", "Docker", "Kubernetes", "ELK", "Prometheus"],
        stages: [
          { label: "01 / EXPERIENCE", title: "React frontend", detail: "Dispute workflows", notes: ["React user experiences", "Frontend-to-service integration"], tech: "React" },
          { label: "02 / SERVICES", title: "Java services", detail: "Payment capabilities", notes: ["Spring Boot microservices", "Compelling Evidence 3.0 work"], tech: "Java 17 · Spring Boot" },
          { label: "03 / API LAYER", title: "API integration", detail: "Service contracts", notes: ["REST endpoints", "GraphQL integration"], tech: "REST · GraphQL" },
          { label: "04 / EVENTS", title: "Messaging", detail: "Async integration", notes: ["Kafka event workflows", "RabbitMQ messaging"], tech: "Kafka · RabbitMQ" },
          { label: "05 / DELIVERY", title: "Build & deploy", detail: "Containerized services", notes: ["Jenkins and GitHub Actions", "Docker and Kubernetes"], tech: "CI/CD · Containers" },
          { label: "06 / OPERATE", title: "Quality & insight", detail: "Service reliability", notes: ["ELK logging and search", "Prometheus monitoring and tuning"], tech: "ELK · Prometheus" }
        ],
        contributions: [
          "Contributed to Visa Verifi payment-dispute workflows, including Compelling Evidence 3.0 capabilities.",
          "Built Spring Boot microservices consumed by React frontends.",
          "Integrated REST and GraphQL services and Kafka/RabbitMQ messaging across distributed components.",
          "Worked with CI/CD automation, Docker/Kubernetes deployments, testing, and observability."
        ],
        workflowTitle: "Delivery & reliability",
        workflowTool: "Engineering practices",
        workflowSteps: ["Implement", "Integrate", "Test", "Observe"],
        workflowNote: "Focused on service integration, automated delivery, containerized deployments, logging, metrics, and performance/reliability improvements."
      }
    };

    const contentPanel = section.querySelector("#case-study-content");
    const asidePanel = section.querySelector("#case-study-aside");
    const tabs = Array.from(section.querySelectorAll(".case-study-tab"));
    const tabPanel = section.querySelector("#case-study-panel");

    function renderStudy(key) {
      const study = studies[key];
      if (!study) return;

      tabPanel.setAttribute("aria-labelledby", "case-tab-" + key);

      const tags = study.stack.map(item => '<span class="case-stack-tag">' + item + '</span>').join("");
      const stages = study.stages.map(stage =>
        '<article class="case-stage">' +
          '<span class="case-stage-label">' + stage.label + '</span>' +
          '<h4>' + stage.title + '</h4>' +
          '<p class="case-stage-detail">' + stage.detail + '</p>' +
          '<ul>' + stage.notes.map(note => '<li>' + note + '</li>').join("") + '</ul>' +
          '<span class="case-stage-tech">' + stage.tech + '</span>' +
        '</article>'
      ).join("");
      const contributions = study.contributions.map(item => '<li>' + item + '</li>').join("");
      const workflow = study.workflowSteps.map((item, index) =>
        '<div class="workflow-step"><span>' + (index + 1) + '</span><strong>' + item + '</strong></div>'
      ).join('<span class="workflow-arrow" aria-hidden="true">→</span>');

      contentPanel.innerHTML =
        '<div class="case-heading">' +
          '<div><p class="case-eyebrow">' + study.company + ' / ' + (study.context || "PROFESSIONAL EXPERIENCE") + '</p>' +
          '<h3>' + study.title + '</h3><p class="case-description">' + study.description + '</p></div>' +
          '<span class="case-study-badge">' + (study.badge || "Case study") + '</span>' +
        '</div>' +
        '<div class="case-stack" aria-label="Technologies used">' + tags + '</div>' +
        '<div class="case-workflow-grid">' + stages + '</div>';

      asidePanel.innerHTML =
        '<section class="case-aside-card">' +
          '<p class="case-aside-kicker">YOUR CONTRIBUTION</p><h4>Engineering contribution</h4>' +
          '<ul class="contribution-list">' + contributions + '</ul>' +
        '</section>' +
        '<section class="case-aside-card ai-workflow-card">' +
          '<div class="ai-workflow-heading"><div><p class="case-aside-kicker">' + study.workflowTool + '</p><h4>' + study.workflowTitle + '</h4></div><span class="ai-spark" aria-hidden="true">✦</span></div>' +
          '<div class="workflow-steps">' + workflow + '</div>' +
          '<p class="ai-workflow-note">' + study.workflowNote + '</p>' +
        '</section>';
    }

    function activateTab(tab) {
      const key = tab.dataset.case;
      tabs.forEach(item => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });
      renderStudy(key);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      });
    });

    activateTab(tabs[0]);
    projects.after(section);
    activateIfVisible(section);

    document.querySelectorAll("[data-case-link]").forEach(link => {
      link.addEventListener("click", () => {
        const target = tabs.find(tab => tab.dataset.case === link.dataset.caseLink);
        if (target) activateTab(target);
      });
    });

    const navLinks = document.querySelector(".nav-links");
    if (navLinks && !navLinks.querySelector('a[href="#architecture"]')) {
      const item = document.createElement("li");
      item.innerHTML = '<a href="#architecture">Architecture</a>';
      const projectsLink = navLinks.querySelector('a[href="#projects"]')?.parentElement;
      if (projectsLink) projectsLink.after(item);
      else navLinks.appendChild(item);
    }
  }

  function runEnhancements() {
    insertNumbersSection();
    organizeCertificates();
    addResumeViewLinks();
    insertAIShowcase();
    insertArchitectureSection();
  }

  runEnhancements();
});
