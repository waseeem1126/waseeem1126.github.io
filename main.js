/* ===========================================================
   PORTFOLIO APPLICATION — no frameworks or build tools
   =========================================================== */
(() => {
  "use strict";

  const data = window.PORTFOLIO;
  const app = document.getElementById("app");
  if (!data || !app) return;

  const search = new URLSearchParams(location.search);
  const projectID = document.body.dataset.project || search.get("project") || "";
  const root = typeof portfolioRoot === "string" ? portfolioRoot : "./";
  // Standard layout: case study files are inside projects/.
  // The homepage also works if you keep those HTML files beside index.html.
  let projectFolder = "projects/";
  let language = "en";
  try {
    language = localStorage.getItem("waseem-portfolio-language") === "ar" ? "ar" : "en";
  } catch (_) {}
  const tr = () => data[language];
  const media = key => data.assets[key] || "";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
  const homeHref = id => (projectID ? root + "index.html" : "") + "#" + id;
  const detailHref = id => location.protocol === "file:"
    ? root + "index.html?project=" + encodeURIComponent(id)
    : root + projectFolder + id + ".html";
  const tags = items => '<div class="tags">' + items.map(item => '<span>' + esc(item) + '</span>').join("") + '</div>';

  const icons = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.5A1.8 1.8 0 1 0 5 7.1a1.8 1.8 0 0 0 0-3.6ZM3.5 8.8h3v11.7h-3zM9 8.8h2.9v1.6h.1c.4-.8 1.5-1.9 3.5-1.9 3.2 0 5 2 5 5.8v6.2h-3.1v-6c0-2.1-.7-3.2-2.4-3.2-1.8 0-2.9 1.4-2.9 3.2v6H9z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.6c0 .26.18.57.69.48A10 10 0 0 0 12 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8v7a4 4 0 1 1-8 0V3Zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 14v5m-4 2h8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 8h14M5 16h14"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>'
  };

  function header() {
    const t = tr();
    const links = Object.entries(t.nav).map(([id, title]) =>
      '<a href="' + homeHref(id) + '" data-nav="' + id + '">' + esc(title) + '</a>'
    ).join("");
    return `
      <a class="skip-link" href="#main">${esc(t.skip)}</a>
      <header class="floating-header">
        <a class="brand" href="${homeHref("home")}" aria-label="${esc(t.name)}">wk<span>.</span></a>
        <nav class="nav-links" id="site-navigation" aria-label="${esc(t.menu)}">${links}</nav>
        <div class="nav-utilities">
          <button type="button" class="language" id="language" aria-label="${esc(t.language)}">${icons.globe}<span>${esc(t.language)}</span></button>
          <a class="nav-contact" href="${homeHref("contact")}">${esc(t.contactNav)}</a>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="site-navigation" aria-label="${esc(t.menu)}">${icons.menu}</button>
        </div>
      </header>`;
  }

  function image(assetKey, alt, classes = "", eager = false) {
    return '<img class="' + classes + '" src="' + esc(media(assetKey)) + '" alt="' + esc(alt) + '" loading="' + (eager ? "eager" : "lazy") + '" decoding="async">';
  }

  function socialLinks() {
    const p = data.profile;
    return `
      <div class="social-links">
        <a href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icons.linkedin}<span>LinkedIn</span></a>
        <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icons.github}<span>GitHub</span></a>
        <a href="mailto:${esc(p.email)}" aria-label="${esc(tr().email)}">${icons.mail}<span>${esc(tr().email)}</span></a>
      </div>`;
  }

  function resumeButton(className = "button button-ghost") {
    return '<button type="button" class="' + className + '" data-resume>' + icons.download + esc(tr().resume) + '</button>';
  }

  function hero() {
    const t = tr();
    return `
      <section class="hero container" id="home">
        <div class="hero-copy">
          <p class="availability"><span></span>${esc(t.open)}</p>
          <p class="intro-label">${esc(t.welcome)}</p>
          <h1>${esc(t.name)}</h1>
          <p class="hero-role">${esc(t.role)}</p>
          <p class="hero-description">${esc(t.intro)}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#work">${esc(t.explore)}</a>
            ${resumeButton()}
          </div>
          ${socialLinks()}
        </div>
        <div class="portrait-wrap">
          <div class="portrait-frame">${image("portrait",t.portrait,"portrait",true)}</div>
          <div class="portrait-caption"><span>${esc(t.name)}</span><span>${esc(t.location)}</span></div>
        </div>
      </section>
      <div class="container award-banner">
        <div class="award-mark">${icons.award}</div>
        <div class="award-text"><strong>${esc(t.award)}</strong><span>${esc(t.awardDetail)}</span></div>
        <a class="subtle-link" data-project-link="assll" href="${detailHref("assll")}">${esc(t.awardLink)}</a>
      </div>`;
  }

  function projectCard(project) {
    const t = tr();
    return `
      <article class="project-card ${esc(project.id)}">
        <a href="${detailHref(project.id)}" data-project-link="${esc(project.id)}" class="project-visual" aria-label="${esc(t.viewProject + ": " + project.title)}">
          ${project.cover ? image(project.cover,project.subtitle) : '<div class="cover-text">'+esc(project.title)+'</div>'}
        </a>
        <div class="project-content">
          <p class="meta">${esc(project.meta)}</p>
          <h3><a href="${detailHref(project.id)}" data-project-link="${esc(project.id)}">${esc(project.title)}</a></h3>
          <p class="project-subtitle">${esc(project.subtitle)}</p>
          <p class="project-description">${esc(project.summary)}</p>
          ${tags(project.tags)}
          <a href="${detailHref(project.id)}" data-project-link="${esc(project.id)}" class="subtle-link">${esc(t.viewProject)}</a>
        </div>
      </article>`;
  }

  function work() {
    const t = tr();
    return `
      <section class="container section" id="work">
        <div class="section-heading"><h2>${esc(t.workTitle)}</h2><p>${esc(t.workIntro)}</p></div>
        <div class="project-section">
          <div class="group-heading"><h3>${esc(t.designTitle)}</h3><p>${esc(t.designDesc)}</p></div>
          <div class="design-grid">${t.projects.filter(p=>p.group==="design").map(projectCard).join("")}</div>
        </div>
        <div class="project-section data-project-section">
          <div class="group-heading"><h3>${esc(t.dataTitle)}</h3><p>${esc(t.dataDesc)}</p></div>
          ${t.projects.filter(p=>p.group==="data").map(projectCard).join("")}
        </div>
      </section>`;
  }

  function about() {
    const t = tr();
    return `
      <section class="container section about-section" id="about">
        <h2>${esc(t.aboutTitle)}</h2>
        <div class="about-copy">
          <p class="large-paragraph">${esc(t.aboutP1)}</p><p>${esc(t.aboutP2)}</p>
          <div class="education">
            <span class="meta">${esc(t.education)}</span>
            <h3>${esc(t.university)}</h3>
            <p>${esc(t.degree)}</p><p>${esc(t.track)}</p><span class="muted">${esc(t.graduation)}</span>
          </div>
        </div>
      </section>`;
  }

  function experience() {
    const t = tr();
    return `
      <section class="container section" id="experience">
        <div class="section-heading"><h2>${esc(t.experienceTitle)}</h2></div>
        <div class="experience-list">${t.experience.map(job=>`
          <article class="experience-item">
            <div class="experience-date"><strong>${esc(job.date)}</strong><span>${esc(job.location)}</span></div>
            <div class="experience-content">
              <p class="meta">${esc(job.company)}</p><h3>${esc(job.role)}</h3><p class="department">${esc(job.department)}</p>
              <ul>${job.bullets.map(x=>'<li>'+esc(x)+'</li>').join("")}</ul>
            </div>
          </article>`).join("")}</div>
      </section>`;
  }

  function skills() {
    const t = tr();
    return `
      <section class="container section" id="skills">
        <div class="section-heading"><h2>${esc(t.skillsTitle)}</h2></div>
        <div class="skill-grid">${t.skills.map(item=>'<article class="skill-group"><h3>'+esc(item.name)+'</h3>'+tags(item.items)+'</article>').join("")}</div>
      </section>`;
  }

  function certCard(c) {
    const t = tr();
    return `
      <article class="certificate">
        <button type="button" class="certificate-image" data-image="${esc(c.asset)}" data-caption="${esc(c.title)}" aria-label="${esc(t.certView + ": " + c.title)}">
          ${image(c.asset,c.title)}
        </button>
        <div class="certificate-info">
          <p class="meta">${esc(c.issuer)}</p>
          <h3>${esc(c.title)}</h3>
          <p class="cert-description">${esc(c.desc)}</p>
          <div class="cert-date"><span>${esc(c.date)}</span><span>${esc(c.duration)}</span></div>
          <button type="button" class="subtle-link certificate-link" data-image="${esc(c.asset)}" data-caption="${esc(c.title)}">${esc(t.certView)}</button>
        </div>
      </article>`;
  }

  function certificates() {
    const t = tr();
    return `
      <section class="container section" id="certificates">
        <div class="section-heading"><h2>${esc(t.certificatesTitle)}</h2><p>${esc(t.certificatesIntro)}</p></div>
        <div class="cert-group"><h3>${esc(t.certData)}</h3><div class="certificate-grid">${t.certificates.filter(c=>c.category==="data").map(certCard).join("")}</div></div>
        <div class="cert-group"><h3>${esc(t.certDevops)}</h3><div class="certificate-grid">${t.certificates.filter(c=>c.category==="devops").map(certCard).join("")}</div></div>
      </section>`;
  }

  function contact() {
    const t = tr();
    return `
      <section class="container contact-section" id="contact">
        <div><h2>${esc(t.contactTitle)}</h2><p>${esc(t.contactCopy)}</p>
          <a class="contact-email" href="mailto:${esc(data.profile.email)}" dir="ltr">${esc(data.profile.email)}</a>
          <div class="hero-actions"><a class="button button-primary" href="mailto:${esc(data.profile.email)}">${icons.mail}${esc(t.email)}</a><button class="button button-ghost" id="copy-email" type="button">${esc(t.copyEmail)}</button>${resumeButton()}</div>
          <p class="copy-status" role="status" id="copy-status"></p>
          ${socialLinks()}
        </div>
      </section>`;
  }

  function footer() {
    const t = tr();
    return `<footer class="container footer"><a class="brand" href="${homeHref("home")}">wk<span>.</span></a><div><span>© ${new Date().getFullYear()} ${esc(t.name)}</span><span>${esc(t.footer)}</span></div><a class="subtle-link" href="${homeHref("home")}">${esc(t.backTop)}</a></footer>`;
  }

  function imageDialog() {
    const t = tr();
    return `<dialog id="image-dialog" class="image-dialog"><div class="dialog-top"><p id="dialog-caption"></p><button type="button" class="dialog-close" id="dialog-close" aria-label="${esc(t.close)}">×</button></div><div class="dialog-image"><img id="dialog-image" src="" alt=""></div></dialog>`;
  }

  function homepage() {
    return header() + '<main id="main">' + hero() + work() + about() + experience() + skills() + certificates() + contact() + '</main>' + footer() + imageDialog();
  }

  function detailPage() {
    const t = tr(), p = t.projects.find(item=>item.id===projectID);
    if (!p) return header()+'<main class="container section" id="main"><a class="button button-primary" href="'+homeHref("work")+'">'+esc(t.allProjects)+'</a></main>'+footer();
    const active = t.projects.filter(item=>item.group!=="archive");
    const next = active[(active.findIndex(item=>item.id===p.id)+1)%active.length];
    return `
      ${header()}
      <main class="container detail-page" id="main">
        <a class="subtle-link back-link" href="${homeHref("work")}">${esc(t.allProjects)}</a>
        <div class="detail-hero">
          <div class="detail-intro">
            <p class="meta">${esc(p.meta)}</p>
            <h1>${esc(p.title)}</h1>
            <h2>${esc(p.subtitle)}</h2>
            <p class="large-paragraph">${esc(p.summary)}</p>
            ${tags(p.tags)}
            ${p.live?'<a class="button button-primary" href="'+esc(data.profile.demo)+'" target="_blank" rel="noopener noreferrer">'+esc(t.liveDemo)+'</a>':""}
          </div>
          ${p.cover?'<button type="button" class="detail-cover '+esc(p.id)+'" data-image="'+esc(p.cover)+'" data-caption="'+esc(p.subtitle)+'" aria-label="'+esc(t.viewImage)+'">'+image(p.cover,p.subtitle,"",true)+'</button>':""}
        </div>
        ${p.stats?'<div class="stat-row">'+p.stats.map(s=>'<div><strong>'+esc(s.value)+'</strong><span>'+esc(s.label)+'</span></div>').join("")+'</div>':""}
        <div class="detail-body">
          <aside class="detail-sidebar">
            <h3>${esc(t.roleLabel)}</h3><p>${esc(p.role)}</p>
            <h3>${esc(t.context)}</h3><p>${esc(p.context)}</p>
            <h3>${esc(t.tools)}</h3>${tags(p.tags)}
          </aside>
          <div class="detail-article">${p.sections.map(s=>'<section><h2>'+esc(s.title)+'</h2>'+(s.text?'<p>'+esc(s.text)+'</p>':"")+(s.bullets?'<ul>'+s.bullets.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':"")+'</section>').join("")}</div>
        </div>
        ${p.gallery?.length?`<section class="detail-gallery"><h2>${esc(t.gallery)}</h2><div class="gallery-grid ${p.gallery.length===1?'one-image':''}">${p.gallery.map(g=>`<figure><button type="button" class="gallery-image" data-image="${esc(g.asset)}" data-caption="${esc(g.caption)}" aria-label="${esc(t.viewImage+': '+g.caption)}">${image(g.asset,g.caption)}</button><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div></section>`:""}
        ${p.acknowledgment?'<section class="credit-section"><h2>'+esc(t.credits)+'</h2><p>'+esc(p.acknowledgment)+'</p></section>':""}
        ${p.collaborators?.length?'<section class="credit-section"><h2>'+esc(t.team)+'</h2><div class="team-list">'+p.collaborators.map(n=>'<span dir="ltr">'+esc(n)+'</span>').join("")+'</div>'+(p.supervisor?'<h3>'+esc(t.supervisor)+'</h3><p>'+esc(p.supervisor)+'</p>':"")+'</section>':""}
        ${next?'<a class="next-project" href="'+detailHref(next.id)+'" data-project-link="'+esc(next.id)+'"><span>'+esc(t.nextProject)+'</span><strong>'+esc(next.title)+'</strong></a>':""}
      </main>
      ${footer()}${imageDialog()}`;
  }

  let observer;
  let lastFocused = null;

  function updateProjectLinks() {
    document.querySelectorAll("[data-project-link]").forEach(a => {
      a.href = detailHref(a.dataset.projectLink);
    });
  }

  // This checks folder layout, not the internet. If the page lives in the
  // root directory rather than projects/, links are updated automatically.
  async function detectProjectFolder() {
    if (location.protocol === "file:") return;
    try {
      const response = await fetch(root + "projects/assll.html", { method:"GET", cache:"no-store" });
      if (!response.ok || !(await response.text()).includes('data-project="assll"')) {
        const fallback = await fetch(root + "assll.html", { method:"GET", cache:"no-store" });
        if (fallback.ok && (await fallback.text()).includes('data-project="assll"')) projectFolder = "";
        else projectFolder = null;
      }
    } catch (_) { projectFolder = null; }
    if (projectFolder === null) {
      document.querySelectorAll("[data-project-link]").forEach(a => {
        a.href = root + "index.html?project=" + encodeURIComponent(a.dataset.projectLink);
      });
      projectFolder = "projects/";
    } else updateProjectLinks();
  }

  function downloadResume() {
    const source = media("cv");
    if (!source) return;
    const content = atob(source.split(",")[1]);
    const bytes = new Uint8Array(content.length);
    for (let i=0;i<content.length;i++) bytes[i]=content.charCodeAt(i);
    const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
    const a=document.createElement("a");
    a.href=url;a.download="Waseem-Khan-CV.pdf";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  function bind() {
    const t = tr();
    const menu = document.getElementById("menu-toggle"), nav=document.getElementById("site-navigation");
    const toggleMenu = open => {
      nav.classList.toggle("open",open); menu.setAttribute("aria-expanded",String(open));
      menu.setAttribute("aria-label",open?t.close:t.menu);
    };
    menu.addEventListener("click",()=>toggleMenu(menu.getAttribute("aria-expanded")!=="true"));
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>toggleMenu(false)));
    nav.addEventListener("keydown",e=>{if(e.key==="Escape"){toggleMenu(false);menu.focus()}});

    document.getElementById("language").addEventListener("click",()=>{
      const y=scrollY;
      const current=[...document.querySelectorAll("main section[id]")].filter(s=>s.getBoundingClientRect().top<180).pop();
      const sectionId=current?.id;
      const offset=current ? y-current.offsetTop : y;
      language=language==="en"?"ar":"en";
      try { localStorage.setItem("waseem-portfolio-language",language); } catch (_) {}
      render();
      requestAnimationFrame(()=>{
        const section=sectionId && document.getElementById(sectionId);
        window.scrollTo({top:Math.max(0,section?section.offsetTop+offset:y),behavior:"instant"});
        document.getElementById("language").focus({preventScroll:true});
      });
    });
    document.querySelectorAll("[data-resume]").forEach(b=>b.addEventListener("click",downloadResume));

    const dialog=document.getElementById("image-dialog");
    if (dialog) {
      const close=document.getElementById("dialog-close"), pic=document.getElementById("dialog-image");
      const caption=document.getElementById("dialog-caption");
      document.querySelectorAll("[data-image]").forEach(button=>button.addEventListener("click",()=>{
        lastFocused=button;pic.src=media(button.dataset.image);
        pic.alt=button.dataset.caption;caption.textContent=button.dataset.caption;
        if (typeof dialog.showModal==="function") dialog.showModal();
        else dialog.setAttribute("open","");
        close.focus();
      }));
      close.addEventListener("click",()=>dialog.close());
      dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
      dialog.addEventListener("close",()=>{pic.removeAttribute("src");lastFocused?.focus()});
    }

    const copy=document.getElementById("copy-email");
    if(copy)copy.addEventListener("click",async()=>{
      const status=document.getElementById("copy-status");
      try {await navigator.clipboard.writeText(data.profile.email);status.textContent=t.copied;}
      catch (_) {status.textContent=t.copyFailed;}
    });

    if (observer) observer.disconnect();
    if (!projectID && "IntersectionObserver" in window) {
      observer=new IntersectionObserver(entries=>{
        for (const entry of entries) if(entry.isIntersecting) {
          document.querySelectorAll("[data-nav]").forEach(link=>{
            const active=link.dataset.nav===entry.target.id;
            link.classList.toggle("active",active);
            if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");
          });
        }
      },{rootMargin:"-18% 0px -58% 0px"});
      document.querySelectorAll("#home,#work,#about,#experience,#certificates").forEach(s=>observer.observe(s));
    } else if(projectID) {
      document.querySelector('[data-nav="work"]')?.classList.add("active");
    }
    detectProjectFolder();
  }

  function render() {
    const t=tr();
    document.documentElement.lang=t.lang; document.documentElement.dir=t.dir;
    document.title=projectID ? (t.projects.find(p=>p.id===projectID)?.title || "")+" | "+t.name : t.title;
    app.innerHTML=projectID?detailPage():homepage();
    bind();
  }
  render();
  if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();
