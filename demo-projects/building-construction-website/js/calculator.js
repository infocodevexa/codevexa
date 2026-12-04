(() => {
  const form = document.querySelector('#costCalculator');
  if (!form) return;

  const constructionType = document.querySelector('#constructionType');
  const plotAreaInput = document.querySelector('#plotArea');
  const builtAreaInput = document.querySelector('#builtArea');
  const floorCountInput = document.querySelector('#floorCount');
  const finishSelect = document.querySelector('#finishLevel');
  const error = document.querySelector('#calculatorError');
  const result = document.querySelector('#estimateResult');
  const fields = [constructionType, plotAreaInput, builtAreaInput, floorCountInput, finishSelect];
  const sampleRates = {
    residential: {
      standard: [2100, 2800],
      premium: [2800, 3800],
      luxury: [3800, 5500]
    },
    commercial: {
      standard: [2500, 3500],
      premium: [3500, 4800],
      luxury: [4800, 6500]
    },
    institutional: {
      standard: [2300, 3200],
      premium: [3200, 4400],
      luxury: [4400, 6000]
    }
  };
  const names = {
    residential: 'Residential',
    commercial: 'Commercial',
    institutional: 'Institutional',
    standard: 'Standard',
    premium: 'Premium',
    luxury: 'Luxury'
  };
  const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalidFields = fields.filter((field) => !field.checkValidity());
    fields.forEach((field) => {
      if (field.checkValidity()) {
        field.removeAttribute('aria-invalid');
      } else {
        field.setAttribute('aria-invalid', 'true');
      }
    });

    if (invalidFields.length) {
      const firstInvalid = invalidFields[0];
      error.textContent = `${firstInvalid.labels[0].textContent.replace('*', '').trim()} must be within its allowed range.`;
      error.hidden = false;
      result.hidden = true;
      firstInvalid.focus();
      return;
    }

    error.hidden = true;
    const plotArea = Number(plotAreaInput.value);
    const builtArea = Number(builtAreaInput.value);
    const floorCount = Number(floorCountInput.value);
    const quality = finishSelect.value;
    const rates = sampleRates[constructionType.value]?.[quality];

    if (!rates) {
      error.textContent = 'Please select a valid construction type and quality.';
      error.hidden = false;
      result.hidden = true;
      constructionType.focus();
      return;
    }

    const floorMultiplier = 1 + (floorCount - 1) * 0.03;
    const minimumRate = rates[0] * floorMultiplier;
    const maximumRate = rates[1] * floorMultiplier;
    const minimum = builtArea * minimumRate;
    const maximum = builtArea * maximumRate;
    document.querySelector('#estimateRange').textContent =
      `${currency.format(minimum)} – ${currency.format(maximum)}`;
    document.querySelector('#estimateDetails').textContent =
      `${names[constructionType.value]} · ${plotArea.toLocaleString('en-IN')} sq. ft. plot · ${builtArea.toLocaleString('en-IN')} sq. ft. built-up area · ${floorCount} ${floorCount === 1 ? 'floor' : 'floors'} · ${names[quality]} quality. Based on sample rates of ${currency.format(rates[0])}–${currency.format(rates[1])} per sq. ft. and an illustrative 3% allowance per additional floor.`;
    result.hidden = false;
    result.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest'
    });
  });

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) {
        field.removeAttribute('aria-invalid');
      }
      if (!fields.some((item) => item.getAttribute('aria-invalid') === 'true')) {
        error.hidden = true;
      }
    });
    field.addEventListener('change', () => {
      if (field.checkValidity()) {
        field.removeAttribute('aria-invalid');
      }
      if (!fields.some((item) => item.getAttribute('aria-invalid') === 'true')) {
        error.hidden = true;
      }
    });
  });

  form.addEventListener('input', () => {
    if (fields.every((field) => field.checkValidity())) {
      error.hidden = true;
    }
  });
})();
