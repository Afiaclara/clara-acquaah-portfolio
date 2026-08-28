/* ============================================================
   Clara Acquaah — Portfolio
   Data-driven rendering + interactions
   ============================================================ */

(function () {
  "use strict";

  const ICONS = {
    clock: '<path d="M12 7v5l3 3"/><circle cx="12" cy="12" r="9"/>',
    chart: '<path d="M4 20V10M12 20V4M20 20v-7"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.6 8.4 8 9 4.4-.6 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    cycle: '<path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M3 21v-5h5"/><path d="M21 3v5h-5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c.7-3.4 3.3-5.5 6.5-5.5s5.8 2.1 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M15.8 14.7c2.4.3 4.3 2.1 4.9 4.8"/>',
    code: '<path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/>',
    doc: '<path d="M14 3v5h5"/><path d="M6 21h12a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2Z"/><path d="M9 13h6M9 17h6M9 9h1.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4 4 0 0 0 0 8 2.5 2.5 0 0 1 0 5 2 2 0 0 0-2 2 3.5 3.5 0 0 0 3.5 3.5A9 9 0 0 0 12 3Z"/>',
    badge: '<circle cx="12" cy="8" r="5.5"/><path d="m8.5 13.5-1.5 7 5-3 5 3-1.5-7"/>'
  };

  function icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
  }

  /* ---------------- DATA ---------------- */

  const SNAPSHOT = [
    { icon: "clock", title: "4+ Years Experience", text: "Across HR analytics, HR data & payroll, and HR shared services at Telecel Ghana and Vodafone." },
    { icon: "chart", title: "HR Analytics & Workforce Reporting", text: "Monthly workforce reports and Excel dashboards covering onboarding, offboarding, and turnover trends." },
    { icon: "shield", title: "HR Data Governance & Quality", text: "HR data cleansing, validation, accuracy, and confidentiality across HR systems." },
    { icon: "cpu", title: "HR Digitalization & Process Improvement", text: "Supported digital document generators, employee portals, and service-request systems." },
    { icon: "cycle", title: "Employee Lifecycle Experience", text: "Onboarding, transitions, offboarding, and documentation across the full employee journey." },
    { icon: "users", title: "600+ Employees Supported", text: "End-to-end HR service delivery for a 600+ person workforce at Telecel Ghana." },
    { icon: "code", title: "Computer Engineering Background", text: "BSc Computer Engineering, First Class Honours — a technical foundation for HR digitalization work." }
  ];

  const TIMELINE = [
    {
      role: "HR Shared Services Specialist",
      company: "Telecel Ghana, Accra",
      dates: "Apr 2025 – Present",
      current: true,
      bullets: [
        "Provide end-to-end HR service support across the employee lifecycle for 600+ employees, including onboarding, employee transitions, exits, documentation, and HR system updates.",
        "Prepare and consolidate monthly workforce reports and Excel dashboards covering onboarding, offboarding, and turnover trends to support management decision-making and workforce planning.",
        "Support HR digitalization and process improvement initiatives, including the development of a digital document generator that reduces manual document preparation.",
        "Support the rollout of employee-facing digital portals and service-request systems to improve HR service efficiency and request visibility.",
        "Perform payroll data validation and reconciliation activities, including allowance administration, supporting accurate and timely processing.",
        "Coordinate with internal stakeholders and vendors while maintaining data accuracy, integrity, confidentiality, and consistency across HR systems."
      ]
    },
    {
      role: "HR Analyst (HR Data & Payroll Analyst)",
      company: "Telecel Ghana, Accra",
      dates: "Aug 2022 – Mar 2025",
      bullets: [
        "Managed employee data and payroll-related activities for 600+ employees, maintaining data accuracy, compliance, and timely processing.",
        "Performed HR data cleansing, validation, analysis, and dashboard-based reporting using HR systems to support workforce planning and management reporting.",
        "Executed onboarding for 200+ employees and offboarding for 250+ employees, ensuring accurate employee records and timely system updates.",
        "Contributed to HR digital transformation initiatives, supporting the development of internal tools designed to streamline employee services.",
        "Supported compensation and payroll reconciliations covering basic salaries, fuel allowances, and other payroll components."
      ]
    },
    {
      role: "Data & Revenue Analyst — Graduate Executive",
      company: "Vodafone, Accra",
      dates: "Mar 2022 – Jul 2022",
      bullets: [
        "Delivered reporting and data analysis on customer-base performance, data subscriptions, and revenue trends.",
        "Conducted customer profiling and segmentation to support targeted campaigns and business performance.",
        "Generated insights on customer behaviour to support data-informed commercial decision-making."
      ]
    },
    {
      role: "Business Intelligence Analyst — Graduate Executive",
      company: "Vodafone, Accra",
      dates: "Mar 2021 – Feb 2022",
      bullets: [
        "Used Adobe Analytics to track website performance and key business metrics.",
        "Analysed business data to identify improvement opportunities and generate actionable insights.",
        "Monitored customer lifecycle and churn trends and produced regular performance reports."
      ]
    },
    {
      role: "Propositions Analyst — Graduate Executive",
      company: "Vodafone, Accra",
      dates: "Nov 2020 – Feb 2021",
      bullets: [
        "Supported initiatives that increased Fixed Voice subscriptions, achieving 20.18% of target.",
        "Contributed to promotional campaigns and the deployment of Express Wi-Fi locations, providing technical support to retailers and agents."
      ]
    }
  ];

  const ACHIEVEMENTS = [
    { figure: "600+", title: "Employees Supported", text: "End-to-end HR service delivery across the employee lifecycle for a 600+ person workforce at Telecel Ghana." },
    { figure: "200+ / 250+", title: "Onboarding & Offboarding", text: "Executed onboarding for 200+ employees and offboarding for 250+ employees, ensuring accurate records and timely system updates." },
    { figure: "Monthly", title: "Workforce Reporting & Dashboards", text: "Consolidated monthly workforce reports and Excel dashboards on onboarding, offboarding, and turnover to support management decision-making." },
    { figure: "Digital", title: "HR Document Generator", text: "Supported development of a digital document-generation system for official HR letters, reducing manual preparation and enabling employee self-service." },
    { figure: "Portals", title: "Employee Digital Self-Service", text: "Supported the rollout of employee-facing digital portals and service-request systems, improving HR service efficiency and request visibility." },
    { figure: "20.18%", title: "Vodafone Target Achievement", text: "Supported initiatives at Vodafone that increased Fixed Voice subscriptions, achieving 20.18% of target." }
  ];

  const PROJECTS = [
    {
      id: "attrition",
      cover: "cover-1",
      coverIcon: "chart",
      category: "People Analytics / Workforce Analytics",
      title: "CAL Bank Attrition Report",
      desc: "A people-analytics case study applying workforce reporting and Excel-based dashboarding to employee attrition and turnover trends — built to convert HR data into decision-ready insight for leadership.",
      highlights: [
        "Applies workforce reporting and turnover-trend analysis skills to a bank workforce dataset.",
        "Built using Excel-based dashboarding and data analysis — the same toolkit used in Clara's day-to-day HR reporting work.",
        "Presented as a role-relevant portfolio piece for People Analytics & Digitalization Partner applications."
      ],
      link: "https://1drv.ms/p/c/a1939b09a2b82ded/IQCeAzYhS01mQ4Z1gx6KhIQcAVsEmlqnMOGQlB6803Y_34k?e=pdBx45",
      linkLabel: "View Presentation",
      status: "Portfolio Project · OneDrive"
    },
    {
      id: "dochub",
      cover: "cover-2",
      coverIcon: "server",
      category: "HR Digitalization / Employee Self-Service",
      title: "CAL Document Hub",
      desc: "A live, self-service digital document hub enabling employees to request official HR letters and documents online — reflecting Clara's work supporting employee-facing digital portals and a digital document generator that reduces manual preparation.",
      highlights: [
        "Live, working web application — deployed and reachable at the link below.",
        "Mirrors the digital HR document generator Clara supported at Telecel Ghana, reducing reliance on manual document preparation.",
        "Designed around employee self-service, request visibility, and HR service efficiency."
      ],
      link: "https://cal-document-hub-production.up.railway.app/",
      linkLabel: "Visit Live Site",
      status: "Live · Deployed Application"
    },
    {
      id: "newsletter",
      cover: "cover-3",
      coverIcon: "palette",
      category: "Employee Communications / Canva",
      title: "People & Culture Newsletter",
      desc: "A People & Culture newsletter designed in Canva — brand-aligned layout and visuals created to communicate HR updates and strengthen employee engagement.",
      highlights: [
        "Designed end-to-end in Canva: layout, typography, and brand-aligned visuals.",
        "Built for internal People & Culture communications and employee engagement.",
        "Demonstrates the design and communications skillset alongside Clara's analytics work."
      ],
      link: "https://canva.link/zgbsprju3drftog",
      linkLabel: "View Design in Canva",
      status: "Portfolio Project · Canva"
    }
  ];

  const SKILLS = [
    {
      icon: "chart",
      title: "People Analytics",
      pills: ["People Analytics & Workforce Dashboards", "Workforce Reporting & Insights", "Management Reporting", "Business Intelligence", "Customer Analytics", "Employee Engagement & Survey Analysis"]
    },
    {
      icon: "doc",
      title: "HR Data & Reporting",
      pills: ["HR Data Management & Governance", "Excel Dashboards & Pivot Tables", "Data Cleansing & Validation", "HR Data Analysis", "Adobe Analytics"]
    },
    {
      icon: "cpu",
      title: "HR Digitalization",
      pills: ["HR Digitalization & Process Improvement", "HR Process Automation Support", "Digital Transformation", "Employee Portals & Service-Request Systems", "HR Digital Tools"]
    },
    {
      icon: "server",
      title: "HR Systems",
      pills: ["SuccessFactors", "Oracle Fusion", "Employee Lifecycle Management"]
    },
    {
      icon: "palette",
      title: "Design & Communications",
      pills: ["Canva (Newsletter Design & Layout)", "Brand-Aligned Visuals", "Basic Graphic Design", "Employee Engagement Communications"]
    },
    {
      icon: "badge",
      title: "Professional Skills",
      pills: ["Stakeholder & Vendor Management", "Problem-Solving", "Communication & Presentation", "Confidentiality & Data Integrity", "Attention to Detail"]
    }
  ];

  const DEV = [
    { name: "HR Training and Analytics", org: "Brainworx School of Management", date: "Apr 2024" },
    { name: "Digital Transformation", org: "LinkedIn Learning", date: "Jul 2022" },
    { name: "Foundations of Cybersecurity", org: "Google / Coursera", date: "2026" }
  ];

  /* ---------------- RENDER ---------------- */

  function renderSnapshot() {
    const el = document.getElementById("snapshotGrid");
    el.innerHTML = SNAPSHOT.map((s) => `
      <div class="card snap-card reveal">
        <div class="snap-icon">${icon(s.icon)}</div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </div>
    `).join("");
  }

  function renderTimeline() {
    const el = document.getElementById("timeline");
    el.innerHTML = TIMELINE.map((t, i) => {
      const visible = t.bullets.slice(0, 4);
      const hidden = t.bullets.slice(4);
      const hasMore = hidden.length > 0;
      const items = visible.map((b) => `<li>${b}</li>`).join("") +
        hidden.map((b) => `<li class="hidden-item">${b}</li>`).join("");
      return `
        <div class="tl-item reveal${t.current ? " current" : ""}" data-idx="${i}">
          <div class="tl-meta">
            <span class="tl-role">${t.role}</span>
            ${t.current ? '<span class="tl-badge">Current</span>' : ""}
          </div>
          <div class="tl-company">${t.company}</div>
          <div class="tl-dates">${t.dates}</div>
          <ul class="tl-list">${items}</ul>
          ${hasMore ? `
            <button class="tl-toggle" data-toggle="${i}">
              <span class="more-label">Show ${hidden.length} more</span>
              <span class="less-label">Show less</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>` : ""}
        </div>
      `;
    }).join("");

    el.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".tl-item").classList.toggle("expanded");
      });
    });
  }

  function renderAchievements() {
    const el = document.getElementById("achGrid");
    el.innerHTML = ACHIEVEMENTS.map((a) => `
      <div class="card ach-card reveal">
        <div class="ach-figure">${a.figure}</div>
        <h3>${a.title}</h3>
        <p>${a.text}</p>
      </div>
    `).join("");
  }

  function renderProjects() {
    const el = document.getElementById("projGrid");
    el.innerHTML = PROJECTS.map((p) => `
      <article class="proj-card reveal" data-id="${p.id}">
        <div class="proj-cover ${p.cover}">
          <div class="proj-cover-icon">${icon(p.coverIcon)}</div>
          <span class="proj-cat-badge">${p.category}</span>
        </div>
        <div class="proj-body">
          <h3>${p.title}</h3>
          <p class="proj-desc">${p.desc}</p>
          <div class="proj-foot">
            <span class="proj-status">${p.status}</span>
            <button class="btn btn-outline-navy btn-sm" data-open-modal="${p.id}">Case Study</button>
          </div>
        </div>
      </article>
    `).join("");

    el.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-modal")));
    });
  }

  function renderSkills() {
    const el = document.getElementById("skillsGrid");
    el.innerHTML = SKILLS.map((s) => `
      <div class="card skill-card reveal">
        <div class="skill-head">
          <div class="skill-icon">${icon(s.icon)}</div>
          <h3>${s.title}</h3>
        </div>
        <div class="pill-list">
          ${s.pills.map((p) => `<span class="pill">${p}</span>`).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderDev() {
    const el = document.getElementById("devList");
    el.innerHTML = DEV.map((d) => `
      <div class="card dev-item reveal">
        <div>
          <div class="dev-name">${d.name}</div>
          <div class="dev-org">${d.org}</div>
        </div>
        <div class="dev-date">${d.date}</div>
      </div>
    `).join("");
  }

  /* ---------------- MODAL ---------------- */

  const backdrop = document.getElementById("modalBackdrop");
  const modalCover = document.getElementById("modalCover");
  const modalCatTop = document.getElementById("modalCatTop");
  const modalCat = document.getElementById("modalCat");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalActions = document.getElementById("modalActions");
  let lastFocused = null;

  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;

    modalCover.className = "modal-cover " + p.cover;
    modalCatTop.textContent = p.category;
    modalCat.textContent = p.category;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");

    modalActions.innerHTML = p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-navy">
          ${p.linkLabel}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
        </a>
        <button class="btn btn-outline-navy" data-close-modal>Close</button>`
      : `<span class="proj-status">Internal project — no public link available.</span>
        <button class="btn btn-outline-navy" data-close-modal>Close</button>`;

    modalActions.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeModal));

    lastFocused = document.activeElement;
    backdrop.classList.add("is-open");
    document.body.classList.add("modal-locked");
    document.getElementById("modalClose").focus();
  }

  function closeModal() {
    backdrop.classList.remove("is-open");
    document.body.classList.remove("modal-locked");
    if (lastFocused) lastFocused.focus();
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeModal();
  });

  /* ---------------- NAV ---------------- */

  const nav = document.getElementById("siteNav");
  function onScroll() {
    if (window.scrollY > 30) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  function openMobileMenu() {
    mobileMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-locked");
  }
  function closeMobileMenu() {
    mobileMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-locked");
  }
  navToggle.addEventListener("click", openMobileMenu);
  mobileMenuClose.addEventListener("click", closeMobileMenu);
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));

  /* ---------------- REVEAL ON SCROLL ---------------- */

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------------- INIT ---------------- */

  document.getElementById("year").textContent = new Date().getFullYear();

  renderSnapshot();
  renderTimeline();
  renderAchievements();
  renderProjects();
  renderSkills();
  renderDev();
  setupReveal();
})();
