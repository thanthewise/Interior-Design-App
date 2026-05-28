const products = {
  sofa: [
    {
      name: "IKEA SODERHAMN sofa",
      retailer: "IKEA",
      price: 899,
      color: "#8fa083",
      link: "https://www.ikea.com/us/en/p/soederhamn-sofa-gransel-natural-s79442161/",
    },
    {
      name: "IKEA KIVIK sofa",
      retailer: "IKEA",
      price: 899,
      color: "#9e9184",
      link: "https://www.ikea.com/us/en/p/kivik-sofa-tresund-anthracite-s39482837/",
    },
  ],
  table: [
    {
      name: "IKEA STOCKHOLM coffee table",
      retailer: "IKEA",
      price: 450,
      color: "#8b5b3d",
      link: "https://www.ikea.com/us/en/p/stockholm-coffee-table-walnut-veneer-70239710/",
    },
    {
      name: "IKEA STOCKHOLM 2025 table",
      retailer: "IKEA",
      price: 250,
      color: "#c49a67",
      link: "https://www.ikea.com/us/en/p/stockholm-2025-coffee-table-pine-natural-50594763/",
    },
  ],
  chair: [
    {
      name: "IKEA POANG armchair",
      retailer: "IKEA",
      price: 150,
      color: "#c87855",
      link: "https://www.ikea.com/us/en/p/poaeng-armchair-birch-veneer-gunnared-dark-gray-s09502059/",
    },
    {
      name: "IKEA EKENASET armchair",
      retailer: "IKEA",
      price: 299,
      color: "#466d80",
      link: "https://www.ikea.com/us/en/p/ekenaeset-armchair-kilanda-light-beige-30533493/",
    },
  ],
  lamp: [
    {
      name: "IKEA RANARP floor lamp",
      retailer: "IKEA",
      price: 70,
      color: "#f1c75b",
      link: "https://www.ikea.com/us/en/p/ranarp-floor-reading-lamp-black-00331383/",
    },
    {
      name: "IKEA HEKTAR floor lamp",
      retailer: "IKEA",
      price: 90,
      color: "#2f3533",
      link: "https://www.ikea.com/us/en/p/hektar-floor-lamp-dark-gray-70216544/",
    },
  ],
  rug: [
    {
      name: "IKEA LOHALS rug",
      retailer: "IKEA",
      price: 130,
      color: "#d7c9ae",
      link: "https://www.ikea.com/us/en/p/lohals-rug-flatwoven-natural-30511288/",
    },
    {
      name: "IKEA VINDUM rug",
      retailer: "IKEA",
      price: 199,
      color: "#87998d",
      link: "https://www.ikea.com/us/en/p/vindum-rug-high-pile-green-90445950/",
    },
  ],
  console: [
    {
      name: "IKEA BESTA TV bench",
      retailer: "IKEA",
      price: 360,
      color: "#4f5f64",
      link: "https://www.ikea.com/us/en/p/besta-tv-bench-with-doors-dark-gray-kallviken-dark-gray-s99564161/",
    },
    {
      name: "IKEA FJALLBO TV unit",
      retailer: "IKEA",
      price: 180,
      color: "#303333",
      link: "https://www.ikea.com/us/en/p/fjaellbo-tv-unit-black-00579034/",
    },
  ],
  plant: [
    {
      name: "IKEA FEJKA eucalyptus",
      retailer: "IKEA",
      price: 90,
      color: "#3f7e4b",
      link: "https://www.ikea.com/us/en/p/fejka-artificial-potted-plant-indoor-outdoor-eucalyptus-80600885/",
    },
    {
      name: "IKEA FEJKA monstera",
      retailer: "IKEA",
      price: 50,
      color: "#2f6e47",
      link: "https://www.ikea.com/us/en/p/fejka-artificial-potted-plant-indoor-outdoor-monstera-40395288/",
    },
  ],
};

const selected = Object.fromEntries(Object.keys(products).map((key) => [key, 0]));
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const steps = [...document.querySelectorAll(".step")];
const panels = [...document.querySelectorAll("[data-panel]")];
const budget = document.querySelector("#budget");
const budgetOut = document.querySelector("#budgetOut");
const roomType = document.querySelector("#roomType");
const keepItems = document.querySelector("#keepItems");
const style = document.querySelector("#style");
const styleNotes = document.querySelector("#styleNotes");
const productsEl = document.querySelector("#products");
const swapList = document.querySelector("#swapList");
const buyList = document.querySelector("#buyList");
const designBrief = document.querySelector("#designBrief");
const aiSummary = document.querySelector("#aiSummary");
const fitScore = document.querySelector("#fitScore");
const cartTotal = document.querySelector("#cartTotal");
const roomStage = document.querySelector(".room-stage");
const selectedItem = document.querySelector("#selectedItem");
const optionPanel = document.querySelector("#optionPanel");
const optionTitle = document.querySelector("#optionTitle");
const optionList = document.querySelector("#optionList");
const closeOptions = document.querySelector("#closeOptions");
const generateBtn = document.querySelector("#generateBtn");
const backStep = document.querySelector("#backStep");
const nextStep = document.querySelector("#nextStep");
const stepOrder = ["scan", "design", "edit", "buy"];

