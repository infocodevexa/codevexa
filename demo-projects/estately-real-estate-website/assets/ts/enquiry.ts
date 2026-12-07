/* ==========================================================================
   ESTATELY — enquiry.ts
   Validation and simulated submission for enquiry, contact and seller forms,
   plus the drag-and-drop image upload preview.
   ========================================================================== */

(function () {
  "use strict";

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  const MOBILE_RE = /^[6-9]\d{9}$/;

  function fieldError(input: HTMLElement, message: string): void {
    const wrap = input.parentElement;
    const err = wrap ? (wrap.querySelector(".form-error") as HTMLElement | null) : null;
    if (message) {
      input.classList.add("is-invalid");
      if (err) { err.textContent = message; }
    } else {
      input.classList.remove("is-invalid");
      if (err) { err.textContent = ""; }
    }
  }

  function validate(form: HTMLFormElement): boolean {
    let ok = true;
    const required = form.querySelectorAll("[required]") as NodeListOf<HTMLInputElement>;
    for (let i = 0; i < required.length; i++) {
      const input = required[i];
      const val = (input.value || "").trim();
      if (!val) {
        fieldError(input, "This field is required.");
        ok = false;
        continue;
      }
      if (input.type === "email" && !EMAIL_RE.test(val)) {
        fieldError(input, "Enter a valid email address.");
        ok = false;
        continue;
      }
      if (input.type === "tel" && !MOBILE_RE.test(val)) {
        fieldError(input, "Enter a valid 10-digit Indian mobile number.");
        ok = false;
        continue;
      }
      if (input.type === "date") {
        const d = new Date(val);
        if (isNaN(d.getTime())) {
          fieldError(input, "Choose a valid date.");
          ok = false;
          continue;
        }
      }
      fieldError(input, "");
    }
    return ok;
  }

  function successBox(form: HTMLFormElement, message: string): void {
    let box = form.querySelector(".form-success") as HTMLElement | null;
    if (!box) {
      box = document.createElement("div");
      box.className = "form-success";
      form.appendChild(box);
    }
    box.innerHTML = '<i class="bi bi-check2-circle"></i><span>' + message + "</span>";
    window.setTimeout(function () {
      if (box && box.parentNode) { box.parentNode.removeChild(box); }
    }, 9000);
  }

  function bindForm(form: HTMLFormElement): void {
    if (form.getAttribute("data-bound") === "1") { return; }
    form.setAttribute("data-bound", "1");

    const inputs = form.querySelectorAll("input, textarea, select");
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener("input", function () {
        (inputs[i] as HTMLElement).classList.remove("is-invalid");
        const wrap = (inputs[i] as HTMLElement).parentElement;
        const err = wrap ? (wrap.querySelector(".form-error") as HTMLElement | null) : null;
        if (err) { err.textContent = ""; }
      });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validate(form)) {
        EST.toast("Please correct the highlighted fields", "err");
        const first = form.querySelector(".is-invalid") as HTMLElement | null;
        if (first) { first.focus(); }
        return;
      }
      const btn = form.querySelector("button[type=submit]") as HTMLButtonElement | null;
      if (btn) {
        const original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending…';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          successBox(form, "Thank you — your request has been recorded locally. This is a front-end demo; no message was transmitted to a server.");
          EST.toast("Request captured (demo)");
          form.reset();
          const preview = form.querySelector(".upload-preview");
          if (preview) { preview.innerHTML = ""; }
        }, 700);
      }
    });
  }

  function bindAllForms(): void {
    const forms = document.querySelectorAll("form[data-enquiry-form], form[data-contact-form], form[data-sell-form]");
    for (let i = 0; i < forms.length; i++) { bindForm(forms[i] as HTMLFormElement); }
  }

  function bindDropzone(): void {
    const zone = document.querySelector("[data-dropzone]") as HTMLElement | null;
    const input = document.querySelector("[data-file-input]") as HTMLInputElement | null;
    const preview = document.querySelector("[data-upload-preview]") as HTMLElement | null;
    if (!zone || !input || !preview) { return; }

    const addFiles = function (files: FileList | null): void {
      if (!files) { return; }
      for (let i = 0; i < files.length && i < 6; i++) {
        const file = files[i];
        if (!/^image\//.test(file.type)) { continue; }
        const reader = new FileReader();
        reader.onload = function (e) {
          const item = document.createElement("div");
          item.className = "up-item";
          item.innerHTML = '<img src="' + (e.target ? e.target.result : "") + '" alt="Selected property photo preview"><button type="button" aria-label="Remove image"><i class="bi bi-x"></i></button>';
          const rm = item.querySelector("button") as HTMLElement;
          rm.addEventListener("click", function () { item.remove(); });
          preview.appendChild(item);
        };
        reader.readAsDataURL(file);
      }
    };

    zone.addEventListener("click", function () { input.click(); });
    zone.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); input.click(); }
    });
    input.addEventListener("change", function () { addFiles(input.files); });

    ["dragenter", "dragover"].forEach(function (name) {
      zone.addEventListener(name, function (ev) { ev.preventDefault(); zone.classList.add("is-drag"); });
    });
    ["dragleave", "drop"].forEach(function (name) {
      zone.addEventListener(name, function (ev) { ev.preventDefault(); zone.classList.remove("is-drag"); });
    });
    zone.addEventListener("drop", function (ev: DragEvent) {
      addFiles(ev.dataTransfer ? ev.dataTransfer.files : null);
    });
  }

  function boot(): void {
    bindAllForms();
    bindDropzone();
  }

  document.addEventListener("est:enquiry-ready", function () {
    window.setTimeout(bindAllForms, 40);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
