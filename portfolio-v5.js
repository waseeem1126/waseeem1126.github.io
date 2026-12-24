/* Portfolio V5 — Habit Mate; load after portfolio-v4.js, before main.js. */
(() => {
  "use strict";

  const data = window.PORTFOLIO;
  const app = document.getElementById("app");
  if (!data || !app || window.portfolioV5Loaded) return;
  window.portfolioV5Loaded = true;

  const root = window.portfolioRoot || "./";
  const projectID = document.body.dataset.project ||
    new URLSearchParams(location.search).get("project") || "";
  const prototypeUrl = "https://www.figma.com/proto/QpDiUkvbH6IhVM8GvDGpds/Habit-Mate?node-id=393-1654&p=f&t=I35riThDMaYb4jjf-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=393%3A1654";

  Object.assign(data.assets, {
    habitmateCover: root + "assets/habitmate-cover.webp",
    habitmateHome: root + "assets/habitmate-home.webp",
    habitmateCalendar: root + "assets/habitmate-calendar.webp",
    habitmateEdit: root + "assets/habitmate-edit.webp",
    habitmateStreak: root + "assets/habitmate-streak.webp",
    habitmateWidget: root + "assets/habitmate-widget.webp"
  });

  const projects = {
    ar: {
      id: "habitmate",
      title: "Habit Mate",
      subtitle: "تصميم تطبيق لتتبّع العادات اليومية",
      group: "design",
      meta: "مشروع أكاديمي · تصميم تجربة وواجهة المستخدم",
      cover: "habitmateCover",
      summary: "تجربة رقمية تساعد المستخدمين على بناء عادات إيجابية والإقلاع عن العادات غير المرغوبة، من خلال تتبع الإنجاز اليومي والأهداف وسلاسل الاستمرارية في واجهة بسيطة وواضحة.",
      role: "المشاركة في تطوير الفكرة، وتصميم النموذج الأولي، وتصميم واجهات التطبيق وتجربة المستخدم النهائية.",
      context: "مشروع تصميم أكاديمي جماعي",
      tags: ["Figma", "تصميم UX/UI", "تصميم التطبيقات", "النماذج التفاعلية"],
      tools: ["Figma", "UI Design", "UX Design", "Prototyping"],
      sections: [
        {
          title: "نظرة عامة",
          text: "Habit Mate هو نموذج تفاعلي لتطبيق جوال يجمع بين بناء العادات اليومية وتتبع التقدم في الإقلاع عن العادات غير المرغوبة. يهدف التصميم إلى جعل رحلة التغيير أكثر وضوحاً وسهولة من خلال عرض الإنجازات والتقدم في مكان واحد."
        },
        {
          title: "دوري في المشروع",
          text: "شاركت مع الفريق في صياغة فكرة التطبيق وتطويرها، ثم في تصميم النموذج الأولي وتطوير واجهات المستخدم والتصميم النهائي للتطبيق.",
          bullets: [
            "المشاركة في تحديد فكرة التطبيق وتنظيم الخصائص الرئيسية.",
            "المشاركة في تصميم النموذج الأولي ومسارات التنقل بين الشاشات.",
            "المشاركة في تطوير التصميم النهائي والنموذج التفاعلي على Figma."
          ]
        },
        {
          title: "تجربة المستخدم والخصائص",
          bullets: [
            "عرض العادات الإيجابية والعادات التي يرغب المستخدم في الإقلاع عنها في الشاشة الرئيسية.",
            "تخصيص تكرار العادة، والهدف، ووقت تنفيذها والتذكيرات.",
            "متابعة الاستمرارية والإحصاءات والتقدم باستخدام التقويم.",
            "تصميم واجهة مصغرة تعرض مدة الاستمرارية على الشاشة الرئيسية للهاتف."
          ]
        },
        {
          title: "التصميم النهائي",
          text: "اعتمد التصميم على واجهة داكنة، وألوان مميزة للعادات، وتسلسل بصري واضح. تساعد البطاقات والأيقونات على تمييز كل عادة والوصول بسهولة إلى تفاصيلها."
        }
      ],
      gallery: [
        { asset: "habitmateHome", caption: "الشاشة الرئيسية · العادات اليومية" },
        { asset: "habitmateEdit", caption: "تخصيص العادة والأهداف والتذكيرات" },
        { asset: "habitmateCalendar", caption: "التقويم ومتابعة التقدم" },
        { asset: "habitmateStreak", caption: "مدة الاستمرارية والإحصاءات" },
        { asset: "habitmateWidget", caption: "واجهة مصغرة على الشاشة الرئيسية للهاتف" }
      ]
    },
    en: {
      id: "habitmate",
      title: "Habit Mate",
      subtitle: "Daily habit tracking app design",
      group: "design",
      meta: "Academic project · UI/UX Design",
      cover: "habitmateCover",
      summary: "A digital experience designed to help users build positive habits and break unwanted ones through daily progress tracking, personal goals and streaks in a clear, intuitive interface.",
      role: "Contributed to the project concept, initial prototype, user experience and final interface design.",
      context: "Collaborative academic design project",
      tags: ["Figma", "UI/UX Design", "Mobile App Design", "Prototyping"],
      tools: ["Figma", "UI Design", "UX Design", "Prototyping"],
      sections: [
        {
          title: "Overview",
          text: "Habit Mate is an interactive mobile app prototype that brings daily habit building and progress toward breaking unwanted habits into one experience. The design makes progress and daily accomplishments easier to understand."
        },
        {
          title: "My role",
          text: "I collaborated with the team on the app concept, initial prototype, user experience and final interface design.",
          bullets: [
            "Contributed to the concept and organization of the core features.",
            "Participated in early prototyping and defining navigation flows.",
            "Contributed to the final interface design and interactive prototype in Figma."
          ]
        },
        {
          title: "User experience and features",
          bullets: [
            "View positive habits and habits users want to break on the home screen.",
            "Customize repetition, goals, time of day and reminders.",
            "Review streaks, statistics and progress through the calendar.",
            "View streak duration at a glance with a home-screen widget design."
          ]
        },
        {
          title: "Final design",
          text: "The dark interface uses distinct habit colors and clear visual hierarchy. Cards and icons make it easy to differentiate habits and access their details."
        }
      ],
      gallery: [
        { asset: "habitmateHome", caption: "Home screen · Daily habits" },
        { asset: "habitmateEdit", caption: "Habit goals, settings and reminders" },
        { asset: "habitmateCalendar", caption: "Calendar and progress tracking" },
        { asset: "habitmateStreak", caption: "Streak duration and statistics" },
        { asset: "habitmateWidget", caption: "Phone home-screen widget concept" }
      ]
    }
  };

  // Replace the previous archived HabitFlow record with one visible Habit Mate record.
  for (const lang of ["ar", "en"]) {
    const t = data[lang];
    if (!t || !Array.isArray(t.projects)) continue;
    t.projects = t.projects.filter(p => p.id !== "habitflow" && p.id !== "habitmate");
    const aalam = t.projects.findIndex(p => p.id === "aalam");
    const firstData = t.projects.findIndex(p => p.group === "data");
    const pos = aalam >= 0 ? aalam + 1 : firstData >= 0 ? firstData : t.projects.length;
    t.projects.splice(pos, 0, projects[lang]);
  }

  // Reuse the original portfolio's styles and demo-card classes.
  const style = document.createElement("style");
  style.id = "portfolio-v5-styles";
  style.textContent = `
    .project-card.habitmate .project-visual {
      background: #082c25;
      padding: 0;
    }
    .project-card.habitmate .project-visual img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .detail-cover.habitmate {
      height: auto;
      aspect-ratio: 16 / 9;
      padding: 0;
      background: #082c25;
      align-self: center;
    }
    .detail-cover.habitmate img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .v5-habit-page .gallery-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }
    .v5-habit-page .gallery-image {
      height: clamp(280px, 36vw, 520px);
      background: #101310;
      padding: 12px;
    }
    .v5-habit-page .gallery-image img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .v5-habit-page .gallery-grid figcaption {
      text-align: center;
    }
    .v5-habit-demo .v3-demo-preview {
      padding: 0 !important;
      height: auto !important;
      aspect-ratio: auto !important;
      background: #082c25;
      overflow: hidden;
    }
    .v5-habit-demo .v3-demo-preview img {
      display: block;
      width: 100% !important;
      height: auto !important;
      max-height: none !important;
      object-fit: contain;
    }
    .v5-habit-demo {
      margin-block-start: 56px;
      margin-block-end: 32px;
    }
    @media (max-width: 780px) {
      .v5-habit-page .gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      .v5-habit-page .gallery-image { height: clamp(230px, 62vw, 440px); padding: 7px; }
    }
    @media (max-width: 420px) {
      .v5-habit-page .gallery-grid { grid-template-columns: minmax(0, 1fr); }
      .v5-habit-page .gallery-image { height: min(120vw, 460px); }
    }
  `;
  document.head.append(style);

  function makeDemoCard(ar) {
    const section = document.createElement("section");
    section.className = "v3-demo-section v5-habit-demo";
    const link = document.createElement("a");
    link.className = "v3-demo-card";
    link.href = prototypeUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const heading = document.createElement("div");
    heading.className = "v3-demo-heading";
    const h2 = document.createElement("h2");
    h2.textContent = ar ? "استكشف النموذج التفاعلي" : "Explore the Figma prototype";
    const arrow = document.createElement("span");
    arrow.className = "v3-demo-arrow";
    arrow.textContent = "↗";
    arrow.setAttribute("aria-hidden", "true");
    heading.append(h2, arrow);

    const preview = document.createElement("div");
    preview.className = "v3-demo-preview";
    const image = document.createElement("img");
    image.src = data.assets.habitmateCover;
    image.alt = ar ? "نموذج Habit Mate على فيجما" : "Habit Mate Figma prototype";
    image.loading = "lazy";
    preview.append(image);

    const footer = document.createElement("div");
    footer.className = "v3-demo-footer";
    const name = document.createElement("span");
    name.textContent = "Habit Mate";
    const platform = document.createElement("span");
    platform.textContent = "Figma · Prototype";
    footer.append(name, platform);

    link.append(heading, preview, footer);
    section.append(link);
    return section;
  }

  function enhance() {
    const main = app.querySelector("main.detail-page");
    if (projectID !== "habitmate" || !main || !main.querySelector(".detail-hero")) return;
    const ar = document.documentElement.lang === "ar";
    if (main.dataset.v5HabitEnhanced === "true") return;
    main.dataset.v5HabitEnhanced = "true";
    main.classList.add("v5-habit-page");
    const demo = makeDemoCard(ar);
    const next = main.querySelector(".next-project");
    if (next) next.before(demo);
    else main.append(demo);
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      enhance();
    });
  }
  new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  schedule();
})();
