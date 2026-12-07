/* ==========================================================================
   ESTATELY — property-map.ts
   OpenStreetMap Germany tiles, price markers and property filters.
   ========================================================================== */

const EST_MAP = (function () {
  "use strict";

  let map: any = null;
  let layer: any = null;
  let activeType = "all";
  let filtersBound = false;

  function hasLeaflet(): boolean {
    return typeof (window as any).L !== "undefined";
  }

  function showError(host: HTMLElement, message: string): void {
    host.innerHTML = '<div class="map-status" role="status">' + EST.esc(message) + "</div>";
  }

  function popupHTML(p: Property): string {
    return (
      '<div class="map-pop">' +
        '<img src="' + p.images[0] + '" alt="' + EST.esc(p.title) + '" onerror="EST.imgFallback(this)">' +
        '<div class="map-pop-body">' +
          "<b>" + EST.esc(p.title) + "</b>" +
          "<span>" + EST.esc(p.location) + "</span>" +
          "<strong>" + EST.esc(p.priceLabel) + "</strong>" +
          '<a href="property-details.html?id=' + p.id + '">View Details</a>' +
        "</div>" +
      "</div>"
    );
  }

  function priceIcon(L: any, label: string): any {
    return L.divIcon({
      className: "",
      html: '<div class="price-marker">' + EST.esc(label) + "</div>",
      iconSize: [92, 32],
      iconAnchor: [46, 16]
    });
  }

  function tileLayer(L: any, targetMap: any): void {
    L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
      maxZoom: 20,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Tiles by <a href="https://www.openstreetmap.de/">OpenStreetMap Germany</a>'
    }).addTo(targetMap);
  }

  function initSingle(id: string, lat: number, lng: number, title: string, price: string): void {
    const host = document.getElementById(id);
    if (!host) { return; }
    if (!hasLeaflet()) {
      showError(host, "Map library unavailable. Check your internet connection and reload.");
      return;
    }
    const L = (window as any).L;
    const singleMap = L.map(id, { scrollWheelZoom: false }).setView([lat, lng], 14);
    tileLayer(L, singleMap);
    L.marker([lat, lng], { icon: priceIcon(L, price) }).addTo(singleMap).bindPopup("<b>" + EST.esc(title) + "</b>");
    window.setTimeout(function () { singleMap.invalidateSize(); }, 240);
  }

  function bindFilters(): void {
    if (filtersBound) { return; }
    filtersBound = true;
    const chips = document.querySelectorAll("[data-map-type]");
    for (let i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        activeType = (chips[i] as HTMLElement).getAttribute("data-map-type") || "all";
        for (let j = 0; j < chips.length; j++) { chips[j].classList.toggle("is-active", j === i); }
        draw();
      });
    }
  }

  function initDiscovery(id: string): void {
    const host = document.getElementById(id);
    if (!host) { return; }
    bindFilters();
    if (!hasLeaflet()) {
      showError(host, "Map library unavailable. Check your internet connection and reload.");
      return;
    }
    const L = (window as any).L;
    map = L.map(id, { scrollWheelZoom: false }).setView([14.5, 78.2], 5);
    tileLayer(L, map);
    layer = L.layerGroup().addTo(map);
    draw();
    window.setTimeout(function () { map.invalidateSize(); }, 260);
  }

  function draw(): void {
    if (!map || !layer) { return; }
    const L = (window as any).L;
    layer.clearLayers();
    const list = EST_DATA.properties as Property[];
    const bounds: any[] = [];
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (activeType !== "all") {
        if (activeType === "commercial" && ["office", "retail", "commercial"].indexOf(p.type) === -1) { continue; }
        if (activeType !== "commercial" && p.type !== activeType) { continue; }
      }
      const marker = L.marker([p.lat, p.lng], { icon: priceIcon(L, p.priceLabel) });
      marker.bindPopup(popupHTML(p), { minWidth: 220 });
      marker.addTo(layer);
      bounds.push([p.lat, p.lng]);
    }
    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 11 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 12);
    }
  }

  function initNeighbourhood(id: string, lat: number, lng: number): void {
    initSingle(id, lat, lng, "Neighbourhood", "3 km radius");
  }

  return { initSingle: initSingle, initDiscovery: initDiscovery, initNeighbourhood: initNeighbourhood };
})();

(window as any)["EST_MAP"] = EST_MAP;
