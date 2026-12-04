(() => {
  const projects = window.KrishnaProjects || [];
  const grid = document.querySelector('#galleryGrid');
  if (!grid) return;

  const pageSize = 9;
  const mediaTabs = Array.from(document.querySelectorAll('[role="tab"][aria-controls]'));
  const mediaPanels = mediaTabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const buttons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const loadMore = document.querySelector('#galleryLoadMore');
  const resultCount = document.querySelector('#galleryResultCount');
  const lightbox = document.querySelector('#galleryLightbox');
  const lightboxImage = document.querySelector('#galleryLightboxImage');
  const lightboxCaption = document.querySelector('#galleryLightboxCaption');
  const closeButton = document.querySelector('#galleryLightboxClose');
  const previousButton = document.querySelector('#galleryLightboxPrev');
  const nextButton = document.querySelector('#galleryLightboxNext');

  const images = projects.flatMap((project) => project.gallery.map((image, index) => ({
    ...image,
    category: project.category.toLowerCase(),
    projectTitle: project.title,
    projectSlug: project.slug,
    projectStatus: project.status,
    statusKey: project.status.toLowerCase().startsWith('completed')
      ? 'completed'
      : project.status.toLowerCase().startsWith('ongoing')
        ? 'ongoing'
        : 'upcoming',
    imageNumber: index + 1
  })));

  let activeFilter = 'all';
  let visibleCount = pageSize;
  let filteredImages = [];
  let activeImageIndex = 0;
  let lastFocusedElement = null;
  let closeTimer = 0;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);

  const matchesFilter = (image) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ongoing' || activeFilter === 'completed') {
      return image.statusKey === activeFilter;
    }
    return image.category === activeFilter;
  };

  const render = () => {
    filteredImages = images.filter(matchesFilter);
    const shownImages = filteredImages.slice(0, visibleCount);
    grid.innerHTML = shownImages.map((image, index) => `
      <article class="gallery-card is-visible" data-reveal>
        <button class="gallery-card-image" type="button" data-gallery-image="${index}" aria-label="View ${escapeHtml(image.projectTitle)}, image ${image.imageNumber}: ${escapeHtml(image.alt)}">
          <img src="${escapeHtml(image.image)}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async" />
          <span class="gallery-card-overlay" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i><span>View image</span></span>
        </button>
        <div class="gallery-card-caption">
          <div><span class="gallery-card-category">${escapeHtml(image.category)}</span><h3>${escapeHtml(image.projectTitle)}</h3><span class="gallery-card-status">${escapeHtml(image.projectStatus)}</span></div>
          <a class="gallery-project-link" href="project-detail.html?slug=${encodeURIComponent(image.projectSlug)}" aria-label="View ${escapeHtml(image.projectTitle)} project details"><i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
        </div>
      </article>`).join('');

    resultCount.textContent = filteredImages.length
      ? `Showing ${shownImages.length} of ${filteredImages.length} sample images`
      : 'No images match this filter yet.';
    loadMore.hidden = shownImages.length >= filteredImages.length;
    grid.querySelectorAll('[data-gallery-image]').forEach((button) => {
      button.addEventListener('click', () => openLightbox(Number(button.dataset.galleryImage), button));
    });
  };

  const renderLightboxImage = () => {
    const image = filteredImages[activeImageIndex];
    if (!image) return;
    lightboxImage.src = image.image.replace('w=1100', 'w=1800');
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${image.projectTitle} · ${image.category} · ${image.projectStatus} · Image ${activeImageIndex + 1} of ${filteredImages.length}`;
  };

  const openLightbox = (index, trigger) => {
    window.clearTimeout(closeTimer);
    activeImageIndex = index;
    lastFocusedElement = trigger;
    renderLightboxImage();
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      lightbox.classList.add('is-open');
      closeButton.focus();
    });
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    closeTimer = window.setTimeout(() => {
      lightbox.hidden = true;
      if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
    }, 350);
  };

  const moveLightbox = (offset) => {
    activeImageIndex = (activeImageIndex + offset + filteredImages.length) % filteredImages.length;
    renderLightboxImage();
  };

  const activateMediaTab = (tab) => {
    mediaTabs.forEach((item, index) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      mediaPanels[index].hidden = !selected;
    });
  };

  mediaTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateMediaTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % mediaTabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + mediaTabs.length) % mediaTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = mediaTabs.length - 1;
      else return;
      event.preventDefault();
      activateMediaTab(mediaTabs[nextIndex]);
      mediaTabs[nextIndex].focus();
    });
  });

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.galleryFilter || 'all';
      visibleCount = pageSize;
      buttons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      render();
    });
  });

  loadMore.addEventListener('click', () => {
    visibleCount += pageSize;
    render();
  });
  closeButton.addEventListener('click', closeLightbox);
  previousButton.addEventListener('click', () => moveLightbox(-1));
  nextButton.addEventListener('click', () => moveLightbox(1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });

  render();
})();
