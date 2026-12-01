import { countries } from "./data.js";  

let darkModeBtn = document.querySelector(".mode-btn");
let LightModeBtn = document.querySelector(".mode-btn1");
let mode = localStorage.getItem("mode") || "light";

if (mode === "dark") {
  document.body.classList.add("dark-mode");
  darkModeBtn.classList.add("hidden");
  LightModeBtn.classList.remove("hidden");
} else {
  document.body.classList.remove("dark-mode");
  darkModeBtn.classList.remove("hidden");
  LightModeBtn.classList.add("hidden");
}


darkModeBtn.addEventListener("click", function () {
  document.body.classList.add("dark-mode");
  localStorage.setItem("mode", "dark");
  darkModeBtn.classList.add("hidden");
  LightModeBtn.classList.remove("hidden");
});
LightModeBtn.addEventListener("click", function () {
  document.body.classList.remove("dark-mode");
    localStorage.setItem("mode", "light");
  darkModeBtn.classList.remove("hidden");
  LightModeBtn.classList.add("hidden");
});

let FilterBtn = document.querySelector(".select-btn");
let FilterInput = document.querySelector(".select-list");
let filterLabel = document.querySelector(".select-label");
let searchInput = document.querySelector(".search");

FilterBtn.addEventListener("click", function () {
  const opening = FilterInput.classList.contains("hidden");
  FilterInput.classList.toggle("hidden");

  if (opening && typeof FilterInput.showPicker === "function") {
    FilterInput.showPicker();
  }
});


const userwrapperEl = document.querySelector(".Flags");

function updateUi(arr) {
  userwrapperEl.innerHTML = "";

  if (arr.length === 0) {
    userwrapperEl.innerHTML = '<p class="no-results">No countries found.</p>';
    return;
  }

  arr.forEach((item) => {
    let { code, alpha3Code, name, nativeName, flag, capital, region , subregion, population , area , languages , currencies , timezones , borders , independent , unMember} = item;

    const card = document.createElement("article");
    card.className = "country-card";
    card.setAttribute("aria-labelledby", `country-title-${code.toLowerCase()}`);
    card.innerHTML = `
    <header class="country-card__header">
        <div class="country-card__flag-wrap">
        <img
            src="${flag}"
            alt="Flag of ${name}"
            class="country-card__flag"
            loading="lazy"
        />
        </div>

        <div class="country-card__title-group">
        <div class="country-card__codes">
            <span class="badge badge--code">${code}</span>
            <span class="badge badge--alpha3">${alpha3Code}</span>
            <span class="badge badge--status">${unMember ? "UN Member" : ""}</span>
        </div>
        <h2 id="country-title-${code.toLowerCase()}" class="country-card__name">${name}</h2>
        <p class="country-card__native">${nativeName}</p>
        </div>
  </header>

  <div class="country-card__meta-pills">
    <span class="pill">${region} · ${subregion}</span>
    <span class="pill">${timezones[0]}</span>
    <span class="pill">Independent</span>
  </div>

  <dl class="country-card__stats">
    <div class="stat-item">
      <dt class="stat-item__label">Capital</dt>
      <dd class="stat-item__value">${capital}</dd>
    </div>

    <div class="stat-item">
      <dt class="stat-item__label">Population</dt>
      <dd class="stat-item__value">${population}</dd>
    </div>

    <div class="stat-item">
      <dt class="stat-item__label">Area</dt>
      <dd class="stat-item__value">${area}</dd>
    </div>

    <div class="stat-item">
      <dt class="stat-item__label">Currency</dt>
      <dd class="stat-item__value">${currencies[0].name} (${currencies[0].symbol} · ${currencies[0].code})</dd>
    </div>

    <div class="stat-item">
      <dt class="stat-item__label">Language</dt>
      <dd class="stat-item__value">${languages[0]}</dd>
    </div>

    <div class="stat-item">
      <dt class="stat-item__label">Borders</dt>
      <dd class="stat-item__value">${borders.length > 0 ? borders.join(", ") : "None (Island nation)"}</dd>
    </div>
  </dl>
        `;
    userwrapperEl.append(card);
  });
}

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedRegion = FilterInput.value;
  const filteredCountries = countries.filter((country) => {
    const matchesSearch =
      country.name.toLocaleLowerCase().includes(query) ||
      country.capital.toLocaleLowerCase().includes(query);
    const matchesRegion =
      selectedRegion === "" || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  updateUi(filteredCountries);
}

searchInput.addEventListener("input", applyFilters);

FilterInput.addEventListener("change", function () {
  filterLabel.textContent = FilterInput.value || "Filter by Region";
  FilterInput.classList.add("hidden");
  applyFilters();
});

applyFilters();


