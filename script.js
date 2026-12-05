(function () {
  "use strict";

  const PROJECTS = {
    "ai-video": {
      kicker: "LIVE APP • SYSTEM ARCHITECTURE",
      title: "AI Video & Meeting Assistant",
      sub: "Multilingual RAG • Groq Whisper-v3, Sarvam AI & ChromaDB",
      desc: "An enterprise-ready meeting and video intelligence system transcribing English and code-mixed Hinglish recordings, extracting executive insights, and enabling timestamp-grounded Retrieval-Augmented Generation Q&A.",
      bullets: [
        "Routes English audio to Groq Whisper-large-v3-turbo and Hinglish audio to Sarvam AI (saaras:v2.5) with segment timestamps.",
        "Stream-segments audio via FFmpeg into lightweight 16kHz mono MP3 chunks and runs concurrent Map-Reduce LLM summarization.",
        "Persists multi-video sessions in ChromaDB with LangChain LCEL retrieval citing exact spoken timestamps plus one-click PDF export."
      ],
      tags: ["Python", "LangChain LCEL", "Groq API", "Sarvam AI", "ChromaDB", "FastAPI", "Streamlit", "FFmpeg"],
      live: "https://ai-video-summary.streamlit.app/",
      repo: "https://github.com/sahilrawat1415-cell/AI-Video-Assistant-"
    },
    "research-agent": {
      kicker: "LIVE APP • MULTI-AGENT ORCHESTRATION",
      title: "Autonomous Multi-Agent Research System",
      sub: "4-Agent Orchestration • LangChain, Groq & Tavily Search",
      desc: "End-to-end research pipeline coordinating 4 collaborative agents (Search, Reader, Writer, and Critic) to autonomously search the web, extract readable page text, synthesize structured reports, and audit factual claims.",
      bullets: [
        "Search & Reader agents query Tavily Search and extract clean web content with BeautifulSoup and Requests.",
        "Automated Critic Agent (LLM-as-a-Judge) scores reports out of 10 across credibility, citation accuracy, evidence, depth, and clarity.",
        "Resilient Groq rate-limit retry handling deployed with an interactive Streamlit stepper dashboard and Markdown export."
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
        "Deployed continuously on Render with a sleek interactive Streamlit frontend."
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
        "Served behind Gunicorn on Render with a responsive web interface."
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
        "Compares batsmen and bowlers head-to-head with Strike Rate vs Consistency visualizations.",
        "Provides venue scoring patterns, toss-impact analysis, and cleaned CSV exports."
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
      tags: ["Python", "Scikit-learn", "SMOTE", "PCA", "K-Means", "Pandas", "NumPy"],
      cert: "https://drive.google.com/file/d/1xqN_PWlx1Wsyj9zClXtoa0dNueoJlKJa/view?usp=drive_link",
      repo: "https://github.com/sahilrawat1415-cell/DecodeLabs-Internship"
    }
  };

  const DOORS_DATA = {
    genai: {
      title: "GenAI & Multilingual RAG",
      sub: "FROM RAW AUDIO & DOCS TO TIMESTAMPED ANSWERS",
      specs: [
        "FFmpeg 16kHz audio segmentation & dual Whisper / Sarvam AI STT routing",
        "ChromaDB multi-video vector indexing with miniLM embeddings",
        "LangChain LCEL grounded QA citing exact spoken timestamps",
        "Concurrent Map-Reduce summarization & automated PDF exports",
        "FastAPI Swagger REST APIs paired with Streamlit frontends"
      ],
      ctaText: "View GenAI builds →"
    },
    agents: {
      title: "Autonomous Multi-Agent Systems",
      sub: "PLAN, BROWSE, EXTRACT & SELF-AUDIT WITH LLMS",
      specs: [
        "4-role autonomous loop: Search, Reader, Writer & LLM Critic agents",
        "Live source retrieval with Tavily Search & clean HTML parsing",
        "Critic rubric scoring factual credibility, citations, depth & clarity",
        "Resilient Groq rate-limit backoff & token budget management",
        "Interactive stepper research dashboard & Markdown report export"
      ],
      ctaText: "View Agent builds →"
    },
    ml: {
      title: "Machine Learning & RecSys",
      sub: "TF-IDF SIMILARITY, CLUSTERING & FRAUD SCORING",
      specs: [
        "Content-based vector matching over 10,000+ TMDB movie records",
        "K-Means acoustic clustering across Spotify track audio features",
        "SMOTE class-imbalance handling for fraud detection (0.9765 ROC-AUC)",
        "FastAPI + Flask inference microservices with Pydantic validation",
        "Production Gunicorn & Streamlit deployments on Render cloud"
      ],
      ctaText: "View ML builds →"
    },
    dl: {
      title: "PyTorch, Transformers & Data",
      sub: "FROM CAUSAL SELF-ATTENTION TO 300K+ ROW PIPELINES",
      specs: [
        "Nano-GPT decoder-only Transformer implemented from scratch in PyTorch",
        "6-layer / 6-head causal self-attention with 384-dim embeddings",
        "PCA dimensionality reduction & customer personality segmentation",
        "200K+ ball-by-ball IPL analytics engine across 16 seasons",
        "Reusable Pandas & NumPy automated EDA workflows"
      ],
      ctaText: "View PyTorch & Data builds →"
    }
  };

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // 2. Pull-Cord Day/Night Studio Toggle
  const rootEl = document.documentElement;
  const pullCord = document.getElementById("pull-cord");
  const drawerThemeBtn = document.getElementById("drawer-theme-btn");

  function toggleStudioTheme() {
    const nextTheme = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", nextTheme);
    if (pullCord) {
      pullCord.classList.add("is-pulled");
      setTimeout(function () {
        pullCord.classList.remove("is-pulled");
      }, 280);
    }
  }

  if (pullCord) {
    pullCord.addEventListener("click", toggleStudioTheme);
  }
  if (drawerThemeBtn) {
    drawerThemeBtn.addEventListener("click", function () {
      toggleStudioTheme();
      closeDrawer();
    });
  }

  // 3. Spiral Flip Notepad (Hero)
  const ROLES = [
    "Multilingual RAG",
    "Autonomous Agents",
    "PyTorch Transformers",
    "Production ML APIs"
  ];
  const flipPad = document.getElementById("flip-pad");
  const flipPage = document.getElementById("flip-pad-page");
  const flipRole = document.getElementById("flip-role");
  const flipCounter = document.getElementById("flip-counter");
  let roleIdx = 0;
  let flipTimer = null;

  function showRole(nextIdx) {
    roleIdx = ((nextIdx % ROLES.length) + ROLES.length) % ROLES.length;
    if (!flipRole || !flipCounter || !flipPage) return;

    if (prefersReducedMotion) {
      flipRole.textContent = ROLES[roleIdx];
      flipCounter.textContent = "0" + (roleIdx + 1) + " / 0" + ROLES.length;
      return;
    }

    flipPage.classList.add("is-flipping");
    setTimeout(function () {
      flipRole.textContent = ROLES[roleIdx];
      flipCounter.textContent = "0" + (roleIdx + 1) + " / 0" + ROLES.length;
      flipPage.classList.remove("is-flipping");
    }, 170);
  }

  function startFlipLoop() {
    if (prefersReducedMotion) return;
    if (flipTimer) clearInterval(flipTimer);
    flipTimer = setInterval(function () {
      showRole(roleIdx + 1);
    }, 3200);
  }

  if (flipPad) {
    flipPad.addEventListener("click", function () {
      showRole(roleIdx + 1);
      startFlipLoop();
    });
    flipPad.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showRole(roleIdx + 1);
        startFlipLoop();
      }
    });
    startFlipLoop();
  }

  // 4. Ability Card Overlay (Hero Console)
  const abilityToggle = document.getElementById("ability-toggle");
  const abilityCard = document.getElementById("ability-card");
  const abilityClose = document.getElementById("ability-close");
  const abilityLabel = document.getElementById("ability-toggle-label");

  function setAbilityOpen(open) {
    if (!abilityCard || !abilityToggle) return;
    abilityCard.hidden = !open;
    abilityToggle.setAttribute("aria-expanded", String(open));
    if (abilityLabel) {
      abilityLabel.textContent = open ? "Hide ability card" : "My ability card";
    }
  }

  if (abilityToggle && abilityCard) {
    abilityToggle.addEventListener("click", function () {
      setAbilityOpen(abilityCard.hidden);
    });
  }
  if (abilityClose) {
    abilityClose.addEventListener("click", function () {
      setAbilityOpen(false);
    });
  }

  // 5. Interactive 3D Doors Showcase & Build Filters
  const doorButtons = Array.prototype.slice.call(document.querySelectorAll(".door-slot"));
  const doorTitle = document.getElementById("door-title");
  const doorSub = document.getElementById("door-sub");
  const doorSpecs = document.getElementById("door-specs");
  const doorCta = document.getElementById("door-cta");

  function selectDoor(key) {
    const info = DOORS_DATA[key];
    if (!info) return;

    doorButtons.forEach(function (btn) {
      const match = btn.getAttribute("data-door") === key;
      btn.classList.toggle("is-open", match);
      btn.setAttribute("aria-selected", String(match));
    });

    if (doorTitle) doorTitle.textContent = info.title;
    if (doorSub) doorSub.textContent = info.sub;
    if (doorCta) {
      doorCta.textContent = info.ctaText;
      doorCta.setAttribute("data-filter-jump", key);
    }
    if (doorSpecs) {
      doorSpecs.innerHTML = "";
      info.specs.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        doorSpecs.appendChild(li);
      });
    }
  }

  doorButtons.forEach(function (btn) {
    const key = btn.getAttribute("data-door");
    btn.addEventListener("click", function () {
      selectDoor(key);
    });
    btn.addEventListener("mouseenter", function () {
      if (window.innerWidth > 960) {
        selectDoor(key);
      }
    });
  });

  // Build Filtering (synced with filter chips & door CTA)
  const filterChips = Array.prototype.slice.call(document.querySelectorAll(".filter-chip"));
  const buildsStack = document.getElementById("builds-stack");
  const buildCards = Array.prototype.slice.call(document.querySelectorAll(".stack-card"));

  function applyBuildFilter(filter) {
    filterChips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-filter") === filter);
    });
    if (buildsStack) {
      buildsStack.classList.toggle("is-filtered", filter !== "all");
    }
    buildCards.forEach(function (card) {
      const cats = (card.getAttribute("data-category") || "").split(/\s+/);
      const visible = filter === "all" || cats.indexOf(filter) !== -1;
      card.classList.toggle("is-hidden-filter", !visible);
      if (visible) {
        card.classList.add("is-inview");
      }
    });
  }

  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyBuildFilter(chip.getAttribute("data-filter") || "all");
    });
  });

  if (doorCta) {
    doorCta.addEventListener("click", function () {
      const targetFilter = doorCta.getAttribute("data-filter-jump") || "all";
      applyBuildFilter(targetFilter);
    });
  }

  // 6. Case Study Modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalDesc = document.getElementById("modal-desc");
  const modalBullets = document.getElementById("modal-bullets");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");

  function createModalLink(label, href, primary) {
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = primary ? "fact-btn fact-btn-primary" : "fact-btn";
    a.textContent = label;
    return a;
  }

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;
    modalDesc.textContent = data.desc;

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

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  buildCards.forEach(function (tile) {
    tile.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.stopPropagation();
      });
    });

    tile.addEventListener("click", function () {
      openProjectModal(tile.getAttribute("data-project"));
    });

    tile.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectModal(tile.getAttribute("data-project"));
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDrawer();
      closeProjectModal();
      setAbilityOpen(false);
    }
  });

  // 7. Split-Flap Mechanical Engineering Timeline
  const milestones = Array.prototype.slice.call(document.querySelectorAll(".milestone-item"));
  const splitFlap = document.getElementById("split-flap");
  const splitFlapPhase = document.getElementById("split-flap-phase");
  const timelinePeriod = document.getElementById("timeline-period");
  const timelineCounter = document.getElementById("timeline-counter");
  const meterFill = document.getElementById("meter-fill");
  let activeMilestoneIdx = 0;

  function activateMilestone(idx) {
    const item = milestones[idx];
    if (!item) return;

    milestones.forEach(function (m, i) {
      m.classList.toggle("is-active", i === idx);
    });

    const phase = item.getAttribute("data-phase") || "Q4";
    const period = item.getAttribute("data-period") || "";
    const countText = item.getAttribute("data-index") || "01 / 04";
    const progressPct = Number(item.getAttribute("data-progress") || "25");

    if (idx !== activeMilestoneIdx && splitFlap && splitFlapPhase) {
      if (!prefersReducedMotion) {
        splitFlap.classList.remove("is-flipping");
        void splitFlap.offsetWidth;
        splitFlap.classList.add("is-flipping");
      }
      splitFlapPhase.textContent = phase;
    } else if (splitFlapPhase) {
      splitFlapPhase.textContent = phase;
    }

    if (timelinePeriod) timelinePeriod.textContent = period;
    if (timelineCounter) timelineCounter.textContent = countText;
    if (meterFill) {
      meterFill.style.transform = "scaleX(" + Math.min(1, Math.max(0.1, progressPct / 100)) + ")";
    }
    activeMilestoneIdx = idx;
  }

  milestones.forEach(function (item, idx) {
    item.addEventListener("click", function () {
      activateMilestone(idx);
    });
  });

  // 8. Copy Email with Toast & Live IST Clock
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

  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const ist = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = ist;
    } catch (e) {
      clockEl.textContent = "New Delhi";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 9. Smooth Scroll Reveals, GPU Progress, Topbar Contrast & Scroll-Synced Timeline
  const topbar = document.getElementById("top");
  const heroSection = document.getElementById("hero");
  const progressBar = document.getElementById("scroll-progress");
  const heroConsole = document.getElementById("hero-figure-wrap");
  const navLinks = Array.prototype.slice.call(document.querySelectorAll(".topbar-nav a"));
  const spyTargets = Array.prototype.slice.call(document.querySelectorAll("section[id], footer[id]"));
  const revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(".doors-stage, .stack-card, .milestone-item, .featured-card")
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
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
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

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    spyTargets.forEach(function (el) {
      spy.observe(el);
    });
  }

  let currentGlideY = 0;
  let targetGlideY = 0;
  let glideRaf = 0;

  function tickHeroGlide() {
    glideRaf = 0;
    if (!heroConsole) return;
    currentGlideY += (targetGlideY - currentGlideY) * 0.16;
    const done = Math.abs(targetGlideY - currentGlideY) < 0.05;
    if (done) currentGlideY = targetGlideY;
    heroConsole.style.transform = "translate3d(0, " + currentGlideY.toFixed(2) + "px, 0)";
    if (!done) {
      glideRaf = window.requestAnimationFrame(tickHeroGlide);
    }
  }

  function updateScrollEffects() {
    const docEl = document.documentElement;
    const maxScroll = docEl.scrollHeight - window.innerHeight;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    // Switch header polarity cleanly when scrolling past Cream Hero into Dark Studio sections
    if (topbar && heroSection) {
      const heroBottom = heroSection.getBoundingClientRect().bottom;
      topbar.classList.toggle("is-on-dark", heroBottom <= 68);
    }

    if (heroConsole) {
      if (prefersReducedMotion || window.innerWidth < 960) {
        heroConsole.style.transform = "";
      } else {
        const heroSpan = Math.max(1, window.innerHeight * 0.85);
        const heroProgress = Math.min(1, Math.max(0, scrollY / heroSpan));
        targetGlideY = heroProgress * -14;
        if (!glideRaf) {
          glideRaf = window.requestAnimationFrame(tickHeroGlide);
        }
      }
    }

    // Sync Split-Flap Milestone on scroll
    if (milestones.length) {
      const anchorY = window.innerHeight * 0.45;
      let bestIdx = activeMilestoneIdx;
      let bestDist = Infinity;
      let anyInViewport = false;
      milestones.forEach(function (item, idx) {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 60) {
          anyInViewport = true;
          const center = (rect.top + rect.bottom) * 0.5;
          const dist = Math.abs(center - anchorY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        }
      });
      if (anyInViewport && bestIdx !== activeMilestoneIdx) {
        activateMilestone(bestIdx);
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

  updateScrollEffects();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
})();
