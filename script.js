(function () {
  "use strict";

  const PROJECTS = {
    "ai-video": {
      kicker: "LIVE APP • CASE STUDY",
      title: "AI Video & Meeting Assistant",
      sub: "Multilingual RAG • Groq Whisper-v3, Sarvam AI & ChromaDB",
      desc: "A meeting and video intelligence system transcribing English and code-mixed Hinglish recordings, extracting executive insights, and enabling timestamp-grounded Retrieval-Augmented Generation Q&A.",
      bullets: [
        "Routes English audio to Groq Whisper-large-v3-turbo and Hinglish audio to Sarvam AI (saaras:v2.5) with segment timestamps.",
        "Stream-segments audio via FFmpeg into lightweight 16kHz mono MP3 chunks and runs concurrent Map-Reduce LLM summarization.",
        "Persists multi-video sessions in ChromaDB with LangChain LCEL retrieval citing exact spoken timestamps plus one-click PDF export."
      ],
      metrics: [
        { value: "EN + Hinglish", label: "Groq Whisper-v3 & Sarvam AI" },
        { value: "16kHz MP3", label: "FFmpeg Stream Chunking" },
        { value: "ChromaDB RAG", label: "Timestamp-Cited Q&A + PDF" }
      ],
      flow: [
        { tag: "INGEST", text: "YouTube / Media" },
        { tag: "CHUNKS", text: "FFmpeg 16kHz" },
        { tag: "DUAL STT", text: "Whisper-v3 | Sarvam" },
        { tag: "INDEX", text: "ChromaDB + Summary" },
        { tag: "SERVE", text: "FastAPI :8000 / Streamlit" }
      ],
      tags: ["Python", "LangChain LCEL", "Groq API", "Sarvam AI", "ChromaDB", "FastAPI", "Streamlit", "FFmpeg"],
      live: "https://ai-video-summary.streamlit.app/",
      repo: "https://github.com/sahilrawat1415-cell/AI-Video-Assistant-"
    },
    "research-agent": {
      kicker: "LIVE APP • CASE STUDY",
      title: "Autonomous Multi-Agent Research System",
      sub: "4-Agent Orchestration • LangChain, Groq & Tavily Search",
      desc: "End-to-end research pipeline coordinating 4 collaborative agents (Search, Reader, Writer, and Critic) to autonomously search the web, extract readable page text, synthesize structured reports, and audit factual claims.",
      bullets: [
        "Search & Reader agents query Tavily Search and extract clean web content with BeautifulSoup and Requests.",
        "Automated Critic Agent (LLM-as-a-Judge) scores reports out of 10 across credibility, citation accuracy, evidence, depth, and clarity.",
        "Resilient Groq rate-limit retry handling deployed with an interactive Streamlit stepper dashboard and Markdown export."
      ],
      metrics: [
        { value: "4 Agents", label: "Search, Reader, Writer & Critic" },
        { value: "1–10 Audit", label: "LLM-as-a-Judge Rubric" },
        { value: "Tavily + Groq", label: "Live Web Retrieval & Synthesis" }
      ],
      flow: [
        { tag: "01 SEARCH", text: "Tavily Web Query" },
        { tag: "02 READER", text: "BeautifulSoup Extract" },
        { tag: "03 WRITER", text: "Markdown Synthesis" },
        { tag: "04 CRITIC", text: "Factuality Audit /10" }
      ],
      tags: ["Python", "LangChain", "Groq LLM", "Tavily API", "BeautifulSoup", "Streamlit"],
      live: "https://research-agent-jddqunjm6vwgovlrhxtxak.streamlit.app/",
      repo: "https://github.com/sahilrawat1415-cell/Research-Agent"
    },
    "movie-rec": {
      kicker: "LIVE APP • PINNED REPOSITORY",
      title: "MovieFlix — ML Movie Recommendation System",
      sub: "Content-Based Filtering • FastAPI, Scikit-learn & TMDB API",
      desc: "Full-stack content-based recommendation engine matching user movie tastes against 10K+ movie metadata records using precomputed TF-IDF vectors and cosine similarity.",
      bullets: [
        "Separates ML similarity inference inside a FastAPI REST backend with Pydantic validation and CORS support.",
        "Integrates The Movie Database (TMDB) API for dynamic poster grids, backdrops, release metadata, and trending discovery.",
        "Deployed continuously on Render with a Netflix-inspired interactive Streamlit frontend."
      ],
      metrics: [
        { value: "10K+ Films", label: "Vectorized Catalog Matrix" },
        { value: "TF-IDF Cosine", label: "Content Similarity Ranking" },
        { value: "FastAPI + UI", label: "Pydantic REST & TMDB Posters" }
      ],
      flow: [
        { tag: "SEED", text: "User Title Input" },
        { tag: "VECTORIZE", text: "TF-IDF Matrix" },
        { tag: "SCORE", text: "Cosine Top-N API" },
        { tag: "ENRICH", text: "TMDB Posters UI" }
      ],
      tags: ["Python", "FastAPI", "Scikit-learn", "TF-IDF", "TMDB API", "Streamlit", "Render"],
      live: "https://movie-recommendation-1-9vw6.onrender.com",
      repo: "https://github.com/sahilrawat1415-cell/Movie-Recommendation"
    },
    "spotify-ml": {
      kicker: "LIVE APP • PINNED REPOSITORY",
      title: "Spotify Track Recommender",
      sub: "Audio Feature Clustering • Flask, Scikit-learn & Gunicorn",
      desc: "Machine learning track discovery application grouping Spotify songs by acoustic properties such as danceability, energy, and acousticness to serve top-5 vibe-matched recommendations.",
      bullets: [
        "Pre-clusters track datasets in Scikit-learn based on multi-dimensional Spotify audio features.",
        "Flask backend handles search queries, filters out seed artist duplicates, and ranks top cluster matches by popularity.",
        "Served behind Gunicorn on Render with a dark Spotify-inspired web interface."
      ],
      metrics: [
        { value: "Top 5 Tracks", label: "Clustered Vibe Matches" },
        { value: "K-Means", label: "Audio Feature Grouping" },
        { value: "Flask WSGI", label: "Gunicorn Cloud App" }
      ],
      flow: [
        { tag: "SEED", text: "Track Search" },
        { tag: "CLUSTER", text: "Acoustic Feature Map" },
        { tag: "FILTER", text: "De-Dup & Popularity" },
        { tag: "OUTPUT", text: "Top-5 Track Feed" }
      ],
      tags: ["Python", "Flask", "Scikit-learn", "Pandas", "Gunicorn", "Render"],
      live: "https://spotify-recommendation-using-ml.onrender.com/",
      repo: "https://github.com/sahilrawat1415-cell/Spotify-Recommendation-using-ML"
    },
    "nano-gpt": {
      kicker: "PINNED REPOSITORY • DEEP LEARNING",
      title: "Nano-GPT — Transformer From Scratch",
      sub: "Decoder-Only Autoregressive LLM • PyTorch",
      desc: "From-scratch PyTorch implementation of a GPT-style decoder-only Transformer trained on character-level sequences to model causal self-attention and autoregressive text generation.",
      bullets: [
        "Implements 6 transformer blocks with 6 multi-head causal self-attention heads and 384-dimensional token/position embeddings.",
        "Uses a 256-token context window with residual connections, layer normalization, and dropout regularization.",
        "Includes both modular Python training scripts (gpt.py, train.py) and interactive Jupyter experimentation."
      ],
      metrics: [
        { value: "6L / 6 Heads", label: "Causal Multi-Head Attention" },
        { value: "384 Dim", label: "Token + Position Embeddings" },
        { value: "256 Block", label: "Autoregressive Context" }
      ],
      flow: [
        { tag: "TOKENIZE", text: "Char Embeddings" },
        { tag: "BLOCKS x6", text: "Masked Self-Attn + MLP" },
        { tag: "NORM", text: "Residuals + LayerNorm" },
        { tag: "DECODE", text: "Next-Token Sampling" }
      ],
      tags: ["PyTorch", "Python", "Transformers", "Self-Attention", "Deep Learning"],
      repo: "https://github.com/sahilrawat1415-cell/nano-gpt"
    },
    "project-ipl": {
      kicker: "PINNED REPOSITORY • DATA ANALYTICS",
      title: "IPL Data Analysis Dashboard (2008–2024)",
      sub: "16 Seasons Cricket Intelligence • Streamlit & Pandas",
      desc: "Interactive cricket analytics dashboard extracting phase-wise, venue, and head-to-head player insights across 16 IPL seasons covering 1,000+ matches, 600+ players, and 200,000+ ball-by-ball deliveries.",
      bullets: [
        "Breaks down scoring dynamics across Powerplay, Middle, and Death overs alongside boundary and dot-ball ratios.",
        "Compares batsmen and bowlers head-to-head with Strike Rate vs Consistency bubble visualizations.",
        "Provides venue scoring patterns, toss-impact analysis, and cleaned CSV exports."
      ],
      metrics: [
        { value: "200K+ Balls", label: "Ball-by-Ball Dataset" },
        { value: "1,000+ Games", label: "16 Seasons (2008–2024)" },
        { value: "600+ Players", label: "Phase & Venue Profiling" }
      ],
      flow: [
        { tag: "INGEST", text: "Deliveries + Matches CSV" },
        { tag: "SEGMENT", text: "Powerplay / Mid / Death" },
        { tag: "MATCHUP", text: "Strike Rate vs Avg" },
        { tag: "EXPORT", text: "Interactive Streamlit UI" }
      ],
      tags: ["Python", "Streamlit", "Pandas", "Matplotlib", "EDA"],
      repo: "https://github.com/sahilrawat1415-cell/projectipl"
    },
    "decode-labs": {
      kicker: "INTERNSHIP WORK • MAY–JUN 2026",
      title: "Decode Labs — Data Science Internship",
      sub: "Fraud Detection & Customer Segmentation • Scikit-learn",
      desc: "Applied machine learning and exploratory data analysis deliverables completed during a remote Data Science internship at Decode Labs (Govt. Registered Enterprise).",
      bullets: [
        "Built a SMOTE-balanced Credit Card Fraud Detection classifier (Logistic Regression 0.9765 ROC-AUC + Random Forest).",
        "Engineered Customer Personality Segmentation pipelines with StandardScaler, PCA dimensionality reduction, and K-Means clustering.",
        "Automated EDA and reporting workflows using Pandas, NumPy, and reusable Python scripts."
      ],
      metrics: [
        { value: "0.9765 AUC", label: "SMOTE Fraud Classifier" },
        { value: "300K+ Rows", label: "Pandas & NumPy EDA" },
        { value: "PCA + K-Means", label: "Customer Cohorts" }
      ],
      flow: [
        { tag: "CLEAN", text: "300K+ Record EDA" },
        { tag: "BALANCE", text: "SMOTE + StandardScaler" },
        { tag: "MODEL", text: "LogReg / RF + K-Means" },
        { tag: "AUDIT", text: "0.9765 ROC-AUC Verified" }
      ],
      tags: ["Python", "Scikit-learn", "SMOTE", "PCA", "K-Means", "Pandas", "NumPy"],
      cert: "https://drive.google.com/file/d/1xqN_PWlx1Wsyj9zClXtoa0dNueoJlKJa/view?usp=drive_link",
      repo: "https://github.com/sahilrawat1415-cell/DecodeLabs-Internship"
    }
  };

  // 1. Mobile Navigation Drawer
  const mobileTrigger = document.getElementById("mobile-trigger");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function closeDrawer() {
    if (!mobileTrigger || !mobileDrawer) return;
    mobileDrawer.hidden = true;
    mobileTrigger.setAttribute("aria-expanded", "false");
  }

  if (mobileTrigger && mobileDrawer) {
    mobileTrigger.addEventListener("click", function () {
      const open = !mobileDrawer.hidden;
      mobileDrawer.hidden = open;
      mobileTrigger.setAttribute("aria-expanded", String(!open));
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });
  }

  // 2. Subtle Eye Pupil Tracking
  const pupils = document.querySelectorAll(".pupil");
  if (pupils.length && window.matchMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("mousemove", function (event) {
      const x = ((event.clientX / window.innerWidth) - 0.5) * 3;
      const y = ((event.clientY / window.innerHeight) - 0.5) * 4;
      pupils.forEach(function (pupil) {
        pupil.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
      });
    });
  }

  // 3. Project Case Study Modal
  const topbarEl = document.querySelector(".topbar");
  const mainEl = document.querySelector("main");
  const modal = document.getElementById("project-modal");
  const modalPanel = modal ? modal.querySelector(".modal-panel") : null;
  const modalClose = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalDesc = document.getElementById("modal-desc");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalArch = document.getElementById("modal-arch");
  const modalBullets = document.getElementById("modal-bullets");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");
  const modalColdNote = document.getElementById("modal-cold-note");
  let lastFocusedBeforeModal = null;

  function setBackgroundInert(isModalOpen) {
    [topbarEl, mainEl].forEach(function (el) {
      if (!el) return;
      if (isModalOpen) {
        el.setAttribute("aria-hidden", "true");
        if ("inert" in el) el.inert = true;
      } else {
        el.removeAttribute("aria-hidden");
        if ("inert" in el) el.inert = false;
      }
    });
  }

  function getModalFocusableElements() {
    if (!modalPanel) return [];
    return Array.prototype.slice
      .call(
        modalPanel.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return !el.hidden && (el.offsetParent !== null || el === document.activeElement);
      });
  }

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;
    modalDesc.textContent = data.desc;

    if (modalMetrics) {
      modalMetrics.innerHTML = "";
      (data.metrics || []).forEach(function (m) {
        const box = document.createElement("div");
        box.className = "modal-metric-tile";
        const strong = document.createElement("strong");
        strong.textContent = m.value;
        const span = document.createElement("span");
        span.textContent = m.label;
        box.appendChild(strong);
        box.appendChild(span);
        modalMetrics.appendChild(box);
      });
    }

    if (modalArch) {
      modalArch.innerHTML = "";
      const flowSteps = data.flow || [];
      flowSteps.forEach(function (step, i) {
        const box = document.createElement("div");
        box.className = "modal-arch-step";
        const small = document.createElement("small");
        small.textContent = step.tag;
        const strong = document.createElement("strong");
        strong.textContent = step.text;
        box.appendChild(small);
        box.appendChild(strong);
        modalArch.appendChild(box);
        if (i < flowSteps.length - 1) {
          const arrow = document.createElement("span");
          arrow.className = "modal-arch-arrow";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "→";
          modalArch.appendChild(arrow);
        }
      });
    }

    modalBullets.innerHTML = "";
    data.bullets.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      modalBullets.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach(function (tag) {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalActions.innerHTML = "";
    if (data.live) {
      modalActions.appendChild(createModalLink("Open Live App ↗", data.live, true));
    }
    if (data.cert) {
      modalActions.appendChild(createModalLink("View Certificate ↗", data.cert, true));
    }
    if (data.repo) {
      modalActions.appendChild(createModalLink("GitHub Repository ↗", data.repo, false));
    }

    if (modalColdNote) {
      if (data.live) {
        modalColdNote.textContent =
          "Note: Live app runs on a free cloud instance — first load may take ~15–25s to wake from sleep.";
        modalColdNote.hidden = false;
      } else {
        modalColdNote.hidden = true;
      }
    }

    lastFocusedBeforeModal =
      document.activeElement && typeof document.activeElement.focus === "function"
        ? document.activeElement
        : null;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setBackgroundInert(true);
    if (modalClose) {
      modalClose.focus();
    } else if (modalPanel) {
      modalPanel.focus();
    }
  }

  function createModalLink(label, href, primary) {
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = primary ? "fact-btn fact-btn-primary" : "fact-btn";
    a.textContent = label;
    return a;
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    setBackgroundInert(false);
    if (
      lastFocusedBeforeModal &&
      lastFocusedBeforeModal.isConnected &&
      typeof lastFocusedBeforeModal.focus === "function"
    ) {
      try {
        lastFocusedBeforeModal.focus();
      } catch (e) {}
    }
    lastFocusedBeforeModal = null;
  }

  const workSection = document.getElementById("work");
  const workCards = Array.prototype.slice.call(document.querySelectorAll(".cyl-card"));
  const cylDots = Array.prototype.slice.call(document.querySelectorAll(".cyl-dot"));
  const workRunway = document.getElementById("work-runway");
  const workHudHint = document.getElementById("work-hud-hint");
  const workViewToggle = document.getElementById("work-view-toggle");
  const cylStage = document.getElementById("cyl-stage");
  const cylCounter = document.getElementById("cyl-counter");
  const cylSpotTitle = document.getElementById("cyl-spot-title");
  const cylSpotSub = document.getElementById("cyl-spot-sub");
  const cylSpotActions = document.getElementById("cyl-spot-actions");
  const cylColdHint = document.getElementById("cyl-cold-hint");
  const prevBtn = document.getElementById("cyl-prev");
  const nextBtn = document.getElementById("cyl-next");
  let activeCylIdx = 0;
  let currentCyl = 0;
  let targetCyl = 0;
  let cylRafId = 0;
  let cylInitialized = false;
  let userToggledGrid = false;
  let isGridMode = false;

  const prefersReducedMotionQuery =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setCardFocusable(card, focusable) {
    if (!card) return;
    if ("inert" in card) {
      card.inert = !focusable;
    }
    card.querySelectorAll("a, button").forEach(function (el) {
      if (focusable) {
        el.removeAttribute("tabindex");
      } else {
        el.setAttribute("tabindex", "-1");
      }
    });
  }

  function applyWorkGridMode(gridOn) {
    isGridMode = Boolean(gridOn);
    if (workSection) {
      workSection.classList.toggle("work-grid-mode", isGridMode);
    }
    if (workViewToggle) {
      workViewToggle.setAttribute("aria-pressed", String(isGridMode));
      workViewToggle.textContent = isGridMode ? "3D carousel view" : "Show all projects";
    }
    if (workHudHint) {
      workHudHint.textContent = isGridMode
        ? "All 7 projects \u2022 Inspect Case Study for architecture & metrics"
        : "Scroll to rotate 3D gallery \u2022 Click center poster for case study";
    }
    if (isGridMode) {
      if (cylRafId) {
        window.cancelAnimationFrame(cylRafId);
        cylRafId = 0;
      }
      workCards.forEach(function (card) {
        card.style.transform = "";
        card.style.opacity = "";
        card.style.visibility = "";
        card.style.zIndex = "";
        card.style.pointerEvents = "";
        setCardFocusable(card, true);
      });
    } else {
      cylInitialized = false;
    }
  }

  function setActiveSpotlight(idx) {
    activeCylIdx = idx;
    const card = workCards[idx];
    const key = card ? card.getAttribute("data-project") : "";
    const data = PROJECTS[key];

    workCards.forEach(function (c, i) {
      c.classList.toggle("is-center", i === idx);
    });
    cylDots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === idx);
    });
    if (cylCounter) {
      cylCounter.textContent = "0" + (idx + 1) + " / 0" + workCards.length;
    }
    if (data && cylSpotTitle && cylSpotSub) {
      cylSpotTitle.textContent = data.title;
      cylSpotSub.textContent = data.sub;
    }
    if (data && cylSpotActions) {
      cylSpotActions.innerHTML = "";
      if (data.live) {
        const liveA = document.createElement("a");
        liveA.href = data.live;
        liveA.target = "_blank";
        liveA.rel = "noopener noreferrer";
        liveA.className = "tile-pill tile-pill-live";
        liveA.title = "Free-tier hosting: first load may take 15 to 25 seconds";
        liveA.textContent = "Live ↗";
        cylSpotActions.appendChild(liveA);
      }
      if (data.cert) {
        const certA = document.createElement("a");
        certA.href = data.cert;
        certA.target = "_blank";
        certA.rel = "noopener noreferrer";
        certA.className = "tile-pill tile-pill-live";
        certA.textContent = "Cert ↗";
        cylSpotActions.appendChild(certA);
      }
      if (data.repo) {
        const repoA = document.createElement("a");
        repoA.href = data.repo;
        repoA.target = "_blank";
        repoA.rel = "noopener noreferrer";
        repoA.className = "tile-pill";
        repoA.textContent = "GitHub ↗";
        cylSpotActions.appendChild(repoA);
      }
      const caseBtn = document.createElement("button");
      caseBtn.type = "button";
      caseBtn.className = "tile-pill";
      caseBtn.textContent = "Details →";
      caseBtn.addEventListener("click", function () {
        openProjectModal(key);
      });
      cylSpotActions.appendChild(caseBtn);
    }
    if (cylColdHint) {
      cylColdHint.hidden = !(data && data.live);
    }
  }

  const workSticky = document.querySelector(".work-carousel-sticky");
  let cachedIsCompact = false;
  let cachedCardW = 310;
  let cachedMaxRun = 1;
  let cachedGap = 32;
  let cachedStepDeg = 25;
  let cachedAbsLimit = 3.15;
  let cachedFadeStart = 2.3;
  let cachedRadius = 700;

  function measureCarouselLayout() {
    cachedIsCompact = window.innerWidth <= 900;
    cachedCardW =
      (workCards[0] && workCards[0].offsetWidth) || (cachedIsCompact ? 280 : 310);
    const runwayH = workRunway ? workRunway.offsetHeight : 0;
    const stickyH = workSticky
      ? workSticky.offsetHeight
      : Math.max(1, window.innerHeight - 62);
    cachedMaxRun = Math.max(1, runwayH - stickyH);
    cachedGap = cachedIsCompact
      ? Math.max(20, cachedCardW * 0.09)
      : Math.max(28, cachedCardW * 0.11);
    cachedStepDeg = cachedIsCompact ? 24 : 25;
    cachedAbsLimit = cachedIsCompact ? 2.15 : 3.15;
    cachedFadeStart = cachedIsCompact ? 1.35 : 2.3;
    cachedRadius =
      (cachedCardW + cachedGap) / (2 * Math.tan((cachedStepDeg * Math.PI) / 360));
  }

  function scrollToCylIndex(idx) {
    const clamped = Math.max(0, Math.min(workCards.length - 1, idx));
    if (!workCards[clamped]) return;

    if (workRunway) {
      const runwayTop =
        workRunway.getBoundingClientRect().top +
        (window.scrollY || window.pageYOffset || 0);
      const destY =
        runwayTop - 62 + (clamped / Math.max(1, workCards.length - 1)) * cachedMaxRun;
      window.scrollTo({
        top: Math.max(0, destY),
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }
  }

  workCards.forEach(function (tile, idx) {
    tile.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.stopPropagation();
      });
    });

    const inspectBtn = tile.querySelector("button.poster-inspect");
    if (inspectBtn) {
      inspectBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        openProjectModal(tile.getAttribute("data-project"));
      });
    }

    tile.addEventListener("click", function (event) {
      if (event.target.closest("a, button")) return;
      if (isGridMode || idx === activeCylIdx) {
        openProjectModal(tile.getAttribute("data-project"));
      } else {
        scrollToCylIndex(idx);
      }
    });
  });

  if (workViewToggle) {
    workViewToggle.addEventListener("click", function () {
      userToggledGrid = true;
      applyWorkGridMode(!isGridMode);
      measureCarouselLayout();
      if (!isGridMode) {
        updateScrollEffects();
      }
    });
  }

  cylDots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      scrollToCylIndex(Number(dot.getAttribute("data-dot-idx") || "0"));
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      scrollToCylIndex(activeCylIdx - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      scrollToCylIndex(activeCylIdx + 1);
    });
  }

  if (modalClose && modal) {
    modalClose.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (modal && !modal.hidden && event.key === "Tab") {
      const focusables = getModalFocusableElements();
      if (!focusables.length) {
        event.preventDefault();
        if (modalPanel) modalPanel.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey) {
        if (document.activeElement === first || !modalPanel.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !modalPanel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.key === "Escape") {
      const drawerWasFocused =
        mobileDrawer &&
        !mobileDrawer.hidden &&
        mobileDrawer.contains(document.activeElement);
      closeDrawer();
      if (drawerWasFocused && mobileTrigger) {
        mobileTrigger.focus();
      }
      closeProjectModal();
      return;
    }
    if ((modal && !modal.hidden) || !workRunway || isGridMode) return;
    const wr = workRunway.getBoundingClientRect();
    if (wr.top >= window.innerHeight || wr.bottom <= 80) return;
    if (event.key === "ArrowRight" && activeCylIdx < workCards.length - 1) {
      scrollToCylIndex(activeCylIdx + 1);
    } else if (event.key === "ArrowLeft" && activeCylIdx > 0) {
      scrollToCylIndex(activeCylIdx - 1);
    }
  });

  // 4. Copy Email with Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast() {
    if (!toast) return;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2200);
  }

  document.querySelectorAll(".copy-email-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const email = btn.getAttribute("data-email") || "sahilrawat1415@gmail.com";
      const original = btn.textContent;

      function onDone() {
        showToast();
        btn.textContent = "Copied";
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(onDone).catch(function () {
          fallbackCopy(email);
          onDone();
        });
      } else {
        fallbackCopy(email);
        onDone();
      }
    });
  });

  function fallbackCopy(text) {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "absolute";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(el);
  }

  // 5. Live New Delhi (IST) Clock in Micro Bar
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const ist = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).format(now);
      clockEl.textContent = "NEW DELHI \u2022 " + ist;
    } catch (e) {
      clockEl.textContent = "NEW DELHI, INDIA";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 6. Scroll Spy
  const navLinks = document.querySelectorAll(".topbar-nav a, .mobile-drawer a");
  const spyTargets = document.querySelectorAll("section[id], footer[id]");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (a) {
            const isMatch = a.getAttribute("href") === "#" + id;
            a.classList.toggle("active", isMatch);
            if (isMatch) {
              a.setAttribute("aria-current", "true");
            } else {
              a.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    spyTargets.forEach(function (el) {
      spy.observe(el);
    });
  }

  // 7. Smooth Scroll Progress, Reveals, Focus Spotlight, Hero Glide & 3D Work Cylinder
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const heroWrap = document.getElementById("hero-figure-wrap");
  const focusSection = document.getElementById("focus");
  const focusItems = focusSection
    ? Array.prototype.slice.call(focusSection.querySelectorAll(".focus-list li"))
    : [];
  const revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(
      ".featured-card, .facts-prose p, .footer-connect-row"
    )
  );

  revealTargets.forEach(function (el) {
    el.setAttribute("data-reveal", "");
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealTargets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.classList.add("is-inview");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-inview");
    });
  }

  if (focusSection && focusItems.length && !prefersReducedMotion) {
    focusSection.classList.add("focus-scroll-active");
  }

  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let animFrameId = 0;

  function renderHeroGlide() {
    animFrameId = 0;
    if (!heroWrap) return;
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    const done =
      Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05;
    if (done) {
      currentX = targetX;
      currentY = targetY;
    }
    heroWrap.style.transform =
      "translate3d(" + currentX.toFixed(2) + "px, " + currentY.toFixed(2) + "px, 0)";
    if (!done) {
      animFrameId = window.requestAnimationFrame(renderHeroGlide);
    }
  }

  function applyCylinderPose() {
    cylRafId = 0;
    if (!workCards.length || isGridMode) return;

    const smoothFactor = cachedIsCompact ? 0.28 : 0.15;
    if (prefersReducedMotion || !cylInitialized) {
      currentCyl = targetCyl;
      cylInitialized = true;
    } else {
      currentCyl += (targetCyl - currentCyl) * smoothFactor;
    }

    const done = Math.abs(targetCyl - currentCyl) < 0.002;
    if (done) currentCyl = targetCyl;

    const total = workCards.length;
    const cylinderRadius = cachedRadius;

    workCards.forEach(function (card, idx) {
      let delta = (((idx - currentCyl) % total) + total) % total;
      if (delta > total / 2) delta -= total;

      const absD = Math.abs(delta);
      const angleDeg = delta * cachedStepDeg;
      const opacity =
        absD > cachedAbsLimit
          ? 0
          : absD <= cachedFadeStart
          ? 1
          : Math.max(
              0.08,
              1 - (absD - cachedFadeStart) / Math.max(0.1, cachedAbsLimit - cachedFadeStart)
            );
      const hidden = absD > cachedAbsLimit;

      card.style.transform =
        "translate3d(0, 0, " +
        (-cylinderRadius).toFixed(1) +
        "px) rotateY(" +
        angleDeg.toFixed(2) +
        "deg) translate3d(0, 0, " +
        cylinderRadius.toFixed(1) +
        "px)";
      card.style.opacity = opacity.toFixed(3);
      card.style.visibility = hidden ? "hidden" : "visible";
      card.style.zIndex = String(Math.round(100 - absD * 10));
      card.style.pointerEvents = absD > cachedAbsLimit - 0.05 ? "none" : "auto";
      setCardFocusable(card, !hidden);
    });

    const nearest = ((Math.round(currentCyl) % total) + total) % total;
    if (nearest !== activeCylIdx && nearest >= 0 && nearest < total) {
      setActiveSpotlight(nearest);
    }

    if (!done && !prefersReducedMotion) {
      cylRafId = window.requestAnimationFrame(applyCylinderPose);
    }
  }

  // Horizontal thumb-swipe navigation on phones/tablets cleanly syncs with 3D cylinder
  let swipeStartX = 0;
  let swipeStartY = 0;
  if (workSticky) {
    workSticky.addEventListener(
      "touchstart",
      function (event) {
        if (!event.touches || event.touches.length !== 1) return;
        swipeStartX = event.touches[0].clientX;
        swipeStartY = event.touches[0].clientY;
      },
      { passive: true }
    );
    workSticky.addEventListener(
      "touchend",
      function (event) {
        if (isGridMode || !event.changedTouches || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - swipeStartX;
        const dy = event.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          scrollToCylIndex(activeCylIdx + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );
  }

  function updateScrollEffects() {
    const docEl = document.documentElement;
    const maxScroll = docEl.scrollHeight - window.innerHeight;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    if (workRunway && workCards.length && !isGridMode) {
      const rectTop = workRunway.getBoundingClientRect().top;
      const stickyTop = 62;
      const progress = Math.min(1, Math.max(0, (stickyTop - rectTop) / cachedMaxRun));
      targetCyl = progress * (workCards.length - 1);
      if (!cylRafId) {
        cylRafId = window.requestAnimationFrame(applyCylinderPose);
      }
    }

    if (heroWrap) {
      if (prefersReducedMotion || window.innerWidth <= 900) {
        heroWrap.style.transform = "";
      } else {
        const heroSpan = Math.max(1, window.innerHeight * 0.9);
        const heroProgress = Math.min(1, Math.max(0, scrollY / heroSpan));
        const maxShiftX = 14;
        targetX = heroProgress * maxShiftX;
        targetY = heroProgress * 8;
        if (!animFrameId) {
          animFrameId = window.requestAnimationFrame(renderHeroGlide);
        }
      }
    }

    if (focusSection && focusItems.length && !prefersReducedMotion) {
      const focusRect = focusSection.getBoundingClientRect();
      const inBand =
        focusRect.top < window.innerHeight * 0.88 && focusRect.bottom > 80;
      if (!inBand) {
        focusItems.forEach(function (li) {
          li.classList.remove("is-focused");
        });
      } else {
        const targetYPos = window.innerHeight * 0.48;
        let activeIdx = 0;
        let bestDist = Infinity;
        focusItems.forEach(function (li, idx) {
          const rect = li.getBoundingClientRect();
          const center = (rect.top + rect.bottom) * 0.5;
          const dist = Math.abs(center - targetYPos);
          if (dist < bestDist) {
            bestDist = dist;
            activeIdx = idx;
          }
        });
        focusItems.forEach(function (li, idx) {
          li.classList.toggle("is-focused", idx === activeIdx);
        });
      }
    }
  }

  let scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    updateScrollEffects();
  }
  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  function onResizeLayout() {
    if (window.innerWidth > 1000) {
      closeDrawer();
    }
    if (!userToggledGrid) {
      const shouldBeGrid = prefersReducedMotionQuery || window.innerWidth <= 680;
      if (shouldBeGrid !== isGridMode) {
        applyWorkGridMode(shouldBeGrid);
      }
    }
    measureCarouselLayout();
    requestScrollUpdate();
  }

  setActiveSpotlight(0);
  applyWorkGridMode(prefersReducedMotionQuery || window.innerWidth <= 680);
  measureCarouselLayout();
  updateScrollEffects();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", onResizeLayout, { passive: true });
  window.addEventListener("orientationchange", onResizeLayout, { passive: true });
})();
