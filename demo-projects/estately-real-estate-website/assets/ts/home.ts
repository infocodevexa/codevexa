/* ==========================================================================
   ESTATELY — home.ts
   Homepage section renderers and the hero search panel.
   ========================================================================== */

(function () {
  "use strict";

  function el(id: string): HTMLElement | null { return document.getElementById(id); }

  function renderFeatured(): void {
    const grid = el("featuredGrid");
    if (!grid) { return; }
    const list = (EST_DATA.properties as Property[]).filter(function (p) { return p.featured; }).slice(0, 6);
    EST.renderProperties(grid, list);
  }

  function renderProjects(): void {
    const track = el("projectsTrack");
    if (!track) { return; }
    const list = EST_DATA.projects as Project[];
    let html = "";
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      html +=
        '<div style="width:min(400px,84vw)">' +
          '<article class="project-card">' +
            '<div class="project-media">' +
              '<span class="project-status ' + p.statusKey + '">' + EST.esc(p.status) + "</span>" +
              '<img src="' + p.image + '" alt="' + EST.esc(p.name) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
            "</div>" +
            '<div class="project-body">' +
              '<div class="project-builder">' + EST.esc(p.builder) + "</div>" +
              "<h3>" + EST.esc(p.name) + "</h3>" +
              '<div class="pc-location"><i class="bi bi-geo-alt"></i>' + EST.esc(p.location) + "</div>" +
              '<div class="project-meta">' +
                "<div><span>Starting at</span><b>" + EST.esc(p.startingPrice) + "</b></div>" +
                "<div style=\"text-align:right\"><span>Completion</span><b>" + EST.esc(p.completion) + "</b></div>" +
              "</div>" +
              '<a class="btn-est-outline btn-sm btn-block" href="projects.html" style="margin-top:16px">Project Details</a>' +
            "</div>" +
          "</article>" +
        "</div>";
    }
    track.innerHTML = html;
    if ((window as any).EST_CAROUSEL) { (window as any).EST_CAROUSEL.initAll(); }
  }

  function renderAgents(): void {
    const track = el("agentsTrack");
    if (!track) { return; }
    const list = EST_DATA.agents as Agent[];
    let html = "";
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      html +=
        '<div style="width:min(320px,80vw)">' +
          '<article class="agent-card">' +
            '<div class="agent-media">' +
              '<img src="' + a.photo + '" alt="' + EST.esc(a.name) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
              '<div class="agent-social">' +
                '<a href="tel:' + a.phone.replace(/\s/g, "") + '" aria-label="Call ' + EST.esc(a.name) + '"><i class="bi bi-telephone"></i></a>' +
                '<a href="mailto:' + a.email + '" aria-label="Email ' + EST.esc(a.name) + '"><i class="bi bi-envelope"></i></a>' +
                '<a href="https://wa.me/919840011223" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>' +
              "</div>" +
            "</div>" +
            '<div class="agent-body">' +
              "<h3>" + EST.esc(a.name) + "</h3>" +
              '<div class="agent-role">' + EST.esc(a.role) + "</div>" +
              '<div class="agent-facts"><span>' + a.experience + " yrs</span><span>·</span><span>" + a.deals + " deals</span></div>" +
              '<a class="btn-est-outline btn-sm btn-block" href="agent-details.html?id=' + a.id + '">View Profile</a>' +
            "</div>" +
          "</article>" +
        "</div>";
    }
    track.innerHTML = html;
    if ((window as any).EST_CAROUSEL) { (window as any).EST_CAROUSEL.initAll(); }
  }

  function renderTestimonials(): void {
    const track = el("testiTrack");
    if (!track) { return; }
    const list = EST_DATA.testimonials as Testimonial[];
    let html = "";
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      let stars = "";
      for (let s = 0; s < 5; s++) { stars += '<i class="bi ' + (s < t.rating ? "bi-star-fill" : "bi-star") + '"></i>'; }
      html +=
        '<div style="width:min(420px,86vw)">' +
          '<article class="testi-card">' +
            '<div class="testi-quote">“</div>' +
            '<div class="testi-stars">' + stars + "</div>" +
            '<p class="testi-text">' + EST.esc(t.text) + "</p>" +
            '<div class="testi-user">' +
              '<img src="' + t.photo + '" alt="' + EST.esc(t.name) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
              "<div><b>" + EST.esc(t.name) + "</b><span>" + EST.esc(t.property) + "</span></div>" +
            "</div>" +
          "</article>" +
        "</div>";
    }
    track.innerHTML = html;
    if ((window as any).EST_CAROUSEL) { (window as any).EST_CAROUSEL.initAll(); }
  }

  function renderBlogs(filter?: string): void {
    const grid = el("blogGrid");
    if (!grid) { return; }
    const all = grid.getAttribute("data-all") === "true";
    let list = (EST_DATA.blogs as BlogPost[]).slice();
    if (filter && filter !== "all") {
      list = list.filter(function (b) { return b.category === filter; });
    } else if (!all) {
      list = list.slice(0, 3);
    }
    let html = "";
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      html +=
        '<article class="blog-card reveal-up" style="--i:' + i + '">' +
          '<div class="blog-media"><img src="' + b.image + '" alt="' + EST.esc(b.title) + '" loading="lazy" onerror="EST.imgFallback(this)"></div>' +
          '<div class="blog-body">' +
            '<div class="blog-cat">' + EST.esc(b.category) + "</div>" +
            "<h3><a href=\"blog-details.html?id=" + b.id + "\">" + EST.esc(b.title) + "</a></h3>" +
            '<p class="blog-excerpt">' + EST.esc(b.excerpt) + "</p>" +
            '<div class="blog-foot"><span>' + EST.esc(b.date) + "</span><span>" + EST.esc(b.readTime) + "</span></div>" +
          "</div>" +
        "</article>";
    }
    grid.innerHTML = html;
    if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) { (window as any).EST_ANIM.refresh(grid); }
  }

  function initHeroSearch(): void {
    const form = el("heroSearchForm") as HTMLFormElement | null;
    if (!form) { return; }

    const tabs = document.querySelectorAll("[data-hs-tab]");
    let listing = "sale";
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function () {
        listing = (tabs[i] as HTMLElement).getAttribute("data-hs-tab") || "sale";
        for (let j = 0; j < tabs.length; j++) { tabs[j].classList.toggle("is-active", j === i); }
      });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const loc = (el("hsLocation") as HTMLSelectElement | null);
      const type = (el("hsType") as HTMLSelectElement | null);
      const price = (el("hsPrice") as HTMLSelectElement | null);
      const beds = (el("hsBeds") as HTMLSelectElement | null);
      const q: string[] = [];
      q.push("listing=" + listing);
      if (loc && loc.value) { q.push("q=" + encodeURIComponent(loc.value)); }
      if (type && type.value) { q.push("type=" + type.value); }
      if (beds && beds.value) { q.push("beds=" + beds.value); }
      if (price && price.value) { q.push("max=" + price.value); }
      window.location.href = "properties.html?" + q.join("&");
    });
  }

  function initMap(): void {
    if ((window as any).EST_MAP) { (window as any).EST_MAP.initDiscovery("propertyMap"); }
  }

  /* ----------------------------- Projects page -------------------------- */

  function projectCardHTML(p: Project): string {
    return '<article class="project-card reveal-up">' +
      '<div class="project-media">' +
        '<span class="project-status ' + p.statusKey + '">' + EST.esc(p.status) + "</span>" +
        '<img src="' + p.image + '" alt="' + EST.esc(p.name) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
      "</div>" +
      '<div class="project-body">' +
        '<div class="project-builder">' + EST.esc(p.builder) + "</div>" +
        "<h3>" + EST.esc(p.name) + "</h3>" +
        '<div class="pc-location"><i class="bi bi-geo-alt"></i>' + EST.esc(p.location) + "</div>" +
        '<p class="pc-desc" style="-webkit-line-clamp:2">' + EST.esc(p.description) + "</p>" +
        '<div class="project-meta">' +
          "<div><span>Starting at</span><b>" + EST.esc(p.startingPrice) + "</b></div>" +
          '<div style="text-align:right"><span>Completion</span><b>' + EST.esc(p.completion) + "</b></div>" +
        "</div>" +
        '<div class="form-hint" style="margin-top:10px">' + EST.esc(p.units) + "</div>" +
        '<a class="btn-est-outline btn-sm btn-block" href="contact.html" style="margin-top:14px">Project Details</a>' +
      "</div></article>";
  }

  function renderProjectsGrid(filter?: string): void {
    const grid = el("projectsGrid");
    if (!grid) { return; }
    let list = EST_DATA.projects as Project[];
    if (filter && filter !== "all") {
      list = list.filter(function (p) { return p.statusKey === filter; });
    }
    let html = "";
    for (let i = 0; i < list.length; i++) { html += projectCardHTML(list[i]); }
    grid.innerHTML = html || '<div class="empty-state" style="grid-column:1/-1"><div class="es-icon"><i class="bi bi-building"></i></div><h3>No projects in this category</h3><p>Try another status filter.</p></div>';
    if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) { (window as any).EST_ANIM.refresh(grid); }
  }

  function initProjectTabs(): void {
    const tabs = document.querySelectorAll("[data-project-filter]");
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function () {
        for (let j = 0; j < tabs.length; j++) { tabs[j].classList.remove("is-active"); }
        tabs[i].classList.add("is-active");
        renderProjectsGrid((tabs[i] as HTMLElement).getAttribute("data-project-filter") || "all");
      });
    }
  }

  /* ----------------------------- Agents page ---------------------------- */

  function agentCardHTML(a: Agent): string {
    return '<article class="agent-card reveal-up">' +
      '<div class="agent-media">' +
        '<img src="' + a.photo + '" alt="' + EST.esc(a.name) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
        '<div class="agent-social">' +
          '<a href="tel:' + a.phone.replace(/\s/g, "") + '" aria-label="Call"><i class="bi bi-telephone"></i></a>' +
          '<a href="mailto:' + a.email + '" aria-label="Email"><i class="bi bi-envelope"></i></a>' +
          '<a href="https://wa.me/919840011223" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>' +
        "</div></div>" +
      '<div class="agent-body">' +
        "<h3>" + EST.esc(a.name) + "</h3>" +
        '<div class="agent-role">' + EST.esc(a.role) + "</div>" +
        '<p style="font-size:0.82rem;color:var(--muted);margin:0 0 12px">' + EST.esc(a.specialization) + "</p>" +
        '<div class="agent-facts"><span>' + a.experience + " yrs</span><span>·</span><span>" + a.deals + " deals</span></div>" +
        '<a class="btn-est-outline btn-sm btn-block" href="agent-details.html?id=' + a.id + '">View Profile</a>' +
      "</div></article>";
  }

  function renderAgentsGrid(): void {
    const grid = el("agentsGrid");
    if (!grid) { return; }
    const list = EST_DATA.agents as Agent[];
    let html = "";
    for (let i = 0; i < list.length; i++) { html += agentCardHTML(list[i]); }
    grid.innerHTML = html;
    if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) { (window as any).EST_ANIM.refresh(grid); }
  }

  function renderAgentProfile(): void {
    const host = el("agentProfile");
    if (!host) { return; }
    const id = new URLSearchParams(location.search).get("id") || "a1";
    const a = EST.findAgent(id) || (EST_DATA.agents as Agent[])[0];
    document.title = a.name + " — " + a.role + " | Estately";
    host.innerHTML =
      '<div class="split-media">' +
        '<div class="split-img" style="aspect-ratio:4/4.2"><img src="' + a.photo + '" alt="' + EST.esc(a.name) + '" onerror="EST.imgFallback(this)"></div>' +
        "<div>" +
          '<div class="eyebrow">Property advisor</div>' +
          '<h1 class="h1" style="margin-bottom:6px">' + EST.esc(a.name) + "</h1>" +
          '<div class="agent-role" style="margin-bottom:18px">' + EST.esc(a.role) + "</div>" +
          '<p class="lead">' + EST.esc(a.bio) + "</p>" +
          '<div class="spec-grid" style="grid-template-columns:repeat(3,1fr)">' +
            '<div class="spec-cell"><i class="bi bi-award"></i><b>' + a.experience + "</b><span>Years</span></div>" +
            '<div class="spec-cell"><i class="bi bi-house-check"></i><b>' + a.deals + "</b><span>Deals closed</span></div>" +
            '<div class="spec-cell"><i class="bi bi-translate"></i><b>3</b><span>Languages</span></div>" +
          "</div>" +
          '<div class="agent-contact-list">' +
            '<a href="tel:' + a.phone.replace(/\s/g, "") + '"><i class="bi bi-telephone"></i>' + EST.esc(a.phone) + "</a>" +
            '<a href="mailto:' + a.email + '"><i class="bi bi-envelope"></i>' + EST.esc(a.email) + "</a>" +
            '<a href="https://wa.me/919840011223" rel="noopener"><i class="bi bi-whatsapp"></i>WhatsApp</a>' +
          "</div>" +
          '<p class="form-hint">Specialisation: ' + EST.esc(a.specialization) + " · Languages: " + EST.esc(a.languages) + "</p>" +
          '<a class="btn-est" href="contact.html" style="margin-top:16px">Contact Agent <i class="bi bi-arrow-right"></i></a>' +
        "</div></div>";

    const listings = el("agentListings");
    if (listings) {
      const props = (EST_DATA.properties as Property[]).filter(function (p) { return p.agentId === a.id; });
      EST.renderProperties(listings, props);
    }
  }

  /* ----------------------------- Blog details --------------------------- */

  function renderBlogDetail(): void {
    const host = el("blogArticle");
    if (!host) { return; }
    const id = new URLSearchParams(location.search).get("id") || "b1";
    const posts = EST_DATA.blogs as BlogPost[];
    let post = posts[0];
    for (let i = 0; i < posts.length; i++) { if (posts[i].id === id) { post = posts[i]; } }
    document.title = post.title + " | Estately Journal";

    host.innerHTML =
      '<div class="article-body" style="max-width:900px">' +
        '<div class="eyebrow">' + EST.esc(post.category) + "</div>" +
        '<h1 class="h1" style="margin-bottom:18px">' + EST.esc(post.title) + "</h1>" +
        '<div class="article-meta">' +
          '<img src="' + post.authorImg + '" alt="' + EST.esc(post.author) + '" onerror="EST.imgFallback(this)">' +
          "<span>By " + EST.esc(post.author) + "</span><span>·</span><span>" + EST.esc(post.date) + "</span><span>·</span><span>" + EST.esc(post.readTime) + "</span>" +
        "</div>" +
      "</div>" +
      '<div class="article-hero"><img src="' + post.image + '" alt="' + EST.esc(post.title) + '" onerror="EST.imgFallback(this)"></div>' +
      '<div class="article-body">' + post.body +
        '<div class="share-row"><span>Share</span>' +
          '<a href="https://x.com" rel="noopener" aria-label="Share on X"><i class="bi bi-twitter-x"></i></a>' +
          '<a href="https://facebook.com" rel="noopener" aria-label="Share on Facebook"><i class="bi bi-facebook"></i></a>' +
          '<a href="https://linkedin.com" rel="noopener" aria-label="Share on LinkedIn"><i class="bi bi-linkedin"></i></a>' +
          '<a href="https://wa.me/" rel="noopener" aria-label="Share on WhatsApp"><i class="bi bi-whatsapp"></i></a>' +
        "</div>" +
      "</div>";

    const related = el("relatedArticles");
    if (related) {
      const others = posts.filter(function (b) { return b.id !== post.id; }).slice(0, 3);
      let html = "";
      for (let i = 0; i < others.length; i++) {
        const b = others[i];
        html += '<article class="blog-card reveal-up"><div class="blog-media"><img src="' + b.image + '" alt="' + EST.esc(b.title) + '" loading="lazy" onerror="EST.imgFallback(this)"></div>' +
          '<div class="blog-body"><div class="blog-cat">' + EST.esc(b.category) + '</div><h3><a href="blog-details.html?id=' + b.id + '">' + EST.esc(b.title) + '</a></h3>' +
          '<p class="blog-excerpt">' + EST.esc(b.excerpt) + '</p><div class="blog-foot"><span>' + EST.esc(b.date) + "</span><span>" + EST.esc(b.readTime) + "</span></div></div></article>";
      }
      related.innerHTML = html;
      if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) { (window as any).EST_ANIM.refresh(related); }
    }
  }

  function initBlogTabs(): void {
    const tabs = document.querySelectorAll("[data-blog-filter]");
    for (let i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function () {
        for (let j = 0; j < tabs.length; j++) { tabs[j].classList.remove("is-active"); }
        tabs[i].classList.add("is-active");
        renderBlogs((tabs[i] as HTMLElement).getAttribute("data-blog-filter") || "all");
      });
    }
  }

  function boot(): void {
    renderFeatured();
    renderProjects();
    renderAgents();
    renderTestimonials();
    renderBlogs();
    renderProjectsGrid();
    renderAgentsGrid();
    renderAgentProfile();
    renderBlogDetail();
    initProjectTabs();
    initBlogTabs();
    initHeroSearch();
    initMap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
