const cards = document.getElementById("cards"),
  search = document.getElementById("search"),
  status = document.getElementById("api-status");
let data = [];
function draw() {
  const q = (search.value || "").toLowerCase();
  cards.innerHTML = "";
  const filtered = data.filter(
    (o) =>
      (o.title || o.name || "").toLowerCase().includes(q) ||
      (o.description || "").toLowerCase().includes(q) ||
      (o.category || "").toLowerCase().includes(q)
  );
  document.getElementById("empty").hidden = filtered.length > 0;
  filtered.forEach((o) => {
    const c = document.createElement("article");
    c.className = "card";
    const tag = document.createElement("span");
    tag.className = "category";
    tag.textContent = o.category || "Oportunidade";
    const h = document.createElement("h3");
    h.textContent = o.title || o.name || "Oportunidade";
    const p = document.createElement("p");
    p.textContent = o.description || "";
    c.append(tag, h, p);
    cards.append(c);
  });
}
search.addEventListener("input", draw);
fetch("/api/opportunities")
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((x) => {
    data = x;
    status.textContent = "Oportunidades carregadas da API.";
    draw();
  })
  .catch(() => {
    data = [
      {
        title: "Cursos gratuitos",
        category: "Educação",
        description: "Explore opções de formação e aprendizado.",
      },
      {
        title: "Inclusão digital",
        category: "Inclusão digital",
        description: "Iniciativas de acesso e aprendizado tecnológico.",
      },
    ];
    status.textContent = "Exibindo conteúdo de exemplo. API indisponível.";
    draw();
  });
