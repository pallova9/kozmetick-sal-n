const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    siteNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#rezervacia-form, form");
  const modal = document.querySelector("#booking-confirmation");
  const confirmText = document.querySelector("#booking-confirmation-text");
  const closeBtn = document.querySelector("#booking-modal-close");

  if (!form || !modal || !confirmText || !closeBtn) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const getVal = (selectors) => {
      for (const sel of selectors) {
        const el = form.querySelector(sel);
        if (el && el.value && el.value.trim() !== "") {
          return el.value.trim();
        }
      }
      return "";
    };

    const meno = getVal(['[name="meno"]', '[name="name"]', "#meno", "#name", 'input[type="text"]']) || "zákazníčka";
    const procedura = getVal(['[name="sluzba"]', '[name="procedura"]', '[name="service"]', "#sluzba", "#procedura", "select"]) || "zvolenú procedúru";
    const datum = getVal(['[name="datum"]', '[name="date"]', "#datum", "#date", 'input[type="date"]']);
    const cas = getVal(['[name="cas"]', '[name="time"]', "#cas", "#time", 'input[type="time"]']);

    const terminText = datum && cas ? `${datum} o ${cas}` : (cas || datum || "zvolený čas");

    confirmText.textContent = `Ahoj ${meno}, tvoja rezervácia na procedúru ${procedura} a termín ${terminText} je úspešne odoslaná. V prípade, že sa nemôžete dostaviť na zvolený termín, prosíme zrušiť rezerváciu do 24 hod. Tešíme sa na Teba!`;

    modal.hidden = false;
  });

  const closeModal = () => {
    modal.hidden = true;
    form.reset();
  };

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
});
