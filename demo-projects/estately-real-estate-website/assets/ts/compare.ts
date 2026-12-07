/* ==========================================================================
   ESTATELY — compare.ts
   Side-by-side comparison of up to three properties with difference
   highlighting and a mobile-friendly horizontal layout.
   ========================================================================== */

(function () {
  "use strict";

  interface Row {
    label: string;
    get: (p: Property) => string;
    numeric?: boolean;
  }

  const ROWS: Row[] = [
    { label: "Price", get: function (p) { return p.priceLabel; } },
    { label: "Listing", get: function (p) { return p.listing === "rent" ? "For Rent" : "For Sale"; } },
    { label: "Property type", get: function (p) { return p.typeLabel; } },
    { label: "Location", get: function (p) { return p.location; } },
    { label: "Bedrooms", get: function (p) { return p.beds > 0 ? String(p.beds) : "—"; } },
    { label: "Bathrooms", get: function (p) { return p.baths > 0 ? String(p.baths) : "—"; } },
    { label: "Built-up area", get: function (p) { return p.area > 0 ? p.area.toLocaleString("en-IN") + " sq ft" : "—"; } },
    { label: "Land area", get: function (p) { return p.landArea > 0 ? p.landArea.toLocaleString("en-IN") + " sq ft" : "—"; } },
    { label: "Parking", get: function (p) { return p.parking + " covered"; } },
    { label: "Furnishing", get: function (p) { return p.furnishing; } },
    { label: "Status", get: function (p) { return p.status; } },
    { label: "Amenities", get: function (p) { return p.amenities.length + " amenities"; } }
  ];

  function render(): void {
    const root = document.getElementById("compareRoot");
    if (!root) { return; }

    const ids = EST.getCompare();
    const list: Property[] = [];
    for (let i = 0; i < ids.length; i++) {
      const p = EST.findProperty(ids[i]);
      if (p) { list.push(p); }
    }

    if (!list.length) {
      root.innerHTML =
        '<div class="empty-state">' +
          '<div class="es-icon"><i class="bi bi-arrow-left-right"></i></div>' +
          "<h3>Nothing to compare yet</h3>" +
          "<p>Add up to three properties using the compare icon on any listing card.</p>" +
          '<a class="btn-est" href="properties.html">Browse Properties</a>' +
        "</div>";
      return;
    }

    let head = '<tr><th scope="col">Property</th>';
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      head +=
        "<th scope=\"col\"><div class=\"compare-head-card\">" +
          '<img src="' + p.images[0] + '" alt="' + EST.esc(p.title) + '" loading="lazy" onerror="EST.imgFallback(this)">' +
          "<b>" + EST.esc(p.title) + "</b><span>" + EST.esc(p.location) + "</span>" +
          '<button class="compare-remove" type="button" data-compare-remove="' + p.id + '">Remove</button>' +
        "</div></th>";
    }
    head += "</tr>";

    let body = "";
    for (let r = 0; r < ROWS.length; r++) {
      const row = ROWS[r];
      const values: string[] = [];
      for (let i = 0; i < list.length; i++) { values.push(row.get(list[i])); }
      const unique = values.filter(function (v, i, a) { return a.indexOf(v) === i; }).length > 1;
      body += "<tr><th scope=\"row\">" + row.label + "</th>";
      for (let i = 0; i < values.length; i++) {
        body += '<td class="' + (unique ? "is-diff" : "") + '">' + EST.esc(values[i]) + "</td>";
      }
      body += "</tr>";
    }

    let actions = "<tr><th scope=\"row\">Actions</th>";
    for (let i = 0; i < list.length; i++) {
      actions += '<td><a class="btn-est btn-sm" href="property-details.html?id=' + list[i].id + '">View Details</a></td>';
    }
    actions += "</tr>";

    root.innerHTML =
      '<div class="compare-scroll">' +
        '<table class="compare-table">' +
          "<thead>" + head + "</thead>" +
          "<tbody>" + body + actions + "</tbody>" +
        "</table>" +
      "</div>" +
      '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">' +
        '<button class="btn-est-outline" type="button" id="clearCompare">Clear Comparison</button>' +
        '<a class="btn-est" href="properties.html">Add Another Property</a>' +
      "</div>";

    const removes = root.querySelectorAll("[data-compare-remove]");
    for (let i = 0; i < removes.length; i++) {
      removes[i].addEventListener("click", function () {
        EST.toggleCompare((removes[i] as HTMLElement).getAttribute("data-compare-remove") || "");
        render();
      });
    }
    const clear = document.getElementById("clearCompare");
    if (clear) {
      clear.addEventListener("click", function () {
        EST.clearCompare();
        render();
      });
    }
  }

  function boot(): void {
    if (!document.getElementById("compareRoot")) { return; }
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
