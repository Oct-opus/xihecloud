const query = document.getElementById("query");
const vendor = document.getElementById("vendor");
const cards = document.getElementById("cards");
const pageSize = 20;
const icons = new Map(Object.entries({
  "智谱": "zhipu", "阿里": "qwen-color", "字节": "doubao", "deepseek": "deepseek-color",
  "月之暗面": "kimi-color", "腾讯": "hunyuan-color", "阶跃星辰": "step-color", "minimax": "minimax-color"
}));
let catalog = [];
let page = 1;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function appendQuote(parent, quote) {
  if (quote.condition) {
    const tags = element("div", "model-tags");
    tags.append(element("span", "tag cap", quote.condition));
    parent.append(tags);
  }
  const prices = element("div", "price-row");
  for (const [label, value] of [["输入", quote.input_price], ["输出", quote.output_price], ["缓存读取", quote.cache_hit_price]]) {
    const cell = element("div", "p", label);
    cell.append(element("b", "", value == null ? "—" : "¥" + value.toFixed(3)));
    prices.append(cell);
  }
  parent.append(prices);
}

function modelCard(model) {
  const baseName = model.name.replace(/\s*[(（](标准|优先准入)[)）]$/, "");
  const profile = modelProfiles.find(item => item.id.toLowerCase() === baseName.toLowerCase());
  const edition = model.name.slice(baseName.length).trim().replace(/^[(（]|[)）]$/g, "");
  const card = element("article", "model-card");
  const top = element("div", "model-top");
  const icon = icons.get(model.vendor);
  if (icon) {
    const avatar = element("div", "model-avatar");
    const img = element("img");
    img.src = "../image/" + icon + ".svg";
    img.alt = model.vendor;
    img.width = img.height = 28;
    avatar.append(img);
    top.append(avatar);
  }
  const title = element("div");
  const displayName = profile?.name ?? model.name.replaceAll("-", " ");
  title.append(element("h2", "model-name", displayName), element("p", "model-id", model.name));
  top.append(title);
  const tags = element("div", "model-tags");
  for (const label of profile?.caps ?? [model.vendor]) {
    tags.append(element("span", "tag cap", label));
  }
  if (profile?.ctx) tags.append(element("span", "tag", "上下文 " + profile.ctx));
  if (profile?.date) tags.append(element("span", "tag", profile.date));
  if (edition) tags.append(element("span", "tag", edition));
  if (!profile) {
    tags.append(element("span", "tag", model.quotes.length > 1 ? "分档报价" : "单档报价"));
  }
  const conditions = [...new Set(model.quotes.map(quote => quote.condition).filter(Boolean))];
  const description = profile?.desc ?? (conditions.length
    ? "计费条件：" + conditions.join("；") + "。"
    : model.vendor + "提供的模型，按输入和输出 Token 用量计费。");
  card.append(top, tags, element("p", "model-desc", description));
  appendQuote(card, model.quotes[0]);
  card.append(element("small", "", "人民币 / 百万 Token"));
  if (model.quotes.length > 1) {
    const more = element("details");
    more.append(element("summary", "", "其他报价（" + (model.quotes.length - 1) + " 档）"));
    for (const quote of model.quotes.slice(1)) appendQuote(more, quote);
    card.append(more);
  }
  return card;
}

function render() {
  const keyword = query.value.trim().toLowerCase();
  const matches = catalog.filter(model => (!vendor.value || vendor.value === model.vendor)
    && (model.name + " " + model.vendor).toLowerCase().includes(keyword));
  const total = Math.ceil(matches.length / pageSize);
  page = Math.max(1, Math.min(page, total));
  const start = (page - 1) * pageSize;
  const visible = matches.slice(start, start + pageSize);
  cards.replaceChildren(...visible.map(modelCard));
  document.getElementById("count").textContent = matches.length
    ? `共 ${matches.length} 个模型 · 显示第 ${start + 1}–${start + visible.length} 个`
    : "没有匹配的模型";
  document.getElementById("clear").hidden = matches.length > 0;
  document.getElementById("pages").hidden = total <= 1;
  document.getElementById("position").textContent = `${page} / ${total}`;
  document.getElementById("previous").disabled = page === 1;
  document.getElementById("next").disabled = page >= total;
}

function loadCatalog(rows) {
  const groups = new Map();
  for (const quote of rows) {
    const key = JSON.stringify([quote.vendor, quote.model]);
    if (!groups.has(key)) groups.set(key, {vendor: quote.vendor, name: quote.model, quotes: []});
    groups.get(key).quotes.push(quote);
  }
  catalog = [...groups.values()];
  const selected = vendor.value;
  const vendors = new Set(catalog.map(model => model.vendor));
  vendor.replaceChildren(new Option("全部厂商", ""));
  for (const name of vendors) vendor.add(new Option(name, name));
  vendor.value = vendors.has(selected) ? selected : "";
  render();
}

function resetPage() { page = 1; render(); }
query.addEventListener("input", resetPage);
vendor.addEventListener("change", resetPage);
document.getElementById("clear").onclick = () => {
  query.value = vendor.value = "";
  resetPage();
  query.focus();
};
function turnPage(delta) {
  page += delta;
  render();
  document.querySelector("h1").scrollIntoView({block: "start", behavior: "instant"});
}
document.getElementById("previous").onclick = () => turnPage(-1);
document.getElementById("next").onclick = () => turnPage(1);
loadCatalog(fallbackPrices);
if (location.protocol !== "file:") {
  fetch("../json/model-pricing.json").then(response => {
    if (!response.ok) throw new Error(response.statusText);
    return response.json();
  }).then(loadCatalog).catch(error => console.warn("目录使用内置报价", error));
}
