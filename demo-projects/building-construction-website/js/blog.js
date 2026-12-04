(() => {
  const posts = window.KrishnaBlogPosts || [];
  const postsPerPage = 6;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  const formatDate = (value) => new Intl.DateTimeFormat('en', {
    day: 'numeric', month: 'long', year: 'numeric'
  }).format(new Date(`${value}T12:00:00`));

  const postUrl = (post) => `blog-post.html?slug=${encodeURIComponent(post.slug)}`;
  const displayCategory = (category) => ({
    Tips: 'Construction Tips',
    Construction: 'Construction Tips',
    Materials: 'Building Materials',
    Architecture: 'Architecture & Design',
    'Home Design': 'Architecture & Design'
  })[category] || category;

  const cardMarkup = (post, featured = false) => `
    <article class="${featured ? 'featured-blog-card' : 'blog-card'}">
      <a class="${featured ? 'featured-blog-image' : 'blog-card-image'}" href="${postUrl(post)}" aria-label="Read ${escapeHtml(post.title)}">
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" loading="${featured ? 'eager' : 'lazy'}" />
      </a>
      <div class="${featured ? 'featured-blog-body' : 'blog-card-body'}">
        <div class="blog-card-meta"><span>${escapeHtml(displayCategory(post.category))}</span><time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time></div>
        <h${featured ? '2' : '3'}><a href="${postUrl(post)}">${escapeHtml(post.title)}</a></h${featured ? '2' : '3'}>
        <p>${escapeHtml(post.excerpt)}</p>
        <a class="link-arrow" href="${postUrl(post)}">Read Article <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
      </div>
    </article>`;

  const initReveal = (root) => {
    const items = root.querySelectorAll('[data-blog-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    items.forEach((item) => observer.observe(item));
  };

  const initListing = () => {
    const grid = document.querySelector('#blogGrid');
    if (!grid) return;
    const listingUrl = new URL(`blog${location.search}`, location.href);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', listingUrl.href);
    if (!posts.length) {
      document.querySelector('#blogEmpty').hidden = false;
      return;
    }

    const featured = posts[0];
    document.querySelector('#blog-featured').innerHTML = cardMarkup(featured, true);
    const categories = ['Latest Articles', 'Construction Tips', 'Architecture & Design', 'Building Materials'];
    const categoryContainer = document.querySelector('#blogCategories');
    let activeCategory = 'Latest Articles';
    let activePage = Math.max(1, Number(new URLSearchParams(location.search).get('page')) || 1);
    let query = '';

    categoryContainer.innerHTML = categories.map((category, index) =>
      `<button class="blog-category${index === 0 ? ' is-active' : ''}" type="button" aria-pressed="${index === 0}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
    ).join('');

    const render = () => {
      const filtered = posts.filter((post) => {
        const categoryMatches = activeCategory === 'Latest Articles' || displayCategory(post.category) === activeCategory;
        const searchText = `${post.title} ${post.excerpt} ${displayCategory(post.category)} ${post.keyword} ${post.secondaryKeywords.join(' ')}`.toLowerCase();
        return categoryMatches && searchText.includes(query);
      });
      const pageCount = Math.max(1, Math.ceil(filtered.length / postsPerPage));
      activePage = Math.min(activePage, pageCount);
      const start = (activePage - 1) * postsPerPage;
      const visible = filtered.slice(start, start + postsPerPage);
      grid.innerHTML = visible.map((post) => `<div class="col-md-6" data-blog-reveal>${cardMarkup(post)}</div>`).join('');
      document.querySelector('#blogResultCount').textContent = filtered.length
        ? `Showing ${start + 1}–${Math.min(start + postsPerPage, filtered.length)} of ${filtered.length} articles`
        : 'No articles found';
      document.querySelector('#blogEmpty').hidden = filtered.length > 0;
      document.querySelector('#blogPagination').innerHTML = pageCount > 1
        ? Array.from({ length: pageCount }, (_, index) => {
          const page = index + 1;
          return `<a class="blog-page-link${page === activePage ? ' is-active' : ''}" href="blog.html?page=${page}"${page === activePage ? ' aria-current="page"' : ''}>${page}</a>`;
        }).join('')
        : '';
      initReveal(grid);
    };

    categoryContainer.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-category]');
      if (!button) return;
      activeCategory = button.dataset.category;
      activePage = 1;
      categoryContainer.querySelectorAll('button').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      render();
    });

    document.querySelector('#blogSearch').addEventListener('input', (event) => {
      query = event.target.value.trim().toLowerCase();
      activePage = 1;
      render();
    });

    document.querySelector('#recentPosts').innerHTML = posts.slice(1, 6).map((post) => `
      <li><a href="${postUrl(post)}"><span>${escapeHtml(displayCategory(post.category))}</span><strong>${escapeHtml(post.title)}</strong></a></li>
    `).join('');
    render();
  };

  const initNewsletter = () => {
    const form = document.querySelector('#newsletterForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      document.querySelector('#newsletterStatus').textContent =
        'This demo signup is not connected yet. Connect an email service before launch.';
      form.reset();
    });
  };

  const setMeta = (selector, attribute, value) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute(attribute, value);
  };

  const initArticle = () => {
    const article = document.querySelector('#blogArticle');
    if (!article) return;
    const slug = new URLSearchParams(location.search).get('slug');
    const index = posts.findIndex((post) => post.slug === slug);
    if (index < 0) {
      document.querySelector('#articleTitle').textContent = 'Article not found';
      document.querySelector('#articleIntro').textContent = 'This article may have moved. Browse the latest construction and design articles instead.';
      document.querySelector('#articleHeader').insertAdjacentHTML('beforeend', '<a class="btn btn-brand mt-4" href="blog.html">Back to Blog <i class="bi bi-arrow-right" aria-hidden="true"></i></a>');
      document.querySelector('#articleImage').closest('figure').hidden = true;
      document.querySelector('.article-layout').hidden = true;
      document.querySelector('#relatedProject').hidden = true;
      document.querySelector('.related-articles').hidden = true;
      document.querySelector('#articlePagination').hidden = true;
      document.title = 'Article Not Found | Krishna Developers and Promoters';
      setMeta('meta[name="description"]', 'content', 'This article could not be found. Browse construction and design articles from Krishna Developers and Promoters.');
      setMeta('meta[name="robots"]', 'content', 'noindex, follow');
      return;
    }

    const post = posts[index];
    const currentUrl = new URL(`blog-post?slug=${encodeURIComponent(post.slug)}`, location.href).href;
    const title = `${post.title} | Krishna Developers and Promoters`;
    document.title = title;
    setMeta('meta[name="description"]', 'content', post.excerpt);
    setMeta('link[rel="canonical"]', 'href', currentUrl);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', post.excerpt);
    setMeta('meta[property="og:image"]', 'content', post.image);
    setMeta('meta[property="og:url"]', 'content', currentUrl);
    setMeta('meta[property="article:published_time"]', 'content', post.date);
    setMeta('meta[property="article:modified_time"]', 'content', post.updated);
    setMeta('meta[property="article:author"]', 'content', post.author);
    setMeta('meta[name="keywords"]', 'content', [post.keyword, ...post.secondaryKeywords].join(', '));
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', post.excerpt);
    setMeta('meta[name="twitter:image"]', 'content', post.image);

    document.querySelector('#articleCategory').textContent = displayCategory(post.category);
    document.querySelector('#articleTitle').textContent = post.title;
    document.querySelector('#articleIntro').textContent = post.intro;
    document.querySelector('#articleBreadcrumb').textContent = post.title;
    document.querySelector('#articleAuthor').textContent = post.author;
    const date = document.querySelector('#articleDate');
    date.dateTime = post.date;
    date.textContent = formatDate(post.date);
    const updated = document.querySelector('#articleUpdated');
    updated.dateTime = post.updated;
    updated.textContent = formatDate(post.updated);
    document.querySelector('#articleReadingTime').textContent = `${post.readingTime} min read`;
    const image = document.querySelector('#articleImage');
    image.src = post.image;
    image.alt = post.imageAlt;
    document.querySelector('#articleImageCaption').textContent = `${post.imageAlt} · Sample editorial image`;

    const toc = document.querySelector('#articleToc');
    toc.innerHTML = post.sections.map((section, sectionIndex) => {
      const id = `article-section-${sectionIndex + 1}`;
      section.id = id;
      return `<li><a href="#${id}">${escapeHtml(section.heading)}</a></li>`;
    }).join('');

    const supportingImage = posts[(index + 1) % posts.length];
    document.querySelector('#articleContent').innerHTML = `
      <p class="article-disclaimer"><i class="bi bi-info-circle" aria-hidden="true"></i> Sample educational article. Verify all names, dates, recommendations and local requirements with qualified professionals before publishing or acting on this content.</p>
      ${post.sections.map((section, sectionIndex) => `
        <section class="article-section" id="${section.id}" data-blog-reveal>
          <h2>${escapeHtml(section.heading)}</h2><h3>${escapeHtml(section.subheading)}</h3>
          ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
          ${section.bullets ? `<ul>${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>` : ''}
          ${sectionIndex === 0 ? `<figure class="article-supporting-image"><img src="${escapeHtml(supportingImage.image)}" alt="${escapeHtml(supportingImage.imageAlt)}" loading="lazy" /><figcaption>${escapeHtml(supportingImage.imageAlt)} · Sample supporting image</figcaption></figure>` : ''}
        </section>`).join('')}
      <p>For project-specific advice, requirements and design decisions, consult qualified professionals who understand your site and local regulations.</p>`;
    initReveal(document.querySelector('#articleContent'));

    const shareUrl = encodeURIComponent(currentUrl);
    const shareTitle = encodeURIComponent(post.title);
    document.querySelector('#shareWhatsApp').href = `https://wa.me/?text=${shareTitle}%20${shareUrl}`;
    document.querySelector('#shareLinkedIn').href = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
    document.querySelector('#shareFacebook').href = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;

    const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 2);
    const fallbackRelated = posts.filter((item) => item.slug !== post.slug).slice(0, 2);
    document.querySelector('#relatedPosts').innerHTML = (related.length ? related : fallbackRelated)
      .map((item) => `<div class="col-md-6" data-blog-reveal>${cardMarkup(item)}</div>`).join('');
    initReveal(document.querySelector('#relatedPosts'));

    const project = document.querySelector('#relatedProject');
    project.innerHTML = `<div><p class="eyebrow"><span class="eyebrow-line"></span>Related Project</p><h2>${escapeHtml(post.project)}</h2><p>View the sample portfolio and replace this reference with a verified project connected to this article.</p></div><a class="btn btn-outline-brand" href="projects.html">Explore Projects <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>`;

    const previous = posts[index - 1];
    const next = posts[index + 1];
    document.querySelector('#articlePagination').innerHTML = `
      ${previous
        ? `<a class="article-page-control article-page-prev" href="${postUrl(previous)}"><span><i class="bi bi-arrow-left" aria-hidden="true"></i> Previous Article</span><strong>${escapeHtml(previous.title)}</strong></a>`
        : '<a class="article-page-control article-page-prev" href="blog.html"><span><i class="bi bi-arrow-left" aria-hidden="true"></i> Back to Blog</span><strong>Browse all articles</strong></a>'}
      ${next
        ? `<a class="article-page-control article-page-next" href="${postUrl(next)}"><span>Next Article <i class="bi bi-arrow-right" aria-hidden="true"></i></span><strong>${escapeHtml(next.title)}</strong></a>`
        : '<a class="article-page-control article-page-next" href="blog.html"><span>Back to Blog <i class="bi bi-arrow-right" aria-hidden="true"></i></span><strong>Browse all articles</strong></a>'}`;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: [post.image],
      datePublished: post.date,
      dateModified: post.updated,
      author: { '@type': 'Organization', name: post.author },
      publisher: { '@type': 'Organization', name: 'Krishna Developers and Promoters' },
      mainEntityOfPage: currentUrl,
      articleSection: displayCategory(post.category),
      keywords: [post.keyword, ...post.secondaryKeywords]
    };
    const schemaElement = document.createElement('script');
    schemaElement.type = 'application/ld+json';
    schemaElement.textContent = JSON.stringify(schema);
    document.head.append(schemaElement);
    const breadcrumbSchema = document.createElement('script');
    breadcrumbSchema.type = 'application/ld+json';
    breadcrumbSchema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: new URL('index.html', location.href).href },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: new URL('blog.html', location.href).href },
        { '@type': 'ListItem', position: 3, name: post.title, item: currentUrl }
      ]
    });
    document.head.append(breadcrumbSchema);
  };

  document.addEventListener('DOMContentLoaded', () => {
    initListing();
    initNewsletter();
    initArticle();
  });
})();
