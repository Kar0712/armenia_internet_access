let uiLang = "hy";
const allArm = "\u0532\u0578\u056c\u0578\u0580\u0568";
const marzEnglish = {};
DATA.settlements.forEach((item) => {
  if (item.marz && item.marzEng) marzEnglish[item.marz] = item.marzEng;
});

const UI = {
  hy: {
    documentTitle: "\u0540\u0561\u0575\u0561\u057d\u057f\u0561\u0576\u056b \u056b\u0576\u057f\u0565\u0580\u0576\u0565\u057f \u0570\u0561\u057d\u0561\u0576\u0565\u056c\u056b\u0578\u0582\u0569\u0575\u0578\u0582\u0576",
    heroEyebrow: "\u0540\u0561\u0575\u0561\u057d\u057f\u0561\u0576\u056b \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580\u056b \u056b\u0576\u057f\u0565\u0580\u0576\u0565\u057f \u0570\u0561\u057d\u0561\u0576\u0565\u056c\u056b\u0578\u0582\u0569\u0575\u0578\u0582\u0576",
    intro: "\u054f\u057e\u0575\u0561\u056c\u0576\u0565\u0580\u056b \u057e\u0561\u0570\u0561\u0576\u0561\u056f\u0568 \u0570\u0561\u0574\u0561\u0564\u0580\u0578\u0582\u0574 \u0567 \u057e\u0565\u0580\u057b\u056b\u0576 \u0586\u056b\u0584\u057d\u057e\u0561\u056e \u0587 \u0562\u057b\u057b\u0561\u0575\u056b\u0576 \u0579\u0561\u0583\u0578\u0582\u0574\u0576\u0565\u0580\u0568, \u057a\u0561\u057f\u0574\u0561\u056f\u0561\u0576 \u0583\u0578\u0583\u0578\u056d\u0578\u0582\u0569\u0575\u0578\u0582\u0576\u0568 \u0587 \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580\u056b \u0570\u0561\u0574\u0565\u0574\u0561\u057f\u0578\u0582\u0569\u0575\u0578\u0582\u0576\u0568\u0589",
    settlements: "\u0532\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580",
    records: "\u0533\u0580\u0561\u057c\u0578\u0582\u0574\u0576\u0565\u0580",
    growth: "\u054f\u0561\u0580\u0565\u056f\u0561\u0576 \u0561\u0573",
    fixed: "\u0556\u056b\u0584\u057d\u057e\u0561\u056e",
    mobile: "\u0532\u057b\u057b\u0561\u0575\u056b\u0576",
    download: "\u0546\u0565\u0580\u0562\u0565\u057c\u0576\u0578\u0582\u0574",
    upload: "\u054e\u0565\u0580\u0562\u0565\u057c\u0576\u0578\u0582\u0574",
    latency: "\u0548\u0582\u0577\u0561\u0581\u0578\u0582\u0574",
    quarters: { Q1: "\u0570\u0578\u0582\u0576\u057e\u0561\u0580-\u0574\u0561\u0580\u057f", Q2: "\u0561\u057a\u0580\u056b\u056c-\u0570\u0578\u0582\u0576\u056b\u057d", Q3: "\u0570\u0578\u0582\u056c\u056b\u057d-\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580", Q4: "\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580-\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580" },
    yearSuffix: " \u0569\u2024",
    all: "\u0532\u0578\u056c\u0578\u0580\u0568",
    allSettlements: "\u0532\u0578\u056c\u0578\u0580 \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580\u0568",
    reset: "\u0544\u0561\u0584\u0580\u0565\u056c \u0586\u056b\u056c\u057f\u0580\u0565\u0580\u0568",
    bySettlements: "\u0568\u057d\u057f \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580\u056b",
    settlementWord: "\u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580",
    selectedLabel: "\u0538\u0576\u057f\u0580\u057e\u0561\u056e \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580",
    allRegions: "\u0532\u0578\u056c\u0578\u0580 \u0574\u0561\u0580\u0566\u0565\u0580\u0568",
    summary: "\u0538\u0576\u0564\u0570\u0561\u0576\u0578\u0582\u0580 \u0561\u0574\u0583\u0578\u0583\u0578\u0582\u0574",
    up: "\u057e\u0565\u0580",
    tests: "\u0569\u0565\u057d\u057f",
    chartTitle: "\u054a\u0561\u057f\u0574\u0561\u056f\u0561\u0576 \u0564\u056b\u0576\u0561\u0574\u056b\u056f\u0561",
    leaders: "\u0531\u057c\u0561\u057b\u0561\u057f\u0561\u0580 \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580",
    marzCompare: "\u0544\u0561\u0580\u0566\u0561\u0575\u056b\u0576 \u0570\u0561\u0574\u0565\u0574\u0561\u057f\u0578\u0582\u0569\u0575\u0578\u0582\u0576",
    marz: "\u0544\u0561\u0580\u0566",
    low: "\u0551\u0561\u056e\u0580",
    high: "\u0532\u0561\u0580\u0571\u0580",
  },
  en: {
    documentTitle: "Armenia Internet Access",
    heroEyebrow: "Internet access across Armenian settlements",
    intro: "The dashboard combines the latest fixed and mobile measurements, historical change, and settlement comparisons.",
    settlements: "Settlements",
    records: "Records",
    growth: "Annual growth",
    fixed: "Fixed",
    mobile: "Mobile",
    download: "Download",
    upload: "Upload",
    latency: "Latency",
    quarters: { Q1: "Jan-Mar", Q2: "Apr-Jun", Q3: "Jul-Sep", Q4: "Oct-Dec" },
    yearSuffix: "",
    all: "All",
    allSettlements: "All settlements",
    reset: "Clear filters",
    bySettlements: "by settlements",
    settlementWord: "settlements",
    selectedLabel: "Selected settlement",
    allRegions: "All regions",
    summary: "Overall summary",
    up: "up",
    tests: "tests",
    chartTitle: "Historical trend",
    leaders: "Top settlements",
    marzCompare: "Regional comparison",
    marz: "Region",
    low: "Low",
    high: "High",
  },
};