function activeProduct(zone) {
  return products[zone][selected[zone]];
}

function getTotal() {
  return Object.keys(selected).reduce((sum, zone) => sum + activeProduct(zone).price, 0);
}

function renderProducts() {
  productsEl.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      return `
        <a class="product-card" href="${item.link}">
          <span class="product-swatch" style="--swatch:${item.color}"></span>
          <div>
            <h3 title="${item.name}">${item.name}</h3>
            <p>${item.retailer} · est. ${currency.format(item.price)}</p>
          </div>
          <strong>Buy</strong>
        </a>
      `;
    })
    .join("");

  Object.keys(products).forEach((zone) => {
    const element = document.querySelector(`[data-zone="${zone}"]`);
    if (element) {
      element.style.background = activeProduct(zone).color;
      element.style.color = activeProduct(zone).color;
    }
  });

  cartTotal.textContent = currency.format(getTotal());
  renderBuyList();
}

function renderBuyList() {
  buyList.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      return `
        <a class="buy-row" href="${item.link}">
          <span>
            <strong>${item.name}</strong>
            <span>${item.retailer} · est. ${currency.format(item.price)}</span>
          </span>
          <b>Buy</b>
        </a>
      `;
    })
    .join("");
}

function applyProduct(zone, index) {
  selected[zone] = index;
  renderProducts();
  renderSwaps();
  writeBrief();
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.toggle("is-selected", item.dataset.zone === zone));
  const item = activeProduct(zone);
  showOptions(zone, `${zone[0].toUpperCase() + zone.slice(1)} changed to ${item.name}.`);
}

function swapZone(zone) {
  applyProduct(zone, (selected[zone] + 1) % products[zone].length);
}

function getOptionFit(item) {
  const totalWithoutItem = getTotal() - activeProduct(currentOptionZone).price;
  const projectedTotal = totalWithoutItem + item.price;
  const budgetRoom = Number(budget.value) - projectedTotal;
  if (budgetRoom >= 250) return "Best fit";
  if (budgetRoom >= 0) return "Within budget";
  return `${currency.format(Math.abs(budgetRoom))} over`;
}

let currentOptionZone = "sofa";

function showOptions(zone, message) {
  currentOptionZone = zone;
  const label = zone === "table" ? "coffee table" : zone;
  optionTitle.textContent = `${label[0].toUpperCase() + label.slice(1)} options`;
  selectedItem.textContent = message || `Choose a ${label} that fits your budget, style, and room scan.`;
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.toggle("is-selected", item.dataset.zone === zone));
  optionList.innerHTML = products[zone]
    .map((item, index) => {
      const isSelected = selected[zone] === index;
      return `
        <article class="option-card ${isSelected ? "is-selected" : ""}">
          <span style="--swatch:${item.color}"></span>
          <span>
            <strong>${item.name}</strong>
            <small>${item.retailer} · est. ${currency.format(item.price)} · ${getOptionFit(item)}</small>
          </span>
          <span class="option-actions">
            <button data-option-zone="${zone}" data-option-index="${index}">${isSelected ? "Selected" : "Use"}</button>
            <a href="${item.link}">Buy</a>
          </span>
        </article>
      `;
    })
    .join("");
  optionPanel.hidden = false;
}

function renderSwaps() {
  if (!swapList) return;
  swapList.innerHTML = Object.keys(products)
    .map((zone) => {
      const item = activeProduct(zone);
      const next = products[zone][(selected[zone] + 1) % products[zone].length];
      return `
        <article class="swap-item">
          <header>
            <h3>${zone[0].toUpperCase() + zone.slice(1)}</h3>
            <div class="swap-actions">
              <a href="${item.link}">Buy</a>
              <button data-swap="${zone}">Swap</button>
            </div>
          </header>
          <p>${item.name} matches the brief. Suggested alternative: ${next.name}.</p>
        </article>
      `;
    })
    .join("");
}

