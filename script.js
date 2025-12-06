let cryptoData = [];
const apiURL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";
async function fetchUsingAsync() {
  try {
    const res = await fetch(apiURL);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    cryptoData = data.map((c) => ({
      id: c.id,
      name: c.name,
      image: c.image,
      symbol: c.symbol,
      current_price: c.current_price,
      total_volume: c.total_volume,
      market_cap: c.market_cap,
      price_change_percentage_24h: c.price_change_percentage_24h,
    }));

    render(cryptoData);
  } catch (err) {
    console.error("Fetch (async) failed:", err);
  }
}
function fetchUsingThen() {
  fetch(apiURL)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then((data) => {
      cryptoData = data.map((c) => ({
        id: c.id,
        name: c.name,
        image: c.image,
        symbol: c.symbol,
        current_price: c.current_price,
        total_volume: c.total_volume,
        market_cap: c.market_cap,
        price_change_percentage_24h: c.price_change_percentage_24h,
      }));

      render(cryptoData);
    })
    .catch((err) => {
      console.error("Fetch (.then) failed:", err);
    });
}
function render(data) {
  // Try table first
  const tbody = document.getElementById("cryptoBody");
  if (tbody) {
    tbody.innerHTML = "";
    data.forEach((coin) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="padding:12px;"><img src="${coin.image}" alt="${escapeHtml(
        coin.name
      )}" style="width:32px;height:32px;"></td>
        <td style="padding:12px;text-align:left;">${escapeHtml(coin.name)}</td>
        <td style="padding:12px;">${escapeHtml(coin.symbol.toUpperCase())}</td>
        <td style="padding:12px;">$${formatNumber(coin.current_price, 2)}</td>
        <td style="padding:12px;">$${formatNumber(coin.total_volume, 0)}</td>
        <td style="padding:12px;">$${formatNumber(coin.market_cap, 0)}</td>
        <td style="padding:12px;color:${
          coin.price_change_percentage_24h >= 0 ? "#16c784" : "#ea3943"
        }">
          ${formatNumber(coin.price_change_percentage_24h, 2)}%
        </td>
      `;

      tbody.appendChild(tr);
    });
    return;
  }
  const container = document.getElementById("cryptoContainer");
  if (container) {
    container.innerHTML = "";
    data.forEach((coin) => {
      const row = document.createElement("div");
      row.className = "crypto-row";
      row.style.display = "grid";
      row.style.gridTemplateColumns = "60px 180px 140px 140px 160px 180px";
      row.style.alignItems = "center";
      row.style.borderBottom = "1px solid #8E8E8E";
      row.style.padding = "14px 0";

      row.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${coin.image}" alt="${escapeHtml(
        coin.name
      )}" style="width:32px;height:32px;">
          <div style="font-weight:600">${escapeHtml(coin.name)}</div>
        </div>

        <div style="text-transform:uppercase">${escapeHtml(
          coin.symbol
        )}</div>

        <div>$${formatNumber(coin.current_price, 2)}</div>

        <div>$${formatNumber(coin.total_volume, 0)}</div>

        <div style="color:${
          coin.price_change_percentage_24h >= 0 ? "#16c784" : "#ea3943"
        }">
          ${formatNumber(coin.price_change_percentage_24h, 2)}%
        </div>

        <div style="opacity:0.9">Mkt Cap: $${formatNumber(
          coin.market_cap,
          0
        )}</div>
      `;

      container.appendChild(row);
    });
    return;
  }
  console.warn(
    "No rendering container found. Add either <tbody id='cryptoBody'> (for table) or <div id='cryptoContainer'> (for rows)."
  );
}

const searchInput = document.getElementById("searchinput");
if (searchInput) {
  searchInput.addEventListener("input", function (e) {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      render(cryptoData);
      return;
    }
    const filtered = cryptoData.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q) ||
        (c.id && c.id.toLowerCase().includes(q))
    );
    render(filtered);
  });
}

function sortByMarketCap() {
  const sorted = [...cryptoData].sort((a, b) => (b.market_cap || 0) - (a.market_cap || 0));
  render(sorted);
}

function sortByPercentage() {
  const sorted = [...cryptoData].sort(
    (a, b) =>
      (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
  );
  render(sorted);
}

function formatNumber(num, decimals = 2) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return "-";
  if (decimals === 0) return Number(num).toLocaleString();
  return Number(num).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
fetchUsingAsync();
window.fetchUsingThen = fetchUsingThen;
window.sortByMarketCap = sortByMarketCap;
window.sortByPercentage = sortByPercentage;

    
 

