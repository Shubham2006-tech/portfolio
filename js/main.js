(function () {
  "use strict";

  const CFG = window.PORTFOLIO_CONFIG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast notification ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- Clipboard helper with fallback ---------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function isPdf(path) {
    return typeof path === "string" && /\.pdf($|\?)/i.test(path.trim());
  }

  function fileNameFromPath(path) {
    if (!path) return "";
    const parts = path.split("/");
    return parts[parts.length - 1] || "document";
  }

  function createSvg(paths, viewBox = "0 0 24 24") {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    paths.forEach((d) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  /* ---------- Hero cutout portrait fallback ---------- */
  const profileImg = document.getElementById("profile-photo");
  const photoPlaceholder = document.getElementById("photo-placeholder");
  if (profileImg && photoPlaceholder) {
    const pictureEl = profileImg.closest("picture");
    profileImg.addEventListener("error", () => {
      if (pictureEl) pictureEl.hidden = true;
      else profileImg.hidden = true;
      photoPlaceholder.hidden = false;
    });
    if (!profileImg.getAttribute("src") && CFG.photo) {
      profileImg.src = CFG.photo;
    }
  }

  /* ---------- Resume link ---------- */
  const resumeLink = document.getElementById("resume-link");
  if (resumeLink && CFG.resume) {
    resumeLink.href = CFG.resume;
  }

  /* ---------- Contact links (WhatsApp, LinkedIn, Email, Phone, GitHub) ---------- */
  const digits = String(CFG.phone || "").replace(/\D/g, "");
  const whatsappLink = document.getElementById("whatsapp-link");
  if (whatsappLink && digits) {
    const msg = CFG.whatsappMessage || "Hello Shubham, I visited your portfolio and would like to connect with you.";
    whatsappLink.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg);
  }

  const emailLink = document.getElementById("email-link");
  if (emailLink && CFG.email) {
    const subject = CFG.emailSubject || "Professional Enquiry – Shubham Pawar";
    const body = CFG.emailBody || "Hello Shubham,\n\nI visited your portfolio and would like to connect with you regarding a professional opportunity.\n\nBest regards,";
    emailLink.href =
      "mailto:" +
      CFG.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  }

  const linkedinLink = document.getElementById("linkedin-link");
  if (linkedinLink && CFG.linkedin) linkedinLink.href = CFG.linkedin;

  const linkedinTemplate = document.getElementById("linkedin-template");
  if (linkedinTemplate && CFG.linkedinMessage) linkedinTemplate.textContent = CFG.linkedinMessage;

  const phoneTelLink = document.getElementById("phone-tel-link");
  if (phoneTelLink && CFG.phone) {
    phoneTelLink.href = "tel:" + CFG.phone;
    if (CFG.phoneDisplay) phoneTelLink.textContent = CFG.phoneDisplay;
  }

  const githubRow = document.getElementById("github-meta-row");
  const githubLink = document.getElementById("github-link");
  if (githubRow && githubLink && CFG.github) {
    githubLink.href = CFG.github;
    githubRow.hidden = false;
  }

  /* ---------- Copy buttons ---------- */
  const copyLinkedInBtn = document.getElementById("copy-linkedin-btn");
  if (copyLinkedInBtn) {
    const defaultLabel = copyLinkedInBtn.querySelector("span");
    copyLinkedInBtn.addEventListener("click", async () => {
      const text = (linkedinTemplate && linkedinTemplate.textContent) || CFG.linkedinMessage || "";
      try {
        const ok = await copyText(text.trim());
        if (!ok) throw new Error("Copy unavailable");
        if (defaultLabel) {
          const prev = defaultLabel.textContent;
          defaultLabel.textContent = "Copied!";
          window.setTimeout(() => { defaultLabel.textContent = prev; }, 2000);
        }
        showToast("LinkedIn intro message copied to clipboard.");
      } catch (_) {
        showToast("Please select and copy the message manually.");
      }
    });
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn && CFG.email) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        const ok = await copyText(CFG.email);
        if (!ok) throw new Error("Copy unavailable");
        showToast("Email copied: " + CFG.email);
      } catch (_) {
        showToast("Email: " + CFG.email);
      }
    });
  }

  /* ---------- Projects lookup (details view initialized below modal helpers) ---------- */
  const projectsCfg = CFG.projects || {};
  const projectKeys = Object.keys(projectsCfg);

  /* ============================================================
     UNIFIED DOCUMENT VIEWER MODAL (Images + PDFs + Zoom + Nav)
  ============================================================ */
  const modal = document.getElementById("cert-modal");
  const modalTitle = document.getElementById("cert-modal-title");
  const modalIssuer = document.getElementById("cert-modal-issuer");
  const modalMeta = document.getElementById("cert-modal-meta");
  const modalBody = document.getElementById("cert-modal-body");
  const modalCounter = document.getElementById("cert-modal-counter");
  const modalOpenFile = document.getElementById("cert-open-file");
  const modalDownloadFile = document.getElementById("cert-download-file");
  const modalCloseBtn = document.getElementById("cert-modal-close");
  const modalPrevBtn = document.getElementById("cert-prev-btn");
  const modalNextBtn = document.getElementById("cert-next-btn");
  const zoomControls = document.getElementById("zoom-controls");
  const zoomOutBtn = document.getElementById("zoom-out-btn");
  const zoomInBtn = document.getElementById("zoom-in-btn");
  const zoomResetBtn = document.getElementById("zoom-reset-btn");

  const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];
  let viewerItems = [];
  let viewerIndex = -1;
  let zoomIndex = 2; // 100%
  let currentViewerImg = null;
  let baseFitWidth = 0;
  let lastTriggerEl = null;

  function applyZoom() {
    const scale = ZOOM_STEPS[zoomIndex];
    if (zoomResetBtn) zoomResetBtn.textContent = Math.round(scale * 100) + "%";
    if (zoomOutBtn) zoomOutBtn.disabled = zoomIndex <= 0;
    if (zoomInBtn) zoomInBtn.disabled = zoomIndex >= ZOOM_STEPS.length - 1;

    if (!currentViewerImg) return;
    if (scale === 1) {
      currentViewerImg.style.maxWidth = "100%";
      currentViewerImg.style.width = "auto";
    } else {
      if (!baseFitWidth) {
        const containerW = Math.max(300, (modalBody.clientWidth || 760) - 40);
        baseFitWidth = Math.min(currentViewerImg.naturalWidth || containerW, containerW);
      }
      currentViewerImg.style.maxWidth = "none";
      currentViewerImg.style.width = Math.round(baseFitWidth * scale) + "px";
    }
  }

  function setZoomByDelta(delta) {
    if (!currentViewerImg) return;
    const next = Math.max(0, Math.min(ZOOM_STEPS.length - 1, zoomIndex + delta));
    if (next !== zoomIndex) {
      zoomIndex = next;
      applyZoom();
    }
  }

  function resetZoom() {
    zoomIndex = 2;
    baseFitWidth = 0;
    applyZoom();
    if (modalBody) {
      modalBody.scrollTop = 0;
      modalBody.scrollLeft = 0;
    }
  }

  function renderViewerDoc(idx) {
    const doc = viewerItems[idx];
    if (!doc || !modalBody) return;

    viewerIndex = idx;
    currentViewerImg = null;
    baseFitWidth = 0;
    zoomIndex = 2;

    modalIssuer.textContent = doc.kicker || "";
    modalTitle.textContent = doc.title || "Document";
    modalMeta.textContent = doc.meta || "";
    modalMeta.hidden = !doc.meta;
    modalCounter.textContent = idx + 1 + " / " + viewerItems.length;

    const single = viewerItems.length <= 1;
    modalPrevBtn.disabled = single;
    modalNextBtn.disabled = single;

    modalBody.innerHTML = "";
    modalBody.scrollTop = 0;
    modalBody.scrollLeft = 0;

    if (doc.file) {
      modalOpenFile.href = doc.file;
      modalOpenFile.hidden = false;
      modalDownloadFile.href = doc.file;
      modalDownloadFile.setAttribute("download", doc.downloadName || fileNameFromPath(doc.file));
      modalDownloadFile.hidden = false;

      if (isPdf(doc.file)) {
        zoomControls.hidden = true;
        const iframe = document.createElement("iframe");
        iframe.src = doc.file;
        iframe.title = doc.title + " PDF preview";
        modalBody.appendChild(iframe);
      } else {
        zoomControls.hidden = false;
        const stage = document.createElement("div");
        stage.className = "viewer-stage";

        const img = document.createElement("img");
        img.alt = doc.title;
        img.addEventListener("load", () => {
          const containerW = Math.max(300, (modalBody.clientWidth || 760) - 40);
          baseFitWidth = Math.min(img.naturalWidth || containerW, containerW);
          applyZoom();
        });
        img.addEventListener("error", () => {
          stage.remove();
          zoomControls.hidden = true;
          const err = document.createElement("div");
          err.className = "modal-placeholder";
          const h4 = document.createElement("h4");
          h4.textContent = "Unable to load document preview";
          const p = document.createElement("p");
          p.textContent = "Check the file path: " + doc.file;
          err.appendChild(h4);
          err.appendChild(p);
          modalBody.appendChild(err);
        });
        img.src = doc.file;
        currentViewerImg = img;
        stage.appendChild(img);
        modalBody.appendChild(stage);
        applyZoom();
      }
    } else {
      zoomControls.hidden = true;
      modalOpenFile.hidden = true;
      modalDownloadFile.hidden = true;
    }
  }

  function openDocumentViewer(items, idx, triggerEl) {
    if (!modal || !items || !items.length) return;
    viewerItems = items;
    lastTriggerEl = triggerEl || document.activeElement;
    renderViewerDoc(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      modalCloseBtn.focus();
    });
  }

  function closeDocumentViewer() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    const pvOpen = document.getElementById("project-modal");
    const expOpen = document.getElementById("exp-modal");
    const keepLocked = (pvOpen && !pvOpen.hidden) || (expOpen && !expOpen.hidden);
    if (!keepLocked) document.body.style.overflow = "";
    const finish = () => {
      modal.hidden = true;
      currentViewerImg = null;
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
      lastTriggerEl = null;
    };
    if (reduceMotion) finish();
    else window.setTimeout(finish, 220);
  }

  function stepViewer(delta) {
    if (viewerIndex < 0 || viewerItems.length <= 1) return;
    renderViewerDoc((viewerIndex + delta + viewerItems.length) % viewerItems.length);
  }

  if (modal) {
    modalCloseBtn.addEventListener("click", closeDocumentViewer);
    modalPrevBtn.addEventListener("click", () => stepViewer(-1));
    modalNextBtn.addEventListener("click", () => stepViewer(1));
    zoomOutBtn.addEventListener("click", () => setZoomByDelta(-1));
    zoomInBtn.addEventListener("click", () => setZoomByDelta(1));
    zoomResetBtn.addEventListener("click", resetZoom);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDocumentViewer();
    });

    modalBody.addEventListener(
      "wheel",
      (e) => {
        if (!currentViewerImg || !(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        setZoomByDelta(e.deltaY < 0 ? 1 : -1);
      },
      { passive: false }
    );

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeDocumentViewer();
      else if (e.key === "ArrowLeft") stepViewer(-1);
      else if (e.key === "ArrowRight") stepViewer(1);
      else if (e.key === "+" || e.key === "=") setZoomByDelta(1);
      else if (e.key === "-") setZoomByDelta(-1);
      else if (e.key === "0") resetZoom();
      else if (e.key === "Tab") {
        const focusables = Array.from(
          modal.querySelectorAll('button:not([disabled]), a[href]:not([hidden])')
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ============================================================
     CERTIFICATIONS & PROFESSIONAL CREDENTIALS (Categorized)
  ============================================================ */
  const certs = Array.isArray(CFG.certificates) ? CFG.certificates : [];
  const certCategories = Array.isArray(CFG.certificateCategories) && CFG.certificateCategories.length
    ? CFG.certificateCategories
    : Array.from(new Set(certs.map((c) => c.category).filter(Boolean)));
  const certFilterBar = document.getElementById("cert-filter-bar");
  const certGroupsEl = document.getElementById("cert-groups");

  let activeCertFilter = "All";

  function certToViewerDoc(cert) {
    const metaParts = [cert.type, cert.date, cert.metaDetail || ""].filter(Boolean);
    return {
      kicker: cert.category + " · " + cert.issuer,
      title: cert.title,
      meta: metaParts.join(" · "),
      file: cert.file,
      downloadName: fileNameFromPath(cert.file)
    };
  }

  function buildCertCard(cert, viewerList, viewerIdx) {
    // Clean text-based card only — actual certificate stays hidden until visitor clicks "View Certificate".
    const card = document.createElement("article");
    card.className = "cert-card cert-card-text reveal in";

    const metaRow = document.createElement("div");
    metaRow.className = "cert-meta-row";
    if (cert.type) {
      const typePill = document.createElement("span");
      typePill.className = "cert-type-pill";
      typePill.textContent = cert.type;
      metaRow.appendChild(typePill);
    }
    if (cert.date) {
      const datePill = document.createElement("span");
      datePill.className = "cert-date-pill";
      datePill.textContent = cert.date;
      metaRow.appendChild(datePill);
    }
    if (metaRow.childNodes.length) card.appendChild(metaRow);

    const h3 = document.createElement("h3");
    h3.textContent = cert.title;
    card.appendChild(h3);

    const issuer = document.createElement("p");
    issuer.className = "cert-issuer";
    issuer.textContent = cert.issuer;
    card.appendChild(issuer);

    if (cert.note) {
      const note = document.createElement("p");
      note.className = "cert-note";
      note.textContent = cert.note;
      card.appendChild(note);
    }

    const footer = document.createElement("div");
    footer.className = "cert-card-footer";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-secondary btn-sm cert-view-btn";
    viewBtn.textContent = "View Certificate";
    viewBtn.addEventListener("click", () => openDocumentViewer(viewerList, viewerIdx, viewBtn));
    footer.appendChild(viewBtn);

    card.appendChild(footer);
    return card;
  }

  function renderCertFilters() {
    if (!certFilterBar || !certs.length) return;
    certFilterBar.innerHTML = "";

    const tabs = ["All", ...certCategories.filter((cat) => certs.some((c) => c.category === cat))];
    tabs.forEach((tab) => {
      const count = tab === "All" ? certs.length : certs.filter((c) => c.category === tab).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "filter-tab" + (activeCertFilter === tab ? " is-active" : "");
      btn.setAttribute("aria-selected", String(activeCertFilter === tab));
      btn.appendChild(document.createTextNode(tab + " "));
      const badge = document.createElement("span");
      badge.className = "filter-count";
      badge.textContent = "(" + count + ")";
      btn.appendChild(badge);
      btn.addEventListener("click", () => {
        activeCertFilter = tab;
        renderCertFilters();
        renderCertGroups();
      });
      certFilterBar.appendChild(btn);
    });
  }

  function renderCertGroups() {
    if (!certGroupsEl || !certs.length) return;
    certGroupsEl.innerHTML = "";

    const catsToShow =
      activeCertFilter === "All"
        ? certCategories.filter((cat) => certs.some((c) => c.category === cat))
        : [activeCertFilter];

    const visibleCerts = certs.filter((c) => catsToShow.includes(c.category));
    const viewerList = visibleCerts.map(certToViewerDoc);

    const frag = document.createDocumentFragment();
    catsToShow.forEach((cat) => {
      const groupCerts = visibleCerts.filter((c) => c.category === cat);
      if (!groupCerts.length) return;

      const section = document.createElement("div");
      section.className = "cert-group";

      const head = document.createElement("div");
      head.className = "cert-group-head";
      const h3 = document.createElement("h3");
      h3.textContent = cat;
      head.appendChild(h3);
      const countBadge = document.createElement("span");
      countBadge.className = "cert-group-count";
      countBadge.textContent = groupCerts.length + (groupCerts.length === 1 ? " certificate" : " certificates");
      head.appendChild(countBadge);
      section.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "cert-grid";
      groupCerts.forEach((cert) => {
        const idx = visibleCerts.indexOf(cert);
        grid.appendChild(buildCertCard(cert, viewerList, idx));
      });
      section.appendChild(grid);
      frag.appendChild(section);
    });

    certGroupsEl.appendChild(frag);
  }

  renderCertFilters();
  renderCertGroups();

  /* ============================================================
     EXPERIENCE & INTERNSHIPS (Clean main-page cards + Details modal)
  ============================================================ */
  const experiences = Array.isArray(CFG.experiences) ? CFG.experiences : [];
  const expFilterBar = document.getElementById("exp-filter-bar");
  const expGrid = document.getElementById("experience-grid");
  const expModal = document.getElementById("exp-modal");
  const expModalContent = document.getElementById("exp-modal-content");
  const expTopMeta = document.getElementById("exp-topbar-meta");
  const expBackBtn = document.getElementById("exp-back-btn");
  const expBackFooterBtn = document.getElementById("exp-back-footer-btn");
  const expCloseBtn = document.getElementById("exp-close-btn");
  const expNextBtn = document.getElementById("exp-next-btn");

  let activeExpFilter = "All";
  let lastExpTrigger = null;

  function countExpDocs(exp) {
    let n = 0;
    if (exp.offerLetter && exp.offerLetter.file) n += 1;
    if (exp.completionCertificate && exp.completionCertificate.file) n += 1;
    if (Array.isArray(exp.supportingDocs)) {
      n += exp.supportingDocs.filter((d) => d && d.file).length;
    }
    return n;
  }

  function collectExpDocs(exp) {
    const groups = [];
    const flat = [];

    const pushItem = (groupDocs, doc, fallbackTitle) => {
      const idx = flat.length;
      flat.push({
        kicker: exp.company + " · " + exp.position,
        title: doc.docType || fallbackTitle,
        meta: [doc.date ? "Issued " + doc.date : "", exp.duration || "", exp.referenceId || ""]
          .filter(Boolean)
          .join(" · "),
        file: doc.file,
        downloadName: exp.id + "-" + fileNameFromPath(doc.file)
      });
      groupDocs.push({ doc, idx, fallbackTitle });
    };

    if (exp.offerLetter && exp.offerLetter.file) {
      const list = [];
      pushItem(list, exp.offerLetter, "Offer Letter");
      groups.push({ title: "Offer Letter", items: list });
    }
    if (exp.completionCertificate && exp.completionCertificate.file) {
      const list = [];
      pushItem(list, exp.completionCertificate, "Internship Completion Certificate");
      groups.push({ title: "Internship Completion Certificate", items: list });
    }
    if (Array.isArray(exp.supportingDocs)) {
      const valid = exp.supportingDocs.filter((d) => d && d.file);
      if (valid.length) {
        const list = [];
        valid.forEach((d) => pushItem(list, d, "Supporting Document"));
        groups.push({ title: "Additional Supporting Documents", items: list });
      }
    }

    return { groups, flat };
  }

  function renderExpDetails(exp) {
    if (!expModalContent || !exp) return;
    if (expTopMeta) expTopMeta.textContent = exp.kind + " · " + exp.company;
    expModalContent.innerHTML = "";
    expModalContent.scrollTop = 0;

    // Header
    const head = document.createElement("div");
    head.className = "exp-modal-head";
    const idWrap = document.createElement("div");
    idWrap.className = "exp-modal-id";
    const mono = document.createElement("span");
    mono.className = "exp-monogram exp-modal-monogram";
    mono.setAttribute("aria-hidden", "true");
    mono.textContent = exp.monogram || exp.company.slice(0, 2).toUpperCase();
    idWrap.appendChild(mono);

    const textWrap = document.createElement("div");
    const h2 = document.createElement("h2");
    h2.id = "exp-modal-title";
    h2.textContent = exp.company;
    textWrap.appendChild(h2);

    const role = document.createElement("p");
    role.className = "exp-modal-role";
    role.textContent = exp.position;
    textWrap.appendChild(role);

    const sub = document.createElement("p");
    sub.className = "exp-modal-sub";
    sub.textContent = [exp.location, exp.referenceId].filter(Boolean).join(" · ");
    if (sub.textContent) textWrap.appendChild(sub);

    idWrap.appendChild(textWrap);
    head.appendChild(idWrap);

    if (exp.duration) {
      const pill = document.createElement("span");
      pill.className = "exp-date-pill";
      pill.textContent = exp.duration;
      head.appendChild(pill);
    }
    expModalContent.appendChild(head);

    const sections = document.createElement("div");
    sections.className = "pv-sections";

    // Responsibilities
    if (Array.isArray(exp.responsibilities) && exp.responsibilities.length) {
      const sec = document.createElement("section");
      sec.className = "pv-section";
      const h3 = document.createElement("h3");
      h3.textContent = "Responsibilities & Work Summary";
      sec.appendChild(h3);
      const ul = document.createElement("ul");
      ul.className = "pv-list pv-list-single";
      exp.responsibilities.forEach((r) => {
        const li = document.createElement("li");
        li.textContent = r;
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      sections.appendChild(sec);
    }

    // Skills
    if (Array.isArray(exp.skills) && exp.skills.length) {
      const sec = document.createElement("section");
      sec.className = "pv-section";
      const h3 = document.createElement("h3");
      h3.textContent = "Skills & Technologies";
      sec.appendChild(h3);
      const ul = document.createElement("ul");
      ul.className = "tags";
      exp.skills.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s;
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      sections.appendChild(sec);
    }

    // Categorized Documents (only categories with actual files are rendered)
    const { groups, flat } = collectExpDocs(exp);
    if (groups.length) {
      const sec = document.createElement("section");
      sec.className = "pv-section";
      const h3 = document.createElement("h3");
      h3.textContent = "Official Documents";
      sec.appendChild(h3);

      const gWrap = document.createElement("div");
      gWrap.className = "exp-doc-groups";

      groups.forEach((group) => {
        const gCard = document.createElement("div");
        gCard.className = "exp-doc-group";
        const gTitle = document.createElement("span");
        gTitle.className = "exp-doc-group-title";
        gTitle.textContent = group.title;
        gCard.appendChild(gTitle);

        group.items.forEach(({ doc, idx, fallbackTitle }) => {
          const row = document.createElement("div");
          row.className = "exp-doc-row";

          const info = document.createElement("div");
          info.className = "exp-doc-info";
          const badge = document.createElement("span");
          badge.className = "pdf-badge";
          badge.textContent = isPdf(doc.file) ? "PDF" : "IMG";
          info.appendChild(badge);

          const txt = document.createElement("div");
          txt.className = "exp-doc-text";
          const strong = document.createElement("strong");
          strong.textContent = doc.docType || fallbackTitle;
          txt.appendChild(strong);
          const meta = [doc.date ? "Issued " + doc.date : "", doc.note || ""].filter(Boolean).join(" · ");
          if (meta) {
            const sp = document.createElement("span");
            sp.textContent = meta;
            txt.appendChild(sp);
          }
          info.appendChild(txt);
          row.appendChild(info);

          const actions = document.createElement("div");
          actions.className = "exp-doc-actions";

          const viewBtn = document.createElement("button");
          viewBtn.type = "button";
          viewBtn.className = "btn btn-primary btn-sm";
          viewBtn.textContent = "View";
          viewBtn.addEventListener("click", () => openDocumentViewer(flat, idx, viewBtn));
          actions.appendChild(viewBtn);

          const dlBtn = document.createElement("a");
          dlBtn.href = doc.file;
          dlBtn.setAttribute("download", exp.id + "-" + fileNameFromPath(doc.file));
          dlBtn.className = "btn btn-ghost btn-sm";
          dlBtn.textContent = "Download";
          actions.appendChild(dlBtn);

          row.appendChild(actions);
          gCard.appendChild(row);
        });

        gWrap.appendChild(gCard);
      });

      sec.appendChild(gWrap);
      sections.appendChild(sec);
    }

    expModalContent.appendChild(sections);

    if (expNextBtn && experiences.length > 1) {
      const nextExp = experiences[(experiences.indexOf(exp) + 1) % experiences.length];
      expNextBtn.textContent = "Next: " + nextExp.company + " →";
      expNextBtn.dataset.nextId = nextExp.id;
    }
  }

  function openExpModal(id, triggerEl) {
    const exp = experiences.find((x) => x.id === id);
    if (!expModal || !exp) return;
    lastExpTrigger = triggerEl || document.activeElement;
    renderExpDetails(exp);
    expModal.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      expModal.classList.add("is-open");
      if (expBackBtn) expBackBtn.focus();
    });
  }

  function closeExpModal() {
    if (!expModal || expModal.hidden) return;
    expModal.classList.remove("is-open");
    document.body.style.overflow = "";
    const finish = () => {
      expModal.hidden = true;
      if (lastExpTrigger && typeof lastExpTrigger.focus === "function") lastExpTrigger.focus();
      lastExpTrigger = null;
    };
    if (reduceMotion) finish();
    else window.setTimeout(finish, 220);
  }

  function renderExpFilters() {
    if (!expFilterBar || !experiences.length) return;
    expFilterBar.innerHTML = "";
    const tabs = ["All", "IT Support", "Internship"];
    tabs.forEach((tab) => {
      const count = tab === "All" ? experiences.length : experiences.filter((e) => e.kind === tab).length;
      if (!count) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "filter-tab" + (activeExpFilter === tab ? " is-active" : "");
      btn.setAttribute("aria-selected", String(activeExpFilter === tab));
      btn.appendChild(document.createTextNode((tab === "Internship" ? "Internships" : tab) + " "));
      const badge = document.createElement("span");
      badge.className = "filter-count";
      badge.textContent = "(" + count + ")";
      btn.appendChild(badge);
      btn.addEventListener("click", () => {
        activeExpFilter = tab;
        renderExpFilters();
        renderExperiences();
      });
      expFilterBar.appendChild(btn);
    });
  }

  function renderExperiences() {
    if (!expGrid || !experiences.length) return;
    expGrid.innerHTML = "";
    const list =
      activeExpFilter === "All"
        ? experiences
        : experiences.filter((e) => e.kind === activeExpFilter);

    const frag = document.createDocumentFragment();
    list.forEach((exp) => {
      const card = document.createElement("article");
      card.className = "exp-card reveal in" + (exp.kind === "IT Support" && activeExpFilter === "All" ? " is-primary" : "");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "View details for " + exp.company + " — " + exp.position);

      const top = document.createElement("div");
      top.className = "exp-card-top";

      const identity = document.createElement("div");
      identity.className = "exp-identity";
      const mono = document.createElement("span");
      mono.className = "exp-monogram";
      mono.setAttribute("aria-hidden", "true");
      mono.textContent = exp.monogram || exp.company.slice(0, 2).toUpperCase();
      identity.appendChild(mono);

      const idText = document.createElement("div");
      idText.className = "exp-identity-text";
      const kind = document.createElement("span");
      kind.className = "exp-kind";
      kind.textContent = exp.kind;
      idText.appendChild(kind);
      const h3 = document.createElement("h3");
      h3.textContent = exp.company;
      idText.appendChild(h3);
      const role = document.createElement("p");
      role.className = "exp-role";
      role.textContent = exp.position;
      idText.appendChild(role);
      identity.appendChild(idText);
      top.appendChild(identity);

      if (exp.duration) {
        const pill = document.createElement("span");
        pill.className = "exp-date-pill";
        pill.textContent = exp.duration;
        top.appendChild(pill);
      }
      card.appendChild(top);

      if (exp.shortDesc) {
        const p = document.createElement("p");
        p.className = "exp-desc";
        p.textContent = exp.shortDesc;
        card.appendChild(p);
      }

      if (Array.isArray(exp.skills) && exp.skills.length) {
        const ul = document.createElement("ul");
        ul.className = "tags";
        ul.setAttribute("aria-label", "Skills and technologies");
        exp.skills.slice(0, 5).forEach((s) => {
          const li = document.createElement("li");
          li.textContent = s;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      const footer = document.createElement("div");
      footer.className = "exp-card-footer";
      const docCount = countExpDocs(exp);
      const countEl = document.createElement("span");
      countEl.className = "exp-doc-count";
      countEl.textContent = docCount
        ? docCount + (docCount === 1 ? " document available" : " documents available")
        : exp.location || "";
      footer.appendChild(countEl);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary btn-sm";
      btn.textContent = "View Details →";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openExpModal(exp.id, btn);
      });
      footer.appendChild(btn);

      card.appendChild(footer);
      card.addEventListener("click", () => openExpModal(exp.id, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openExpModal(exp.id, card);
        }
      });

      frag.appendChild(card);
    });

    expGrid.appendChild(frag);
  }

  if (expModal) {
    [expBackBtn, expBackFooterBtn, expCloseBtn].forEach((b) => {
      if (b) b.addEventListener("click", closeExpModal);
    });
    if (expNextBtn) {
      expNextBtn.addEventListener("click", () => {
        if (expNextBtn.dataset.nextId) openExpModal(expNextBtn.dataset.nextId, expNextBtn);
      });
    }
    expModal.addEventListener("click", (e) => {
      if (e.target === expModal) closeExpModal();
    });
    document.addEventListener("keydown", (e) => {
      if (expModal.hidden || (modal && !modal.hidden)) return;
      if (e.key === "Escape") closeExpModal();
      else if (e.key === "Tab") {
        const focusables = Array.from(
          expModal.querySelectorAll('button:not([disabled]), a[href]:not([hidden])')
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  renderExpFilters();
  renderExperiences();

  /* ============================================================
     FULL-SCREEN PROJECT DETAILS VIEW
  ============================================================ */
  const pvModal = document.getElementById("project-modal");
  const pvContent = document.getElementById("pv-content");
  const pvTopMeta = document.getElementById("pv-topbar-meta");
  const pvBackBtn = document.getElementById("pv-back-btn");
  const pvBackFooterBtn = document.getElementById("pv-back-footer-btn");
  const pvCloseBtn = document.getElementById("pv-close-btn");
  const pvNextBtn = document.getElementById("pv-next-btn");
  const pvPageLink = document.getElementById("pv-page-link");

  let activeProjectKey = "";
  let lastProjectTrigger = null;

  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function renderProjectDetails(key) {
    const p = projectsCfg[key];
    if (!p || !pvContent) return;
    activeProjectKey = key;

    if (pvTopMeta) pvTopMeta.textContent = p.category || "Project Details";
    pvContent.innerHTML = "";
    pvContent.scrollTop = 0;

    // 1. Hero overview
    const hero = makeEl("div", p.image ? "pv-hero" : "pv-hero pv-hero-solo");
    const heroText = makeEl("div");

    const badges = makeEl("div", "pv-badges");
    if (p.badge) badges.appendChild(makeEl("span", "badge-accent", p.badge));
    if (p.category) badges.appendChild(makeEl("span", "badge-muted", p.category));
    if (badges.childNodes.length) heroText.appendChild(badges);

    const h2 = makeEl("h2", "", p.title);
    h2.id = "pv-title";
    heroText.appendChild(h2);

    if (p.subtitle) heroText.appendChild(makeEl("p", "pv-subtitle", p.subtitle));

    if (Array.isArray(p.tags) && p.tags.length) {
      const tags = makeEl("ul", "tags");
      tags.setAttribute("aria-label", "Technologies used");
      p.tags.forEach((t) => tags.appendChild(makeEl("li", "", t)));
      heroText.appendChild(tags);
    }
    hero.appendChild(heroText);

    if (p.image) {
      const mediaWrap = makeEl("div");
      const mediaBtn = makeEl("button", "pv-media-btn");
      mediaBtn.type = "button";
      mediaBtn.setAttribute("aria-label", "Zoom diagram for " + p.title);

      const picture = document.createElement("picture");
      if (p.imageWebp) {
        const src = document.createElement("source");
        src.srcset = p.imageWebp;
        src.type = "image/webp";
        picture.appendChild(src);
      }
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.imageAlt || p.title;
      img.decoding = "async";
      picture.appendChild(img);
      mediaBtn.appendChild(picture);

      mediaBtn.addEventListener("click", () => {
        openDocumentViewer(
          [
            {
              kicker: p.category || "Project Visual",
              title: p.title,
              meta: p.imageCaption || "",
              file: p.image,
              downloadName: fileNameFromPath(p.image)
            }
          ],
          0,
          mediaBtn
        );
      });
      mediaWrap.appendChild(mediaBtn);
      if (p.imageCaption) mediaWrap.appendChild(makeEl("p", "pv-media-caption", p.imageCaption));
      hero.appendChild(mediaWrap);
    }

    pvContent.appendChild(hero);

    const sections = makeEl("div", "pv-sections");

    // 2. Overview
    if (p.overview) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "Overview & Introduction"));
      sec.appendChild(makeEl("p", "", p.overview));
      sections.appendChild(sec);
    }

    // 3. Problem & Objectives
    if (p.problem || (Array.isArray(p.objectives) && p.objectives.length)) {
      const grid = makeEl("div", "pv-two-col");
      if (p.problem) {
        const panel = makeEl("div", "pv-panel");
        panel.appendChild(makeEl("h3", "", "Problem Statement & Purpose"));
        panel.appendChild(makeEl("p", "", p.problem));
        grid.appendChild(panel);
      }
      if (Array.isArray(p.objectives) && p.objectives.length) {
        const panel = makeEl("div", "pv-panel");
        panel.appendChild(makeEl("h3", "", "Objectives"));
        const ul = makeEl("ul", "pv-list pv-list-single");
        p.objectives.forEach((o) => ul.appendChild(makeEl("li", "", o)));
        panel.appendChild(ul);
        grid.appendChild(panel);
      }
      sections.appendChild(grid);
    }

    // 4. How It Works & Architecture Workflow
    if (p.howItWorks || (Array.isArray(p.workflow) && p.workflow.length)) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "How It Works & Architecture Workflow"));
      if (p.howItWorks) sec.appendChild(makeEl("p", "", p.howItWorks));
      if (Array.isArray(p.workflow) && p.workflow.length) {
        const wf = makeEl("div", "pv-workflow");
        p.workflow.forEach((st) => {
          const card = makeEl("div", "pv-step");
          card.appendChild(makeEl("span", "pv-step-num", "STEP " + st.step));
          card.appendChild(makeEl("strong", "", st.title));
          card.appendChild(makeEl("p", "", st.desc));
          wf.appendChild(card);
        });
        sec.appendChild(wf);
      }
      sections.appendChild(sec);
    }

    // 5. Technologies, Hardware & Software
    if (Array.isArray(p.techGroups) && p.techGroups.length) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "Technologies, Hardware & Tools"));
      const grid = makeEl("div", "pv-tech-grid");
      p.techGroups.forEach((grp) => {
        const card = makeEl("div", "pv-tech-card");
        card.appendChild(makeEl("span", "pv-tech-label", grp.label));
        const ul = makeEl("ul");
        (grp.items || []).forEach((it) => ul.appendChild(makeEl("li", "", it)));
        card.appendChild(ul);
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      sections.appendChild(sec);
    }

    // 6. Key Features
    if (Array.isArray(p.features) && p.features.length) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "Key Features & Functionalities"));
      const ul = makeEl("ul", "pv-list");
      p.features.forEach((f) => ul.appendChild(makeEl("li", "", f)));
      sec.appendChild(ul);
      sections.appendChild(sec);
    }

    // 7. Implementation Details
    if (p.implementation) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "Implementation Details"));
      sec.appendChild(makeEl("p", "", p.implementation));
      sections.appendChild(sec);
    }

    // 8. Outcomes & Achievements (only shown when actually supported)
    if (Array.isArray(p.outcomes) && p.outcomes.length) {
      const box = makeEl("section", "pv-section pv-outcome-box");
      box.appendChild(makeEl("h3", "", "Outcomes & Recognition"));
      const ul = makeEl("ul", "pv-list pv-list-single");
      p.outcomes.forEach((o) => ul.appendChild(makeEl("li", "", o)));
      box.appendChild(ul);
      sections.appendChild(box);
    }

    // 9. Future Scope
    if (Array.isArray(p.futureScope) && p.futureScope.length) {
      const sec = makeEl("section", "pv-section");
      sec.appendChild(makeEl("h3", "", "Future Improvements & Scope"));
      const ul = makeEl("ul", "pv-list pv-list-single");
      p.futureScope.forEach((f) => ul.appendChild(makeEl("li", "", f)));
      sec.appendChild(ul);
      sections.appendChild(sec);
    }

    pvContent.appendChild(sections);

    // Update standalone project page link
    if (pvPageLink) {
      if (p.pageUrl) {
        pvPageLink.href = p.pageUrl;
        pvPageLink.hidden = false;
      } else {
        pvPageLink.hidden = true;
      }
    }

    // Update Next Project button label
    if (pvNextBtn && projectKeys.length > 1) {
      const nextKey = projectKeys[(projectKeys.indexOf(key) + 1) % projectKeys.length];
      const nextProj = projectsCfg[nextKey];
      pvNextBtn.textContent = "Next: " + (nextProj ? nextProj.title.split("—")[0].trim() : "Project") + " →";
      pvNextBtn.dataset.nextKey = nextKey;
    }
  }

  function openProjectView(key, triggerEl, updateHash = true) {
    if (!pvModal || !projectsCfg[key]) return;
    lastProjectTrigger = triggerEl || document.activeElement;
    renderProjectDetails(key);
    pvModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (updateHash && window.location.hash !== "#project/" + key) {
      window.history.pushState({ project: key }, "", "#project/" + key);
    }
    window.requestAnimationFrame(() => {
      pvModal.classList.add("is-open");
      if (pvBackBtn) pvBackBtn.focus();
    });
  }

  function closeProjectView(updateHash = true) {
    if (!pvModal || pvModal.hidden) return;
    pvModal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (updateHash && window.location.hash.startsWith("#project/")) {
      window.history.replaceState(null, "", "#projects");
    }
    const finish = () => {
      pvModal.hidden = true;
      activeProjectKey = "";
      if (lastProjectTrigger && typeof lastProjectTrigger.focus === "function") {
        lastProjectTrigger.focus();
      }
      lastProjectTrigger = null;
    };
    if (reduceMotion) finish();
    else window.setTimeout(finish, 220);
  }

  // Bind project cards & Explore Project buttons (let direct page links navigate naturally)
  document.querySelectorAll("[data-open-project]").forEach((el) => {
    const isCard = el.tagName === "ARTICLE";
    el.addEventListener("click", (e) => {
      if (e.target.closest("a[href]")) return;
      if (isCard && e.target.closest("button[data-open-project]")) return;
      e.stopPropagation();
      openProjectView(el.dataset.openProject, el);
    });
    if (isCard) {
      el.addEventListener("keydown", (e) => {
        if (e.target.closest("a[href]")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectView(el.dataset.openProject, el);
        }
      });
    }
  });

  if (pvModal) {
    [pvBackBtn, pvBackFooterBtn, pvCloseBtn].forEach((b) => {
      if (b) b.addEventListener("click", () => closeProjectView());
    });
    if (pvNextBtn) {
      pvNextBtn.addEventListener("click", () => {
        if (pvNextBtn.dataset.nextKey) openProjectView(pvNextBtn.dataset.nextKey, pvNextBtn);
      });
    }
    pvModal.addEventListener("click", (e) => {
      if (e.target === pvModal) closeProjectView();
    });

    document.addEventListener("keydown", (e) => {
      if (pvModal.hidden || (modal && !modal.hidden)) return;
      if (e.key === "Escape") closeProjectView();
      else if (e.key === "Tab") {
        const focusables = Array.from(
          pvModal.querySelectorAll('button:not([disabled]), a[href]:not([hidden])')
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Support direct #project/<id> links & browser Back/Forward
    window.addEventListener("popstate", () => {
      const m = window.location.hash.match(/^#project\/([a-z0-9_-]+)$/i);
      if (m && projectsCfg[m[1]]) openProjectView(m[1], null, false);
      else if (!pvModal.hidden) closeProjectView(false);
    });
    const initMatch = window.location.hash.match(/^#project\/([a-z0-9_-]+)$/i);
    if (initMatch && projectsCfg[initMatch[1]]) {
      openProjectView(initMatch[1], null, false);
    }
  }

  /* ---------- Footer year ---------- */
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header scroll state + mobile nav + active section spy ---------- */
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("nav-links");

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navLinks.classList.toggle("open", open);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (header && !header.contains(e.target)) setMenu(false);
    });
  }

  if (navLinks && "IntersectionObserver" in window) {
    const anchors = Array.from(navLinks.querySelectorAll('a[href^="#"]'));
    const sections = anchors
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            anchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- Subtle role text transition ---------- */
  const roleEl = document.getElementById("role-rotator");
  const roles = ["IT Support Engineer", "Network Technician", "Full Stack Developer"];
  if (roleEl && !reduceMotion) {
    let roleIdx = 0;
    window.setInterval(() => {
      roleEl.classList.add("is-changing");
      window.setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.classList.remove("is-changing");
      }, 320);
    }, 3200);
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );
    revealEls.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("in");
      } else {
        el.style.transitionDelay = (i % 3) * 45 + "ms";
        revealObserver.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Contact form validation & submission ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const statusEl = document.getElementById("form-status");
    const fields = {
      name: form.querySelector("#cf-name"),
      email: form.querySelector("#cf-email"),
      message: form.querySelector("#cf-message")
    };
    const errorMessages = {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      message: "Please write a short message."
    };
    const emailOk = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    function validate() {
      let valid = true;
      Object.entries(fields).forEach(([key, input]) => {
        const val = input.value.trim();
        const isInvalid = key === "email" ? !emailOk(val) : val.length === 0;
        input.closest(".field").classList.toggle("invalid", isInvalid);
        const errEl = form.querySelector('[data-for="' + input.id + '"]');
        if (errEl) errEl.textContent = isInvalid ? errorMessages[key] : "";
        input.setAttribute("aria-invalid", isInvalid ? "true" : "false");
        if (isInvalid) valid = false;
      });
      return valid;
    }

    Object.values(fields).forEach((input) => {
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid")) validate();
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";

      if (!validate()) {
        statusEl.className = "form-status fail";
        statusEl.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      const subjectInput = form.querySelector("#cf-subject");
      const data = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        subject:
          (subjectInput && subjectInput.value.trim()) ||
          "Professional Enquiry – " + fields.name.value.trim(),
        message: fields.message.value.trim()
      };
      const submitBtn = form.querySelector('button[type="submit"]');

      if (CFG.formEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const res = await fetch(CFG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          statusEl.className = "form-status ok";
          statusEl.textContent = "Message sent. I will reply to " + data.email + " soon.";
        } catch (_) {
          statusEl.className = "form-status fail";
          statusEl.textContent =
            "Could not send right now. Please try WhatsApp or Email directly.";
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      } else {
        const body = data.message + "\n\nFrom: " + data.name + " (" + data.email + ")";
        window.location.href =
          "mailto:" +
          (CFG.email || "") +
          "?subject=" +
          encodeURIComponent(data.subject) +
          "&body=" +
          encodeURIComponent(body);
        statusEl.className = "form-status ok";
        statusEl.textContent = "Opening your email app with the message ready to send.";
      }
    });
  }
})();
