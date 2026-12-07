/* ==========================================================================
   ESTATELY — emi-calculator.ts
   Illustrative home-loan EMI calculator. Not a loan offer or financial advice.
   ========================================================================== */

(function () {
  "use strict";

  function el(id: string): HTMLElement | null { return document.getElementById(id); }

  function fmt(n: number): string {
    return "₹" + Math.round(n).toLocaleString("en-IN");
  }

  function boot(): void {
    const priceInput = el("emiPrice") as HTMLInputElement | null;
    if (!priceInput) { return; }

    const downInput = el("emiDown") as HTMLInputElement | null;
    const rateInput = el("emiRate") as HTMLInputElement | null;
    const yearsInput = el("emiYears") as HTMLInputElement | null;

    const priceOut = el("emiPriceOut");
    const downOut = el("emiDownOut");
    const rateOut = el("emiRateOut");
    const yearsOut = el("emiYearsOut");
    const loanOut = el("emiLoanOut");

    const emiValue = el("emiValue");
    const totalInterest = el("emiInterest");
    const totalPayment = el("emiTotal");
    const principalOut = el("emiPrincipal");
    const barPrincipal = el("barPrincipal");
    const barInterest = el("barInterest");
    const legendPrincipal = el("legendPrincipal");
    const legendInterest = el("legendInterest");

    function calculate(): void {
      const price = parseFloat(priceInput!.value) || 0;
      const downPct = parseFloat(downInput ? downInput.value : "20") || 0;
      const rate = parseFloat(rateInput ? rateInput.value : "8.5") || 0;
      const years = parseFloat(yearsInput ? yearsInput.value : "20") || 1;

      const down = (price * downPct) / 100;
      const principal = Math.max(0, price - down);
      const months = Math.max(1, Math.round(years * 12));
      const monthlyRate = rate / 12 / 100;

      let emi = 0;
      if (principal > 0) {
        emi = monthlyRate === 0
          ? principal / months
          : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      }
      const total = emi * months;
      const interest = Math.max(0, total - principal);

      if (priceOut) { priceOut.textContent = fmt(price); }
      if (downOut) { downOut.textContent = fmt(down) + " (" + downPct + "%)"; }
      if (rateOut) { rateOut.textContent = rate.toFixed(1) + "%"; }
      if (yearsOut) { yearsOut.textContent = years + " years"; }
      if (loanOut) { loanOut.textContent = fmt(principal); }

      if (emiValue) { emiValue.textContent = fmt(emi); }
      if (totalInterest) { totalInterest.textContent = fmt(interest); }
      if (totalPayment) { totalPayment.textContent = fmt(total); }
      if (principalOut) { principalOut.textContent = fmt(principal); }

      const pPct = total > 0 ? (principal / total) * 100 : 0;
      const iPct = total > 0 ? (interest / total) * 100 : 0;
      if (barPrincipal) { barPrincipal.style.width = pPct.toFixed(1) + "%"; }
      if (barInterest) { barInterest.style.width = iPct.toFixed(1) + "%"; }
      if (legendPrincipal) { legendPrincipal.textContent = "Principal " + pPct.toFixed(0) + "%"; }
      if (legendInterest) { legendInterest.textContent = "Interest " + iPct.toFixed(0) + "%"; }
    }

    const inputs = [priceInput, downInput, rateInput, yearsInput];
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i]) { inputs[i]!.addEventListener("input", calculate); }
    }

    const presetBtns = document.querySelectorAll("[data-emi-price]");
    for (let i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener("click", function () {
        const v = (presetBtns[i] as HTMLElement).getAttribute("data-emi-price") || "0";
        priceInput.value = v;
        for (let j = 0; j < presetBtns.length; j++) { presetBtns[j].classList.remove("is-active"); }
        presetBtns[i].classList.add("is-active");
        calculate();
      });
    }

    calculate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
