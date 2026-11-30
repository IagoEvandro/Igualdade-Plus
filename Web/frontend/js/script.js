const cards = document.querySelector("#cards"),
  search = document.querySelector("#search"),
  empty = document.querySelector("#empty"),
  statusEl = document.querySelector("#api-status");
let opportunities = [];
const accountMsg = document.querySelector("#account-msg"),
  publishMsg = document.querySelector("#publish-msg");
const nav = document.querySelector("#nav");
document.querySelector("#menu-toggle").addEventListener("click", (e) => {
  nav.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open"))
  );
function render(list) {
  cards.replaceChildren();
  list.forEach((o) => {
    const card = document.createElement("article");
    card.className = "card";
    const cat = document.createElement("span");
    cat.className = "category";
    cat.textContent = o.category;
    const title = document.createElement("h3");
    title.textContent = o.name;
    const desc = document.createElement("p");
    desc.textContent = o.description;
    card.append(cat, title, desc);
    cards.append(card);
  });
  empty.hidden = list.length > 0;
}
function filter() {
  const q = search.value.trim().toLowerCase();
  render(
    opportunities.filter((o) =>
      (o.name + " " + o.category + " " + o.description)
        .toLowerCase()
        .includes(q)
    )
  );
}
async function load() {
  try {
    opportunities = await apiClient.get("/opportunities");
    filter();
    statusEl.textContent = "";
  } catch {
    statusEl.textContent =
      "Não foi possível conectar à API. Inicie o servidor.";
    cards.replaceChildren();
  }
}
search.addEventListener("input", filter);
document
  .querySelector("#account-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    accountMsg.textContent = "";
    const payload = {
      name: document.querySelector("#account-name").value.trim(),
      email: document.querySelector("#account-email").value.trim(),
      password: document.querySelector("#account-password").value,
    };
    try {
      const d = await apiClient.post("/accounts", payload);
      accountMsg.textContent = `Conta criada. ID ${d.id}`;
      e.target.reset();
    } catch (err) {
      accountMsg.textContent = err.message;
    }
  });
document
  .querySelector("#opportunity-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    publishMsg.textContent = "";
    const payload = {
      name: document.querySelector("#opp-name").value.trim(),
      category: document.querySelector("#category").value,
      description: document.querySelector("#description").value.trim(),
    };
    try {
      await apiClient.post("/opportunities", payload);
      publishMsg.textContent = "Oportunidade publicada.";
      e.target.reset();
      await load();
    } catch (err) {
      publishMsg.textContent = err.message;
    }
  });
load();
