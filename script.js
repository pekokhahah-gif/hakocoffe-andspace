(() => {
  // Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // Interactive Busy Hours bars
  const busyCols = document.querySelectorAll(".bar-col");
  const busyDesc = document.getElementById("busyDesc");

  busyCols.forEach((col) => {
    col.addEventListener("click", () => {
      busyCols.forEach((item) => item.classList.remove("is-active"));
      col.classList.add("is-active");
      const hour = col.dataset.hour;
      const note = col.dataset.note;
      if (busyDesc && hour && note) {
        busyDesc.textContent = `Pukul ${hour} WIB — ${note}`;
      }
    });
  });

  // Menu category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll("#menuGrid .menu-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      menuCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Review topic filtering
  const topicChips = document.querySelectorAll(".topic-chip");
  const reviewCards = document.querySelectorAll("#reviewsGrid .review-card");

  topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const topic = chip.dataset.topic;
      topicChips.forEach((c) => c.classList.toggle("is-active", c === chip));

      reviewCards.forEach((card) => {
        const topics = (card.dataset.topics || "").split(" ");
        const match = topic === "all" || topics.includes(topic);
        card.hidden = !match;
      });
    });
  });

  // Prefill order notes when clicking "Pesan ->" on menu items
  const orderNotes = document.getElementById("orderNotes");
  document.querySelectorAll("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const item = link.getAttribute("data-prefill");
      if (orderNotes && item) {
        orderNotes.value = `Halo HAKO, saya ingin memesan ${item}.`;
        orderNotes.focus();
      }
    });
  });

  // Copy address button with toast notification
  const copyAddressBtn = document.getElementById("copyAddressBtn");
  const addressText = document.getElementById("addressText");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  if (copyAddressBtn && addressText) {
    copyAddressBtn.addEventListener("click", async () => {
      const cleanAddress = addressText.textContent.replace(/\s+/g, " ").trim();
      try {
        await navigator.clipboard.writeText(cleanAddress);
        showToast("Alamat HAKO berhasil disalin.");
      } catch {
        showToast("Alamat: Ruko Duta Bahagia, Pekalongan Utara.");
      }
    });
  }

  // WhatsApp Quick Order form submission
  const waOrderForm = document.getElementById("waOrderForm");
  if (waOrderForm) {
    waOrderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("customerName").value.trim();
      const service = document.getElementById("serviceType").value;
      const notes = document.getElementById("orderNotes").value.trim();

      const message = [
        `Halo HAKO Coffee and Space!`,
        `Nama: ${name}`,
        `Layanan: ${service}`,
        `Pesanan / Catatan: ${notes}`,
      ].join("\n");

      const waUrl = `https://wa.me/6285640554303?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp ke HAKO Coffee and Space...");
    });
  }
})();