function T() {
  return UI[uiLang];
}

function localName(item) {
  return uiLang === "en" && item.nameEng ? item.nameEng : item.name;
}

function localMarzName(arm) {
  return uiLang === "en" ? marzEnglish[arm] || arm : arm;
}

function setLanguageData() {
  serviceLabels.fixed = T().fixed;
  serviceLabels.mobile = T().mobile;
  metricLabels.download = T().download;
  metricLabels.upload = T().upload;
  metricLabels.latency = T().latency;
  Object.assign(quarterNames, T().quarters);
}

const originalFormatPeriod = formatPeriod;
formatPeriod = function (period) {
  const parts = periodParts(period);
  return uiLang === "en"
    ? `${parts.year} ${quarterNames[parts.q] || parts.q}`
    : `${parts.year}${T().yearSuffix} ${quarterNames[parts.q] || parts.q}`;
};

color = function (value, max) {
  const ratio = Math.max(0, Math.min(1, value / Math.max(max, 1)));
  const t = metric === "latency" ? 1 - ratio : ratio;
  if (t > 0.82) return "#2cffb3";
  if (t > 0.62) return "#23d8ff";
  if (t > 0.42) return "#2673ff";
  if (t > 0.22) return "#7b3ff2";
  return "#32115f";
};

function applyLanguageDom() {
  document.documentElement.lang = uiLang;
  document.title = T().documentTitle;
  const heroEyebrow = document.querySelector(".hero .eyebrow");
  if (heroEyebrow) heroEyebrow.textContent = T().heroEyebrow;
  const intro = document.querySelector(".intro");
  if (intro) intro.textContent = T().intro;
  const statLabels = document.querySelectorAll(".heroStats span");
  if (statLabels[0]) statLabels[0].textContent = T().settlements;
  if (statLabels[1]) statLabels[1].textContent = T().records;
  if (statLabels[2]) statLabels[2].textContent = T().growth;
  el("fixedBtn").textContent = T().fixed;
  el("mobileBtn").textContent = T().mobile;
  el("metric").querySelector('[value="download"]').textContent = T().download;
  el("metric").querySelector('[value="upload"]').textContent = T().upload;
  el("metric").querySelector('[value="latency"]').textContent = T().latency;
  [...el("year").options].forEach((option) => {
    option.textContent = option.value + (uiLang === "hy" ? " \u0569\u2024" : "");
  });
  [...el("quarter").options].forEach((option) => {
    option.textContent = quarterNames[option.value] || option.value;
  });
  [...el("marz").options].forEach((option, index) => {
    if (index === 0) {
      option.value = allArm;
      option.textContent = T().all;
    } else {
      option.value = DATA.meta.marzes[index - 1];
      option.textContent = localMarzName(option.value);
    }
  });
  [...el("settlementSelect").options].forEach((option, index) => {
    if (index === 0) {
      option.textContent = T().allSettlements;
    } else {
      const item = DATA.settlements.find((settlement) => settlement.id === option.value);
      if (item) option.textContent = localName(item);
    }
  });
  el("resetFilters").textContent = T().reset;
  el("mapTitle").textContent = metricLabels[metric] + " " + T().bySettlements;
  el("filterCount").textContent = visible().length + " " + T().settlementWord + ", " + formatPeriod(selectedPeriod);
  document.querySelector(".detailPanel .eyebrow").textContent = T().selectedLabel;
  document.querySelector(".analytics article:nth-child(1) h2").textContent = T().chartTitle;
  document.querySelector(".analytics article:nth-child(2) h2").textContent = T().leaders;
  document.querySelector(".marzTable h2").textContent = T().marzCompare;
  const legend = document.querySelectorAll(".legend span");
  if (legend[0]) legend[0].textContent = T().low;
  if (legend[1]) legend[1].textContent = T().high;
  const tableHeaders = document.querySelectorAll("th");
  if (tableHeaders[0]) tableHeaders[0].textContent = T().marz;
  if (tableHeaders[1]) tableHeaders[1].textContent = T().download;
  if (tableHeaders[2]) tableHeaders[2].textContent = T().upload;
  if (tableHeaders[3]) tableHeaders[3].textContent = T().latency;
  if (tableHeaders[4]) tableHeaders[4].textContent = T().tests;
  document.querySelectorAll(".rankList button").forEach((button) => {
    const item = DATA.settlements.find((settlement) => settlement.id === button.dataset.id);
    if (item) button.querySelector("strong").textContent = localName(item);
  });
  document.querySelectorAll("#marzRows tr").forEach((row) => {
    if (row.cells[0]) row.cells[0].textContent = localMarzName(row.cells[0].textContent);
  });
  const selected = selectedId ? DATA.settlements.find((item) => item.id === selectedId) : null;
  if (selected) {
    el("selectedName").textContent = localName(selected);
    el("selectedMarz").textContent = localMarzName(selected.marz) + " · " + formatPeriod(selectedPeriod);
  } else {
    el("selectedName").textContent = T().allRegions;
    el("selectedMarz").textContent = T().summary + " · " + formatPeriod(selectedPeriod);
  }
  document.querySelectorAll(".metricGrid small").forEach((small) => {
    small.textContent = small.textContent
      .replace("\u057e\u0565\u0580", T().up)
      .replace("\u0569\u0565\u057d\u057f", T().tests)
      .replace("\u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580", T().settlementWord);
  });
  if (uiLang === "en") {
    const insights = el("trendInsights");
    insights.innerHTML = insights.innerHTML
      .replaceAll("\u0533\u0580\u0561\u0586\u056b\u056f\u056b \u0570\u056b\u0574\u0584\u0568", "Chart basis")
      .replaceAll("\u0562\u0578\u056c\u0578\u0580 \u0562\u0576\u0561\u056f\u0561\u057e\u0561\u0575\u0580\u0565\u0580\u0568", "all settlements")
      .replaceAll("\u0531\u0574\u0565\u0576\u0561\u0562\u0561\u0580\u0571\u0580 \u056f\u0565\u057f", "Highest point")
      .replaceAll("\u053c\u0561\u057e\u0561\u0563\u0578\u0582\u0575\u0576 \u056f\u0565\u057f", "Best point")
      .replaceAll("\u0531\u0574\u0565\u0576\u0561\u0574\u0565\u056e \u0562\u0561\u0580\u0565\u056c\u0561\u057e\u0578\u0582\u0574", "Biggest improvement")
      .replaceAll("\u054e\u0565\u0580\u057b\u056b\u0576 4 \u0579\u0561\u0583\u0574\u0561\u0576 \u0574\u056b\u057b\u056b\u0576", "Last 4 measurements avg.")
      .replaceAll("\u0570\u0561\u0580\u0581\u0578\u0582\u0574", "tests")
      .replaceAll("\u0579\u0561\u0583\u0574\u0561\u0576 \u056f\u0565\u057f", "measurement points")
      .replaceAll("\u056a\u0561\u0574\u0561\u0576\u0561\u056f\u0561\u0570\u0561\u057f\u057e\u0561\u056e\u0578\u0582\u0574", "period")
      .replaceAll("-\u056b\u0581 \u0564\u0565\u057a\u056b", "to")
      .replaceAll("\u0561\u0574\u0562\u0578\u0572\u057b \u0570\u0561\u057d\u0561\u0576\u0565\u056c\u056b \u057a\u0561\u057f\u0574\u0578\u0582\u0569\u0575\u0561\u0576 \u0570\u0561\u0574\u0565\u0574\u0561\u057f", "vs. full available history");
  }
}

const baseRenderForLanguage = render;
render = function () {
  setLanguageData();
  baseRenderForLanguage();
  applyLanguageDom();
};

document.querySelectorAll("#langSwitch button").forEach((button) => {
  button.onclick = () => {
    uiLang = button.dataset.lang;
    document.querySelectorAll("#langSwitch button").forEach((item) => {
      item.classList.toggle("active", item.dataset.lang === uiLang);
    });
    render();
  };
});

render();
