(() => {
  const projects = window.KrishnaProjects || [];
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  const initProjectDetail = () => {
    const root = document.querySelector('#projectDetail');
    if (!root) return;
    const slug = new URLSearchParams(location.search).get('slug');
    const project = projects.find((item) => item.slug === slug);
    if (!project) {
      document.title = 'Project Not Found | Krishna Developers and Promoters';
      document.querySelector('meta[name="description"]')?.setAttribute('content', 'This project could not be found. Browse sample projects from Krishna Developers and Promoters.');
      document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, follow');
      root.innerHTML = '<section class="section"><div class="container text-center"><h1>Project not found</h1><p class="lead-text">This project may have moved. Browse our project portfolio instead.</p><a class="btn btn-brand" href="projects.html">Back to Our Projects <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div></section>';
      return;
    }

    const canonical = new URL(`project-detail?slug=${encodeURIComponent(project.slug)}`, location.href).href;
    const title = `${project.title} | Krishna Developers and Promoters`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', project.summary);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', project.summary);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', project.image);

    document.querySelector('#projectTitle').textContent = project.title;
    document.querySelector('#projectBreadcrumb').textContent = project.title;
    document.querySelector('#projectStatus').textContent = project.status;
    document.querySelector('#projectSummary').textContent = project.summary;
    document.querySelector('#projectFacts').innerHTML = `
      <span><i class="bi bi-grid" aria-hidden="true"></i>${escapeHtml(project.category)}</span>
      <span><i class="bi bi-geo-alt" aria-hidden="true"></i>${escapeHtml(project.location)}</span>
      <span><i class="bi bi-info-circle" aria-hidden="true"></i>Sample project information</span>`;

    const hero = document.querySelector('#projectHeroImage');
    hero.src = project.image;
    hero.alt = project.imageAlt;
    document.querySelector('#projectDetailsList').innerHTML = project.details.map((detail) =>
      `<li><i class="bi bi-check-circle-fill" aria-hidden="true"></i><span>${escapeHtml(detail)}</span></li>`
    ).join('');

    const progress = document.querySelector('#projectProgressBar');
    progress.style.width = `${project.progress}%`;
    progress.setAttribute('aria-valuenow', String(project.progress));
    document.querySelector('#projectProgressValue').textContent = `${project.progress}%`;
    const progressContainer = document.querySelector('.project-progress');
    progressContainer.setAttribute('aria-valuenow', String(project.progress));
    document.querySelector('#projectTimeline').innerHTML = project.timeline.map((step, index) => `
      <li class="${step.status === 'complete' ? 'is-complete' : ''} ${step.status === 'current' ? 'is-current' : ''}">
        <span class="detail-timeline-marker">${step.status === 'complete' ? '<i class="bi bi-check2" aria-hidden="true"></i>' : index + 1}</span>
        <span>${escapeHtml(step.label)} <small>${step.status === 'complete' ? 'Complete · Sample' : step.status === 'current' ? 'In progress · Sample' : 'Upcoming · Sample'}</small></span>
      </li>`).join('');

    document.querySelector('#projectGallery').innerHTML = project.gallery.map((image, index) => `
      <div class="col-md-6 col-lg-4" data-reveal><figure class="project-gallery-image">
        <img src="${escapeHtml(image.image)}" alt="${escapeHtml(image.alt)}" loading="lazy" />
        <figcaption>Sample gallery image ${index + 1}</figcaption>
      </figure></div>`).join('');

    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      image: [project.image, ...project.gallery.map((item) => item.image)],
      mainEntityOfPage: canonical,
      publisher: { '@type': 'Organization', name: 'Krishna Developers and Promoters' }
    });
    document.head.append(schema);
  };

  document.addEventListener('DOMContentLoaded', initProjectDetail);
})();
