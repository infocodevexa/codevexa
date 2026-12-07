/* ==========================================================================
   ESTATELY — property-details.ts
   Renders the property presentation page from the ?id= query parameter.
   ========================================================================== */

(function () {
  "use strict";

  function el(id: string): HTMLElement | null { return document.getElementById(id); }

  function boot(): void {
    const main = el("detailsMain");
    if (!main) { return; }

    const id = new URLSearchParams(location.search).get("id") || "";
    const list = EST_DATA.properties as Property[];
    const p = EST.findProperty(id) || list[0];
    const agent = EST.findAgent(p.agentId);
    const gallery = p.images.join("|");

    document.title = p.title + " — " + p.location + " | Estately";

    /* ----------------------------- Gallery ------------------------------ */
    const gWrap = el("detailsGallery");
    if (gWrap) {
      let thumbs = "";
      for (let i = 1; i < Math.min(5, p.images.length); i++) {
        thumbs +=
          '<div class="dg-thumb" data-gallery-index="' + i + '" data-gallery="' + gallery + '" role="button" tabindex="0" aria-label="Open photo ' + (i + 1) + '">' +
            '<img src="' + p.images[i] + '" alt="' + EST.esc(p.title) + " interior view " + (i + 1) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
            (i === 4 ? '<div class="dg-more">View all ' + p.images.length + " photos</div>" : "") +
          "</div>";
      }
      gWrap.innerHTML =
        '<div class="details-gallery">' +
          '<div class="dg-main" data-gallery-index="0" data-gallery="' + gallery + '" role="button" tabindex="0" aria-label="Open photo gallery">' +
            '<img src="' + p.images[0] + '" alt="' + EST.esc(p.title) + " exterior" + '" onerror="EST.imgFallback(this)">' +
          "</div>" +
          thumbs +
          '<button class="btn-est btn-sm gallery-btn" type="button" data-gallery-index="0" data-gallery="' + gallery + '">' +
            '<i class="bi bi-images"></i> View All Photos</button>' +
        "</div>";
      EST_GALLERY.bind();
    }

    /* ----------------------------- Main column -------------------------- */
    const badges =
      (p.featured ? '<span class="badge-est gold">Featured</span>' : "") +
      (p.isNew ? '<span class="badge-est">New Listing</span>' : "") +
      '<span class="badge-est dark">For ' + (p.listing === "rent" ? "Rent" : "Sale") + "</span>";

    const specs =
      '<div class="spec-grid">' +
        (p.beds > 0 ? '<div class="spec-cell"><i class="bi bi-door-open"></i><b>' + p.beds + "</b><span>Bedrooms</span></div>" : "") +
        (p.baths > 0 ? '<div class="spec-cell"><i class="bi bi-droplet"></i><b>' + p.baths + "</b><span>Bathrooms</span></div>" : "") +
        '<div class="spec-cell"><i class="bi bi-bounding-box"></i><b>' + (p.area > 0 ? p.area.toLocaleString("en-IN") : p.landArea.toLocaleString("en-IN")) + "</b><span>" + (p.area > 0 ? "Built-up sq ft" : "Land sq ft") + "</span></div>" +
        '<div class="spec-cell"><i class="bi bi-car-front"></i><b>' + p.parking + "</b><span>Parking</span></div>" +
      "</div>";

    let amenities = "";
    for (let i = 0; i < p.amenities.length; i++) {
      amenities += '<div class="amenity"><i class="bi ' + EST.amenityIcon(p.amenities[i]) + '"></i>' + EST.esc(EST.amenityLabel(p.amenities[i])) + "</div>";
    }

    let features = "";
    for (let i = 0; i < p.features.length; i++) {
      features += "<li><i class=\"bi bi-check2\"></i>" + EST.esc(p.features[i]) + "</li>";
    }

    main.innerHTML =
      '<div class="chip-row" style="margin-bottom:18px">' + badges + "</div>" +
      '<h1 class="details-title">' + EST.esc(p.title) + "</h1>" +
      '<div class="details-loc"><i class="bi bi-geo-alt"></i>' + EST.esc(p.address) + "</div>" +
      '<div class="details-price">' + EST.esc(p.priceLabel) + " <small>" + (p.listing === "rent" ? "per month" : "asking price") + "</small></div>" +
      specs +
      '<div class="section-sm" style="padding-top:0">' +
        '<h2 class="h3" style="margin-bottom:14px">Property Overview</h2>' +
        '<p class="lead" style="font-size:1rem">' + EST.esc(p.description) + "</p>" +
        '<ul class="check-list">' + features + "</ul>" +
      "</div>" +
      '<div class="section-sm" style="padding-top:0">' +
        '<h2 class="h3" style="margin-bottom:18px">Amenities</h2>' +
        '<div class="amenity-grid">' + amenities + "</div>" +
      "</div>" +
      '<div class="section-sm" style="padding-top:0">' +
        '<h2 class="h3" style="margin-bottom:18px">Property Information</h2>' +
        '<table class="table-est">' +
          "<tr><th>Property ID</th><td>EST-" + p.id.toUpperCase() + "</td></tr>" +
          "<tr><th>Listing status</th><td>" + EST.esc(p.status) + "</td></tr>" +
          "<tr><th>Property category</th><td>" + EST.esc(p.typeLabel) + "</td></tr>" +
          "<tr><th>Built-up area</th><td>" + (p.area > 0 ? p.area.toLocaleString("en-IN") + " sq ft" : "—") + "</td></tr>" +
          "<tr><th>Land area</th><td>" + (p.landArea > 0 ? p.landArea.toLocaleString("en-IN") + " sq ft" : "—") + "</td></tr>" +
          "<tr><th>Furnishing</th><td>" + EST.esc(p.furnishing) + "</td></tr>" +
          "<tr><th>Parking</th><td>" + p.parking + " covered</td></tr>" +
          "<tr><th>Year built</th><td>" + (p.yearBuilt > 0 ? p.yearBuilt : "—") + "</td></tr>" +
          "<tr><th>Reference</th><td>Illustrative demo listing — not a verified real property</td></tr>" +
        "</table>" +
      "</div>";

    /* ----------------------------- Sidebar ------------------------------ */
    const side = el("detailsSide");
    if (side && agent) {
      side.innerHTML =
        '<div class="agent-panel">' +
          '<div class="agent-panel-head">' +
            '<img src="' + agent.photo + '" alt="' + EST.esc(agent.name) + '" onerror="EST.imgFallback(this)">' +
            "<div><b>" + EST.esc(agent.name) + "</b><span>" + EST.esc(agent.role) + "</span></div>" +
          "</div>" +
          '<div class="agent-contact-list">' +
            '<a href="tel:' + agent.phone.replace(/\s/g, "") + '"><i class="bi bi-telephone"></i>' + EST.esc(agent.phone) + "</a>" +
            '<a href="mailto:' + agent.email + '"><i class="bi bi-envelope"></i>' + EST.esc(agent.email) + "</a>" +
            '<a href="https://wa.me/919840011223" rel="noopener"><i class="bi bi-whatsapp"></i>WhatsApp</a>' +
            '<a href="agent-details.html?id=' + agent.id + '"><i class="bi bi-person-badge"></i>View full profile</a>' +
          "</div>" +
          '<form data-enquiry-form data-context="property" novalidate>' +
            '<div class="form-field"><label class="form-label" for="enqName">Full name</label>' +
              '<input class="form-input" id="enqName" type="text" placeholder="Your name" required><span class="form-error"></span></div>' +
            '<div class="form-field"><label class="form-label" for="enqMobile">Mobile number</label>' +
              '<input class="form-input" id="enqMobile" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile" required><span class="form-error"></span></div>' +
            '<div class="form-field"><label class="form-label" for="enqEmail">Email</label>' +
              '<input class="form-input" id="enqEmail" type="email" placeholder="you@example.com" required><span class="form-error"></span></div>' +
            '<div class="form-field"><label class="form-label" for="enqDate">Preferred visit date</label>' +
              '<input class="form-input" id="enqDate" type="date" required><span class="form-error"></span></div>' +
            '<div class="form-field"><label class="form-label" for="enqMsg">Message</label>' +
              '<textarea class="form-textarea" id="enqMsg" rows="3" placeholder="I would like to schedule a viewing…"></textarea></div>' +
            '<button class="btn-est btn-block" type="submit">Request a Viewing</button>' +
            '<p class="form-hint" style="margin-top:10px">Demo form — your enquiry is validated locally and not sent anywhere.</p>' +
          "</form>" +
        "</div>";
      document.dispatchEvent(new CustomEvent("est:enquiry-ready"));
    }

    /* ----------------------------- Extras ------------------------------- */
    const extras = el("detailsExtras");
    if (extras) {
      extras.innerHTML =
        '<div class="split-media">' +
          '<div>' +
            '<div class="eyebrow">Neighbourhood</div>' +
            '<h2 class="h2" style="margin-bottom:16px">What is nearby</h2>' +
            '<p class="lead" style="font-size:0.98rem">Estimated distances from ' + EST.esc(p.location) + ". Figures are illustrative and should be verified independently.</p>" +
            '<div class="neigh-grid" style="margin-top:24px;grid-template-columns:1fr 1fr">' +
              '<div class="neigh-item"><i class="bi bi-mortarboard"></i><div><b>Schools</b><span>3 within 2 km</span></div></div>' +
              '<div class="neigh-item"><i class="bi bi-hospital"></i><div><b>Hospitals</b><span>2 within 3 km</span></div></div>' +
              '<div class="neigh-item"><i class="bi bi-bag"></i><div><b>Shopping</b><span>1.4 km</span></div></div>' +
              '<div class="neigh-item"><i class="bi bi-train-front"></i><div><b>Transit</b><span>2.1 km</span></div></div>' +
            "</div>" +
          "</div>" +
          '<div class="map-wrap"><div id="detailsMap" style="height:380px"></div></div>' +
        "</div>";
    }

    /* ----------------------------- Similar ------------------------------ */
    const track = el("similarTrack");
    if (track) {
      const similar = list.filter(function (x) { return x.id !== p.id && (x.type === p.type || x.city === p.city); }).slice(0, 6);
      const pool = similar.length ? similar : list.filter(function (x) { return x.id !== p.id; }).slice(0, 6);
      let html = "";
      for (let i = 0; i < pool.length; i++) {
        html += '<div style="width:min(360px,82vw)">' + EST.propertyCardHTML(pool[i], i) + "</div>";
      }
      track.innerHTML = html;
      if ((window as any).EST_CAROUSEL) { (window as any).EST_CAROUSEL.initAll(); }
      if ((window as any).EST_ANIM && (window as any).EST_ANIM.refresh) { (window as any).EST_ANIM.refresh(track); }
    }

    /* ----------------------------- Map ---------------------------------- */
    if ((window as any).EST_MAP) {
      (window as any).EST_MAP.initSingle("detailsMap", p.lat, p.lng, p.title, p.priceLabel);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
