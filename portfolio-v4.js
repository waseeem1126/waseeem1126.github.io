/* Portfolio V4 */

(() => {
  "use strict";

  const data = window.PORTFOLIO;
  const app = document.getElementById("app");

  if (!data || !app || window.portfolioV4Loaded) return;

  window.portfolioV4Loaded = true;

  const root = window.portfolioRoot || "./";

  const projectID =
    document.body.dataset.project ||
    new URLSearchParams(location.search).get("project") ||
    "";

  const figma = "https://www.figma.com/proto/bcoXnvWUX5lIhTzd9ibR1V/HCI_design-System_project?node-id=1-3&p=f&t=nEX89oKka37ela1D-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=783%3A7119&show-proto-sidebar=1";

  const whatsapp = "https://wa.me/966541342419";

  data.assets.aalamNewCover = root + "assets/aalam-cover.webp";


  /* ========================================
     CONTENT UPDATES — ARABIC AND ENGLISH
  ======================================== */

  for (const lang of ["ar", "en"]) {

    const ar = lang === "ar";
    const t = data[lang];

    if (!t) continue;


    /* HOMEPAGE */

    t.intro = ar
      ? "أصمم تجارب رقمية سهلة الاستخدام ومتاحة للجميع، وأحوّل البيانات إلى رؤى ذات قيمة، مع اهتمام بالتقنيات الحديثة."
      : "I design intuitive, accessible digital experiences, turn data into meaningful insights, and explore emerging technologies.";

    const { home, about, work, ...otherNav } = t.nav;

    t.nav = {
      home,
      about,
      work,
      ...otherNav
    };

    const get = id => t.projects.find(p => p.id === id);


    /* AALAM PROJECT */

    const aalam = get("aalam");

    if (aalam) {

      aalam.cover = "aalamNewCover";

      if (aalam.gallery) {

        aalam.gallery = aalam.gallery.filter(g =>
          !/widget/i.test(g.asset || "") &&
          !/واجهات مصغرة|واجهة مصغرة/i.test(g.caption || "")
        );

      }

      if (aalam.sections) {

        aalam.sections = aalam.sections.filter(s =>
          !/widget|الواجهات المصغرة/i.test(s.title || "")
        );

        aalam.sections.forEach(s => {

          if (s.bullets) {

            s.bullets = s.bullets.filter(b =>
              !/widget|الواجهات المصغرة/i.test(b)
            );

          }

        });

      }

    }


    /* HEART ATTACK DASHBOARD */

    const health = get("heart-attack");

    if (health) {

      health.summary = ar
        ? "نفّذت مشروعاً متكاملاً لتحليل البيانات الصحية خلال التدريب التعاوني في مكتب إدارة البيانات بجامعة الملك عبدالعزيز، بدءاً من تنظيف البيانات وتنظيمها باستخدام MySQL وPython، وصولاً إلى إنشاء لوحة معلومات تفاعلية باستخدام Power BI."
        : "I completed an end-to-end healthcare data analysis project during my internship at King Abdulaziz University's Data Management Office, from cleaning and organizing data with MySQL and Python to building an interactive Power BI dashboard.";

      health.role = ar
        ? "تنفيذ المشروع بالكامل: تنظيف البيانات وتحليلها وتصميم لوحة المعلومات."
        : "End-to-end implementation: data cleaning, analysis and dashboard development.";

      health.tags = [
        ...new Set([
          ...(health.tags || []),
          "MySQL",
          "Python"
        ])
      ];

      if (health.sections?.[0]) {

        health.sections[0].text = ar
          ? "بدأت المشروع ببيانات صحية غير منظمة، وتوليت تجهيزها وتحليلها ثم تحويل النتائج إلى لوحة معلومات تفاعلية تعرض مؤشرات مخاطر النوبات القلبية وعواملها ضمن مجموعة البيانات."
          : "I started with unorganized healthcare data and handled its preparation, analysis and visualization in an interactive dashboard presenting heart attack risk indicators and contributing factors within the dataset.";

      }

      if (health.sections?.[1]) {

        const prep = health.sections.find(s =>
          /data preparation|data cleaning|تجهيز البيانات|تنظيف البيانات/i.test(s.title || "")
        ) || health.sections[1];

        prep.text = ar
          ? "استخدمت MySQL وPython لتنظيف البيانات وتنظيمها وتجهيزها للتحليل، ثم حللتها وصممت التصورات والمخططات ولوحة المعلومات التفاعلية باستخدام Power BI."
          : "I used MySQL and Python to clean, organize and prepare the data for analysis, then analyzed it and developed the charts, visualizations and interactive dashboard in Power BI.";

      }

    }


    /* UMM AL-QURA UNIVERSITY DASHBOARD */

    const grads = get("graduates");

    if (grads) {

      grads.summary = ar
        ? "لوحة معلومات تفاعلية باستخدام Microsoft Excel لتحليل بيانات خريجي جامعة أم القرى واستعراض المؤشرات الأكاديمية والديموغرافية والإحصاءات الجامعية، مع الالتزام بالهوية البصرية لجامعة أم القرى."
        : "An interactive Microsoft Excel dashboard analyzing Umm Al-Qura University graduate data, academic and demographic indicators, and university statistics, designed in accordance with UQU's visual identity.";

      if (grads.stats) {

        grads.stats = grads.stats.filter(s =>
          Number(s.value) !== 3.02 &&
          !/متوسط المعدل|average gpa|mean gpa/i.test(s.label || "")
        );

      }

      const identity = grads.sections?.find(s =>
        /visual identity|الهوية البصرية/i.test(s.title || "")
      );

      if (identity) {

        identity.text = ar
          ? "التزمت بالهوية البصرية لجامعة أم القرى في تصميم لوحة المعلومات من حيث الألوان والخطوط، مع مراعاة التسلسل البصري وتناسق المخططات وتسهيل الوصول إلى المؤشرات والمعلومات."
          : "I followed Umm Al-Qura University's visual identity in the dashboard's colors and typography while ensuring a clear visual hierarchy, consistent charts and easy access to indicators and information.";

      }

    }

  }


  /* ========================================
     DESIGN AND VISUAL STYLES
  ======================================== */

  const style = document.createElement("style");

  style.id = "portfolio-v4-styles";

  style.textContent = `

    .v4-badge {

      display: inline-flex;
      align-items: center;
      gap: 8px;

      max-width: 100%;
      width: fit-content;

      margin-bottom: 14px;
      padding: 8px 12px;

      border: 1px solid var(--badge-line);
      border-radius: 9px;

      background: var(--badge-bg);
      color: var(--badge-text);

      font-size: 13px;
      font-weight: 700;
      white-space: normal;
      line-height: 1.5;

      box-shadow: 0 0 12px var(--badge-glow);

      animation: v4-glow 3.8s ease-in-out infinite;

    }


    .v4-badge svg {

      width: 20px;
      height: 20px;
      flex: 0 0 20px;

    }


    /* GOLDEN GRADUATION AWARD */

    .v4-award {

      --badge-text: #ffe09b;
      --badge-line: #99703e;
      --badge-bg: #2f2519;
      --badge-glow: #eab75635;

    }


    /* GREEN DIGITAL GOVERNMENT BADGE */

    .v4-dga {

      --badge-text: #a4f4cf;
      --badge-line: #337f69;
      --badge-bg: #153127;
      --badge-glow: #5ee6b036;

    }


    /* UMM AL-QURA VISUAL IDENTITY BADGE */

    .v4-uqu {

      --badge-text: #a9e3dc;
      --badge-line: #427e78;
      --badge-bg: #162d2b;
      --badge-glow: #5cd5c12c;

    }


    @keyframes v4-glow {

      0%, 100% {

        box-shadow: 0 0 8px var(--badge-glow);

      }

      50% {

        box-shadow: 0 0 24px var(--badge-glow);

      }

    }


    /* WHATSAPP */

    .social-links {

      flex-wrap: wrap;

    }

    .social-links .v4-whatsapp {

      color: #72dca3;

    }

    .social-links .v4-whatsapp:hover {

      color: #a4f4cf;

    }


    /* AALAM COVER */

    .project-card.aalam .project-visual {

      padding: 0;
      background: #082c25;

    }

    .project-card.aalam .project-visual img {

      object-fit: contain;
      filter: none;

    }

    .detail-cover.aalam {

      background: #082c25;
      padding: 0;

    }

    .detail-cover.aalam img {

      width: 100%;
      height: auto;
      object-fit: contain;

    }


    /* AALAM DEMO CARD */

    .v4-aalam-demo .v3-demo-preview {

      padding: 0 !important;
      height: auto !important;
      aspect-ratio: auto !important;

      overflow: hidden;
      background: #082c25;

    }

    .v4-aalam-demo .v3-demo-preview img {

      display: block;

      width: 100% !important;
      height: auto !important;
      max-height: none !important;

      object-fit: contain;

    }


    /* UNIVERSITY DASHBOARD STATS */

    .v4-graduates-page .stat-row {

      grid-template-columns: repeat(3, minmax(0, 1fr));

    }


    /* MOBILE RESPONSIVENESS */

    @media (max-width: 600px) {

      .v4-badge {

        font-size: 12px;
        padding: 7px 10px;

      }

      .v4-graduates-page .stat-row {

        grid-template-columns: 1fr;

      }

    }


    @media (prefers-reduced-motion: reduce) {

      .v4-badge {

        animation: none;

      }

    }

  `;

  document.head.append(style);


  /* ========================================
     ICONS
  ======================================== */

  const icon = paths =>

    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +

    paths +

    '</svg>';


  const trophy = icon(
    '<path d="M8 3h8v7a4 4 0 1 1-8 0V3Zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 14v5m-4 2h8"/>'
  );


  const shield = icon(
    '<path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3Z"/><path d="m8 12 3 3 5-6"/>'
  );


  const university = icon(
    '<path d="m3 8 9-5 9 5M5 10h14M6 10v9m6-9v9m6-9v9M3 21h18"/>'
  );


  const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.8 9.8 0 0 0-8.45 14.75L2 22l5.4-1.42A9.8 9.8 0 1 0 12 2Zm0 1.8a8 8 0 0 1 0 16c-1.5 0-2.9-.4-4.1-1.1l-.34-.2-3.03.8.81-2.97-.22-.36A8 8 0 0 1 12 3.8Zm-3.1 4c-.18 0-.45.04-.69.31-.24.27-.92.9-.92 2.2 0 1.3.94 2.55 1.07 2.73.13.18 1.86 2.85 4.51 4 .63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.08 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.12-.24-.18-.5-.31l-1.75-.83c-.24-.09-.42-.13-.6.13-.17.26-.67.83-.82 1-.15.18-.31.2-.57.07-.26-.13-1.11-.41-2.11-1.3-.78-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53l.4-.46c.13-.16.17-.27.26-.44.09-.18.04-.33-.02-.46l-.79-1.9c-.2-.5-.42-.55-.58-.56H8.9Z"/></svg>';


  /* ========================================
     PROJECT BADGES
  ======================================== */

  function badge(main, id, cls, svg, label) {

    const content = main.querySelector(
      ".project-card." + id + " .project-content"
    );

    if (!content || content.querySelector(".v4-badge")) return;

    const el = document.createElement("div");

    el.className = "v4-badge " + cls;

    el.innerHTML = svg;

    const span = document.createElement("span");

    span.textContent = label;

    el.append(span);

    content.prepend(el);

  }


  /* ========================================
     PAGE UPDATES
  ======================================== */

  function enhance() {

    const main = app.querySelector("main");

    if (!main || !app.querySelector(".floating-header")) return;

    const ar = document.documentElement.lang === "ar";


    /* HOMEPAGE */

    if (!projectID) {

      if (main.dataset.v4Enhanced) return;

      main.dataset.v4Enhanced = "true";


      /* Remove Old Award Banner */

      main.querySelector(".award-banner")?.remove();


      /* Remove Name And Country Under Portrait */

      main.querySelector(".portrait-caption")?.remove();


      /* Move About Before Projects */

      const about = main.querySelector("#about");

      const work = main.querySelector("#work");

      if (about && work && about.parentNode === work.parentNode) {

        work.before(about);

      }


      /* Add WhatsApp To Social Links */

      main.querySelectorAll(".social-links").forEach(group => {

        if (group.querySelector(".v4-whatsapp")) return;

        const a = document.createElement("a");

        a.className = "v4-whatsapp";

        a.href = whatsapp;

        a.target = "_blank";

        a.rel = "noopener noreferrer";

        a.setAttribute(
          "aria-label",
          ar ? "تواصل عبر واتساب" : "Contact via WhatsApp"
        );

        a.innerHTML = waIcon;

        const label = document.createElement("span");

        label.textContent = ar ? "واتساب" : "WhatsApp";

        a.append(label);

        group.append(a);

      });


      /* Graduation Project Award */

      badge(

        main,

        "assll",

        "v4-award",

        trophy,

        ar
          ? "المركز الأول · أفضل مشروع تخرج · إنجاز 2026 (HCI)"
          : "1st Place · Best Graduation Project · Enjaz 2026 (HCI)"

      );


      /* Aalam — Digital Government Authority */

      badge(

        main,

        "aalam",

        "v4-dga",

        shield,

        ar
          ? "مصمم وفق كود المنصات · هيئة الحكومة الرقمية"
          : "Designed with Kod Platforms · DGA"

      );


      /* UQU Visual Identity */

      badge(

        main,

        "graduates",

        "v4-uqu",

        university,

        ar
          ? "ملتزم بالهوية البصرية لجامعة أم القرى"
          : "Follows Umm Al-Qura University's visual identity"

      );

      return;

    }


    /* UNIVERSITY DASHBOARD */

    if (projectID === "graduates") {

      main.classList.add("v4-graduates-page");

      return;

    }


    /* Preserve ASSLL And Other Project Pages */

    if (projectID !== "aalam") return;


    /* AALAM PROJECT PAGE */

    const demo = main.querySelector(".v3-demo-section");

    if (!demo || main.dataset.v4Enhanced) return;

    main.dataset.v4Enhanced = "true";


    /* Remove Widgets Carousel */

    main.querySelector(".v3-carousel-section")?.remove();


    /* Update Figma Link */

    const link = demo.matches("a")
      ? demo
      : demo.querySelector("a");

    if (link) {

      link.href = figma;

      link.target = "_blank";

      link.rel = "noopener noreferrer";

    }


    /* Update Demo Image */

    const preview = demo.querySelector("img");

    if (preview) {

      preview.src = data.assets.aalamNewCover;

      preview.alt = ar
        ? "معاينة مشروع علم"
        : "Aalam project preview";

    }

    demo.classList.add("v4-aalam-demo");


    /* Move Demo To End Of Project */

    const next = main.querySelector(".next-project");

    if (next) {

      next.before(demo);

    } else {

      main.append(demo);

    }

  }


  /* ========================================
     INITIALIZE PORTFOLIO V4
  ======================================== */

  let pending = false;

  const schedule = () => {

    if (pending) return;

    pending = true;

    requestAnimationFrame(() => {

      pending = false;

      enhance();

    });

  };

  new MutationObserver(schedule).observe(app, {

    childList: true,

    subtree: true

  });

  schedule();

})();