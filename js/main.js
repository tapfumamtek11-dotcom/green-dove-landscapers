/* ==========================================================================
   GREEN DOVE LANDSCAPERS — Interactive Logic
   Engineered by Websmith Studio (https://websmith-studio.vercel.app/)
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "263714357300";
  const BUSINESS_EMAIL = "greendovelandscapers@gmail.com";

  // 1. Sticky Header
  const header = document.getElementById("siteHeader");
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // 2. Mobile Drawer
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("navToggle");
  const closeBtn = document.getElementById("mobileClose");

  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setDrawer(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  // 3. Interactive Lawn Varieties Lab
  const LAWN_DATA = {
    kikuyu: {
      badge: "Full Sun & Rapid Coverage",
      name: "Kikuyu Instant Lawn",
      summary:
        "Harare's most popular lush green turf. Kikuyu spreads rapidly, recovers quickly from foot traffic, and creates a dense, vibrant carpet across open Borrowdale gardens.",
      bestFor:
        "Best for: Sunny Borrowdale lawns, family gardens, schools, and large residential stands needing fast, affordable coverage.",
      sun: 95,
      shade: 40,
      wear: 90,
      drought: 72,
    },
    buffalo: {
      badge: "Balanced Shade & Low Maintenance",
      name: "Buffalo Instant Lawn",
      summary:
        "A resilient, broad-textured lawn with strong drought tolerance and lower mowing frequency. Performs reliably in both sunny stretches and partial tree shade.",
      bestFor:
        "Best for: Estates, townhouses, and homeowners wanting a tough, water-wise lawn with minimal upkeep.",
      sun: 85,
      shade: 75,
      wear: 82,
      drought: 90,
    },
    durban: {
      badge: "Shade-Tolerant Specialist",
      name: "Durban Instant Lawn",
      summary:
        "Fine-textured, soft-underfoot grass engineered to thrive under mature Msasa, Jacaranda, and courtyard tree canopies where standard full-sun lawns thin out.",
      bestFor:
        "Best for: Shaded Borrowdale gardens, tree-lined driveways, courtyards, and manicured front lawns.",
      sun: 70,
      shade: 94,
      wear: 68,
      drought: 75,
    },
    "giant-buffalo": {
      badge: "Heavy-Duty & Commercial Grade",
      name: "Giant Buffalo Instant Lawn",
      summary:
        "Thick, broad-bladed, ultra-durable turf built for high-wear residential grounds, commercial complexes, and properties needing deep root strength and rich green density.",
      bestFor:
        "Best for: Commercial properties, high-traffic family estates, driveways edges, and drought-prone stands.",
      sun: 88,
      shade: 78,
      wear: 95,
      drought: 94,
    },
  };

  const lawnTabs = document.querySelectorAll(".lawn-tab");
  const lawnBadge = document.getElementById("lawnBadge");
  const lawnName = document.getElementById("lawnName");
  const lawnSummary = document.getElementById("lawnSummary");
  const lawnBestFor = document.getElementById("lawnBestFor");
  const barSun = document.getElementById("barSun");
  const barShade = document.getElementById("barShade");
  const barWear = document.getElementById("barWear");
  const barDrought = document.getElementById("barDrought");
  const valSun = document.getElementById("valSun");
  const valShade = document.getElementById("valShade");
  const valWear = document.getElementById("valWear");
  const valDrought = document.getElementById("valDrought");
  const quoteLawnBtn = document.getElementById("quoteLawnBtn");
  const serviceSelect = document.getElementById("qService");

  let activeLawnKey = "kikuyu";

  const renderLawn = (key) => {
    const item = LAWN_DATA[key];
    if (!item) return;
    activeLawnKey = key;

    lawnTabs.forEach((t) => {
      const isActive = t.dataset.lawn === key;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });

    if (lawnBadge) lawnBadge.textContent = item.badge;
    if (lawnName) lawnName.textContent = item.name;
    if (lawnSummary) lawnSummary.textContent = item.summary;
    if (lawnBestFor) lawnBestFor.textContent = item.bestFor;

    if (barSun) barSun.style.width = `${item.sun}%`;
    if (barShade) barShade.style.width = `${item.shade}%`;
    if (barWear) barWear.style.width = `${item.wear}%`;
    if (barDrought) barDrought.style.width = `${item.drought}%`;

    if (valSun) valSun.textContent = `${item.sun}%`;
    if (valShade) valShade.textContent = `${item.shade}%`;
    if (valWear) valWear.textContent = `${item.wear}%`;
    if (valDrought) valDrought.textContent = `${item.drought}%`;

    if (quoteLawnBtn) {
      quoteLawnBtn.textContent = `Quote ${item.name.replace(" Instant Lawn", "")} Lawn`;
    }
  };

  lawnTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderLawn(tab.dataset.lawn));
  });

  quoteLawnBtn?.addEventListener("click", () => {
    const item = LAWN_DATA[activeLawnKey];
    if (serviceSelect && item) {
      const targetVal = `Instant Lawn — ${item.name.replace(" Instant Lawn", "")}`;
      for (const opt of serviceSelect.options) {
        if (opt.value === targetVal) {
          serviceSelect.value = targetVal;
          break;
        }
      }
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("qArea")?.focus();
  });

  renderLawn("kikuyu");

  // 4. Filterable Portfolio Gallery
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      galleryCards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.style.display = show ? "block" : "none";
      });
    });
  });

  // 5. WhatsApp & Email Quote Builder
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");
  const emailDispatchBtn = document.getElementById("emailDispatchBtn");

  const buildPayload = () => {
    const name = document.getElementById("qName")?.value.trim() || "";
    const phone = document.getElementById("qPhone")?.value.trim() || "";
    const suburb = document.getElementById("qSuburb")?.value.trim() || "";
    const service = document.getElementById("qService")?.value.trim() || "";
    const area = document.getElementById("qArea")?.value.trim() || "";
    const notes = document.getElementById("qNotes")?.value.trim() || "";

    return { name, phone, suburb, service, area, notes };
  };

  const formatMessage = (d) => {
    const lines = [
      "Hello Green Dove Landscapers,",
      "I would like to request a quote:",
      `- Name: ${d.name}`,
      `- Phone: ${d.phone}`,
      `- Location / Suburb: ${d.suburb}`,
      `- Service / Lawn: ${d.service}`,
    ];
    if (d.area) lines.push(`- Approx. Area: ${d.area} m²`);
    if (d.notes) lines.push(`- Details: ${d.notes}`);
    return lines.join("\n");
  };

  quoteForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = buildPayload();
    if (!data.name || !data.phone || !data.suburb) {
      if (formStatus) {
        formStatus.textContent = "Please fill in your name, phone number, and suburb.";
      }
      return;
    }
    const text = encodeURIComponent(formatMessage(data));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    if (formStatus) {
      formStatus.textContent = "Opening WhatsApp with your structured quote request...";
    }
    window.open(url, "_blank", "noopener,noreferrer");
  });

  emailDispatchBtn?.addEventListener("click", () => {
    const data = buildPayload();
    if (!data.name || !data.suburb) {
      if (formStatus) {
        formStatus.textContent = "Please enter your name and suburb before sending via email.";
      }
      return;
    }
    const subject = encodeURIComponent(`Quote Request — ${data.service} (${data.suburb})`);
    const body = encodeURIComponent(formatMessage(data));
    if (formStatus) {
      formStatus.textContent = "Opening your email client addressed to greendovelandscapers@gmail.com...";
    }
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  });

  // 6. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
