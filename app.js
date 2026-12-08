(function () {
  const STORAGE_KEY = "creatorcraft_portfolio_overrides_v1";
  const baseConfig = window.PORTFOLIO_CONFIG;
  let activeCurrency = baseConfig.defaultCurrency || "INR";
  let activeSampleId = baseConfig.writingSamples[0]?.id || "";
  let selectedPackageId = baseConfig.pricingPlans[1]?.id || baseConfig.pricingPlans[0]?.id || "";

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return { ...baseConfig };
      const parsed = JSON.parse(saved);
      return { ...baseConfig, ...parsed };
    } catch {
      return { ...baseConfig };
    }
  }

  let cfg = loadConfig();

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function initialsFrom(name) {
    const parts = String(name || "CC").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function formatPhone(digits) {
    const clean = String(digits || "").replace(/\D/g, "");
    if (clean.length === 12 && clean.startsWith("91")) {
      return `+91 ${clean.slice(2)}`;
    }
    return clean ? `+${clean}` : "";
  }

  function renderProfile() {
    document.title = `${cfg.brandName} — ${cfg.roleBadge}`;
    document.getElementById("brandMark").textContent = initialsFrom(cfg.brandName);
    document.getElementById("brandNameHeader").textContent = cfg.brandName;
    document.getElementById("roleBadgeHeader").textContent = cfg.roleBadge;
    document.getElementById("availabilityBadge").textContent = cfg.availability;
    document.getElementById("heroHeadline").textContent = cfg.heroHeadline;
    document.getElementById("heroSubtext").textContent = cfg.heroSubtext;
    document.getElementById("displayPhone").textContent = formatPhone(cfg.whatsappNumber);
    document.getElementById("displayEmail").textContent = cfg.email;
    document.getElementById("displayLocation").textContent = cfg.location;
    document.getElementById("footerBrand").textContent = cfg.brandName;
    document.getElementById("footerOwner").textContent =
      cfg.ownerName && cfg.ownerName !== cfg.brandName ? ` • ${cfg.ownerName}` : "";

    const linksWrap = document.getElementById("platformLinks");
    const links = [
      { label: "Fiverr Profile", url: cfg.fiverrUrl },
      { label: "Upwork Profile", url: cfg.upworkUrl },
      { label: "LinkedIn", url: cfg.linkedinUrl }
    ].filter((item) => item.url && item.url !== "#contact");

    if (links.length === 0) {
      linksWrap.innerHTML =
        '<span style="font-size:0.8rem;color:var(--text-muted);">Tip: Add your Fiverr/Upwork links via "Personalize" once created.</span>';
    } else {
      linksWrap.innerHTML = links
        .map(
          (l) =>
            `<a class="btn btn-sm" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`
        )
        .join("");
    }
  }

  function renderDemos() {
    const grid = document.getElementById("demoGrid");
    grid.innerHTML = cfg.demoReels
      .map(
        (reel) => `
      <article class="reel-card">
        <div class="phone-frame">
          <span class="reel-badge-top">${escapeHtml(reel.duration)}</span>
          <video
            controls
            playsinline
            preload="metadata"
            poster="${escapeHtml(reel.posterSrc)}"
            data-reel-id="${escapeHtml(reel.id)}"
          >
            <source src="${escapeHtml(reel.videoSrc)}" type="video/mp4" />
          </video>
        </div>
        <div>
          <h3 style="margin:0 0 6px;font-size:1.04rem;">${escapeHtml(reel.title)}</h3>
          <div class="reel-meta">
            <span class="pill-tag">${escapeHtml(reel.niche)}</span>
            <span class="pill-tag">${escapeHtml(reel.language)}</span>
          </div>
        </div>
        <ul class="clean-list">
          ${reel.highlights
            .map((h) => `<li><span class="check-dot">✓</span><span>${escapeHtml(h)}</span></li>`)
            .join("")}
        </ul>
      </article>
    `
      )
      .join("");

    const videos = grid.querySelectorAll("video");
    videos.forEach((vid) => {
      vid.addEventListener("play", () => {
        videos.forEach((other) => {
          if (other !== vid && !other.paused) other.pause();
        });
      });
    });
  }

  function renderSamples() {
    const tabsEl = document.getElementById("sampleTabs");
    const panelEl = document.getElementById("samplePanel");
    tabsEl.innerHTML = cfg.writingSamples
      .map(
        (s) => `
      <button type="button" class="sample-tab ${s.id === activeSampleId ? "active" : ""}" data-sample-id="${escapeHtml(s.id)}">
        ${escapeHtml(s.tag)}
      </button>
    `
      )
      .join("");

    const current = cfg.writingSamples.find((s) => s.id === activeSampleId) || cfg.writingSamples[0];
    panelEl.innerHTML = `
      <div class="eyebrow" style="margin-bottom:4px;">${escapeHtml(current.tag)}</div>
      <h3 style="margin:0 0 4px;">${escapeHtml(current.title)}</h3>
      <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${escapeHtml(current.subtitle)}</p>
      <div class="sample-split">
        <div class="sample-box">
          <div class="sample-box-label">${escapeHtml(current.sourceLabel)}</div>
          <pre class="sample-pre">${escapeHtml(current.sourceText)}</pre>
        </div>
        <div class="sample-box">
          <div class="sample-box-label">${escapeHtml(current.targetLabel)}</div>
          <pre class="sample-pre">${escapeHtml(current.targetText)}</pre>
        </div>
      </div>
      <div class="sample-note">
        <strong>Why clients like this:</strong> ${escapeHtml(current.whyItWorks)}
      </div>
    `;

    tabsEl.querySelectorAll(".sample-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSampleId = btn.dataset.sampleId;
        renderSamples();
      });
    });
  }

  function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    grid.innerHTML = cfg.pricingPlans
      .map((plan) => {
        const price = activeCurrency === "INR" ? plan.inr : plan.usd;
        return `
        <article class="card ${plan.featured ? "card-featured" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="pill-tag" style="${plan.featured ? "background:var(--accent-soft);color:#fcd34d;border-color:rgba(245,158,11,0.35);" : ""}">
              ${escapeHtml(plan.badge)}
            </span>
          </div>
          <div>
            <h3>${escapeHtml(plan.name)}</h3>
            <div style="margin-top:8px;">
              <span class="price-amount">${escapeHtml(price)}</span>
              <span class="price-unit">/ ${escapeHtml(plan.unit)}</span>
            </div>
          </div>
          <p>${escapeHtml(plan.desc)}</p>
          <ul class="clean-list" style="flex:1;">
            ${plan.features
              .map((f) => `<li><span class="check-dot">✓</span><span>${escapeHtml(f)}</span></li>`)
              .join("")}
          </ul>
          <button type="button" class="btn ${plan.featured ? "btn-primary" : ""}" data-select-plan="${escapeHtml(plan.id)}">
            Choose ${escapeHtml(plan.name)} →
          </button>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedPackageId = btn.dataset.selectPlan;
        populatePackageSelect();
        updateInquiryPreview();
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll(".currency-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.currency === activeCurrency);
    });

    populatePackageSelect();
    updateInquiryPreview();
  }

  function populatePackageSelect() {
    const select = document.getElementById("packageSelect");
    select.innerHTML = cfg.pricingPlans
      .map((plan) => {
        const price = activeCurrency === "INR" ? plan.inr : plan.usd;
        return `<option value="${escapeHtml(plan.id)}">${escapeHtml(plan.name)} (${escapeHtml(price)})</option>`;
      })
      .concat(`<option value="custom">Custom Quote / Free 15s Sample First</option>`)
      .join("");
    select.value = selectedPackageId || "custom";
  }

  function buildInquiryText() {
    const client = document.getElementById("clientName").value.trim() || "there";
    const service = document.getElementById("serviceSelect").value;
    const pkgId = document.getElementById("packageSelect").value;
    const lang = document.getElementById("langSelect").value;
    const notes =
      document.getElementById("projectNotes").value.trim() ||
      "Please share a quick free sample / timeline for my niche.";

    const plan = cfg.pricingPlans.find((p) => p.id === pkgId);
    const pkgLabel = plan
      ? `${plan.name} (${activeCurrency === "INR" ? plan.inr : plan.usd})`
      : "Free 15s Sample / Custom Quote";

    return [
      `Hi ${cfg.ownerName !== "Your Name" ? cfg.ownerName : cfg.brandName},`,
      `I am ${client}. I'd like to discuss: ${service}`,
      `Package: ${pkgLabel}`,
      `Preferred Language: ${lang}`,
      `Brief: ${notes}`
    ].join("\n");
  }

  function updateInquiryPreview() {
    const text = buildInquiryText();
    document.getElementById("messagePreview").textContent = text;
    const cleanPhone = String(cfg.whatsappNumber || "").replace(/\D/g, "");
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
      : "#contact";
    const mailUrl = `mailto:${encodeURIComponent(cfg.email)}?subject=${encodeURIComponent(
      `Freelance Project Inquiry — ${document.getElementById("serviceSelect").value}`
    )}&body=${encodeURIComponent(text)}`;

    document.getElementById("whatsappBtn").href = waUrl;
    document.getElementById("emailBtn").href = mailUrl;
  }

  function openPersonalizeModal() {
    document.getElementById("cfgBrand").value = cfg.brandName;
    document.getElementById("cfgOwner").value = cfg.ownerName;
    document.getElementById("cfgWhatsapp").value = cfg.whatsappNumber;
    document.getElementById("cfgEmail").value = cfg.email;
    document.getElementById("cfgFiverr").value = cfg.fiverrUrl === "#contact" ? "" : cfg.fiverrUrl;
    document.getElementById("cfgUpwork").value = cfg.upworkUrl === "#contact" ? "" : cfg.upworkUrl;
    document.getElementById("cfgHeadline").value = cfg.heroHeadline;
    document.getElementById("personalizeModal").classList.add("open");
  }

  function closePersonalizeModal() {
    document.getElementById("personalizeModal").classList.remove("open");
  }

  function collectModalValues() {
    return {
      brandName: document.getElementById("cfgBrand").value.trim() || baseConfig.brandName,
      ownerName: document.getElementById("cfgOwner").value.trim() || baseConfig.ownerName,
      whatsappNumber: document.getElementById("cfgWhatsapp").value.replace(/\D/g, "") || baseConfig.whatsappNumber,
      email: document.getElementById("cfgEmail").value.trim() || baseConfig.email,
      fiverrUrl: document.getElementById("cfgFiverr").value.trim() || "#contact",
      upworkUrl: document.getElementById("cfgUpwork").value.trim() || "#contact",
      heroHeadline: document.getElementById("cfgHeadline").value.trim() || baseConfig.heroHeadline
    };
  }

  function downloadUpdatedConfig() {
    const merged = { ...cfg, ...collectModalValues() };
    const content = `// Customized Portfolio Configuration\nwindow.PORTFOLIO_CONFIG = ${JSON.stringify(merged, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "config.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated config.js");
  }

  function initEvents() {
    document.querySelectorAll(".currency-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCurrency = btn.dataset.currency;
        renderPricing();
      });
    });

    ["clientName", "serviceSelect", "packageSelect", "langSelect", "projectNotes"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateInquiryPreview);
      document.getElementById(id).addEventListener("change", updateInquiryPreview);
    });

    document.getElementById("copyBriefBtn").addEventListener("click", async () => {
      const ok = await copyText(buildInquiryText());
      showToast(ok ? "Project brief copied!" : "Select and copy the preview box manually.");
    });

    document.getElementById("openPersonalizeBtn").addEventListener("click", openPersonalizeModal);
    document.getElementById("footerPersonalizeBtn").addEventListener("click", openPersonalizeModal);
    document.getElementById("closeModalBtn").addEventListener("click", closePersonalizeModal);
    document.getElementById("personalizeModal").addEventListener("click", (e) => {
      if (e.target.id === "personalizeModal") closePersonalizeModal();
    });

    document.getElementById("saveCfgBtn").addEventListener("click", () => {
      const updates = collectModalValues();
      cfg = { ...cfg, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updates));
      } catch {
        // Ignore storage restrictions
      }
      renderProfile();
      updateInquiryPreview();
      closePersonalizeModal();
      showToast("Portfolio updated in preview!");
    });

    document.getElementById("downloadCfgBtn").addEventListener("click", downloadUpdatedConfig);

    document.getElementById("resetCfgBtn").addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      cfg = { ...baseConfig };
      renderProfile();
      updateInquiryPreview();
      closePersonalizeModal();
      showToast("Reset to default config.");
    });
  }

  renderProfile();
  renderDemos();
  renderSamples();
  renderPricing();
  initEvents();
})();
