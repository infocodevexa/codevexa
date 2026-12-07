/* ==========================================================================
   ESTATELY — virtual-tour.ts
   A genuine interactive 3D concept model (Three.js) plus a clearly labelled
   room-by-room simulated walkthrough gallery.
   ========================================================================== */

(function () {
  "use strict";

  const ROOMS = [
    { key: "living", label: "Living Room", img: "1600210492486-724fe5c67fb0", note: "Double-height living area with courtyard glazing" },
    { key: "kitchen", label: "Kitchen", img: "1556909212-d5b604d0c90d", note: "Island kitchen with stone worktop and pantry wall" },
    { key: "bedroom", label: "Master Bedroom", img: "1616594039964-ae9021a400a0", note: "Principal suite with walk-in wardrobe" },
    { key: "pool", label: "Pool Deck", img: "1571003123894-1f0594d2b5d9", note: "Private courtyard pool and shaded deck" }
  ];

  let three: any = null;
  let scene: any = null;
  let camera: any = null;
  let renderer: any = null;
  let roomGroups: Record<string, any> = {};
  let activeRoom = "living";
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let theta = 0.6;
  let phi = 1.15;
  let radius = 9.5;
  let raf = 0;

  function hasThree(): boolean {
    return typeof (window as any).THREE !== "undefined";
  }

  function buildRoom(T: any, w: number, d: number, h: number, wallColor: number): any {
    const g = new T.Group();

    const floorMat = new T.MeshStandardMaterial({ color: 0xd9d2c4, roughness: 0.85 });
    const floor = new T.Mesh(new T.BoxGeometry(w, 0.12, d), floorMat);
    floor.position.y = -0.06;
    g.add(floor);

    const wallMat = new T.MeshStandardMaterial({ color: wallColor, roughness: 0.95, side: T.DoubleSide });
    const back = new T.Mesh(new T.BoxGeometry(w, h, 0.14), wallMat);
    back.position.set(0, h / 2, -d / 2);
    g.add(back);

    const left = new T.Mesh(new T.BoxGeometry(0.14, h, d), wallMat);
    left.position.set(-w / 2, h / 2, 0);
    g.add(left);

    const right = new T.Mesh(new T.BoxGeometry(0.14, h, d), wallMat);
    right.position.set(w / 2, h / 2, 0);
    g.add(right);

    const rug = new T.Mesh(new T.BoxGeometry(w * 0.55, 0.02, d * 0.5), new T.MeshStandardMaterial({ color: 0xc7a66a, roughness: 1 }));
    rug.position.set(0, 0.02, 0.4);
    g.add(rug);

    return g;
  }

  function addFurniture(T: any, group: any, kind: string): void {
    const wood = new T.MeshStandardMaterial({ color: 0x8b6f4e, roughness: 0.7 });
    const fabric = new T.MeshStandardMaterial({ color: 0x2f3d36, roughness: 0.95 });
    const light = new T.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.6 });

    if (kind === "living") {
      const sofa = new T.Mesh(new T.BoxGeometry(3.2, 0.7, 1.2), fabric);
      sofa.position.set(0, 0.35, 1.6);
      group.add(sofa);
      const backrest = new T.Mesh(new T.BoxGeometry(3.2, 0.7, 0.24), fabric);
      backrest.position.set(0, 0.9, 2.1);
      group.add(backrest);
      const table = new T.Mesh(new T.BoxGeometry(1.6, 0.1, 0.9), wood);
      table.position.set(0, 0.45, 0.2);
      group.add(table);
      for (let i = 0; i < 4; i++) {
        const leg = new T.Mesh(new T.BoxGeometry(0.08, 0.45, 0.08), wood);
        leg.position.set(i < 2 ? -0.7 : 0.7, 0.22, i % 2 === 0 ? -0.35 : 0.35);
        group.add(leg);
      }
      const lamp = new T.Mesh(new T.CylinderGeometry(0.16, 0.22, 0.5, 16), light);
      lamp.position.set(-2.2, 1.5, 1.8);
      group.add(lamp);
    }

    if (kind === "kitchen") {
      const counter = new T.Mesh(new T.BoxGeometry(4.4, 0.9, 0.9), light);
      counter.position.set(0, 0.45, -2.2);
      group.add(counter);
      const island = new T.Mesh(new T.BoxGeometry(2.6, 0.9, 1.1), wood);
      island.position.set(0, 0.45, 0.4);
      group.add(island);
      const top = new T.Mesh(new T.BoxGeometry(2.7, 0.08, 1.2), new T.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.4 }));
      top.position.set(0, 0.94, 0.4);
      group.add(top);
      for (let i = 0; i < 3; i++) {
        const stool = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.55, 14), fabric);
        stool.position.set(-0.9 + i * 0.9, 0.28, 1.3);
        group.add(stool);
      }
    }

    if (kind === "bedroom") {
      const bed = new T.Mesh(new T.BoxGeometry(2.4, 0.5, 3.2), light);
      bed.position.set(0, 0.35, 0.4);
      group.add(bed);
      const head = new T.Mesh(new T.BoxGeometry(2.4, 1.1, 0.2), wood);
      head.position.set(0, 0.75, -1.2);
      group.add(head);
      const throwMat = new T.MeshStandardMaterial({ color: 0xc7a66a, roughness: 1 });
      const throwB = new T.Mesh(new T.BoxGeometry(2.4, 0.1, 1.1), throwMat);
      throwB.position.set(0, 0.62, 1.2);
      group.add(throwB);
      const side = new T.Mesh(new T.BoxGeometry(0.5, 0.5, 0.5), wood);
      side.position.set(-1.7, 0.25, -0.9);
      group.add(side);
    }

    if (kind === "pool") {
      const water = new T.Mesh(new T.BoxGeometry(4.6, 0.1, 3.2), new T.MeshStandardMaterial({ color: 0x2f6f7e, roughness: 0.15, metalness: 0.3 }));
      water.position.set(0, 0.08, 0.2);
      group.add(water);
      for (let i = 0; i < 2; i++) {
        const lounger = new T.Mesh(new T.BoxGeometry(0.7, 0.16, 1.9), light);
        lounger.position.set(-2.2 + i * 1.1, 0.2, -2.0);
        group.add(lounger);
      }
      const palm = new T.Mesh(new T.CylinderGeometry(0.1, 0.14, 2.4, 10), wood);
      palm.position.set(2.6, 1.2, -2.2);
      group.add(palm);
    }
  }

  function initThree(): void {
    const host = document.getElementById("tourCanvasWrap");
    if (!host) { return; }

    if (!hasThree()) {
      host.innerHTML =
        '<div style="display:grid;place-items:center;height:100%;padding:32px;text-align:center;color:#c9d3cd">' +
          '<div><i class="bi bi-box" style="font-size:2rem;color:#C7A66A;display:block;margin-bottom:12px"></i>' +
          "<p style=\"margin:0;font-size:0.9rem\">The 3D model could not load. Use the room-by-room walkthrough below.</p></div>" +
        "</div>";
      return;
    }

    const T = (window as any).THREE;
    three = T;

    scene = new T.Scene();
    scene.background = new T.Color(0x1b2522);
    scene.fog = new T.Fog(0x1b2522, 14, 30);

    camera = new T.PerspectiveCamera(52, host.clientWidth / host.clientHeight, 0.1, 200);

    renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);

    scene.add(new T.AmbientLight(0xffffff, 0.55));
    const key = new T.DirectionalLight(0xfff2dc, 0.95);
    key.position.set(6, 12, 8);
    key.castShadow = true;
    scene.add(key);
    const fill = new T.PointLight(0xc7a66a, 0.6, 26);
    fill.position.set(-5, 5, -4);
    scene.add(fill);

    const rooms = ["living", "kitchen", "bedroom", "pool"];
    for (let i = 0; i < rooms.length; i++) {
      const g = buildRoom(T, 9, 9, 3.2, i === 3 ? 0x2b3a33 : 0xefece4);
      addFurniture(T, g, rooms[i]);
      g.visible = rooms[i] === activeRoom;
      roomGroups[rooms[i]] = g;
      scene.add(g);
    }

    updateCamera();
    animate();

    window.addEventListener("resize", function () {
      if (!renderer || !camera) { return; }
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) { return; }
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    host.addEventListener("pointerdown", function (ev: PointerEvent) {
      dragging = true;
      lastX = ev.clientX;
      lastY = ev.clientY;
      host.setPointerCapture(ev.pointerId);
    });
    host.addEventListener("pointermove", function (ev: PointerEvent) {
      if (!dragging) { return; }
      theta -= (ev.clientX - lastX) * 0.006;
      phi -= (ev.clientY - lastY) * 0.004;
      phi = Math.max(0.45, Math.min(1.5, phi));
      lastX = ev.clientX;
      lastY = ev.clientY;
      updateCamera();
    });
    host.addEventListener("pointerup", function () { dragging = false; });
    host.addEventListener("pointercancel", function () { dragging = false; });
    host.addEventListener("wheel", function (ev: WheelEvent) {
      ev.preventDefault();
      radius = Math.max(5.5, Math.min(16, radius + ev.deltaY * 0.006));
      updateCamera();
    }, { passive: false });

    const zin = document.getElementById("tourZoomIn");
    const zout = document.getElementById("tourZoomOut");
    const reset = document.getElementById("tourReset");
    if (zin) { zin.addEventListener("click", function () { radius = Math.max(5.5, radius - 1.2); updateCamera(); }); }
    if (zout) { zout.addEventListener("click", function () { radius = Math.min(16, radius + 1.2); updateCamera(); }); }
    if (reset) { reset.addEventListener("click", function () { theta = 0.6; phi = 1.15; radius = 9.5; updateCamera(); }); }
  }

  function updateCamera(): void {
    if (!camera) { return; }
    const x = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi) + 1.6;
    const z = radius * Math.sin(phi) * Math.cos(theta);
    camera.position.set(x, y, z);
    camera.lookAt(0, 1.1, 0);
  }

  function animate(): void {
    raf = requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) { return; }
    if (!dragging) { theta += 0.0009; updateCamera(); }
    renderer.render(scene, camera);
  }

  function setRoom(key: string): void {
    activeRoom = key;
    const keys = Object.keys(roomGroups);
    for (let i = 0; i < keys.length; i++) {
      roomGroups[keys[i]].visible = keys[i] === key;
    }
    const btns = document.querySelectorAll("[data-room]");
    for (let i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", (btns[i] as HTMLElement).getAttribute("data-room") === key);
    }
    const img = document.getElementById("tourRoomImage") as HTMLImageElement | null;
    const note = document.getElementById("tourRoomNote");
    for (let i = 0; i < ROOMS.length; i++) {
      if (ROOMS[i].key === key) {
        if (img) {
          img.src = "https://images.unsplash.com/photo-" + ROOMS[i].img + "?auto=format&fit=crop&w=1200&q=72";
          img.alt = ROOMS[i].label + " — demo walkthrough photograph";
        }
        if (note) { note.textContent = ROOMS[i].note; }
      }
    }
  }

  function boot(): void {
    const host = document.getElementById("tourCanvasWrap");
    if (!host) { return; }

    initThree();

    const btns = document.querySelectorAll("[data-room]");
    for (let i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        setRoom((btns[i] as HTMLElement).getAttribute("data-room") || "living");
      });
    }
    setRoom("living");

    window.addEventListener("pagehide", function () { if (raf) { cancelAnimationFrame(raf); } });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
