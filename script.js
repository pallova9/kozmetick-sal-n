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
  const bookedList = document.querySelector("#booked-slots-list");

  if (!form || !modal || !confirmText || !closeBtn) return;

  const STORAGE_KEY = "kozmeticky_salon_rezervacie";

  const formatDatumSK = (isoDate) => {
    if (!isoDate || !isoDate.includes("-")) return isoDate;
    const [year, month, day] = isoDate.split("-");
    return `${day}. ${month}. ${year}`;
  };

  // Predvyplnené ukážkové termíny + uložené z prehliadača
  const defaultBookings = [
    { procedura: "Ošetrenie pleti", termin: "12. 12. 2026 o 10:00", meno: "Rezervované" },
    { procedura: "Úprava obočia", termin: "14. 12. 2026 o 14:30", meno: "Rezervované" }
  ];

  const loadBookings = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length > 0 ? saved : defaultBookings;
    } catch {
      return defaultBookings;
    }
  };

  const renderBookings = () => {
    if (!bookedList) return;
    const bookings = loadBookings();
    bookedList.innerHTML = "";

    bookings.forEach((item) => {
      const li = document.createElement("li");
      li.className = "booked-slot-item";
      li.innerHTML = `
        <div class="booked-slot-info">
          <strong>${item.procedura}</strong>
          <span>${item.termin}${item.meno && item.meno !== "Rezervované" ? ` (${item.meno})` : ""}</span>
        </div>
        <span class="booked-badge">Obsadené</span>
      `;
      bookedList.appendChild(li);
    });
  };

  renderBookings();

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
const cas = getVal(['select[name="cas"]', '[name="cas"]', '[name="time"]', "#cas", "#time", 'input[type="time"]']);
    const meno = getVal(['[name="meno"]', '[name="name"]', "#meno", "#name", 'input[type="text"]']) || "zákazníčka";
    const procedura = getVal(['[name="sluzba"]', '[name="procedura"]', '[name="service"]', "#sluzba", "#procedura", "select"]) || "zvolenú procedúru";
    const rawDatum = getVal(['[name="datum"]', '[name="date"]', "#datum", "#date", 'input[type="date"]']);
    const cas = getVal(['[name="cas"]', '[name="time"]', "#cas", "#time", 'input[type="time"]']);

    const datumSK = formatDatumSK(rawDatum);
    const terminText = datumSK && cas ? `${datumSK} o ${cas}` : (cas || datumSK || "zvolený termín");

    // Uloženie nového booknutého termínu na začiatok zoznamu
    const current = loadBookings();
    current.unshift({ procedura, termin: terminText, meno });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    } catch {
      // ignorovať pri anonymnom režime
    }
    renderBookings();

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
