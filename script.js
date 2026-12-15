document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     V2 Skills + Experience
  ========================= */

  const v2Styles = document.createElement("link");
  v2Styles.rel = "stylesheet";
  v2Styles.href = "v2-experience.css";
  document.head.appendChild(v2Styles);

  function renderV2Skills() {
    const section = document.getElementById("skills");
    if (!section || section.dataset.v2Rendered === "true") return;

    section.dataset.v2Rendered = "true";

    section.innerHTML = `
      <div class="section-head">
        <p class="eyebrow">WHAT I WORK WITH</p>
        <h2>Skills built for real-world systems.</h2>
        <p class="muted">
          A practical stack for building, shipping, and operating backend systems.
        </p>
      </div>

      <div class="skills-v2">

        <div class="skill-group">
          <p class="skill-group-label">01 / Backend</p>
          <h3 class="skill-group-title">Backend Engineering</h3>
          <p>
            Java (8, 11, 17, and 21), Spring Boot, Spring Cloud, Spring WebFlux,
            REST APIs, and GraphQL for reliable service development.
          </p>
        </div>

        <div class="skill-group">
          <p class="skill-group-label">02 / Distributed Systems</p>
          <h3 class="skill-group-title">Distributed Systems</h3>
          <p>
            Microservices, Kafka, RabbitMQ, API Gateway integration, asynchronous
            messaging, and event-driven service communication.
          </p>
        </div>

        <div class="skill-group">
          <p class="skill-group-label">03 / Cloud & Delivery</p>
          <h3 class="skill-group-title">Cloud & Delivery</h3>
          <p>
            AWS, Docker, Kubernetes, OpenShift, Jenkins, GitHub Actions, Harness,
            and CI/CD workflows for shipping production services.
          </p>
        </div>

        <div class="skill-group">
          <p class="skill-group-label">04 / Frontend</p>
          <h3 class="skill-group-title">Frontend Development</h3>
          <p>
            HTML, CSS, JavaScript, Angular, and React for building responsive
            interfaces and connecting frontend experiences to backend services.
          </p>
        </div>

        <div class="skill-group">
          <p class="skill-group-label">05 / Data & Quality</p>
          <h3 class="skill-group-title">Data & Quality</h3>
          <p>
            PostgreSQL, MySQL, SQL Server, MongoDB, Cassandra, Redis, Elasticsearch,
            JUnit, Mockito, SonarQube, ELK, Splunk, Prometheus, and Grafana.
          </p>
        </div>

        <div class="skill-group">
          <p class="skill-group-label">06 / AI & Agents</p>
          <h3 class="skill-group-title">AI & Agent Engineering</h3>
          <p>
            LLM-enabled workflows, multi-agent orchestration, tool-assisted
            development, human approval gates, retries, and auditability.
            Hands-on work includes OpenAI, Claude Code, Cursor, and GitHub Copilot.
          </p>
        </div>

      </div>`;
  }

  function renderV2Experience() {
    const section = document.getElementById("experience");
    if (!section || section.dataset.v2Rendered === "true") return;

    section.dataset.v2Rendered = "true";

    section.innerHTML = `
      <div class="section-head">
        <p class="eyebrow">CAREER</p>
        <h2>Where I've worked.</h2>
        <p class="muted">
          Senior engineering roles across financial services, payments,
          and wireless technology.
        </p>
      </div>

      <div class="experience-v2">

        <article class="experience-entry">
          <span class="experience-dot" aria-hidden="true"></span>

          <div class="experience-top">
            <div>
              <h3 class="experience-company">Wells Fargo</h3>
              <p class="experience-role">Senior Software Engineer</p>
            </div>

            <p class="experience-date">Jul 2025 – Nov 2026</p>
          </div>

          <ul>
            <li>
              Senior Software Engineer (contract) on an enterprise
              customer-risk platform. Owned an Actimize plugin service
              for risk rating, building Java/Spring Boot microservices
              and React features for entity risk workflows across
              150M+ entities.
            </li>

            <li>
              Worked with daily batch and real-time APIs, Kafka
              publishing flows over 600 KB/sec, and SQL/data access.
            </li>

            <li>
              Shipped production releases multiple times a month using
              Harness, Liquibase, and Autosys; maintained 80%+ code
              coverage.
            </li>

            <li>
              Used Claude Code in day-to-day development for
              implementation, debugging, tests, and code-review support.
            </li>
          </ul>

          <p class="experience-stack">
            <strong>Stack:</strong>
            Java · Spring Boot · React · Kafka · SQL · Harness ·
            Liquibase · Autosys · Claude Code
          </p>
        </article>


        <article class="experience-entry">
          <span class="experience-dot" aria-hidden="true"></span>

          <div class="experience-top">
            <div>
              <h3 class="experience-company">Visa</h3>
              <p class="experience-role">Senior Software Engineer</p>
            </div>

            <p class="experience-date">Feb 2022 – Jan 2025</p>
          </div>

          <ul>
            <li>
              Contributed to Visa Verifi payment-dispute workflows, including Compelling Evidence 3.0 capabilities, by building Spring Boot microservices consumed by React frontends and exposing REST and GraphQL APIs.
            </li>

            <li>
              Developed event-driven integrations using Kafka and RabbitMQ
              across distributed services.
            </li>

            <li>
              Worked with Jenkins, GitHub Actions, Docker, and Kubernetes
              to build and deliver production services.
            </li>

            <li>
              Improved service reliability through testing, performance work,
              and observability with ELK and Prometheus.
            </li>
          </ul>

          <p class="experience-stack">
            <strong>Stack:</strong>
            Java 17 · Spring Boot · Microservices · REST · GraphQL · Kafka ·
            RabbitMQ · Docker · Kubernetes · ELK · Prometheus
          </p>
        </article>


        <article class="experience-entry">
          <span class="experience-dot" aria-hidden="true"></span>

          <div class="experience-top">
            <div>
              <h3 class="experience-company">Ondas Networks</h3>
              <p class="experience-role">Java Engineer</p>
            </div>

            <p class="experience-date">Feb 2021 – Feb 2022</p>
          </div>

          <ul>
            <li>
              Developed Java and Spring Boot services for high-availability
              deployments.
            </li>

            <li>
              Worked with Spring WebFlux and reactive service patterns
              for network-oriented applications.
            </li>

            <li>
              Implemented and supported OAuth2/SAML security integrations
              plus logging and monitoring.
            </li>
          </ul>

          <p class="experience-stack">
            <strong>Stack:</strong>
            Java · Spring Boot · Spring WebFlux · OAuth2 · SAML ·
            Logging · Monitoring
          </p>
        </article>

      </div>`;
  }

  renderV2Skills();
  renderV2Experience();


  /* =========================
     Personal + Certificates
  ========================= */

  function renderPersonalSection() {
    const about = document.querySelector("#about .about-copy");

    if (about && !about.querySelector(".personal-interests")) {
      const interests = document.createElement("div");

      interests.className = "personal-interests";

      interests.innerHTML = `
        <p class="eyebrow">BEYOND ENGINEERING</p>

        <h3>When I'm away from the keyboard.</h3>

        <p>
          Outside of work, I enjoy watching soccer, movies—especially action,
          suspense, and thrillers—going to the gym, taking evening walks,
          and swimming at the beach. These simple things help me stay active,
          reset, and keep a good balance outside of work.
        </p>`;

      about.appendChild(interests);
    }
  }


  function renderCertificatesSection() {
    if (document.getElementById("certificates")) return;

    const section = document.createElement("section");

    section.id = "certificates";
    section.className = "section reveal";

    section.innerHTML = `
      <div class="section-head">
        <p class="eyebrow">CERTIFICATES & ACHIEVEMENTS</p>

        <h2>Things I've completed.</h2>

        <p class="muted">
          Professional certifications and learning milestones.
        </p>
      </div>

      <div class="certificates-v2">

        <article class="certificate-card">

          <a
            href="certificates/kodekloud-docker-training-beginner.png"
            target="_blank"
            rel="noopener"
            aria-label="View KodeKloud Docker Training Course certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/kodekloud-docker-training-beginner.png"
              alt="KodeKloud Docker Training Course for the Absolute Beginner certificate of completion for Nabaraj Kandel, September 29 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">🐳</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Docker Training Course for the Absolute Beginner</h3>

            <p>
              Completed KodeKloud's Docker Training Course for the
              Absolute Beginner on September 29, 2026 — Docker
              fundamentals for containerized development and
              deployment. Certificate ID
              71a02fd9-0fc4-443b-a33d-2243b3456f36.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/kodekloud-docker-training-beginner.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small btn-ghost"
                href="https://learn.kodekloud.com/learn/certificate/71a02fd9-0fc4-443b-a33d-2243b3456f36"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/hackerrank-java-basic.png"
            target="_blank"
            rel="noopener"
            aria-label="View HackerRank Java Basic certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/hackerrank-java-basic.png"
              alt="HackerRank Java Basic skills certification for Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">☕</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Java (Basic)</h3>

            <p>
              Passed the HackerRank Java (Basic) skills certification
              test on September 28, 2026. Certificate ID BB5D2AFC6698.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/hackerrank-java-basic.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small btn-ghost"
                href="https://www.hackerrank.com/certificates/bb5d2afc6698"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/microsoft-cloud-infrastructure-trophy.png"
            target="_blank"
            rel="noopener"
            aria-label="View Microsoft Learn cloud concepts trophy"
          >
            <img
              class="certificate-thumb"
              src="certificates/microsoft-cloud-infrastructure-trophy.png"
              alt="Microsoft Learn trophy for Introduction to Cloud Infrastructure Describe cloud concepts earned by Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">☁️</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Introduction to Cloud Infrastructure: Describe cloud concepts</h3>

            <p>
              Earned the Microsoft Learn trophy for Introduction to
              Cloud Infrastructure: Describe cloud concepts on
              September 28, 2026. Achievement ID EG7CZEEP.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/microsoft-cloud-infrastructure-trophy.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small btn-ghost"
                href="https://learn.microsoft.com/en-us/users/nabarajkandel-5034/achievements/EG7CZEEP"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/simplilearn-business-analytics-excel.png"
            target="_blank"
            rel="noopener"
            aria-label="View Simplilearn Business Analytics with Excel certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/simplilearn-business-analytics-excel.png"
              alt="Simplilearn Declaration of Completion for Business Analytics with Excel earned by Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">📊</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Business Analytics with Excel</h3>

            <p>
              Completed Simplilearn's Business Analytics with Excel
              course on September 28, 2026. Certificate code 10804280.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/simplilearn-business-analytics-excel.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small btn-ghost"
                href="https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI1Njc0IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA4MDQyODBfMTExNjY3NzNfMTc5MDYyODAxMDU2Ni5wbmciLCJ1c2VybmFtZSI6Ik5BQkFSQUogS0FOREVMIn0%3D"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/cognitiveclass-python-101-data-science.png"
            target="_blank"
            rel="noopener"
            aria-label="View Cognitive Class Python 101 for Data Science certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/cognitiveclass-python-101-data-science.png"
              alt="Cognitive Class certificate for Python 101 for Data Science earned by Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">🐍</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Python 101 for Data Science</h3>

            <p>
              Completed Cognitive Class's Python 101 for Data Science
              (PY0101EN, provided by IBM) with a passing grade on
              September 28, 2026.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/cognitiveclass-python-101-data-science.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small btn-ghost"
                href="https://courses.cognitiveclass.ai/certificates/0dd2d83ea51a4ebaaadca326d6c00818"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/databricks-generative-ai-fundamentals.png"
            target="_blank"
            rel="noopener"
            aria-label="View Databricks Generative AI Fundamentals certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/databricks-generative-ai-fundamentals.png"
              alt="Databricks Academy Generative AI Fundamentals accreditation certificate for Nabaraj Kandel, issued September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">⬢</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Generative AI Fundamentals</h3>

            <p>
              Earned the Databricks Academy accreditation in
              Generative AI Fundamentals on September 28, 2026,
              passing the accreditation assessment with a score of
              70% or higher. The credential does not expire.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/databricks-generative-ai-fundamentals.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://credentials.databricks.com"
                target="_blank"
                rel="noopener"
              >
                Verify Credential
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/anthropic-claude-code-in-action.png"
            target="_blank"
            rel="noopener"
            aria-label="View Claude Code in Action certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/anthropic-claude-code-in-action.png"
              alt="Anthropic Claude Code in Action certificate of completion for Nabaraj Kandel"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">💻</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Claude Code in Action</h3>

            <p>
              Completed the Anthropic Education course
              Claude Code in Action, including the final
              course quiz.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/anthropic-claude-code-in-action.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://verify.skilljar.com/c/iycqapq2zf2r"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/anthropic-intro-to-subagents.png"
            target="_blank"
            rel="noopener"
            aria-label="View Introduction to Subagents certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/anthropic-intro-to-subagents.png"
              alt="Anthropic Introduction to subagents certificate of completion for Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">🤖</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Introduction to Subagents</h3>

            <p>
              Completed the Anthropic Education course
              Introduction to Subagents on September 28, 2026.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/anthropic-intro-to-subagents.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://verify.skilljar.com/c/z7ve3bbfzdeb"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>


        <article class="certificate-card">

          <a
            href="certificates/openai-agents-and-workflows.png"
            target="_blank"
            rel="noopener"
            aria-label="View OpenAI Agents and Workflows certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/openai-agents-and-workflows.png"
              alt="OpenAI Academy Agents and Workflows certificate of completion for Nabaraj Kandel, September 28 2026"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">⚙</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2026
            </p>

            <h3>Agents and Workflows</h3>

            <p>
              Completed the OpenAI Academy course Agents and
              Workflows on September 28, 2026 — practice directing
              agents through structured work: providing context,
              defining outputs, setting boundaries, reviewing drafts,
              and improving the workflow.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/openai-agents-and-workflows.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://credential.net/b642f30f-f2b5-4200-afa8-69725c5032c2"
                target="_blank"
                rel="noopener"
              >
                Verify
              </a>

            </div>

          </div>

        </article>




        <article class="certificate-card">

          <a
            href="certificates/linkedin-generative-ai.jpeg"
            target="_blank"
            rel="noopener"
            aria-label="View Generative AI certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/linkedin-generative-ai.jpeg"
              alt="LinkedIn Learning certificate for What Is Generative AI, completed by Nabaraj Kandel on May 11 2025"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">AI</div>

            <p class="certificate-type">
              PROFESSIONAL LEARNING · 2025
            </p>

            <h3>What Is Generative AI?</h3>

            <p>
              Completed through LinkedIn Learning on May 11, 2025.
              The course covered Generative AI, Artificial Intelligence,
              and Generative AI tools.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/linkedin-generative-ai.jpeg"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://lnkd.in/g58fKgtV"
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </article>



      </div>

      <div class="beyond-tech-head">

        <h3>Beyond tech.</h3>

        <p class="muted">
          Personal achievements outside of work.
        </p>

      </div>

      <div class="certificates-v2 beyond-tech">

        <article class="certificate-card">

          <a
            href="certificates/berkeley-half-marathon.png"
            target="_blank"
            rel="noopener"
            aria-label="View Berkeley Half Marathon certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/berkeley-half-marathon.png"
              alt="Berkeley Half Marathon finisher certificate for Nabaraj Kandel, November 17 2024"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">🏃</div>

            <p class="certificate-type">
              PERSONAL ACHIEVEMENT · 2024
            </p>

            <h3>Berkeley Half Marathon</h3>

            <p>
              Completed the Berkeley Half Marathon on November 17, 2024
              with a finish time of 3:10:25 and an average pace of
              14:32 min/mi.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/berkeley-half-marathon.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

              <a
                class="btn btn-small"
                href="https://www.athlinks.com/event/95041/results/Event/1093947/Course/2528352/Bib/3713"
                target="_blank"
                rel="noopener"
              >
                View Race Results
              </a>

            </div>
          </div>

        </article>

        <article class="certificate-card">

          <a
            href="certificates/hr-block-tax-course.png"
            target="_blank"
            rel="noopener"
            aria-label="View H and R Block tax course certificate"
          >
            <img
              class="certificate-thumb"
              src="certificates/hr-block-tax-course.png"
              alt="H and R Block California Income Tax Course 2018 certificate for Nabaraj Kandel"
              loading="lazy"
            >
          </a>

          <div class="certificate-content">

            <div class="certificate-icon" aria-hidden="true">✓</div>

            <p class="certificate-type">
              PROFESSIONAL TRAINING · 2018
            </p>

            <h3>California Income Tax Course 2018</h3>

            <p>
              Completed the H&amp;R Block California Income Tax Course 2018
              final test with a score of 96%, including federal and state
              tax coursework.
            </p>

            <div class="certificate-actions">

              <a
                class="btn btn-small"
                href="certificates/hr-block-tax-course.png"
                target="_blank"
                rel="noopener"
              >
                View Certificate
              </a>

            </div>

          </div>

        </article>

      </div>`;

    const projects = document.getElementById("projects");

    if (projects) {
      projects.parentNode.insertBefore(section, projects);
    } else {
      document.querySelector("main")?.appendChild(section);
    }

    const navLinks = document.querySelector(".nav-links");

    if (
      navLinks &&
      !navLinks.querySelector('a[href="#certificates"]')
    ) {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#certificates">Certificates</a>`;

      const contactLink = navLinks.querySelector('a[href="#contact"]')?.parentElement;

      if (contactLink) contactLink.before(li);
      else navLinks.appendChild(li);
    }
  }


  renderPersonalSection();
  renderCertificatesSection();


  /* =========================
     Typing Effect
  ========================= */

  const text = [
    "Java • Spring Boot • Kafka",
    "Cloud • Microservices • AWS",
    "Frontend • JavaScript • Angular",
    "AI • LLMs • AI Agents",
    "Enterprise Backend Engineer"
  ];

  let i = 0;
  let j = 0;
  let currentText = "";
  let isDeleting = false;

  function type() {
    const typingElement = document.querySelector(".typing");

    if (!typingElement) return;

    const full = text[i];

    if (!isDeleting) {
      currentText = full.substring(0, j++);
    } else {
      currentText = full.substring(0, j--);
    }

    typingElement.textContent = currentText;

    if (!isDeleting && j > full.length) {
      isDeleting = true;
      setTimeout(type, 700);
      return;
    }

    if (isDeleting && j < 0) {
      isDeleting = false;
      i = (i + 1) % text.length;
      j = 0;
    }

    setTimeout(type, isDeleting ? 35 : 55);
  }

  type();


  /* =========================
     Phone
  ========================= */

  const showPhoneBtn = document.getElementById("showPhoneBtn");
  const phoneLink = document.getElementById("phoneLink");

  const PHONE_DISPLAY = "(510) 600-3498";
  const PHONE_TEL = "+15106003498";

  if (showPhoneBtn && phoneLink) {
    showPhoneBtn.addEventListener("click", () => {

      phoneLink.href = `tel:${PHONE_TEL}`;
      phoneLink.textContent = PHONE_DISPLAY;
      phoneLink.style.display = "inline-flex";

      showPhoneBtn.textContent = "Hide Phone";

      showPhoneBtn.onclick = () => {

        const isHidden =
          phoneLink.style.display === "none";

        phoneLink.style.display =
          isHidden ? "inline-flex" : "none";

        showPhoneBtn.textContent =
          isHidden ? "Hide Phone" : "Show Phone";
      };
    });
  }


  /* =========================
     Mobile Navigation
  ========================= */

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  function setNavOpen(open) {

    if (!navLinks || !navToggle) return;

    navLinks.classList.toggle("open", open);

    navToggle.setAttribute(
      "aria-expanded",
      open ? "true" : "false"
    );
  }

  if (navToggle && navLinks) {

    navToggle.addEventListener(
      "click",
      () => setNavOpen(!navLinks.classList.contains("open"))
    );

    navLinks.querySelectorAll("a").forEach(a => {

      a.addEventListener(
        "click",
        () => setNavOpen(false)
      );

    });

    document.addEventListener("click", (e) => {

      if (!navLinks.classList.contains("open")) return;

      if (
        !navLinks.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        setNavOpen(false);
      }

    });

    document.addEventListener("keydown", (e) => {

      if (e.key === "Escape") {
        setNavOpen(false);
      }

    });
  }


  /* =========================
     Scroll Reveal
  ========================= */

  function revealOnScroll() {

    document.querySelectorAll(".reveal").forEach(el => {

      if (
        el.getBoundingClientRect().top <
        window.innerHeight - 120
      ) {
        el.classList.add("active");
      }

    });
  }

  window.addEventListener("scroll", revealOnScroll);

  revealOnScroll();


  /* =========================
     Particles
  ========================= */

  if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {
      particles: {
        number: {
          value: 70
        },
        size: {
          value: 2
        },
        move: {
          speed: 1.2
        },
        line_linked: {
          enable: true
        }
      }
    });

  }


  /* =========================
     GitHub Projects
  ========================= */

  const githubContainer =
    document.getElementById("github-projects");

  const GITHUB_USER = "Nabu10";

  if (githubContainer) {

    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`
    )
      .then(res => {

        if (!res.ok) {
          throw new Error("GitHub API error");
        }

        return res.json();

      })
      .then(repos => {

        githubContainer.innerHTML = "";

        repos.slice(0, 4).forEach(repo => {

          const div = document.createElement("div");

          div.classList.add("card");

          div.innerHTML = `
            <h3>${repo.name}</h3>

            <p class="muted">
              ${repo.description || "No description available."}
            </p>

            <p class="tiny muted">
              Updated:
              ${new Date(repo.updated_at).toLocaleDateString()}
            </p>

            <a
              class="btn btn-small"
              href="${repo.html_url}"
              target="_blank"
              rel="noopener"
            >
              View Repository
            </a>
          `;

          githubContainer.appendChild(div);

        });

      })
      .catch(() => {

        githubContainer.innerHTML = `
          <div class="card">
            <h3>GitHub Projects</h3>

            <p class="muted">
              Couldn’t load projects
              (rate limit or username not set).
            </p>
          </div>
        `;

      });
  }


  /* =========================
     Copy Email
  ========================= */

  const copyBtn =
    document.getElementById("copyEmailBtn");

  const copyStatus =
    document.getElementById("copyStatus");

  const EMAIL =
    "nabarajkandel73@gmail.com";

  if (copyBtn) {

    copyBtn.addEventListener("click", async () => {

      try {

        await navigator.clipboard.writeText(EMAIL);

        if (copyStatus) {
          copyStatus.textContent =
            "Email copied to clipboard ✅";
        }

      } catch (e) {

        const temp =
          document.createElement("input");

        temp.value = EMAIL;

        document.body.appendChild(temp);

        temp.select();

        document.execCommand("copy");

        temp.remove();

        if (copyStatus) {
          copyStatus.textContent =
            "Email copied ✅";
        }

      }

      setTimeout(() => {

        if (copyStatus) {
          copyStatus.textContent = "";
        }

      }, 2500);

    });

  }


  /* =========================
     Footer Year
  ========================= */

  const yearEl =
    document.getElementById("year");

  if (yearEl) {
    yearEl.textContent =
      new Date().getFullYear();
  }


  /* =========================
     AI Chat
  ========================= */

  const chatToggle =
    document.getElementById("chat-toggle");

  const chatContainer =
    document.getElementById("chat-container");

  const chatMessages =
    document.getElementById("chat-messages");

  const userInput =
    document.getElementById("user-input");

  const chatClose =
    document.getElementById("chat-close");

  const chatSendBtn =
    document.getElementById("chat-send");

  const chatStatus =
    document.getElementById("chat-status");


  function addMessage(role, text) {

    if (!chatMessages) return null;

    const div =
      document.createElement("div");

    div.className =
      role === "user"
        ? "msg user"
        : "msg ai";

    const label = document.createElement("strong");
    label.textContent = role === "user" ? "You:" : "AI:";
    const message = document.createTextNode(` ${String(text ?? "")}`);
    div.append(label, message);

    chatMessages.appendChild(div);

    chatMessages.scrollTop =
      chatMessages.scrollHeight;

    return div;
  }


  function typeInto(
    element,
    fullText,
    speed = 14
  ) {

    const label = document.createElement("strong");
    label.textContent = "AI:";
    const output = document.createElement("span");
    output.textContent = " ";
    element.replaceChildren(label, output);

    let idx = 0;
    const safeText = String(fullText ?? "");

    function step() {
      idx = Math.min(idx + 1, safeText.length);
      output.textContent = ` ${safeText.slice(0, idx)}`;

      if (idx < safeText.length) {
        setTimeout(step, speed);
      }
    }

    step();
  }


  function toggleChat(forceOpen = null) {

    if (!chatContainer) return;

    const isOpen =
      chatContainer.style.display === "flex";

    const next =
      forceOpen === null
        ? !isOpen
        : forceOpen;

    chatContainer.style.display =
      next ? "flex" : "none";

    if (next && userInput) {
      userInput.focus({ preventScroll: true });
    }
  }


  if (chatToggle) {

    chatToggle.onclick =
      () => toggleChat();

    chatToggle.addEventListener(
      "keydown",
      (e) => {

        if (
          e.key === "Enter" ||
          e.key === " "
        ) {
          toggleChat();
        }

      }
    );
  }


  if (chatClose) {
    chatClose.onclick =
      () => toggleChat(false);
  }


  if (chatSendBtn) {

    chatSendBtn.onclick =
      () => window.sendMessage();

  }


  document.addEventListener(
    "keydown",
    (e) => {

      if (e.key === "Escape") {
        toggleChat(false);
      }

    }
  );


  setTimeout(() => {

    if (chatMessages) {

      addMessage(
        "ai",
        "Hi! I’m Nabaraj’s assistant. Ask me about his experience, tech stack, or projects."
      );

    }

  }, 700);


  /* =========================
     Send AI Message
  ========================= */

  window.sendMessage = async function () {

    const message =
      userInput?.value.trim();

    if (!message) return;


    addMessage(
      "user",
      message
    );

    userInput.value = "";


    const aiDiv =
      document.createElement("div");

    aiDiv.className = "msg ai";

    const aiLabel = document.createElement("strong");
    aiLabel.textContent = "AI:";
    aiDiv.append(aiLabel, document.createTextNode(" ..."));

    chatMessages.appendChild(aiDiv);

    chatMessages.scrollTop =
      chatMessages.scrollHeight;


    if (chatStatus) {
      chatStatus.textContent =
        "Typing…";
    }


    try {

      /*
       * Use the Preview deployment's
       * own API when running on Vercel.
       *
       * When running locally or on the
       * production GitHub Pages site,
       * continue using the existing API.
       */

      const apiUrl =
        window.location.hostname.endsWith("vercel.app")
          ? "/api/chat"
          : "https://nabaraj-portfolio-ruby.vercel.app/api/chat";


      const response =
        await fetch(apiUrl, {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            message
          })

        });


      if (!response.ok) {
        throw new Error("Server error");
      }


      const data =
        await response.json();

      const reply =
        data?.reply ||
        "I didn’t get a reply from the server.";


      if (chatStatus) {
        chatStatus.textContent =
          "Online";
      }


      typeInto(
        aiDiv,
        reply,
        14
      );


    } catch (error) {

      console.error(
        "AI chat error:",
        error
      );

      if (chatStatus) {
        chatStatus.textContent =
          "Offline";
      }

      aiDiv.replaceChildren();
      const errorLabel = document.createElement("strong");
      errorLabel.textContent = "AI:";
      const errorText = document.createElement("span");
      errorText.style.color = "#ff6b6b";
      errorText.textContent = " Error connecting to AI.";
      aiDiv.append(errorLabel, errorText);

    }

  };


  if (userInput) {

    userInput.addEventListener(
      "keydown",
      (e) => {

        if (e.key === "Enter") {
          window.sendMessage();
        }

      }
    );

  }

});