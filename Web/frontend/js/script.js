
document.addEventListener("DOMContentLoaded", () => {
  const API = "/api";
  const TOKEN_KEY = "access_token";

  // Comunicação com o backend
  async function apiRequest(endpoint, method = "GET", payload = null) {
      const headers = {};

      const token = localStorage.getItem(TOKEN_KEY);

      if (payload !== null) {
          headers["Content-Type"] = "application/json";
      }

      if (token) {
          headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(`${API}${endpoint}`, {
          method,
          headers,
          ...(payload !== null
              ? { body: JSON.stringify(payload) }
              : {})
      });

      const data = response.status === 204
          ? null
          : await response.json().catch(() => ({}));

      if (!response.ok) {
          const detail = data?.detail;

          const message = Array.isArray(detail)
              ? detail.map(error => error.msg).join("; ")
              : detail || "Erro na comunicação com o servidor.";

          throw new Error(message);
      }

      return data;
  }

  // Menu responsivo
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  if (menuButton && nav) {
      menuButton.addEventListener("click", () => {
          const opened = nav.classList.toggle("open");

          menuButton.setAttribute(
              "aria-expanded",
              String(opened)
          );
      });

      nav.querySelectorAll("a").forEach(link => {
          link.addEventListener("click", () => {
              nav.classList.remove("open");
              menuButton.setAttribute("aria-expanded", "false");
          });
      });
  }

  // Listagem e pesquisa de oportunidades
  const cards = document.getElementById("cards");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const status = document.getElementById("api-status");

  let opportunities = [];

  function renderOpportunities() {
      if (!cards) return;

      const query = (search?.value || "").trim().toLowerCase();

      const filtered = opportunities.filter(item => {
          const title = item.title || item.name || "";

          return (
              `${title} ${item.category || ""} ${item.description || ""}`
                  .toLowerCase()
                  .includes(query)
          );
      });

      cards.replaceChildren();

      filtered.forEach(item => {
          const card = document.createElement("article");
          card.className = "card";

          const category = document.createElement("span");
          category.className = "category";
          category.textContent = item.category || "Oportunidade";

          const title = document.createElement("h3");
          title.textContent = item.title || item.name || "Oportunidade";

          const description = document.createElement("p");
          description.textContent = item.description || "";

          card.append(category, title, description);
          cards.appendChild(card);
      });

      if (empty) {
          empty.hidden = filtered.length > 0;
      }
  }

  async function loadOpportunities() {
      if (!cards) return;

      try {
          const data = await apiRequest("/opportunities");

          opportunities = Array.isArray(data) ? data : [];

          renderOpportunities();

          if (status) {
              status.textContent = "Oportunidades carregadas.";
          }
      } catch (error) {
          console.error("Erro ao carregar oportunidades:", error);

          if (status) {
              status.textContent = error.message;
          }
      }
  }

  if (search) {
      search.addEventListener("input", renderOpportunities);
  }

  if (cards) {
      loadOpportunities();
  }

  // Cadastro da página inicial
  const accountForm = document.getElementById("account-form");

  if (accountForm) {
      accountForm.addEventListener("submit", async event => {
          event.preventDefault();

          const message = document.getElementById("account-msg");

          message.textContent = "Enviando cadastro...";

          const payload = {
              name: document.getElementById("account-name").value.trim(),
              email: document.getElementById("account-email").value.trim(),
              password: document.getElementById("account-password").value
          };

          try {
              const result = await apiRequest(
                  "/auth/register",
                  "POST",
                  payload
              );

              message.textContent =
                  `Conta criada com sucesso. ID: ${result.id}`;

              accountForm.reset();

          } catch (error) {
              message.textContent = error.message;
          }
      });
  }

  // Publicação de oportunidades
  const opportunityForm = document.getElementById("opportunity-form");

  if (opportunityForm) {
      opportunityForm.addEventListener("submit", async event => {
          event.preventDefault();

          const message = document.getElementById("publish-msg");
          const button = opportunityForm.querySelector(
              'button[type="submit"]'
          );

          message.textContent = "Publicando oportunidade...";

          if (button) button.disabled = true;

          const payload = {
            name: document.getElementById("opp-name").value.trim(),
            category: document.getElementById("category").value,
            description: document.getElementById("description").value.trim()
        };

          try {
              await apiRequest(
                  "/opportunities",
                  "POST",
                  payload
              );

              message.textContent =
                  "Oportunidade publicada com sucesso!";

              opportunityForm.reset();

              await loadOpportunities();

          } catch (error) {
              console.error("Erro ao publicar:", error);
              message.textContent = error.message;

          } finally {
              if (button) button.disabled = false;
          }
      });
  }
});
