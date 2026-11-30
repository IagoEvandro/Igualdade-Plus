const f = document.getElementById("opportunity-form");
f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const m = document.getElementById("publish-msg");
  m.textContent = "Enviando...";
  const payload = {
    title: document.getElementById("opp-name").value,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value,
  };
  try {
    const r = await fetch("/api/opportunities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const j = await r.json();
    if (!r.ok) throw Error(j.detail || "Erro ao publicar");
    m.textContent = "Publicação criada.";
    f.reset();
  } catch (e) {
    m.textContent = "Falha ao publicar: " + e.message;
  }
});