function writeBrief() {
  const total = getTotal();
  const underBudget = total <= Number(budget.value);
  const inspoCount = document.querySelector("#inspoUpload").files.length;
  const inspiration = inspoCount ? `${inspoCount} uploaded inspiration file${inspoCount > 1 ? "s" : ""}` : "uploaded inspiration";
  const score = underBudget ? 92 : Math.max(71, 92 - Math.ceil((total - Number(budget.value)) / 120));
  fitScore.textContent = `${score}%`;
  document.querySelector("#planTitle").textContent = `${style.value} ${roomType.value.toLowerCase()}`;
  const budgetLine = underBudget ? "inside budget" : `${currency.format(total - Number(budget.value))} over budget`;
  const text = `Sofai plan: ${style.value} for a ${roomType.value.toLowerCase()}, based on ${inspiration}, keeping ${keepItems.value}. The selected real-product package is ${budgetLine} at ${currency.format(total)}.`;
  designBrief.textContent = text;
  aiSummary.textContent = `${text} Swap any product to rebalance cost, color, or layout fit.`;
}

function activateStep(name) {
  document.body.dataset.currentStep = name;
  steps.forEach((step) => step.classList.toggle("is-active", step.dataset.step === name));
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== name;
  });
  const index = stepOrder.indexOf(name);
  backStep.disabled = index === 0;
  nextStep.disabled = index === stepOrder.length - 1;
  nextStep.textContent = name === "design" ? "Generate" : name === "edit" ? "Buy" : "Next";
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
}

steps.forEach((step) => step.addEventListener("click", () => activateStep(step.dataset.step)));

backStep.addEventListener("click", () => {
  const index = stepOrder.indexOf(document.body.dataset.currentStep);
  if (index > 0) activateStep(stepOrder[index - 1]);
});

nextStep.addEventListener("click", () => {
  const currentStep = document.body.dataset.currentStep;
  if (currentStep === "design") {
    writeBrief();
    roomStage.animate(
      [
        { transform: "scale(0.985)", filter: "saturate(0.85)" },
        { transform: "scale(1)", filter: "saturate(1.08)" },
      ],
      { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    activateStep("edit");
    return;
  }
  const index = stepOrder.indexOf(currentStep);
  if (index < stepOrder.length - 1) activateStep(stepOrder[index + 1]);
});

budget.addEventListener("input", () => {
  budgetOut.textContent = currency.format(Number(budget.value));
  writeBrief();
});

[roomType, keepItems, style, styleNotes].forEach((field) => field.addEventListener("input", writeBrief));

document.querySelector("#roomUpload").addEventListener("change", (event) => {
  const hasFile = event.target.files.length > 0;
  document.querySelector("#wallsMetric").textContent = hasFile ? "5" : "4";
  document.querySelector("#lightMetric").textContent = hasFile ? "3" : "2";
  document.querySelector("#spaceMetric").textContent = hasFile ? "91%" : "64%";
  writeBrief();
});

document.querySelector("#inspoUpload").addEventListener("change", (event) => {
  const count = event.target.files.length;
  document.querySelector("#inspoCount").textContent = count ? `${count} inspiration file${count > 1 ? "s" : ""} selected` : "Pinterest, TikTok, Instagram, or saved files";
  writeBrief();
});

if (generateBtn) {
  generateBtn.addEventListener("click", () => {
    writeBrief();
    roomStage.animate(
      [
        { transform: "scale(0.985)", filter: "saturate(0.85)" },
        { transform: "scale(1)", filter: "saturate(1.08)" },
      ],
      { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
    activateStep("edit");
  });
}

if (swapList) {
  swapList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-swap]");
    if (!button) return;
    swapZone(button.dataset.swap);
  });
}

roomStage.addEventListener("click", (event) => {
  const viewButton = event.target.closest(".view-button[data-view]");
  if (viewButton) {
    roomStage.dataset.view = viewButton.dataset.view;
    document.querySelectorAll(".view-button").forEach((button) => button.classList.toggle("is-selected", button === viewButton));
    return;
  }

  const item = event.target.closest("[data-zone]");
  if (!item) return;
  showOptions(item.dataset.zone);
});

optionList.addEventListener("click", (event) => {
  const option = event.target.closest("[data-option-zone]");
  if (!option) return;
  applyProduct(option.dataset.optionZone, Number(option.dataset.optionIndex));
});

closeOptions.addEventListener("click", () => {
  optionPanel.hidden = true;
  document.querySelectorAll("[data-zone]").forEach((item) => item.classList.remove("is-selected"));
  selectedItem.textContent = "Click furniture in the 3D room to change it.";
});

renderProducts();
renderSwaps();
writeBrief();
activateStep("scan");
